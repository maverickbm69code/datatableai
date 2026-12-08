import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/page/breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  /** Direct answer or definition in 1 to 2 sentences, right under the H1. */
  intro: ReactNode;
  children?: ReactNode;
};

/** Top of every internal page: breadcrumbs, the page's only H1 and its opening answer. */
export function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <section className="hero-glow">
      <div className="shell pb-12 pt-8 md:pb-16 md:pt-10">
        <Breadcrumbs />
        <p className="eyebrow mt-10">{eyebrow}</p>
        <h1 className="mt-4 max-w-[52rem] text-balance font-display text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.04em] text-foreground">
          {title}
        </h1>
        <div className="mt-6 max-w-[44rem] text-pretty text-[17px] leading-relaxed text-foreground">{intro}</div>
        {children}
      </div>
    </section>
  );
}
