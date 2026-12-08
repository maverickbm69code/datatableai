import { HowItWorks } from "@/components/page/how-it-works";
import { ContentBlocks } from "@/components/page/content-blocks";
import { PageHero } from "@/components/page/page-hero";
import { PageShell } from "@/components/page/page-shell";
import { SERVICE_ICONS } from "@/components/page/service-icons";
import { Button } from "@/components/ui/button";
import { META } from "@/content/meta";
import { SERVICES } from "@/content/services";
import type { ServiceKey } from "@/content/types";
import { useLang } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";

const COPY = {
  fr: {
    problem: "Le problème du restaurateur",
    does: "Ce que fait DaTable",
    cta: "Être contacté",
    pricing: "Voir les tarifs",
    others: "Les autres services",
    guide: "Guide associé",
  },
  en: {
    problem: "The problem operators face",
    does: "What DaTable does",
    cta: "Contact me",
    pricing: "See pricing",
    others: "Other services",
    guide: "Related guide",
  },
};

/** One page per service: problem, what DaTable does, how it works, call to action. */
export default function ServicePage({ serviceKey }: { serviceKey: ServiceKey }) {
  const lang = useLang();
  const t = COPY[lang];
  const service = SERVICES.find((s) => s.key === serviceKey) ?? SERVICES[0];
  const copy = service[lang];
  const Icon = SERVICE_ICONS[service.key];

  return (
    <PageShell>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={<p>{copy.intro}</p>}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href="#contact">{t.cta}</a>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href={pathFor("pricing", lang)}>{t.pricing}</a>
          </Button>
        </div>
      </PageHero>

      <section className="py-12">
        <div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div className="prose-dt">
            <h2>{t.problem}</h2>
            <ContentBlocks blocks={copy.problem} />
            <h2>{t.does}</h2>
            <ContentBlocks blocks={copy.does} />
          </div>
          <aside className="flex flex-col gap-6">
            <div className="card-surface p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-soft text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-[17px] font-semibold tracking-[-0.02em] text-foreground">{copy.card}</p>
            </div>
            <nav aria-label={t.others} className="card-surface p-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">{t.others}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {SERVICES.filter((s) => s.key !== service.key).map((s) => (
                  <li key={s.key}>
                    <a href={pathFor(s.key, lang)} className="text-[14.5px] text-muted-foreground transition-colors hover:text-foreground">
                      {META[s.key][lang].nav}
                    </a>
                  </li>
                ))}
              </ul>
              {service.guide ? (
                <>
                  <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">{t.guide}</p>
                  <a
                    href={pathFor(service.guide, lang)}
                    className="mt-3 block text-[14.5px] font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary"
                  >
                    {META[service.guide][lang].nav}
                  </a>
                </>
              ) : null}
            </nav>
          </aside>
        </div>
      </section>

      <section className="py-12">
        <div className="shell">
          <HowItWorks />
        </div>
      </section>
    </PageShell>
  );
}
