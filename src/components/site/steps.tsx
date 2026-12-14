import { m, useReducedMotion } from "framer-motion";

import { Reveal } from "@/components/motion/reveal";
import { CAISSES_COMPRISES } from "@/content/site";
import { EASE_OUT, REVEAL_VIEWPORT } from "@/lib/motion";

/** Parcours en deux temps : l'analyse découverte gratuite (1 à 3), puis l'abonnement (4 et 5). Ne pas les confondre. */
const STEPS = [
  {
    n: "1",
    titre: "Votre demande",
    texte: "Vous laissez votre e-mail, le nom de votre restaurant et votre ville.",
    duree: "30 secondes",
  },
  {
    n: "2",
    titre: "Première analyse",
    texte: "Nous comparons votre carte publique à 10 restaurants de votre quartier. Aucun accès à votre caisse.",
    duree: "Résultat sous 48 h",
  },
  {
    n: "3",
    titre: "Rendez-vous",
    texte: "Nous vous présentons ensemble les premières opportunités identifiées.",
    duree: "20 minutes",
  },
  {
    n: "4",
    titre: "Premier mois offert",
    texte: "Si vous souhaitez continuer, vous testez le rapport mensuel et la visite sur votre établissement.",
    duree: "Premier mois d'abonnement offert",
  },
  {
    n: "5",
    titre: "Votre abonnement",
    texte: "Vous choisissez ensuite, ou non, la formule adaptée à votre établissement.",
    duree: "Un rapport et une visite par mois",
  },
];

export function Steps() {
  const reduced = useReducedMotion();
  return (
    <section id="methode" aria-labelledby="titre-methode" className="bg-paper py-16 md:py-24">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Notre méthode</p>
          <h2 id="titre-methode" className="h2 mt-3 max-w-[22ch]">
            De la première analyse à l'accompagnement mensuel.
          </h2>
          <p className="lead mt-4 max-w-[40rem]">
            L'analyse découverte est gratuite et vous n'avez rien à installer. Le premier mois d'abonnement, lui, est offert si vous décidez de
            continuer.
          </p>
        </Reveal>

        <div className="relative mt-12">
          <m.div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[27px] hidden h-0.5 origin-left bg-indigo/30 lg:block"
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 1.1, ease: EASE_OUT }}
          />
          <ol className="relative grid gap-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, i) => (
              <li key={step.n}>
                <Reveal delay={i * 0.1}>
                  <span
                    className={`hub-logo flex h-14 w-14 items-center justify-center rounded-full font-display text-[24px] font-bold shadow-card ${
                      i < 3 ? "bg-indigo text-white" : "bg-navy text-white"
                    }`}
                  >
                    {step.n}
                  </span>
                  <h3 className="mt-5 text-[1.2rem] font-bold leading-snug tracking-[-0.025em]">{step.titre}</h3>
                  <p className="mt-2 text-[15.5px] leading-snug text-muted">{step.texte}</p>
                  <p className="mt-3 inline-block rounded-md bg-indigo-pale px-3 py-1.5 font-mono text-[12.5px] text-indigo-deep">{step.duree}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        {CAISSES_COMPRISES.length > 0 ? (
          <p className="mt-10 text-[15px] text-muted">Rapports de caisse compris : {CAISSES_COMPRISES.join(", ")}.</p>
        ) : null}
      </div>
    </section>
  );
}
