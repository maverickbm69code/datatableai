/**
 * Affirmations de confiance : source unique.
 * Seules celles avec `verifie: true` s'affichent (voir `visibleClaims`).
 * `source` dit d'où vient la preuve ; `aConfirmer` renvoie à A-CONFIRMER.md.
 * Règle : en cas de doute, `verifie: false`. Rien n'est affiché « par défaut ».
 */
export type ClaimTopic = "confidentialite" | "acces" | "donnees" | "fin" | "visibilite" | "technique" | "hebergement" | "conformite" | "clients";

export type Claim = {
  id: string;
  topic: ClaimTopic;
  titre: string;
  texte: string;
  verifie: boolean;
  source: string;
  aConfirmer?: string;
};

export const CLAIMS: Claim[] = [
  // ---------- Vérifiées (preuve : Engagement de confidentialité v1.0, brief du fondateur, configuration du site)
  {
    id: "accord-signe",
    topic: "confidentialite",
    titre: "Confidentialité signée avant tout échange",
    texte: "Un engagement de confidentialité est signé avant que vous nous transmettiez la moindre donnée de caisse.",
    verifie: true,
    source: "Engagement de confidentialité v1.0, §1 (« dès la première transmission de données »)",
  },
  {
    id: "pas-acces-caisse",
    topic: "acces",
    titre: "Aucun accès à votre caisse",
    texte: "Nous ne nous connectons jamais à votre caisse. Vous nous envoyez des rapports exportés, rien d'autre.",
    verifie: true,
    source: "Brief du fondateur ; page Analyse gratuite (« Aucun accès à votre caisse »)",
  },
  {
    id: "jamais-revendues",
    topic: "donnees",
    titre: "Données jamais revendues",
    texte: "Vos données ne sont ni vendues, ni louées, ni cédées. Elles servent uniquement à produire vos analyses.",
    verifie: true,
    source: "Engagement de confidentialité v1.0, §4 et §6",
  },
  {
    id: "comparaisons-anonymes",
    topic: "donnees",
    titre: "Comparaisons anonymes",
    texte: "Quand nous vous comparons à d'autres, ce sont des moyennes. Aucun établissement n'est identifiable, ni par son nom ni par ses chiffres.",
    verifie: true,
    source: "Engagement de confidentialité v1.0, §5",
  },
  {
    id: "equipe-anonymisee",
    topic: "donnees",
    titre: "Équipe anonymisée",
    texte: "Le nom de vos collaborateurs est remplacé par un code dans nos analyses.",
    verifie: true,
    source: "Brief du fondateur (à confirmer) ; absent de l'Engagement v1.0",
    aConfirmer: "A-CONFIRMER.md §2 : ajouter cette pratique à l'Engagement ou la confirmer par écrit.",
  },
  {
    id: "pas-donnees-clients",
    topic: "donnees",
    titre: "Aucune donnée de vos clients",
    texte: "Nous ne demandons ni nom de client, ni moyen de paiement. Si un export en contient par erreur, nous les ignorons puis les supprimons.",
    verifie: true,
    source: "Engagement de confidentialité v1.0, §2",
  },
  {
    id: "acces-limite",
    topic: "visibilite",
    titre: "Un accès limité à l'essentiel",
    texte: "Vos données ne sont accessibles qu'aux personnes qui en ont strictement besoin pour produire votre analyse, toutes tenues à la confidentialité.",
    verifie: true,
    source: "Engagement de confidentialité v1.0, §4",
  },
  {
    id: "pas-de-citation",
    topic: "visibilite",
    titre: "Jamais cité sans votre accord écrit",
    texte: "Nous ne citons ni votre établissement ni vos chiffres dans une démonstration ou un cas client sans votre accord écrit préalable.",
    verifie: true,
    source: "Engagement de confidentialité v1.0, §4",
  },
  {
    id: "suppression-demande",
    topic: "fin",
    titre: "Suppression sur demande : 7 jours ouvrés",
    texte: "Sur simple message écrit, nous supprimons vos données sous 7 jours ouvrés et nous vous le confirmons par écrit.",
    verifie: true,
    source: "Engagement de confidentialité v1.0, §8",
  },
  {
    id: "suppression-fin",
    topic: "fin",
    titre: "Fin d'abonnement : suppression sous 30 jours",
    texte: "Quand l'abonnement s'arrête, vos données sont supprimées sous 30 jours, sauf demande contraire de votre part.",
    verifie: true,
    source: "Engagement de confidentialité v1.0, §8",
  },
  {
    id: "https",
    topic: "technique",
    titre: "Site servi en HTTPS",
    texte: "Les échanges avec ce site sont chiffrés (HTTPS) et protégés par des en-têtes de sécurité stricts.",
    verifie: true,
    source: "netlify.toml (HSTS, CSP) ; certificat fourni par l'hébergeur du site",
  },
  {
    id: "pas-de-cookies",
    topic: "technique",
    titre: "Ni cookie ni outil de mesure d'audience",
    texte: "Ce site ne dépose aucun cookie et n'utilise aucun outil de suivi. Les polices sont hébergées sur le site lui-même. L'agenda de rendez-vous, fourni par notre partenaire Yuply, ne se charge qu'après votre clic.",
    verifie: true,
    source: "Code de la v2 : aucune bibliothèque d'analytique, polices locales, CSP stricte (netlify.toml)",
  },
  {
    id: "analyse-sans-caisse",
    topic: "acces",
    titre: "L'analyse gratuite se fait sur votre carte publique",
    texte: "Pour l'analyse gratuite, nous travaillons uniquement à partir de votre carte publique. Nous n'avons besoin d'aucun accès.",
    verifie: true,
    source: "Page Analyse gratuite (« On travaille uniquement sur votre carte publique »)",
  },

  // ---------- Non vérifiées : jamais affichées tant que `verifie` est false
  {
    id: "rgpd",
    topic: "conformite",
    titre: "Conforme au RGPD",
    texte: "Conforme au RGPD.",
    verifie: false,
    source: "Aucune : ni registre, ni DPA, ni sous-traitants documentés. L'Engagement dit « respecte le RGPD ».",
    aConfirmer: "A-CONFIRMER.md §2",
  },
  {
    id: "hebergement-ue",
    topic: "hebergement",
    titre: "Hébergement dans l'Union européenne",
    texte: "Vos données sont hébergées dans l'Union européenne.",
    verifie: false,
    source: "Aucune : le pays de stockage des demandes (Netlify Forms) n'est pas établi.",
    aConfirmer: "A-CONFIRMER.md §2",
  },
  {
    id: "hebergement-france",
    topic: "hebergement",
    titre: "Données hébergées en France",
    texte: "Vos données sont hébergées en France.",
    verifie: false,
    source: "Mention dans un mémo interne, sans preuve (hébergeur, DPA).",
    aConfirmer: "A-CONFIRMER.md §2",
  },
  {
    id: "chiffrement",
    topic: "technique",
    titre: "Données chiffrées au repos",
    texte: "Vos données stockées sont chiffrées.",
    verifie: false,
    source: "Aucune preuve (hébergeur, configuration).",
    aConfirmer: "A-CONFIRMER.md §2",
  },
  {
    id: "pas-entrainement",
    topic: "donnees",
    titre: "Jamais utilisées pour entraîner une IA",
    texte: "Vos données ne servent pas à entraîner des modèles d'IA.",
    verifie: false,
    source: "Absent de l'Engagement v1.0.",
    aConfirmer: "A-CONFIRMER.md §2",
  },
  {
    id: "nombre-restaurants",
    topic: "clients",
    titre: "Nombre de restaurants accompagnés",
    texte: "Des restaurants nous font déjà confiance.",
    verifie: false,
    source: "Aucun chiffre documenté ; accords écrits non réunis.",
    aConfirmer: "A-CONFIRMER.md §3",
  },
];

export const visibleClaims = (topics?: ClaimTopic[]) =>
  CLAIMS.filter((claim) => claim.verifie && (!topics || topics.includes(claim.topic)));

export const claimById = (id: string): Claim | undefined => CLAIMS.find((c) => c.id === id && c.verifie);
