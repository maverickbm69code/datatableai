/**
 * Abonnements : quatre tarifs HT par mois et par établissement, tels que décidés par le fondateur (14/12/2026).
 * Chaque formule bénéficie du même socle ; ce qui change, c'est la profondeur des analyses, selon la complexité de l'activité.
 * La différenciation et le contenu du socle restent soumis à sa validation commerciale finale (VALIDATION-FINALE.md).
 * Aucune condition d'engagement n'est affichée : elle n'est pas validée.
 */
export type Plan = {
  id: string;
  nom: string;
  pour: string;
  prix: number;
  /** Une phrase de positionnement. */
  positionnement: string;
  /** Ce que la formule approfondit, en tenant compte de la complexité de l'établissement. */
  focus: string[];
  /** Niveau de profondeur d'analyse, de 1 à 4 (repère visuel de comparaison). */
  niveau: 1 | 2 | 3 | 4;
};

export const PLANS: Plan[] = [
  {
    id: "coffee-shop",
    nom: "Coffee Shop",
    pour: "Cafés, coffee shops, salons de thé et petites structures de restauration.",
    prix: 199,
    positionnement: "L'essentiel de votre rentabilité.",
    focus: ["Cartes courtes", "Boissons et restauration légère", "Achats", "Optimisation des marges"],
    niveau: 1,
  },
  {
    id: "restaurant",
    nom: "Restaurant",
    pour: "Restaurants indépendants et traditionnels.",
    prix: 299,
    positionnement: "Le pilotage complet de votre établissement.",
    focus: ["Carte et ventes en profondeur", "Équipes", "Fournisseurs", "Positionnement concurrentiel"],
    niveau: 2,
  },
  {
    id: "brasserie",
    nom: "Brasserie",
    pour: "Établissements à fort volume d'activité et à la complexité opérationnelle plus importante.",
    prix: 449,
    positionnement: "La performance opérationnelle.",
    focus: ["Analyse par service", "Volumes de ventes", "Boissons", "Achats et performances commerciales"],
    niveau: 3,
  },
  {
    id: "gastronomique",
    nom: "Gastronomique & Étoilé",
    pour: "Restaurants gastronomiques et établissements haut de gamme.",
    prix: 699,
    positionnement: "L'accompagnement stratégique sur mesure.",
    focus: ["Menus complexes", "Produits d'exception", "Fournisseurs spécialisés", "Positionnement haut de gamme"],
    niveau: 4,
  },
];

/** Socle commun à toutes les formules. À valider prestation par prestation avant publication. */
export const SOCLE: string[] = [
  "Copilote DaTable 360",
  "Rapport d'analyse personnalisé chaque mois",
  "Analyse concurrentielle",
  "Analyse de la carte et du positionnement tarifaire",
  "Analyse des ventes et des marges",
  "Analyse des boissons",
  "Analyse des fournisseurs et des factures",
  "Recommandations opérationnelles personnalisées",
  "Rendez-vous mensuel sur place",
  "Suivi des recommandations",
];

/** Confirmé par le fondateur. L'articulation avec l'analyse découverte gratuite reste à valider. */
export const PREMIER_MOIS_OFFERT = true;
