import { parseInline } from "@/lib/rich-text";

/** Renders a string with `[label](/path)` links and `**bold**` spans. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, index) => {
        if (part.type === "link") {
          return (
            <a key={index} href={part.href}>
              {part.text}
            </a>
          );
        }
        if (part.type === "strong") return <strong key={index}>{part.text}</strong>;
        return <span key={index}>{part.text}</span>;
      })}
    </>
  );
}
