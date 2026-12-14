import { Check, Gift } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PLANS, PREMIER_MOIS_OFFERT, SOCLE } from "@/content/pricing";

function Niveau({ niveau }: { niveau: number }) {
  return (
    <p className="flex flex-col items-start gap-2 text-[13px] text-muted">
      <span className="font-mono uppercase tracking-[0.08em]">Profondeur d'analyse</span>
      <span className="flex gap-1" role="img" aria-label={`Niveau ${niveau} sur 4`}>
        {[1, 2, 3, 4].map((n) => (
          <span key={n} className={`h-2 w-5 rounded-full ${n <= niveau ? "bg-indigo" : "bg-navy/15"}`} />
        ))}
      </span>
    </p>
  );
}

export function Pricing() {
  return (
    <section id="tarifs" aria-labelledby="titre-tarifs" className="bg-paper py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Abonnements</p>
          <h2 id="titre-tarifs" className="h2 mt-3 max-w-[30ch]">
            Le même socle pour tous. La profondeur s'adapte à votre activité.
          </h2>
          <p className="lead mt-4 max-w-[42rem]">
            Chaque établissement bénéficie de l'intelligence DaTable. Ce qui varie d'une formule à l'autre : la profondeur des analyses, selon la
            complexité de vos opérations et le volume d'informations à traiter. Prix hors taxes, par mois et par établissement.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, i) => (
            <li key={plan.id}>
              <Reveal delay={i * 0.07} className="h-full">
                <article className="hover-lift flex h-full flex-col rounded-lg border border-navy/10 bg-cream p-6 shadow-card">
                  <h3 className="text-[1.3rem] font-bold leading-tight tracking-[-0.02em] lg:min-h-[3.2rem]">{plan.nom}</h3>
                  <p className="mt-1 text-[15px] leading-snug text-muted sm:min-h-[4.6rem] lg:min-h-[6rem]">{plan.pour}</p>
                  <p className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-[2.4rem] font-bold leading-none tracking-[-0.04em] tnum">{plan.prix} €</span>
                    <span className="font-mono text-[13px] text-muted">HT / mois</span>
                  </p>
                  {PREMIER_MOIS_OFFERT ? (
                    <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-indigo-pale px-3 py-1 text-[13.5px] font-semibold text-indigo-deep">
                      <Gift className="h-4 w-4" aria-hidden="true" />
                      Premier mois offert
                    </p>
                  ) : null}
                  <p className="mt-5 font-display text-[1.1rem] font-semibold leading-snug tracking-[-0.02em]">{plan.positionnement}</p>
                  <ul className="mt-3 flex flex-1 flex-col gap-2.5">
                    {plan.focus.map((f) => (
                      <li key={f} className="flex gap-2.5 text-[15.5px]">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <hr className="my-5 border-navy/10" />
                  <Niveau niveau={plan.niveau} />
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-8">
          <div className="rounded-lg border border-navy/10 bg-cream p-6 sm:p-8">
            <h3 className="font-display text-[1.3rem] font-bold tracking-[-0.025em]">Inclus dans toutes les formules</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {SOCLE.map((s) => (
                <li key={s} className="flex gap-2.5 text-[15.5px]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
                  <span>{s}</span>
                </li>
              ))}
              {PREMIER_MOIS_OFFERT ? (
                <li className="flex gap-2.5 text-[15.5px]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-indigo" aria-hidden="true" />
                  <span>Premier mois offert</span>
                </li>
              ) : null}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-8">
          <div className="flex flex-col gap-5">
            <p className="max-w-[44rem] text-muted">
              Chaque établissement est unique. Votre abonnement est adapté à votre activité, à la complexité de vos opérations et à vos besoins
              d'accompagnement.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#analyse">Demander mon analyse gratuite</ButtonLink>
              <ButtonLink href="#rendez-vous" variant="secondary">
                Réserver un rendez-vous
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
