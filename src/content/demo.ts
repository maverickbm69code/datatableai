/**
 * Données FICTIVES de la démonstration (restaurant « Maison Albertine », inventé).
 * Aucun nom, prix ni chiffre ne correspond à un établissement réel. Les totaux sont calculés,
 * donc toujours cohérents avec les lignes affichées.
 */
export type PriceRow = {
  plat: string;
  votre: number; // votre prix TTC (€)
  mediane: number; // médiane des 10 voisins (€)
  ventes: number; // plats vendus par mois (fictif)
};

export const PRIX: PriceRow[] = [
  { plat: "Tartare de bœuf", votre: 19, mediane: 22, ventes: 140 },
  { plat: "Cordon bleu", votre: 21, mediane: 24, ventes: 96 },
  { plat: "Crème brûlée", votre: 8, mediane: 9.5, ventes: 210 },
  { plat: "Café gourmand", votre: 9, mediane: 11, ventes: 120 },
  { plat: "Entrecôte, frites", votre: 27, mediane: 26, ventes: 110 },
];

export const ecart = (row: PriceRow) => Math.max(0, row.mediane - row.votre);
/** Potentiel annuel identifié (pas un gain réalisé) d'une ligne, si le prix rejoignait la médiane (illustration, volumes constants). */
export const manqueAnnuel = (row: PriceRow) => Math.round(ecart(row) * row.ventes * 12);
export const TOTAL_MANQUE = PRIX.reduce((sum, row) => sum + manqueAnnuel(row), 0);

/** Prix du « Tartare de bœuf » chez 10 voisins anonymes (fictif). */
export const VOISINS_TARTARE = [18, 19.5, 20, 21, 21.5, 22.5, 23, 23.5, 24, 25];
export const TARTARE_VOTRE = 19;

/** Thèmes d'avis (fictifs) : « mentionné dans X avis sur N ». */
export const AVIS_N = 120;
export const AVIS_THEMES = [
  { theme: "Cuisine généreuse", signe: "pos" as const, n: 54 },
  { theme: "Accueil chaleureux", signe: "pos" as const, n: 41 },
  { theme: "Attente le vendredi soir", signe: "neg" as const, n: 22 },
  { theme: "Bruit en salle comble", signe: "neg" as const, n: 13 },
];

/** Ventes par collaborateur : codes, jamais de noms. Ticket moyen en € HT (fictif). */
export const EQUIPE = [
  { code: "S1", ticket: 54, couverts: 410 },
  { code: "S2", ticket: 49, couverts: 380 },
  { code: "S3", ticket: 47, couverts: 355 },
  { code: "S4", ticket: 43, couverts: 330 },
  { code: "S5", ticket: 38, couverts: 270 },
];
export const TICKET_MOYEN_MAISON = Math.round(
  EQUIPE.reduce((s, e) => s + e.ticket * e.couverts, 0) / EQUIPE.reduce((s, e) => s + e.couverts, 0),
);

/** Boissons : part dans le chiffre d'affaires, vous contre la moyenne du quartier (fictif). */
export const BOISSONS = [
  { label: "Part des boissons", vous: 27, quartier: 34, unite: "%" },
  { label: "Vins au verre / couvert", vous: 0.6, quartier: 0.9, unite: "" },
  { label: "Cafés / couvert", vous: 0.12, quartier: 0.2, unite: "" },
];
