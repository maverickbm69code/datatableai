/**
 * Références clients, affichées dans le bandeau « Ils utilisent déjà DaTable » tout en haut de l'accueil.
 * Une entrée ne s'affiche que si `accord_ecrit` est true. Si aucune n'est validée, le bandeau n'apparaît pas.
 * Une entrée anonymisée (`anonyme: true`) ne porte ni nom, ni logo : elle s'affiche comme une pastille de texte.
 */
export type Reference = {
  nom: string;
  /** Chemin d'un logo placé dans /public/references/ (jamais sans accord écrit). */
  logo?: string;
  /** Texte alternatif / libellé de remplacement si pas de logo. */
  texte?: string;
  accord_ecrit: boolean;
  /** Date de l'accord écrit (AAAA-MM-JJ), à renseigner en même temps que `accord_ecrit`. */
  date_accord?: string;
  anonyme?: boolean;
  /** Logo en bandeau horizontal (mot-symbole fin) : affiché en largeur plutôt qu'en hauteur. */
  large?: boolean;
};

export const REFERENCES: Reference[] = [
  // Accord écrit déclaré par le fondateur le 14/12/2026 (date exacte de chaque accord à renseigner dans `date_accord`).
  // Logos récupérés sur les sites publics des restaurants : voir CHANGEMENTS.md.
  { nom: "Le Margaux", logo: "/references/margaux.png", accord_ecrit: true },
  { nom: "Les Coltineurs", logo: "/references/coltineurs.webp", accord_ecrit: true },
  { nom: "Brasserie Pub Saint Germain", logo: "/references/pub-saint-germain.png", accord_ecrit: true, large: true },
];

export const visibleReferences = () => REFERENCES.filter((reference) => reference.accord_ecrit === true);
