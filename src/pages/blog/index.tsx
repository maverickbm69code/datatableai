import { ArrowRight } from "lucide-react";

import { PageHero } from "@/components/page/page-hero";
import { PageShell } from "@/components/page/page-shell";
import { GUIDES } from "@/content/guides";
import { useLang } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";

const COPY = {
  fr: {
    eyebrow: "Guides",
    title: "Guides pour piloter la rentabilité de votre restaurant",
    intro:
      "Des guides pratiques, écrits pour les restaurateurs : des formules claires, des méthodes simples et des exemples illustratifs pour suivre food cost, données de caisse et ticket moyen.",
    listTitle: "Tous les guides",
    read: "Lire le guide",
  },
  en: {
    eyebrow: "Guides",
    title: "Guides to run a more profitable restaurant",
    intro:
      "Practical guides written for restaurant operators: clear formulas, simple methods and illustrative examples to track food cost, prime cost, POS data and check average.",
    listTitle: "All guides",
    read: "Read the guide",
  },
};

export default function BlogPage() {
  const lang = useLang();
  const t = COPY[lang];
  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={<p>{t.intro}</p>} />
      <section className="pb-12" aria-labelledby="guides">
        <div className="shell">
          <h2 id="guides" className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-bold tracking-[-0.03em] text-foreground">
            {t.listTitle}
          </h2>
          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {GUIDES.map((guide) => {
              const copy = guide[lang];
              return (
                <li key={guide.key}>
                  <article className="card-surface group relative flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                    <p className="eyebrow">{copy.eyebrow}</p>
                    <h3 className="mt-4 font-display text-[20px] font-semibold leading-snug tracking-[-0.02em] text-foreground">
                      <a href={pathFor(guide.key, lang)} className="after:absolute after:inset-0 after:rounded-lg">
                        {copy.title}
                      </a>
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">{copy.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-primary" aria-hidden="true">
                      {t.read}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
