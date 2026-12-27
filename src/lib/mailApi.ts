/**
 * Small client for the public Guerrilla Mail JSON API, the service that receives the mail.
 * Docs: https://www.guerrillamail.com/GuerrillaMailAPI.html
 *
 * The service keeps one session per inbox. If a session is lost (it can time out after
 * a period of inactivity) the same address is reopened and the request is retried once.
 */
import { decodeEntities, htmlToSegments, previewText, type Segment } from "./mailText";

const ENDPOINT = "https://api.guerrillamail.com/ajax.php";
const TIMEOUT_MS = 15_000;
/** Every new inbox starts with a welcome note from the mail service; it is not shown. */
const WELCOME_ID = "1";

export interface Session {
  address: string;
  sid: string;
}

export interface MailSummary {
  id: string;
  from: string;
  subject: string;
  preview: string;
  /** Milliseconds since the Unix epoch, or null when unknown */
  receivedAt: number | null;
  read: boolean;
}

type Json = Record<string, unknown>;

const LOST = Symbol("session lost");
type Lost = typeof LOST;

function asObject(value: unknown): Json | null {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Json) : null;
}

function userOf(address: string): string {
  return address.split("@")[0].toLowerCase();
}

async function call(fn: string, params: Record<string, string | string[]>, sid?: string): Promise<unknown> {
  const query = new URLSearchParams({ f: fn });
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) value.forEach((item) => query.append(key, item));
    else query.set(key, value);
  }
  if (sid) query.set("sid_token", sid);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${ENDPOINT}?${query.toString()}`, {
      credentials: "omit",
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Mail service responded with ${response.status}`);
    return (await response.json()) as unknown;
  } finally {
    clearTimeout(timer);
  }
}

function readSession(data: unknown): Session {
  const obj = asObject(data);
  const address = obj && typeof obj.email_addr === "string" ? obj.email_addr : "";
  const sid = obj && typeof obj.sid_token === "string" ? obj.sid_token : "";
  if (!address.includes("@") || !sid) throw new Error("Unexpected response from the mail service");
  return { address, sid };
}

/** Opens a new session for an address that already exists and returns the new session id. */
async function reopen(address: string): Promise<string> {
  const session = readSession(await call("set_email_user", { email_user: userOf(address), lang: "en" }));
  if (userOf(session.address) !== userOf(address)) throw new Error("Could not reopen the inbox");
  return session.sid;
}

async function withSession<T>(
  session: Session,
  run: (sid: string) => Promise<T | Lost>
): Promise<{ value: T; sid: string }> {
  const first = await run(session.sid);
  if (first !== LOST) return { value: first, sid: session.sid };

  const sid = await reopen(session.address);
  const second = await run(sid);
  if (second === LOST) throw new Error("The mail service did not return the inbox");
  return { value: second, sid };
}

/** Returns the raw message list, or LOST when the session no longer points at this inbox. */
function readList(data: unknown, session: Session): Json[] | Lost {
  const obj = asObject(data);
  if (!obj || !Array.isArray(obj.list)) return LOST;
  if (typeof obj.email === "string" && userOf(obj.email) !== userOf(session.address)) return LOST;
  return obj.list
    .map(asObject)
    .filter((item): item is Json => item !== null)
    .filter((item) => String(item.mail_id) !== WELCOME_ID);
}

function toSummary(raw: Json): MailSummary {
  const seconds = Number(raw.mail_timestamp);
  return {
    id: String(raw.mail_id),
    from: decodeEntities(String(raw.mail_from ?? "")).trim() || "Unknown sender",
    subject: decodeEntities(String(raw.mail_subject ?? "")).trim() || "(no subject)",
    preview: previewText(String(raw.mail_excerpt ?? "")),
    receivedAt: Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : null,
    read: String(raw.mail_read) === "1",
  };
}

/** Creates a brand-new temporary address. */
export async function createInbox(): Promise<Session> {
  return readSession(await call("get_email_address", { lang: "en" }));
}

/**
 * Lists messages. Pass the id of the newest message already shown to get only newer ones.
 */
export async function fetchMessages(
  session: Session,
  afterId?: string
): Promise<{ messages: MailSummary[]; sid: string }> {
  const { value, sid } = await withSession(session, async (current) =>
    readList(
      afterId
        ? await call("check_email", { seq: afterId }, current)
        : await call("get_email_list", { offset: "0" }, current),
      session
    )
  );
  return { messages: value.map(toSummary), sid };
}

/** Loads the full text of one message. */
export async function fetchBody(session: Session, id: string): Promise<{ body: Segment[]; sid: string }> {
  const { value, sid } = await withSession(session, async (current) => {
    const obj = asObject(await call("fetch_email", { email_id: id }, current));
    return obj && typeof obj.mail_body === "string" ? htmlToSegments(obj.mail_body) : LOST;
  });
  return { body: value, sid };
}

/** Deletes every message in the inbox, then tells the mail service to forget the address. */
export async function closeInbox(session: Session): Promise<void> {
  let sid = session.sid;
  for (let round = 0; round < 5; round += 1) {
    const result = await withSession({ address: session.address, sid }, async (current) => {
      const list = readList(await call("get_email_list", { offset: "0" }, current), session);
      return list === LOST ? LOST : list.map((item) => String(item.mail_id));
    });
    sid = result.sid;
    if (result.value.length === 0) break;
    await call("del_email", { "email_ids[]": result.value }, sid);
  }
  await call("forget_me", { email_addr: session.address }, sid);
}
