import { RichText } from "@/components/page/rich-text";
import type { FaqItem } from "@/content/faq";

/**
 * Questions and answers, always visible (no accordion) so the text the
 * FAQPage JSON-LD describes is the text on screen, readable without JavaScript.
 */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => (
        <div key={item.q} className="grid gap-2 py-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
          <h3 className="font-display text-[17.5px] font-semibold leading-snug tracking-[-0.02em] text-foreground">{item.q}</h3>
          <p className="text-[15.5px] leading-relaxed text-muted-foreground">
            <RichText text={item.a} />
          </p>
        </div>
      ))}
    </div>
  );
}
