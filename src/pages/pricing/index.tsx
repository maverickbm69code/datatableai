import { ArrowRight, Check, Gift } from "lucide-react";

import { FaqList } from "@/components/page/faq-list";
import { PageHero } from "@/components/page/page-hero";
import { PageShell } from "@/components/page/page-shell";
import { Button } from "@/components/ui/button";
import { FAQ, PRICING_FAQ_IDS } from "@/content/faq";
import { formatMoney, useLang } from "@/lib/i18n";
import { PLAN_INCLUDED, PLAN_TERMS, PLANS } from "@/lib/offers";
import { pathFor } from "@/lib/routes";
import { selectOffer } from "@/lib/selected-offer";

const COPY = {
  fr: {
    eyebrow: "Tarifs",
    title: "Tarifs DaTable : 4 formules selon votre établissement",
    intro:
      "DaTable propose 4 formules, de 199 € à 699 € HT par mois et par établissement, selon le type de restaurant. Toutes incluent le message quotidien, le rapport mensuel et une visite par mois, et le premier mois est offert.",
    tableTitle: "Comparatif des formules",
    caption: "Les 4 formules DaTable, prix HT par mois et par établissement",
    feature: "Formule",
    price: "Prix",
    audience: "Pour qui",
    freeMonth: "Premier mois offert",
    commitment: "Engagement",
    commitmentValue: "6 ou 12 mois",
    choose: "Choisir",
    yes: "Inclus",
    freeTitle: "Premier mois offert.",
    freeText: "Essayez DaTable un mois, sans rien payer.",
    faqTitle: "Questions sur les tarifs",
    moreFaq: "Toutes les questions fréquentes",
    services: "Ce que DaTable analyse pour vous",
  },
  en: {
    eyebrow: "Pricing",
    title: "DaTable pricing: 4 plans, based on your venue",
    intro:
      "DaTable has 4 plans, from $199 to $699 per month per location, depending on the type of restaurant. Every plan includes the daily message, the monthly report and one on-site visit a month, and the first month is free.",
    tableTitle: "Compare the plans",
    caption: "DaTable's 4 plans, monthly price per location, excluding tax",
    feature: "Plan",
    price: "Price",
    audience: "Best for",
    freeMonth: "First month free",
    commitment: "Term",
    commitmentValue: "6 or 12 months",
    choose: "Choose",
    yes: "Included",
    freeTitle: "First month free.",
    freeText: "Try DaTable for a month, at no cost.",
    faqTitle: "Pricing questions",
    moreFaq: "All frequently asked questions",
    services: "What DaTable analyzes for you",
  },
};

export default function PricingPage() {
  const lang = useLang();
  const t = COPY[lang];
  const terms = PLAN_TERMS[lang];
  const faq = FAQ[lang].find((group) => group.id === PRICING_FAQ_IDS[lang]);
  const yes = (
    <span className="inline-flex items-center gap-1.5 text-foreground">
      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
      {t.yes}
    </span>
  );

  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={<p>{t.intro}</p>} />

      <section className="pb-6" aria-labelledby="comparatif">
        <div className="shell">
          <h2 id="comparatif" className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-bold tracking-[-0.03em] text-foreground">
            {t.tableTitle}
          </h2>
          <p className="mt-3 text-[15px] text-muted-foreground">
            {terms.basis} {terms.commitment}
          </p>

          <div className="card-surface mt-8 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
              <caption className="sr-only">{t.caption}</caption>
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="w-[22%] px-5 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {t.feature}
                  </th>
                  {PLANS.map((plan) => (
                    <th key={plan.id} scope="col" className="px-5 py-5 align-bottom">
                      <span className="block font-display text-[19px] font-semibold tracking-[-0.02em] text-foreground">
                        {plan.name[lang]}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="[&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_tr]:border-b [&_tr]:border-border">
                <tr>
                  <th scope="row" className="font-medium text-foreground">{t.price}</th>
                  {PLANS.map((plan) => (
                    <td key={plan.id}>
                      <span className="font-mono text-[22px] font-medium tracking-[-0.03em] text-foreground">
                        {formatMoney(plan.price, lang)}
                      </span>{" "}
                      <span className="font-mono text-[12px] text-muted-foreground">{terms.perMonth}</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="font-medium text-foreground">{t.audience}</th>
                  {PLANS.map((plan) => (
                    <td key={plan.id} className="text-muted-foreground">{plan.audience[lang]}</td>
                  ))}
                </tr>
                {PLAN_INCLUDED[lang].map((feature) => (
                  <tr key={feature}>
                    <th scope="row" className="font-medium text-foreground">{feature}</th>
                    {PLANS.map((plan) => (
                      <td key={plan.id}>{yes}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="font-medium text-foreground">{t.freeMonth}</th>
                  {PLANS.map((plan) => (
                    <td key={plan.id}>{yes}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row" className="font-medium text-foreground">{t.commitment}</th>
                  {PLANS.map((plan) => (
                    <td key={plan.id} className="text-muted-foreground">{t.commitmentValue}</td>
                  ))}
                </tr>
                <tr className="!border-b-0">
                  <td aria-hidden="true" />
                  {PLANS.map((plan) => (
                    <td key={plan.id}>
                      <Button asChild variant="secondary" size="sm" className="w-full">
                        <a
                          href="#contact"
                          onClick={() => selectOffer({ id: plan.id, name: plan.name[lang], price: plan.price })}
                          aria-label={`${t.choose} ${plan.name[lang]}`}
                        >
                          {t.choose}
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex items-start gap-4 rounded-xl border border-cta-border bg-cta-soft px-6 py-6">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Gift className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[19px] font-bold tracking-[-0.02em] text-foreground">{t.freeTitle}</p>
              <p className="mt-1 text-[15px] text-muted-foreground">{t.freeText}</p>
            </div>
          </div>
        </div>
      </section>

      {faq ? (
        <section className="py-16 md:py-20" aria-labelledby="faq-tarifs">
          <div className="shell">
            <h2 id="faq-tarifs" className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-bold tracking-[-0.03em] text-foreground">
              {t.faqTitle}
            </h2>
            <div className="mt-8">
              <FaqList items={faq.items} />
            </div>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[15px]">
              <a href={pathFor("faq", lang)} className="font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary">
                {t.moreFaq}
              </a>
              <a href={pathFor("services", lang)} className="font-medium text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary">
                {t.services}
              </a>
            </p>
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}
