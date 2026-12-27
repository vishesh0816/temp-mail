import { Fragment, useEffect, useState } from "react";
import { Icon } from "./icons";
import { useTempInbox } from "@/hooks/useTempInbox";
import type { Segment } from "@/lib/mailText";
import { cn } from "@/utils/cn";

type Detail = { state: "loading" } | { state: "error" } | { state: "ready"; body: Segment[] };
type CopyState = "idle" | "copied" | "failed";

function formatTime(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatReceived(receivedAt: number | null) {
  if (!receivedAt) return "";
  return new Date(receivedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/** Two letters for the sender badge, taken from the sender's domain (usually the company name). */
function initialsOf(from: string) {
  const domain = from.includes("@") ? from.split("@")[1] : from;
  const letters = domain.replace(/[^a-z0-9]/gi, "").slice(0, 2).toUpperCase();
  return letters || "?";
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Fall through to the older method below. */
  }
  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  } catch {
    return false;
  }
}

function MessageBody({ body }: { body: Segment[] }) {
  if (body.length === 0) return <p className="text-sm text-slate-500">This message has no text.</p>;
  return (
    <p className="text-sm leading-relaxed break-words whitespace-pre-wrap text-slate-700">
      {body.map((segment, index) =>
        segment.href ? (
          <a
            key={index}
            href={segment.href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="font-medium break-all text-indigo-600 underline underline-offset-2 hover:text-indigo-800"
          >
            {segment.text}
          </a>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        )
      )}
    </p>
  );
}

/** A working temporary inbox: real address, real mail, and a timer that survives reloads. */
export default function Inbox() {
  const { status, address, secondsLeft, messages, checking, trouble, refresh, renew, loadMessage } = useTempInbox();
  const [openId, setOpenId] = useState<string | null>(null);
  const [details, setDetails] = useState<Record<string, Detail>>({});
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const ready = status === "ready";
  const loading = status === "loading";

  // A different address means a different inbox: forget anything that was open.
  useEffect(() => {
    setOpenId(null);
    setDetails({});
    setCopyState("idle");
  }, [address]);

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = window.setTimeout(() => setCopyState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const copyAddress = async () => {
    setCopyState((await copyText(address)) ? "copied" : "failed");
  };

  const loadDetail = (id: string) => {
    setDetails((previous) => ({ ...previous, [id]: { state: "loading" } }));
    loadMessage(id)
      .then((body) => setDetails((previous) => ({ ...previous, [id]: { state: "ready", body } })))
      .catch(() => setDetails((previous) => ({ ...previous, [id]: { state: "error" } })));
  };

  const toggleMessage = (id: string) => {
    if (openId === id) {
      setOpenId(null);
      return;
    }
    setOpenId(id);
    if (!details[id] || details[id].state === "error") loadDetail(id);
  };

  const copyLabel = copyState === "copied" ? "Copied" : copyState === "failed" ? "Couldn't copy" : "Copy";

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-indigo-900/5">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
        <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <span aria-hidden="true" className={cn("size-2 rounded-full", ready ? "bg-emerald-500" : "bg-slate-300")} />
          Temporary inbox
        </span>
        <span className="flex items-center gap-1.5 text-sm text-slate-500">
          <Icon name="clock" className="size-4" />
          {ready ? (
            <>
              Expires in{" "}
              <span
                id="inbox-timer"
                className={cn("font-mono tabular-nums", secondsLeft <= 60 ? "text-red-600" : "text-slate-700")}
              >
                {formatTime(secondsLeft)}
              </span>
            </>
          ) : status === "expired" ? (
            "Expired"
          ) : (
            "10 minutes"
          )}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="text-sm text-slate-500">Your address</p>
        <div className="mt-2 rounded-2xl border border-slate-200 bg-slate-50 p-2">
          {loading || !address ? (
            <p className="px-2 pt-1.5 pb-2.5 text-sm text-slate-500 sm:text-[15px]" role="status">
              {status === "error" ? "No address yet" : "Getting your address…"}
            </p>
          ) : (
            <p
              id="inbox-address"
              className={cn(
                "px-2 pt-1.5 pb-2.5 font-mono text-sm break-all select-all sm:text-[15px]",
                ready ? "text-slate-900" : "text-slate-400 line-through"
              )}
            >
              {address}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void renew()}
              disabled={loading}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon name="refresh" className={cn("size-4", loading && "animate-spin")} />
              New
            </button>
            <button
              type="button"
              onClick={() => void copyAddress()}
              disabled={!ready}
              className="btn-primary flex-1 px-4 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon name={copyState === "copied" ? "check" : "copy"} className="size-4" />
              <span aria-live="polite">{copyLabel}</span>
            </button>
          </div>
        </div>

        {status === "error" && (
          <div role="alert" className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <p className="font-semibold text-slate-900">Couldn't get an address</p>
            <p className="mt-1 text-sm text-slate-500">
              The mail service didn't respond. Check your connection and try again.
            </p>
            <button type="button" onClick={() => void renew()} className="btn-primary mt-5 px-5 py-2.5 text-sm">
              Try again
            </button>
          </div>
        )}

        {status === "expired" && (
          <div role="status" className="mt-6 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
            <span className="mx-auto grid size-12 place-items-center rounded-full bg-slate-100 text-slate-500">
              <Icon name="trash" />
            </span>
            <p className="mt-4 font-semibold text-slate-900">This inbox has expired</p>
            <p className="mt-1 text-sm text-slate-500">Its messages are no longer available.</p>
            <button type="button" onClick={() => void renew()} className="btn-primary mt-5 px-5 py-2.5 text-sm">
              Get a new address
            </button>
          </div>
        )}

        {loading && (
          <div className="mt-6 space-y-3" aria-hidden="true">
            <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
            <div className="h-24 animate-pulse rounded-2xl bg-slate-100" />
          </div>
        )}

        {ready && (
          <>
            <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
              <span aria-live="polite">
                Inbox · {messages.length} {messages.length === 1 ? "message" : "messages"}
              </span>
              <button
                type="button"
                onClick={() => void refresh(true)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <Icon name="refresh" className={cn("size-4", checking && "animate-spin")} />
                Refresh
              </button>
            </div>

            {trouble && (
              <p role="status" className="mt-2 text-sm text-amber-700">
                Having trouble reaching the mail service. Still trying…
              </p>
            )}

            {messages.length === 0 ? (
              <div className="mt-3 rounded-2xl border border-dashed border-slate-300 p-8 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-indigo-50 text-indigo-600">
                  <Icon name="inbox" />
                </span>
                <p className="mt-4 font-semibold text-slate-900">Waiting for emails</p>
                <p className="mt-1 text-sm text-slate-500">
                  Mail sent to this address shows up here on its own, usually within a minute.
                </p>
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100 rounded-2xl border border-slate-200">
                {messages.map((message) => {
                  const isOpen = openId === message.id;
                  const detail = details[message.id];
                  return (
                    <li key={message.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleMessage(message.id)}
                        className="flex w-full items-start gap-3 p-4 text-left transition-colors hover:bg-slate-50"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
                          {initialsOf(message.from)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-medium text-slate-900">{message.from}</span>
                            <span className="flex shrink-0 items-center gap-2 text-xs text-slate-400">
                              {!message.read && (
                                <span className="size-2 rounded-full bg-indigo-600">
                                  <span className="sr-only">Unread</span>
                                </span>
                              )}
                              {formatReceived(message.receivedAt)}
                            </span>
                          </span>
                          <span
                            data-part="subject"
                            className={cn(
                              "block text-sm",
                              isOpen ? "break-words" : "truncate",
                              message.read ? "text-slate-600" : "font-semibold text-slate-900"
                            )}
                          >
                            {message.subject}
                          </span>
                          {!isOpen && message.preview && (
                            <span className="block truncate text-sm text-slate-500">{message.preview}</span>
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-4 sm:pl-16">
                          {(!detail || detail.state === "loading") && (
                            <p role="status" className="text-sm text-slate-500">
                              Loading message…
                            </p>
                          )}
                          {detail?.state === "error" && (
                            <p role="alert" className="text-sm text-slate-600">
                              Couldn't load this message.{" "}
                              <button
                                type="button"
                                onClick={() => loadDetail(message.id)}
                                className="font-medium text-indigo-600 underline underline-offset-2"
                              >
                                Try again
                              </button>
                            </p>
                          )}
                          {detail?.state === "ready" && <MessageBody body={detail.body} />}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}

        <p className="mt-5 text-center text-xs text-slate-400">
          Mail delivery by{" "}
          <a
            href="https://www.guerrillamail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-600"
          >
            Guerrilla Mail
          </a>
        </p>
      </div>
    </div>
  );
}
