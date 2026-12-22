import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/components/motion/reveal";
import { FAQ } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="titre-faq" className="py-16 md:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Questions fréquentes</p>
          <h2 id="titre-faq" className="h2 mt-3">
            Vous vous demandez peut-être…
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left font-display text-[1.15rem] font-semibold tracking-[-0.015em]"
                    >
                      {item.q}
                      <ChevronDown
                        className={cn("h-5 w-5 shrink-0 text-indigo transition-transform duration-200 motion-reduce:transition-none", isOpen && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className={cn("pb-5 pr-8 text-muted", isOpen ? "visible" : "invisible")}>
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
