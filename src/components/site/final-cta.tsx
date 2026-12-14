import { Reveal } from "@/components/motion/reveal";
import { LeadForm } from "@/components/site/lead-form";

export function FinalCta() {
  return (
    <section id="analyse" aria-labelledby="titre-analyse" className="on-navy relative overflow-hidden bg-navy py-16 text-white md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "radial-gradient(50% 60% at 15% 0%, rgb(75 79 240 / 0.35) 0%, transparent 70%)" }}
      />
      <div className="shell relative grid items-center gap-10 lg:grid-cols-[1fr_28rem] lg:gap-16">
        <Reveal>
          <p className="eyebrow">Analyse découverte gratuite</p>
          <h2 id="titre-analyse" className="h2 mt-3 max-w-[18ch] !text-white">
            Révélez le potentiel de votre établissement.
          </h2>
          <p className="mt-5 max-w-[34rem] text-[1.1rem] text-white/80">
            Pour commencer : votre carte face à 10 restaurants de votre quartier, avec le potentiel identifié chiffré en euros. Résultat sous 48 h, sans accès à votre caisse.
          </p>
          <p className="mt-6 text-[1.05rem] text-white/80">
            Vous préférez en parler ?{" "}
            <a href="#rendez-vous" className="font-semibold text-white underline underline-offset-4 hover:text-indigo-soft">
              Réserver un rendez-vous
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <LeadForm />
        </Reveal>
      </div>
    </section>
  );
}
