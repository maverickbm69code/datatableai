import type { Lang } from "@/lib/i18n";

/**
 * Single source of truth for every public URL, in both languages.
 * Used by the router, the navigation, the language switcher, hreflang tags,
 * canonical URLs, the sitemap and llms.txt. Paths ending with "/" are folders
 * (served from index.html); the others are served from "<path>.html".
 */
export const SITE_URL = "https://datableia.com";

export const ROUTES = {
  home: { fr: "/", en: "/en/" },
  pricing: { fr: "/tarifs", en: "/en/pricing" },
  services: { fr: "/services/", en: "/en/services/" },
  "service-revenue": { fr: "/services/chiffre-d-affaires", en: "/en/services/revenue-analytics" },
  "service-staff": { fr: "/services/ventes-par-collaborateur", en: "/en/services/sales-per-server" },
  "service-competition": { fr: "/services/veille-concurrentielle", en: "/en/services/competitor-monitoring" },
  "service-market-prices": { fr: "/services/prix-du-marche", en: "/en/services/menu-price-benchmarking" },
  "service-suppliers": { fr: "/services/fournisseurs", en: "/en/services/supplier-price-tracking" },
  "service-food-cost": { fr: "/services/food-cost-bev-cost", en: "/en/services/food-and-beverage-cost" },
  faq: { fr: "/faq", en: "/en/faq" },
  about: { fr: "/a-propos", en: "/en/about" },
  blog: { fr: "/blog/", en: "/en/blog/" },
  "guide-food-cost": { fr: "/blog/calculer-food-cost", en: "/en/blog/how-to-calculate-food-cost" },
  "guide-pos-data": { fr: "/blog/lire-donnees-de-caisse", en: "/en/blog/how-to-read-pos-data" },
  "guide-check-average": { fr: "/blog/ticket-moyen", en: "/en/blog/check-average" },
  legal: { fr: "/mentions-legales", en: "/en/legal-notice" },
  privacy: { fr: "/politique-de-confidentialite", en: "/en/privacy-policy" },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof ROUTES;

export const ROUTE_KEYS = Object.keys(ROUTES) as RouteKey[];

export function pathFor(key: RouteKey, lang: Lang): string {
  return ROUTES[key][lang];
}

export function urlFor(key: RouteKey, lang: Lang): string {
  return `${SITE_URL}${ROUTES[key][lang]}`;
}

/** Last meaningful content update per page (sitemap lastmod and Article dates). */
export const CONTENT_UPDATED = "2026-12-08";
