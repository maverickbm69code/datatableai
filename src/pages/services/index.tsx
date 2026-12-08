import { ArrowRight } from "lucide-react";

import { HowItWorks } from "@/components/page/how-it-works";
import { PageHero } from "@/components/page/page-hero";
import { PageShell } from "@/components/page/page-shell";
import { SERVICE_ICONS } from "@/components/page/service-icons";
import { META } from "@/content/meta";
import { SERVICES } from "@/content/services";
import { useLang } from "@/lib/i18n";
import { pathFor } from "@/lib/routes";

const COPY = {
  fr: {
    eyebrow: "Le service",
    title: "Les services DaTable pour piloter votre restaurant",
    intro:
      "DaTable couvre 6 analyses : chiffre d'affaires, ventes par collaborateur, concurrence, prix du marché, fournisseurs, food cost et bev cost. Tout ce qui compte, au même endroit, avec une IA et un accompagnement humain.",
    listTitle: "6 analyses, un seul interlocuteur",
    more: "En savoir plus",
    pricing: "Voir les tarifs",
  },
  en: {
    eyebrow: "The service",
    title: "DaTable services to run a more profitable restaurant",
    intro:
      "DaTable covers 6 analyses: revenue, sales per server, competition, menu prices, suppliers, and food and beverage cost. Everything that matters, in one place, combining AI with hands-on human support.",
    listTitle: "6 analyses, one point of contact",
    more: "Learn more",
    pricing: "See pricing",
  },
};

export default function ServicesPage() {
  const lang = useLang();
  const t = COPY[lang];
  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={<p>{t.intro}</p>} />

      <section className="pb-16" aria-labelledby="liste-services">
        <div className="shell">
          <h2 id="liste-services" className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-bold tracking-[-0.03em] text-foreground">
            {t.listTitle}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.key];
              const copy = service[lang];
              return (
                <li key={service.key}>
                  <article className="card-surface group relative flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-soft text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.02em] text-foreground">
                      <a href={pathFor(service.key, lang)} className="after:absolute after:inset-0 after:rounded-lg">
                        {META[service.key][lang].nav}
                      </a>
                    </h3>
                    <p className="mt-2 text-[15px] font-medium text-foreground">{copy.card}</p>
                    <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted-foreground">{copy.intro}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-primary" aria-hidden="true">
                      {t.more}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="py-12">
        <div className="shell">
          <HowItWorks />
          <p className="mt-8 text-[15px]">
            <a href={pathFor("pricing", lang)} className="font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary">
              {t.pricing}
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
