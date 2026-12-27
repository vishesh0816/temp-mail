/** How long a temporary inbox lasts. */
export const LIFETIME_MS = 10 * 60 * 1000;

/** localStorage key that remembers the current inbox across page reloads. */
export const INBOX_KEY = "tempmail.inbox.v1";

export interface StoredInbox {
  /** Full email address, e.g. abc123@example.com */
  address: string;
  /** Session id for the mail service */
  sid: string;
  /** Moment the inbox expires, in milliseconds since the Unix epoch */
  expiresAt: number;
  /** True once the expired inbox has been emptied on the mail service */
  cleaned: boolean;
}

export function loadInbox(): StoredInbox | null {
  try {
    const raw = window.localStorage.getItem(INBOX_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<StoredInbox> | null;
    if (
      !data ||
      typeof data.address !== "string" ||
      !data.address.includes("@") ||
      typeof data.sid !== "string" ||
      typeof data.expiresAt !== "number" ||
      !Number.isFinite(data.expiresAt)
    ) {
      return null;
    }
    return {
      address: data.address,
      sid: data.sid,
      // Never allow more than one full lifetime, even if the device clock was changed.
      expiresAt: Math.min(data.expiresAt, Date.now() + LIFETIME_MS),
      cleaned: data.cleaned === true,
    };
  } catch {
    return null;
  }
}

export function saveInbox(inbox: StoredInbox): void {
  try {
    window.localStorage.setItem(INBOX_KEY, JSON.stringify(inbox));
  } catch {
    /* Storage is unavailable: the inbox still works until the page is closed. */
  }
}
