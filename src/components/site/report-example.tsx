import { ArrowRight, Check, MapPin, MessageSquareText, Tags, Users, Wine, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { Reveal } from "@/components/motion/reveal";
import { DemoBadge } from "@/components/site/report-preview";
import { AvisVisual, BoissonsVisual, ConcurrenceVisual, EquipeVisual, PrixVisual } from "@/components/site/report-visuals";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Id = "prix" | "concurrence" | "avis" | "equipe" | "boissons";

type Item = {
  id: Id;
  label: string;
  titre: string;
  texte: string;
  points: [string, string, string];
  abonne: boolean;
  Icon: LucideIcon;
  Visual: () => React.JSX.Element;
};

const ITEMS: Item[] = [
  {
    id: "prix",
    label: "Carte et prix",
    titre: "Où vous vendez trop peu cher",
    texte: "Vos prix face à ceux de 10 restaurants de votre quartier.",
    points: ["Votre carte entière comparée à la médiane de vos voisins", "Le potentiel identifié, chiffré en euros par an", "Ce qui est déjà au bon prix est signalé"],
    abonne: false,
    Icon: Tags,
    Visual: PrixVisual,
  },
  {
    id: "concurrence",
    label: "Concurrence du quartier",
    titre: "Où vous vous situez vraiment",
    texte: "Vous voyez ce que paient vos clients à côté, sans enquête à mener.",
    points: ["Votre rang parmi vos voisins", "L'écart avec la médiane du quartier", "Les prix pratiqués à côté de chez vous"],
    abonne: false,
    Icon: MapPin,
    Visual: ConcurrenceVisual,
  },
  {
    id: "avis",
    label: "Avis clients",
    titre: "Ce que disent vos clients",
    texte: "Les thèmes qui reviennent dans les avis publics, comptés honnêtement.",
    points: ["Les thèmes qui reviennent le plus souvent", "Toujours « mentionné dans X avis sur N »", "Aucune citation inventée ou recomposée"],
    abonne: false,
    Icon: MessageSquareText,
    Visual: AvisVisual,
  },
  {
    id: "equipe",
    label: "Ventes et équipe",
    titre: "Qui vend quoi, et comment",
    texte: "Le ticket moyen de chaque collaborateur, comparé à la moyenne de la maison.",
    points: ["Le ticket moyen de chaque collaborateur", "Comparé à la moyenne de la maison", "Les noms sont remplacés par un code"],
    abonne: true,
    Icon: Users,
    Visual: EquipeVisual,
  },
  {
    id: "boissons",
    label: "Boissons",
    titre: "La part des boissons",
    texte: "Vos boissons comparées au quartier.",
    points: ["La part des boissons dans votre chiffre d'affaires", "Les vins au verre", "Les cafés par couvert"],
    abonne: true,
    Icon: Wine,
    Visual: BoissonsVisual,
  },
];

const CONTENU = [
  "Opportunités de rentabilité identifiées",
  "Recommandations opérationnelles",
  "Analyses comparatives",
  "Priorités d'action",
  "Estimations financières",
  "Suivi mensuel",
];

/** Trois états à ne jamais confondre : un potentiel n'est pas un gain. */
const ETATS = [
  {
    titre: "Potentiel identifié",
    texte: "Ce que l'analyse estime possible, par exemple l'écart entre vos prix et ceux de vos voisins. C'est une estimation, pas un gain.",
  },
  {
    titre: "Actions mises en œuvre",
    texte: "Celles que vous décidez lors du rendez-vous mensuel. Les décisions restent les vôtres.",
  },
  {
    titre: "Gains constatés",
    texte: "Seuls les gains effectivement constatés dans vos chiffres sont présentés comme réalisés.",
  },
];

export function ReportExample() {
  const [active, setActive] = useState<Id>("prix");
  const tabs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const onOpen = (event: Event) => {
      const id = (event as CustomEvent<string>).detail as Id;
      if (ITEMS.some((i) => i.id === id)) setActive(id);
    };
    window.addEventListener("datable:exemple", onOpen);
    return () => window.removeEventListener("datable:exemple", onOpen);
  }, []);

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = ITEMS.findIndex((i) => i.id === active);
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % ITEMS.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + ITEMS.length) % ITEMS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = ITEMS.length - 1;
    else return;
    event.preventDefault();
    setActive(ITEMS[next].id);
    tabs.current[ITEMS[next].id]?.focus();
  }

  const item = ITEMS.find((i) => i.id === active)!;
  return (
    <section id="exemple" aria-labelledby="titre-exemple" className="bg-paper py-16 md:py-24">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">Exemple de rapport</p>
          <h2 id="titre-exemple" className="h2 mx-auto mt-3 max-w-[22ch]">
            Des données aux décisions.
          </h2>
          <p className="lead mx-auto mt-4 max-w-[40rem]">
            Voici ce que vous recevez chaque mois, illustré sur un restaurant fictif.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mx-auto mt-8 max-w-[56rem]">
          <ul className="flex flex-wrap justify-center gap-2" aria-label="Contenu de chaque rapport">
            {CONTENU.map((c) => (
              <li key={c} className="rounded-full border border-navy/10 bg-cream px-4 py-2 text-[14.5px]">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="mx-auto mt-10 max-w-[64rem]">
          <ol className="grid gap-4 md:grid-cols-3" aria-label="Trois états à ne pas confondre">
            {ETATS.map((e, i) => (
              <li key={e.titre} className="relative rounded-lg border border-navy/10 bg-cream p-5">
                <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-indigo-deep">Étape {i + 1}</p>
                <p className="mt-1 font-display text-[1.15rem] font-bold tracking-[-0.02em]">{e.titre}</p>
                <p className="mt-2 text-[15px] leading-snug text-muted">{e.texte}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mx-auto mt-12 max-w-[72rem]">
          <div
            role="tablist"
            aria-label="Exemples de rubriques du rapport"
            onKeyDown={onKey}
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 md:justify-center"
          >
            {ITEMS.map((i) => {
              const selected = i.id === active;
              return (
                <button
                  key={i.id}
                  ref={(el) => {
                    tabs.current[i.id] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`onglet-${i.id}`}
                  aria-selected={selected}
                  aria-controls={`panneau-${i.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i.id)}
                  className={cn(
                    "inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full border px-5 text-[15.5px] font-semibold transition-colors duration-200",
                    selected ? "border-navy bg-navy text-white" : "border-navy/15 bg-cream text-navy hover:border-indigo hover:text-indigo-deep",
                  )}
                >
                  <i.Icon className="h-4 w-4" aria-hidden="true" />
                  {i.label}
                </button>
              );
            })}
          </div>

          <div
            key={item.id}
            role="tabpanel"
            id={`panneau-${item.id}`}
            aria-labelledby={`onglet-${item.id}`}
            tabIndex={0}
            className="mt-6 grid items-center gap-8 rounded-xl focus-visible:outline-offset-4 lg:grid-cols-2 lg:gap-12"
          >
            <div className="rounded-xl border border-navy/10 bg-cream p-7 shadow-card sm:p-9">
              <p className="eyebrow">{item.abonne ? "Avec vos rapports de caisse" : "Dès l'analyse gratuite"}</p>
              <h3 className="mt-3 font-display text-[clamp(1.6rem,3.2vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.035em]">{item.titre}</h3>
              <p className="mt-3 text-muted">{item.texte}</p>
              <ul className="mt-6 space-y-2.5">
                {item.points.map((point) => (
                  <li key={point} className="hover-slide flex items-center gap-3 rounded-full border border-navy/10 bg-paper px-4 py-3 text-[16px]">
                    <span className="hover-pop flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              {item.abonne ? (
                <p className="mt-6 text-[15px] text-muted">Disponible avec les rapports exportés de votre caisse, dans le cadre de l'abonnement.</p>
              ) : null}
            </div>

            <div className="rounded-xl bg-indigo-pale p-4 sm:p-7">
              <div className="rounded-lg bg-paper p-5 shadow-card sm:p-6">
                <DemoBadge className="mb-4" />
                <item.Visual />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <ButtonLink href="#analyse">
              Demander mon analyse gratuite
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="#rendez-vous" variant="secondary">
              Réserver un rendez-vous
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
