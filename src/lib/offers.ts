import type { Lang } from "@/lib/i18n";

/**
 * The four DaTable plans. Shared by the home page, /tarifs and the JSON-LD so the
 * amounts can never drift apart. Prices are monthly, per location, excluding tax;
 * the same amounts are shown in euros (French site) and dollars (English site).
 */
export type PlanId = "coffee-shop" | "restaurant" | "brasserie" | "gastronomique";

export type Plan = { id: PlanId; price: number; name: Record<Lang, string>; audience: Record<Lang, string> };

export const PLANS: Plan[] = [
  {
    id: "coffee-shop",
    price: 199,
    name: { fr: "Coffee Shop", en: "Coffee Shop" },
    audience: { fr: "Coffee shops et salons de thé.", en: "Coffee shops and tea rooms." },
  },
  {
    id: "restaurant",
    price: 299,
    name: { fr: "Restaurant", en: "Restaurant" },
    audience: { fr: "Restaurants indépendants.", en: "Independent restaurants." },
  },
  {
    id: "brasserie",
    price: 449,
    name: { fr: "Brasserie", en: "High-Volume" },
    audience: { fr: "Établissements à forte activité.", en: "Busy, high-volume venues." },
  },
  {
    id: "gastronomique",
    price: 699,
    name: { fr: "Gastronomique", en: "Fine Dining" },
    audience: { fr: "Tables gastronomiques et étoilées.", en: "Fine dining and starred restaurants." },
  },
];

/** Included in every plan. */
export const PLAN_INCLUDED: Record<Lang, string[]> = {
  fr: ["Message quotidien", "Rapport mensuel", "Une visite par mois"],
  en: ["Daily message", "Monthly report", "One visit a month"],
};

export const PLAN_TERMS = {
  fr: {
    perMonth: "HT / mois",
    basis: "Prix HT par mois et par établissement.",
    commitment: "Engagement 6 ou 12 mois, au choix.",
    freeMonth: "Premier mois offert.",
  },
  en: {
    perMonth: "/ month",
    basis: "Monthly price per location, excluding tax.",
    commitment: "6- or 12-month term, your choice.",
    freeMonth: "First month free.",
  },
} satisfies Record<Lang, Record<string, string>>;

export const PLAN_CURRENCY: Record<Lang, "EUR" | "USD"> = { fr: "EUR", en: "USD" };
