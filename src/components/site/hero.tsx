import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { CTA2_LABEL, CTA_LABEL } from "@/components/site/header";
import { ReportPreview } from "@/components/site/report-preview";
import { ButtonLink } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="hero" aria-labelledby="titre-hero" className="on-navy relative bg-navy text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(60% 55% at 50% -10%, rgb(75 79 240 / 0.45) 0%, transparent 70%), radial-gradient(35% 35% at 90% 60%, rgb(232 118 58 / 0.10) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: "radial-gradient(rgb(255 255 255 / 0.09) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 0%, transparent 85%)",
          }}
        />
      </div>

      <div className="shell relative pt-14 text-center md:pt-20">
        <p className="eyebrow">L'intelligence au service de votre rentabilité</p>
        <h1
          id="titre-hero"
          className="mx-auto mt-5 max-w-[22ch] font-display text-[clamp(2.2rem,6.4vw,4.2rem)] font-bold leading-[1] tracking-[-0.045em] text-white"
        >
          Le <span className="text-indigo-soft">logiciel intelligent</span> pour piloter votre restaurant et améliorer sa rentabilité.
        </h1>
        <p className="lead mx-auto mt-6 max-w-[40rem] text-white/80">
          DaTable associe intelligence artificielle, analyse de données et expertise métier pour identifier vos opportunités de rentabilité et
          vous accompagner chaque mois dans vos décisions.
        </p>

        <Reveal y={14} delay={0.1}>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="#analyse" className="shadow-lift ring-1 ring-white/20">
              {CTA_LABEL}
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#rendez-vous" variant="ghostOnNavy">
              {CTA2_LABEL}
            </ButtonLink>
          </div>
          <p className="mt-5 text-[15px] text-white/70">
            30 secondes pour demander <span aria-hidden="true">·</span> Analyse découverte gratuite sous 48 h <span aria-hidden="true">·</span> Sans accès à
            votre caisse
          </p>
        </Reveal>

        <div className="relative z-10 mt-14 pb-16 text-left md:pb-20">
          <Reveal y={26} delay={0.2}>
            <ReportPreview />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
