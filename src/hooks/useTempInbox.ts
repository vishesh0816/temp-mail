import { useCallback, useEffect, useRef, useState } from "react";
import { closeInbox, createInbox, fetchBody, fetchMessages, type MailSummary } from "@/lib/mailApi";
import { INBOX_KEY, LIFETIME_MS, loadInbox, saveInbox, type StoredInbox } from "@/lib/inboxStore";
import type { Segment } from "@/lib/mailText";

/** How often the inbox looks for new mail while the page is visible. */
const POLL_MS = 10_000;

export type InboxStatus = "loading" | "ready" | "expired" | "error";

async function openInbox(): Promise<StoredInbox> {
  const session = await createInbox();
  const inbox: StoredInbox = { ...session, expiresAt: Date.now() + LIFETIME_MS, cleaned: false };
  saveInbox(inbox);
  return inbox;
}

// Shared by every caller during one page load, so a single visit never creates two inboxes
// (React's development mode runs effects twice).
let bootPromise: Promise<StoredInbox> | null = null;

function boot(): Promise<StoredInbox> {
  if (!bootPromise) {
    bootPromise = (async () => loadInbox() ?? (await openInbox()))();
    bootPromise.catch(() => {
      bootPromise = null;
    });
  }
  return bootPromise;
}

function mergeMessages(known: MailSummary[], incoming: MailSummary[]): MailSummary[] {
  const byId = new Map(known.map((message) => [message.id, message]));
  for (const message of incoming) {
    const previous = byId.get(message.id);
    byId.set(message.id, previous ? { ...message, read: previous.read || message.read } : message);
  }
  return [...byId.values()].sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0));
}

/**
 * A real temporary inbox.
 * The address and its expiry time are saved in the browser, so reloading the page keeps
 * the same address and the countdown carries on from where it was.
 */
export function useTempInbox() {
  const [status, setStatus] = useState<InboxStatus>("loading");
  const [inbox, setInbox] = useState<StoredInbox | null>(null);
  const [messages, setMessages] = useState<MailSummary[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const [checking, setChecking] = useState(false);
  const [trouble, setTrouble] = useState(false);

  const inboxRef = useRef<StoredInbox | null>(null);
  const messagesRef = useRef<MailSummary[]>([]);
  const busyRef = useRef(false);
  const renewingRef = useRef(false);
  const failuresRef = useRef(0);
  const cleaningRef = useRef(new Set<string>());

  const setCurrent = useCallback((next: StoredInbox, persist: boolean) => {
    inboxRef.current = next;
    setInbox(next);
    if (persist) saveInbox(next);
  }, []);

  const updateMessages = useCallback((next: MailSummary[]) => {
    messagesRef.current = next;
    setMessages(next);
  }, []);

  /** Remembers a new session id after the mail service had to reopen the inbox. */
  const keepSid = useCallback(
    (address: string, sid: string) => {
      const current = inboxRef.current;
      if (current && current.address === address && current.sid !== sid) setCurrent({ ...current, sid }, true);
    },
    [setCurrent]
  );

  /** Deletes an inbox's messages on the mail service. Retried on the next page load if it fails. */
  const cleanUp = useCallback(
    (target: StoredInbox) => {
      if (target.cleaned || cleaningRef.current.has(target.address)) return;
      cleaningRef.current.add(target.address);
      closeInbox(target)
        .then(() => {
          const current = inboxRef.current;
          if (current && current.address === target.address) setCurrent({ ...current, cleaned: true }, true);
        })
        .catch(() => {
          /* Left for the next page load; the mail service also wipes mail after an hour. */
        })
        .finally(() => {
          cleaningRef.current.delete(target.address);
        });
    },
    [setCurrent]
  );

  const refresh = useCallback(async (manual = false) => {
    const target = inboxRef.current;
    if (!target || Date.now() >= target.expiresAt) return;
    // Only a check the visitor asked for shows the spinner; background checks stay quiet.
    if (manual) setChecking(true);
    if (busyRef.current) return;

    busyRef.current = true;
    try {
      const newest = messagesRef.current.reduce((max, message) => Math.max(max, Number(message.id) || 0), 0);
      const result = await fetchMessages(target, newest > 0 ? String(newest) : undefined);
      if (inboxRef.current?.address !== target.address) return;
      keepSid(target.address, result.sid);
      if (result.messages.length > 0) updateMessages(mergeMessages(messagesRef.current, result.messages));
      failuresRef.current = 0;
      setTrouble(false);
    } catch {
      if (inboxRef.current?.address !== target.address) return;
      failuresRef.current += 1;
      if (failuresRef.current >= 2) setTrouble(true);
    } finally {
      busyRef.current = false;
      setChecking(false);
    }
  }, [keepSid, updateMessages]);

  /** Switches the page to the given inbox (a new one, or the one restored from storage). */
  const adopt = useCallback(
    (next: StoredInbox) => {
      setCurrent(next, false);
      updateMessages([]);
      failuresRef.current = 0;
      setTrouble(false);

      const time = Date.now();
      setNow(time);
      if (time >= next.expiresAt) {
        setStatus("expired");
        cleanUp(next);
      } else {
        setStatus("ready");
        void refresh();
      }
    },
    [cleanUp, refresh, setCurrent, updateMessages]
  );

  // First load: reuse the saved inbox, or create one for a first-time visitor.
  useEffect(() => {
    let cancelled = false;
    boot()
      .then((created) => {
        if (!cancelled) adopt(loadInbox() ?? created);
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [adopt]);

  // Countdown. Time left is always worked out from the saved expiry moment, never counted down
  // in memory, so reloads, sleeping devices and background tabs cannot throw it off.
  useEffect(() => {
    if (status !== "ready") return;
    const tick = () => {
      const time = Date.now();
      setNow(time);
      const current = inboxRef.current;
      if (current && time >= current.expiresAt) {
        setStatus("expired");
        updateMessages([]);
        cleanUp(current);
      }
    };
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [status, cleanUp, updateMessages]);

  // Look for new mail every few seconds, and straight away when the visitor comes back to the tab.
  useEffect(() => {
    if (status !== "ready") return;
    const poll = window.setInterval(() => {
      if (document.visibilityState === "visible") void refresh();
    }, POLL_MS);
    const onVisible = () => {
      if (document.visibilityState !== "visible") return;
      setNow(Date.now());
      void refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(poll);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [status, refresh]);

  // Keep several open tabs on the same inbox.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== INBOX_KEY) return;
      const stored = loadInbox();
      if (!stored) return;
      if (stored.address !== inboxRef.current?.address) adopt(stored);
      else setCurrent(stored, false);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [adopt, setCurrent]);

  /** Replaces the current inbox with a brand-new address and a fresh timer. */
  const renew = useCallback(async () => {
    if (renewingRef.current) return;
    renewingRef.current = true;
    const previous = inboxRef.current;
    setStatus("loading");
    try {
      const next = await openInbox();
      adopt(next);
      if (previous) cleanUp(previous);
    } catch {
      if (previous && Date.now() < previous.expiresAt) {
        setStatus("ready");
        setTrouble(true);
      } else {
        setStatus("error");
      }
    } finally {
      renewingRef.current = false;
    }
  }, [adopt, cleanUp]);

  /** Loads the full text of a message and marks it as read. */
  const loadMessage = useCallback(
    async (id: string): Promise<Segment[]> => {
      const target = inboxRef.current;
      if (!target) throw new Error("There is no inbox yet");
      const result = await fetchBody(target, id);
      keepSid(target.address, result.sid);
      if (inboxRef.current?.address === target.address) {
        updateMessages(messagesRef.current.map((message) => (message.id === id ? { ...message, read: true } : message)));
      }
      return result.body;
    },
    [keepSid, updateMessages]
  );

  const secondsLeft = inbox && status === "ready" ? Math.max(0, Math.ceil((inbox.expiresAt - now) / 1000)) : 0;

  return {
    status,
    address: inbox?.address ?? "",
    secondsLeft,
    messages,
    checking,
    trouble,
    refresh,
    renew,
    loadMessage,
  };
}
