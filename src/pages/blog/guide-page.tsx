import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Fragment } from "react";

import { ContentBlocks } from "@/components/page/content-blocks";
import { PageHero } from "@/components/page/page-hero";
import { PageShell } from "@/components/page/page-shell";
import { META } from "@/content/meta";
import { GUIDES } from "@/content/guides";
import type { GuideKey } from "@/content/types";
import { useLang } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";

const COPY = {
  fr: {
    toc: "Au sommaire",
    takeaways: "Points à retenir",
    published: "Publié le",
    by: "Par l'équipe DaTable",
    service: "Le service associé",
    others: "Autres guides",
    date: (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  },
  en: {
    toc: "In this guide",
    takeaways: "Key takeaways",
    published: "Published",
    by: "By the DaTable team",
    service: "Related service",
    others: "More guides",
    date: (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  },
};

export default function GuidePage({ guideKey }: { guideKey: GuideKey }) {
  const lang = useLang();
  const t = COPY[lang];
  const guide = GUIDES.find((g) => g.key === guideKey) ?? GUIDES[0];
  const copy = guide[lang];

  return (
    <PageShell>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={<p>{copy.intro}</p>}>
        <p className="mt-6 font-mono text-[11.5px] uppercase tracking-[0.1em] text-muted-foreground">
          {t.by} · {t.published} <time dateTime={guide.published}>{t.date(guide.published)}</time>
        </p>
      </PageHero>

      <div className="shell grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
        <article className="prose-dt">
          {copy.sections.map((section) => (
            <Fragment key={section.id}>
              <h2 id={section.id}>{section.title}</h2>
              <ContentBlocks blocks={section.blocks} />
            </Fragment>
          ))}

          <h2 id="points-cles">{t.takeaways}</h2>
          <ul className="!list-none !pl-0">
            {copy.takeaways.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p>
            <a href={pathFor(guide.service, lang)} className="inline-flex items-center gap-1.5">
              {copy.serviceCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </p>
        </article>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <nav aria-label={t.toc} className="card-surface p-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">{t.toc}</p>
            <ol className="mt-4 flex flex-col gap-2.5">
              {copy.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-[14px] leading-snug text-muted-foreground transition-colors hover:text-foreground">
                    {section.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#points-cles" className="text-[14px] leading-snug text-muted-foreground transition-colors hover:text-foreground">
                  {t.takeaways}
                </a>
              </li>
            </ol>
          </nav>
          <div className="card-surface p-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">{t.service}</p>
            <a
              href={pathFor(guide.service, lang)}
              className="mt-3 block text-[14.5px] font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary"
            >
              {META[guide.service][lang].nav}
            </a>
            <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">{t.others}</p>
            <ul className="mt-3 flex flex-col gap-2.5">
              {GUIDES.filter((g) => g.key !== guide.key).map((g) => (
                <li key={g.key}>
                  <a href={pathFor(g.key, lang)} className="text-[14px] leading-snug text-muted-foreground transition-colors hover:text-foreground">
                    {g[lang].title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
