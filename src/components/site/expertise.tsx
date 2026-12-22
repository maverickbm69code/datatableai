import { CalendarCheck, Cpu, HandHelping } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";

/** Dimension humaine : sobre, sans photographie. Texte fourni par le fondateur. */
export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="titre-expertise" className="py-16 md:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Expertise métier et accompagnement</p>
          <h2 id="titre-expertise" className="h2 mt-3 max-w-[20ch]">
            Pensé par un restaurateur. Conçu pour les restaurateurs.
          </h2>
          <div className="mt-6 max-w-[38rem] space-y-4 text-[1.05rem] leading-relaxed text-navy/85">
            <p>
              DaTable est né d'une conviction : les restaurateurs indépendants doivent pouvoir disposer des mêmes outils d'analyse et d'aide à la
              décision que les grandes entreprises.
            </p>
            <p>
              Notre connaissance du terrain, associée à la puissance de l'intelligence artificielle, nous permet de transformer les données de
              votre établissement en recommandations concrètes.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="space-y-4">
            <li className="hover-lift flex gap-4 rounded-lg border border-navy/10 bg-paper p-5 shadow-card">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-navy text-white">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </span>
              <p>
                <strong className="block">La technologie identifie les opportunités.</strong>
                <span className="text-muted">Elle croise vos données et fait remonter ce qui mérite votre attention.</span>
              </p>
            </li>
            <li className="hover-lift flex gap-4 rounded-lg border border-navy/10 bg-paper p-5 shadow-card">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-navy text-white">
                <HandHelping className="h-5 w-5" aria-hidden="true" />
              </span>
              <p>
                <strong className="block">L'expertise métier les transforme en actions.</strong>
                <span className="text-muted">Une recommandation n'a de valeur que si elle tient en salle, en cuisine et dans vos comptes.</span>
              </p>
            </li>
            <li className="hover-lift flex gap-4 rounded-lg border border-indigo/25 bg-indigo-pale p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-indigo text-white">
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <p>
                <strong className="block">Un rendez-vous mensuel sur place.</strong>
                <span className="text-navy/80">
                  DaTable n'est pas une plateforme qui vous laisse seul face à vos chiffres : l'accompagnement humain fait partie du service.
                </span>
              </p>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
