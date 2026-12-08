/**
 * Minimal inline markup for editorial content: `[label](/path)` for links and
 * `**text**` for emphasis. Kept tiny on purpose; `toPlainText` gives the exact
 * visible text, used in JSON-LD so structured data always matches the page.
 */
export type Inline = { type: "text" | "strong"; text: string } | { type: "link"; text: string; href: string };

const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

export function parseInline(source: string): Inline[] {
  const parts: Inline[] = [];
  let last = 0;
  for (const match of source.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ type: "text", text: source.slice(last, index) });
    if (match[1] !== undefined) parts.push({ type: "link", text: match[1], href: match[2] });
    else parts.push({ type: "strong", text: match[3] });
    last = index + match[0].length;
  }
  if (last < source.length) parts.push({ type: "text", text: source.slice(last) });
  return parts;
}

export function toPlainText(source: string): string {
  return parseInline(source)
    .map((part) => part.text)
    .join("");
}
