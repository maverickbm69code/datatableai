import { m, useReducedMotion } from "framer-motion";

import { AVIS_N, AVIS_THEMES, BOISSONS, EQUIPE, PRIX, TARTARE_VOTRE, TICKET_MOYEN_MAISON, VOISINS_TARTARE, ecart, manqueAnnuel } from "@/content/demo";
import { decimal, decimal2, euros, prix } from "@/lib/format";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Barre qui se remplit à l'apparition ; fixe si l'utilisateur préfère moins d'animations. */
function Bar({ pct, className, delay = 0 }: { pct: number; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  const width = `${Math.max(0, Math.min(100, pct))}%`;
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-navy/[0.07]">
      <m.div
        className={cn("h-full rounded-full", className)}
        initial={reduced ? false : { width: 0 }}
        animate={{ width }}
        transition={{ duration: 0.7, delay, ease: EASE_OUT }}
      />
    </div>
  );
}

export function PrixVisual() {
  const max = Math.max(...PRIX.map((r) => r.mediane)) * 1.05;
  return (
    <ul className="space-y-5" aria-label="Vos prix face à la médiane des voisins">
      {PRIX.map((row, i) => (
        <li key={row.plat}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-semibold">{row.plat}</span>
            {ecart(row) > 0 ? (
              <span className="font-mono text-[14px] font-medium text-indigo-deep">+ {euros(manqueAnnuel(row))} / an</span>
            ) : (
              <span className="font-mono text-[14px] text-muted">Au bon prix</span>
            )}
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="flex items-center gap-3">
              <span className="w-[4.5rem] shrink-0 text-[13px] text-muted">Vous</span>
              <Bar pct={(row.votre / max) * 100} className="bg-indigo" delay={i * 0.08} />
              <span className="w-14 shrink-0 text-right font-mono text-[13px]">{prix(row.votre)}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-[4.5rem] shrink-0 text-[13px] text-muted">Médiane</span>
              <Bar pct={(row.mediane / max) * 100} className="bg-navy/35" delay={i * 0.08 + 0.05} />
              <span className="w-14 shrink-0 text-right font-mono text-[13px]">{prix(row.mediane)}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ConcurrenceVisual() {
  const reduced = useReducedMotion();
  const min = 17;
  const max = 26;
  const pos = (v: number) => `${((v - min) / (max - min)) * 100}%`;
  const sorted = [...VOISINS_TARTARE].sort((a, b) => a - b);
  const median = (sorted[4] + sorted[5]) / 2;
  const rang = sorted.filter((v) => v < TARTARE_VOTRE).length + 1;
  return (
    <div>
      <p className="font-semibold">Tartare de bœuf, 10 restaurants voisins</p>
      <div className="relative mt-14 h-20" role="img" aria-label={`Vous êtes à ${prix(TARTARE_VOTRE)}, la médiane des voisins est à ${prix(median)}. Vous êtes le numéro ${rang} le moins cher sur 11.`}>
        <div className="absolute inset-x-0 top-10 h-px bg-navy/25" />
        {sorted.map((v, i) => (
          <m.span
            key={`${v}-${i}`}
            className="absolute top-10 block h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-navy/45"
            style={{ left: pos(v) }}
            initial={reduced ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
          />
        ))}
        <div className="absolute top-3 h-14 w-px bg-navy/50" style={{ left: pos(median) }}>
          <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[12px] text-muted">médiane {prix(median)}</span>
        </div>
        <m.span
          className="absolute top-10 block h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-paper bg-indigo shadow-card"
          style={{ left: pos(TARTARE_VOTRE) }}
          initial={reduced ? false : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.7, type: "spring", stiffness: 300, damping: 18 }}
        />
        <span
          className="absolute top-[3.6rem] -translate-x-1/2 whitespace-nowrap font-mono text-[13px] font-medium text-indigo-deep"
          style={{ left: pos(TARTARE_VOTRE) }}
        >
          Vous {prix(TARTARE_VOTRE)}
        </span>
      </div>
      <div className="mt-2 flex justify-between font-mono text-[12px] text-muted">
        <span>{prix(min)}</span>
        <span>{prix(max)}</span>
      </div>
      <p className="mt-5 rounded-md bg-indigo-pale px-4 py-3 text-[15px]">
        Vous êtes le <strong>{rang}<sup>e</sup> moins cher</strong> sur 11 pour ce plat, à {prix(median - TARTARE_VOTRE)} sous la médiane.
      </p>
    </div>
  );
}

export function AvisVisual() {
  return (
    <div>
      <p className="font-semibold">Ce qui revient dans les avis publics</p>
      <ul className="mt-5 space-y-5">
        {AVIS_THEMES.map((t, i) => (
          <li key={t.theme}>
            <div className="flex items-baseline justify-between gap-3">
              <span>{t.theme}</span>
              <span className="font-mono text-[13px] text-muted">
                {t.n} avis sur {AVIS_N}
              </span>
            </div>
            <div className="mt-1.5">
              <Bar pct={(t.n / AVIS_N) * 100} className={t.signe === "pos" ? "bg-indigo" : "bg-orange"} delay={i * 0.08} />
            </div>
            <p className="mt-1 text-[13px] text-muted">{t.signe === "pos" ? "Point fort" : "Point à travailler"}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function EquipeVisual() {
  const max = 60;
  return (
    <div>
      <p className="font-semibold">Ticket moyen par collaborateur (€ HT)</p>
      <div className="relative mt-5">
        <ul className="space-y-3.5">
          {EQUIPE.map((e, i) => (
            <li key={e.code} className="flex items-center gap-3">
              <span className="w-8 shrink-0 font-mono text-[14px] font-medium">{e.code}</span>
              <Bar pct={(e.ticket / max) * 100} className={e.ticket >= TICKET_MOYEN_MAISON ? "bg-indigo" : "bg-navy/40"} delay={i * 0.07} />
              <span className="w-12 shrink-0 text-right font-mono text-[14px]">{euros(e.ticket)}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-5 rounded-md bg-indigo-pale px-4 py-3 text-[15px]">
        Moyenne de la maison : <strong>{euros(TICKET_MOYEN_MAISON)}</strong>. Les noms sont remplacés par un code.
      </p>
    </div>
  );
}

export function BoissonsVisual() {
  return (
    <div>
      <p className="font-semibold">Vos boissons face à la moyenne du quartier</p>
      <ul className="mt-5 space-y-6">
        {BOISSONS.map((b, i) => {
          const top = Math.max(b.vous, b.quartier) * 1.1;
          const fmt = (v: number) => (b.unite === "%" ? `${v} %` : decimal2(v).replace(",00", ""));
          return (
            <li key={b.label}>
              <p>{b.label}</p>
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center gap-3">
                  <span className="w-[4.5rem] shrink-0 text-[13px] text-muted">Vous</span>
                  <Bar pct={(b.vous / top) * 100} className="bg-indigo" delay={i * 0.08} />
                  <span className="w-14 shrink-0 text-right font-mono text-[13px]">{fmt(b.vous)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-[4.5rem] shrink-0 text-[13px] text-muted">Quartier</span>
                  <Bar pct={(b.quartier / top) * 100} className="bg-navy/35" delay={i * 0.08 + 0.05} />
                  <span className="w-14 shrink-0 text-right font-mono text-[13px]">{fmt(b.quartier)}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="sr-only">{decimal(0)}</p>
    </div>
  );
}
