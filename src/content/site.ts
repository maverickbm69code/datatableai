/**
 * Constantes du site.
 * Les champs `null` sont des informations non communiquées : la ligne correspondante n'est PAS publiée
 * (aucun repère visible, aucune valeur inventée). `npm run build` signale tout ce qui manque, et bloque
 * la mise en production tant que VALIDATION-FINALE.md n'est pas traité (voir `legalValidated`).
 */
export const SITE = {
  name: "DaTable",
  url: ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_SITE_URL) ?? "https://datableia.com",
  tagline: "Dining and Data, Better Together.",
  /** Téléphone déjà publié sur l'ancien site. À confirmer (VALIDATION-FINALE.md). */
  phone: { display: "06 95 99 26 62", href: "tel:+33695992662" },
  /** Adresse communiquée par le fondateur. Son fonctionnement effectif reste à vérifier (domaine différent du site). */
  email: "contact@datable.com" as string | null,
  /** Prise de rendez-vous : page officielle et version intégrable (Yuply). */
  agenda: {
    page: "https://agenda.yuply.fr/datable/decouverte",
    iframe: "https://agenda.yuply.fr/datable/decouverte?integration=1",
  },
  company: {
    /** Communiqué par le fondateur. */
    legalName: "DaTable" as string | null,
    legalForm: "SASU" as string | null,
    capital: "1 000 €" as string | null,
    /** Adresse communiquée : voie seulement. Le code postal et la commune restent à fournir. */
    address: "16 rue Heyrault" as string | null,
    postalCity: null as string | null,
    rcsCity: "Paris" as string | null,
    publisher: "Maverick Bouillot" as string | null,
    host: "Netlify" as string | null,
    /** Non communiqués : jamais inventés. */
    siren: null as string | null,
    rcsNumber: null as string | null,
    vat: null as string | null,
    hostAddress: null as string | null,
  },
  /**
   * Passe à `true` uniquement quand le fondateur a traité VALIDATION-FINALE.md (informations légales complètes,
   * politique de confidentialité relue et validée). Tant que c'est `false`, le build affiche un avertissement (bloquant seulement avec STRICT_LEGAL=1).
   */
  legalValidated: false,
};

/** Étiquette obligatoire sur tout visuel fondé sur des données inventées. */
export const DEMO_LABEL = "Démonstration, données fictives";

/**
 * Logiciels de caisse dont l'export est réellement lu. VIDE tant que non confirmé.
 * Affiché en texte (« Rapports de caisse compris : … »), jamais en logos.
 */
export const CAISSES_COMPRISES: string[] = [];
