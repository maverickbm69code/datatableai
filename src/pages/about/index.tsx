import { PageHero } from "@/components/page/page-hero";
import { PageShell } from "@/components/page/page-shell";
import { RichText } from "@/components/page/rich-text";
import { useLang } from "@/lib/i18n";

const COPY = {
  fr: {
    eyebrow: "À propos",
    title: "À propos de DaTable",
    intro:
      "DaTable est un service de pilotage de la rentabilité pour les restaurants : il analyse vos données de caisse et votre concurrence, puis vous dit quoi faire pour gagner plus, avec une IA et un accompagnement humain.",
    storyTitle: "L'histoire de DaTable",
    story: [
      "DaTable est né sur le terrain, en salle et en cuisine, pas dans un bureau. Son fondateur dirige un restaurant à Paris et vit au quotidien ce que vivent les restaurateurs : des journées pleines, des marges sous pression et des données de caisse que personne n'a le temps de lire.",
      "[À COMPLÉTER : date de création, déclic à l'origine du projet, étapes clés]",
    ],
    missionTitle: "Notre mission",
    mission: "« Donner à chaque restaurant indépendant l'analyse dont disposent les grands groupes. »",
    missionBody:
      "Concrètement : lire toute votre data, vous dire chaque jour quoi faire, et venir chaque mois en parler avec vous, chez vous. L'IA fait le travail d'analyse, l'humain vous aide à décider.",
    founderTitle: "Le fondateur",
    founderName: "Maverick Bouillot",
    founderRole: "Fondateur de DaTable, directeur de restaurant à Paris",
    founderBio:
      "Maverick Bouillot est directeur de restaurant à Paris, avec [À COMPLÉTER : nombre] années d'expérience terrain en restauration haut de gamme. Il a créé DaTable avec une conviction : chaque restaurant indépendant doit pouvoir disposer de l'analyse dont disposent les grands groupes.",
    founderMore: "[À COMPLÉTER : parcours détaillé, établissements, formation, lien LinkedIn]",
    valuesTitle: "Ce qui guide DaTable",
    values: [
      "**Du concret** : chaque analyse débouche sur une action, chiffrée en euros.",
      "**De la régularité** : un message chaque jour, un rapport chaque mois, une visite sur place.",
      "**De la confidentialité** : accord signé avant tout export, données jamais revendues, comparaisons anonymes. Voir notre [politique de confidentialité](/politique-de-confidentialite).",
      "**Un prix clair** : une formule par type d'établissement, premier mois offert. Voir les [tarifs](/tarifs).",
    ],
  },
  en: {
    eyebrow: "About",
    title: "About DaTable",
    intro:
      "DaTable is a profitability copilot for restaurants: it analyzes your POS data and local competition, then tells you what to do to earn more, combining AI with hands-on human support.",
    storyTitle: "Our story",
    story: [
      "DaTable was born on the floor and in the kitchen, not in an office. Its founder runs a restaurant in Paris and lives what every operator lives: packed days, margins under pressure, and POS reports nobody has time to read.",
      "[À COMPLÉTER : founding date, what sparked the project, key milestones, US launch plans]",
    ],
    missionTitle: "Our mission",
    mission: "“Give every independent restaurant the same kind of analytics the big restaurant groups already have.”",
    missionBody:
      "In practice: read all your data, tell you every day what to do, and come by every month to talk it through at your place. AI does the analysis; people help you decide.",
    founderTitle: "The founder",
    founderName: "Maverick Bouillot",
    founderRole: "Founder of DaTable, restaurant general manager in Paris",
    founderBio:
      "Maverick Bouillot is a restaurant general manager in Paris with [À COMPLÉTER : number] years of hands-on experience in fine dining. He started DaTable with one conviction: every independent restaurant deserves the kind of analytics the big restaurant groups already have.",
    founderMore: "[À COMPLÉTER : detailed background, restaurants, education, LinkedIn link]",
    valuesTitle: "What drives DaTable",
    values: [
      "**Concrete**: every analysis ends with an action and a dollar value.",
      "**Consistent**: a message every day, a report every month, an on-site visit.",
      "**Confidential**: NDA signed first, data never sold, anonymous benchmarks. See our [privacy policy](/en/privacy-policy).",
      "**Clear pricing**: one plan per type of venue, first month free. See [pricing](/en/pricing).",
    ],
  },
};

export default function AboutPage() {
  const t = COPY[useLang()];
  return (
    <PageShell>
      <PageHero eyebrow={t.eyebrow} title={t.title} intro={<p>{t.intro}</p>} />

      <div className="shell py-12">
        <div className="prose-dt">
          <h2>{t.storyTitle}</h2>
          {t.story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <h2>{t.missionTitle}</h2>
          <blockquote className="border-l-2 border-primary pl-5 font-display text-[clamp(1.25rem,2.4vw,1.6rem)] font-bold leading-[1.2] tracking-[-0.03em] text-foreground">
            {t.mission}
          </blockquote>
          <p>{t.missionBody}</p>
        </div>

        <section className="mt-14 max-w-[46rem]" aria-labelledby="fondateur">
          <h2 id="fondateur" className="font-display text-[clamp(1.5rem,2.8vw,2rem)] font-bold tracking-[-0.03em] text-foreground">
            {t.founderTitle}
          </h2>
          <div className="card-surface mt-6 flex gap-5 p-6 md:p-7">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary font-display text-[17px] font-bold tracking-[-0.02em] text-primary-foreground"
              aria-hidden="true"
            >
              MB
            </span>
            <div>
              <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-foreground">{t.founderName}</h3>
              <p className="mt-1 font-mono text-[11.5px] uppercase tracking-[0.12em] text-primary">{t.founderRole}</p>
              <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground">{t.founderBio}</p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-muted-foreground">{t.founderMore}</p>
            </div>
          </div>
        </section>

        <div className="prose-dt mt-14">
          <h2>{t.valuesTitle}</h2>
          <ul>
            {t.values.map((value) => (
              <li key={value}>
                <RichText text={value} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
