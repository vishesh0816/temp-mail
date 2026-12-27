/**
 * Turns raw email HTML into plain text with clickable links.
 * Email markup is never injected into the page, so nothing in a message can run or load.
 */

export interface Segment {
  text: string;
  /** Present when the segment is a link (always http or https) */
  href?: string;
}

const SKIPPED = new Set([
  "SCRIPT", "STYLE", "HEAD", "TITLE", "NOSCRIPT", "TEMPLATE", "IMG", "SVG", "IFRAME", "OBJECT",
  "EMBED", "VIDEO", "AUDIO", "LINK", "META", "INPUT", "BUTTON", "SELECT", "TEXTAREA",
]);

const BLOCKS = new Set([
  "P", "DIV", "TR", "LI", "UL", "OL", "TABLE", "H1", "H2", "H3", "H4", "H5", "H6", "SECTION",
  "ARTICLE", "HEADER", "FOOTER", "BLOCKQUOTE", "PRE", "HR", "ADDRESS", "CENTER",
]);

const URL_PATTERN = /https?:\/\/[^\s<>"']+/g;

/** Decodes HTML entities (&amp; &#039; ...) without interpreting any tags. */
export function decodeEntities(value: string): string {
  const area = document.createElement("textarea");
  area.innerHTML = value;
  return area.value;
}

function safeHref(raw: string | null): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw.trim());
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function hostOf(href: string): string {
  try {
    return new URL(href).hostname;
  } catch {
    return href;
  }
}

function linkify(segment: Segment): Segment[] {
  if (segment.href) return [segment];
  const out: Segment[] = [];
  let last = 0;
  for (const match of segment.text.matchAll(URL_PATTERN)) {
    const start = match.index ?? 0;
    const url = match[0].replace(/[.,;:!?)\]}]+$/, "");
    const href = safeHref(url);
    if (!href) continue;
    if (start > last) out.push({ text: segment.text.slice(last, start) });
    out.push({ text: url, href });
    last = start + url.length;
  }
  if (last < segment.text.length) out.push({ text: segment.text.slice(last) });
  return out;
}

function tidy(segments: Segment[]): Segment[] {
  const cleaned = segments
    .map((segment) =>
      segment.href
        ? segment
        : {
            text: segment.text
              .replace(/\r/g, "")
              .replace(/[ \t\u00a0]+/g, " ")
              .replace(/ ?\n ?/g, "\n")
              .replace(/\n{3,}/g, "\n\n"),
          }
    )
    .filter((segment) => segment.text.length > 0);

  const first = cleaned[0];
  if (first && !first.href) first.text = first.text.trimStart();
  const last = cleaned[cleaned.length - 1];
  if (last && !last.href) last.text = last.text.trimEnd();

  return cleaned.filter((segment) => segment.text.length > 0);
}

/** Converts an email body to readable text segments, keeping links clickable. */
export function htmlToSegments(html: string): Segment[] {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const out: Segment[] = [];

  const pushText = (text: string) => {
    if (!text) return;
    const previous = out[out.length - 1];
    if (previous && !previous.href) previous.text += text;
    else out.push({ text });
  };

  const walk = (node: Node, preformatted: boolean) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const value = node.nodeValue ?? "";
      pushText(preformatted ? value : value.replace(/\s+/g, " "));
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const element = node as Element;
    const tag = element.tagName.toUpperCase();
    if (SKIPPED.has(tag)) return;
    if (tag === "BR") {
      pushText("\n");
      return;
    }
    if (tag === "A") {
      const href = safeHref(element.getAttribute("href"));
      if (href) {
        const label = (element.textContent ?? "").replace(/\s+/g, " ").trim();
        out.push({ text: label || hostOf(href), href });
        return;
      }
    }

    const block = BLOCKS.has(tag);
    if (block) pushText("\n");
    element.childNodes.forEach((child) => walk(child, preformatted || tag === "PRE"));
    if (block) pushText("\n");
  };

  walk(doc.body, false);
  return tidy(out).flatMap(linkify);
}

/** One-line preview built from the excerpt the mail service returns. */
export function previewText(excerpt: string): string {
  const text = htmlToSegments(decodeEntities(excerpt))
    .map((segment) => segment.text)
    .join("")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 140 ? `${text.slice(0, 140)}…` : text;
}
