import { m, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

import { CountUp } from "@/components/motion/count-up";
import { DEMO_LABEL } from "@/content/site";
import { PRIX, TOTAL_MANQUE, ecart, manqueAnnuel } from "@/content/demo";
import { EASE_OUT } from "@/lib/motion";
import { euros, prix } from "@/lib/format";

export function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-indigo/30 bg-indigo-pale px-3 py-1 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-indigo-deep ${className}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-indigo" />
      {DEMO_LABEL}
    </span>
  );
}

/** Aperçu animé du rapport : un ticket de caisse, données fictives, toujours étiquetées. */
export function ReportPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  const rows = PRIX.filter((row) => ecart(row) > 0);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[420px]">
      <figure
        aria-label="Aperçu d'un rapport DaTable. Démonstration, données fictives."
        className="ticket px-6 pb-10 pt-6 font-mono text-[13.5px] sm:px-7"
      >
        <DemoBadge className="mb-4" />
        <figcaption className="border-b border-dashed border-navy/25 pb-3">
          <p className="text-[12px] uppercase tracking-[0.12em] text-muted">Extrait du rapport · carte face à 10 voisins</p>
          <p className="mt-1 font-display text-[18px] font-bold tracking-[-0.02em]">Maison Albertine</p>
        </figcaption>

        <ul className="divide-y divide-dashed divide-navy/20" aria-label="Plats vendus trop peu cher">
          {rows.map((row, index) => (
            <m.li
              key={row.plat}
              className="flex items-baseline justify-between gap-3 py-3"
              initial={reduced ? false : { opacity: 0, x: -10 }}
              animate={inView || reduced ? { opacity: 1, x: 0 } : undefined}
              transition={{ duration: 0.45, delay: 0.25 + index * 0.18, ease: EASE_OUT }}
            >
              <span className="min-w-0">
                <span className="block truncate font-sans text-[15px] font-semibold">{row.plat}</span>
                <span className="block text-[12px] text-muted">
                  {prix(row.votre)} chez vous · {prix(row.mediane)} médiane
                </span>
              </span>
              <span className="shrink-0 font-medium text-indigo-deep">+ {euros(manqueAnnuel(row))}</span>
            </m.li>
          ))}
        </ul>

        <div className="mt-2 flex items-baseline justify-between gap-3 border-t-2 border-navy pt-4">
          <span className="text-[12px] uppercase tracking-[0.12em]">Potentiel identifié / an</span>
          <span className="font-display text-[28px] font-bold leading-none tracking-[-0.03em] text-indigo-deep">
            <CountUp value={TOTAL_MANQUE} active={inView} delay={0.9} duration={1.2} format={euros} />
          </span>
        </div>
        <p className="mt-4 text-[11.5px] leading-snug text-muted">
          Exemple inventé : restaurant, prix et volumes fictifs. Si les prix rejoignaient la médiane des voisins, à ventes constantes.
        </p>
      </figure>
    </div>
  );
}
