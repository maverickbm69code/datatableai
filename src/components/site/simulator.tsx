import { useRef, type CSSProperties } from "react";
import { useInView } from "framer-motion";
import { useState } from "react";

import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { decimal, euros, prix } from "@/lib/format";

/** Hypothèses affichées : ce sont elles, et rien d'autre, qui produisent le résultat. */
const SEMAINES = 48; // semaines d'ouverture par an
const PART_CONCERNEE = 0.3; // part des couverts qui commandent un plat dont le prix est en dessous du marché

type SliderProps = {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
  hint?: string;
};

function Slider({ id, label, value, min, max, step, display, onChange, hint }: SliderProps) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-[18px] font-medium text-indigo-deep tnum">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="range mt-1"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--fill": `${fill}%` } as CSSProperties}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={display}
      />
      {hint ? <p className="text-[13.5px] text-muted">{hint}</p> : null}
    </div>
  );
}

export function Simulator() {
  const [couverts, setCouverts] = useState(400);
  const [plat, setPlat] = useState(22);
  const [ecartEuros, setEcart] = useState(1.5);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  // L'écart ne peut pas dépasser 30 % du prix du plat : au-delà, ce n'est plus un écart de marché plausible.
  const ecartMax = Math.round(plat * 0.3 * 10) / 10;
  const ecartEffectif = Math.min(ecartEuros, ecartMax);
  const ecartPct = (ecartEffectif / plat) * 100;
  const annuel = couverts * SEMAINES * PART_CONCERNEE * ecartEffectif;

  return (
    <section id="simulateur" aria-labelledby="titre-simu" className="bg-indigo-pale/60 py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Simulateur</p>
          <h2 id="titre-simu" className="h2 mt-3 max-w-[24ch]">
            Quel potentiel sur vos prix ?
          </h2>
          <p className="lead mt-4 max-w-[40rem]">
            Un seul des leviers que nous regardons : vos prix. Une illustration à partir de vos propres chiffres, pas une promesse de gain. Déplacez les curseurs.
          </p>
        </Reveal>

        <div ref={ref} className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="card space-y-7 p-6 sm:p-8">
            <Slider
              id="sim-couverts"
              label="Couverts par semaine"
              value={couverts}
              min={50}
              max={1500}
              step={10}
              display={`${couverts}`}
              onChange={setCouverts}
            />
            <Slider
              id="sim-plat"
              label="Prix moyen d'un plat"
              value={plat}
              min={8}
              max={60}
              step={1}
              display={prix(plat)}
              onChange={setPlat}
            />
            <Slider
              id="sim-ecart"
              label="Écart de prix constaté avec vos voisins"
              value={ecartEuros}
              min={0}
              max={6}
              step={0.1}
              display={`${decimal(ecartEuros)} €`}
              onChange={setEcart}
              hint={
                ecartEuros > ecartMax
                  ? `Plafonné à ${prix(ecartMax)} (30 % du prix du plat) pour rester plausible.`
                  : `Soit ${decimal(ecartPct)} % du prix d'un plat.`
              }
            />
          </div>

          <div className="on-navy flex flex-col justify-between rounded-lg bg-navy p-6 text-white shadow-lift sm:p-8">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-indigo-soft">Potentiel estimé</p>
              <p className="mt-3 font-display text-[clamp(2.6rem,7vw,3.6rem)] font-bold leading-none tracking-[-0.04em]">
                <CountUp value={annuel} active={inView} format={euros} className="text-white" />
                <span className="ml-2 font-sans text-[18px] font-medium tracking-normal text-white/80">par an</span>
              </p>
              <p className="mt-3 text-[16px] text-white/80" aria-live="polite">
                soit environ <strong className="text-white">{euros(annuel / 12)}</strong> par mois.
              </p>
            </div>
            <div className="mt-8 border-t border-white/15 pt-5 text-[14.5px] text-white/80">
              <p className="font-semibold text-white">Hypothèses</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>{SEMAINES} semaines d'ouverture par an.</li>
                <li>{Math.round(PART_CONCERNEE * 100)} % de vos couverts commandent un plat vendu sous le prix du marché.</li>
                <li>Vos prix rejoignent la médiane de vos voisins, avec un volume de ventes inchangé.</li>
                <li>Montant calculé sur les prix de carte (TTC), avant déduction de la TVA et du coût matière.</li>
              </ul>
              <p className="mt-3">Votre analyse gratuite remplace l'écart supposé par vos prix réels face à vos voisins.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
