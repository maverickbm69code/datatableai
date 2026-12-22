/**
 * Écosystème de fonctionnalités. Un module n'est affiché que si `disponible` est true.
 * `disponible: true` = déclaré disponible par le fondateur (14/12/2026, voir VALIDATION-FINALE.md) ;
 * `false` = non confirmé, donc masqué. Une seule ligne à changer pour l'afficher.
 */
export type Famille = "offre" | "equipe" | "marche" | "achats";

export type Module = {
  id: string;
  nom: string;
  texte: string;
  famille: Famille;
  disponible: boolean;
  /** Onglet de l'exemple de rapport qui illustre ce module, s'il existe. */
  exemple?: "prix" | "concurrence" | "avis" | "equipe" | "boissons";
};

export const FAMILLES: { id: Famille; titre: string; accroche: string }[] = [
  { id: "offre", titre: "Votre offre", accroche: "Ce que vous vendez, à quel prix, avec quelle marge." },
  { id: "equipe", titre: "Votre équipe", accroche: "Comment le service transforme la carte en chiffre d'affaires." },
  { id: "marche", titre: "Votre marché", accroche: "Vos voisins et vos clients, vus de l'extérieur." },
  { id: "achats", titre: "Vos achats", accroche: "Ce que vous payez, et si vous le payez au bon prix." },
];

export const MODULES: Module[] = [
  {
    id: "menu",
    nom: "Menu Intelligence",
    texte: "Analyse de la carte, des prix, des performances commerciales et des opportunités d'optimisation.",
    famille: "offre",
    disponible: true,
    exemple: "prix",
  },
  {
    id: "sales",
    nom: "Sales Intelligence",
    texte: "Analyse des ventes, des produits, des services et des performances commerciales.",
    famille: "offre",
    disponible: true,
  },
  {
    id: "beverage",
    nom: "Beverage Intelligence",
    texte: "Optimisation des marges au verre et à la bouteille.",
    famille: "offre",
    disponible: true,
    exemple: "boissons",
  },
  {
    id: "team",
    nom: "Team Intelligence",
    texte:
      "Analyse des performances commerciales des équipes et identification des pistes d'amélioration, dans le respect des règles applicables aux données des salariés.",
    famille: "equipe",
    disponible: true,
    exemple: "equipe",
  },
  {
    id: "competitive",
    nom: "Competitive Intelligence",
    texte: "Analyse de la concurrence, des établissements voisins et du positionnement tarifaire.",
    famille: "marche",
    disponible: true,
    exemple: "concurrence",
  },
  {
    id: "customer",
    nom: "Customer Intelligence",
    texte: "Analyse des avis clients et identification des axes d'amélioration.",
    famille: "marche",
    disponible: true,
    exemple: "avis",
  },
  {
    id: "cost",
    nom: "Food & Beverage Cost",
    texte: "Analyse des coûts matières et identification des leviers de rentabilité.",
    famille: "achats",
    disponible: true,
  },
  {
    id: "pricewatch",
    nom: "Price Watch",
    texte: "Détection des augmentations tarifaires sur les factures fournisseurs.",
    famille: "achats",
    disponible: true,
  },
  {
    id: "invoice",
    nom: "Invoice Intelligence",
    texte: "Identification des anomalies de facturation et des écarts de prix.",
    famille: "achats",
    disponible: true,
  },
  {
    // Non déclaré disponible : masqué. Passer `disponible` à true une fois confirmé.
    id: "benchmark",
    nom: "Supplier Benchmark",
    texte: "Comparaison des fournisseurs actuels avec les alternatives pertinentes du marché.",
    famille: "achats",
    disponible: false,
  },
  {
    // Non déclaré disponible : masqué. Passer `disponible` à true une fois confirmé.
    id: "sourcing",
    nom: "Smart Sourcing",
    texte: "Identification de produits et de fournisseurs adaptés à vos besoins, à la qualité recherchée et au positionnement de l'établissement.",
    famille: "achats",
    disponible: false,
  },
];

export const modulesVisibles = () => MODULES.filter((m) => m.disponible);
