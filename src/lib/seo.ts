/**
 * Build-time SEO: the <head> tags and JSON-LD of every page, written into the
 * static HTML by scripts/prerender.mjs. Everything is derived from the same
 * content files as the visible pages, so structured data matches the text on screen.
 */
import { FAQ } from "@/content/faq";
import { GUIDES } from "@/content/guides";
import { META } from "@/content/meta";
import { SERVICES } from "@/content/services";
import type { GuideKey, ServiceKey } from "@/content/types";
import { breadcrumbTrail } from "@/lib/breadcrumbs";
import type { Lang } from "@/lib/i18n";
import { PLAN_CURRENCY, PLAN_TERMS, PLANS } from "@/lib/offers";
import { toPlainText } from "@/lib/rich-text";
import { CONTENT_UPDATED, ROUTE_KEYS, SITE_URL, urlFor, type RouteKey } from "@/lib/routes";

/**
 * [À COMPLÉTER] URL of the DaTable LinkedIn page, e.g. "https://www.linkedin.com/company/...".
 * Added to Organization.sameAs as soon as it is filled in (left out while empty so the
 * structured data stays valid).
 */
const LINKEDIN_URL = "";
/** [À COMPLÉTER] URL of Maverick Bouillot's LinkedIn profile (Person.sameAs). */
const FOUNDER_LINKEDIN_URL = "";

const OG_IMAGE = { url: `${SITE_URL}/og-image.png`, width: 1200, height: 630 };
const LOCALE: Record<Lang, string> = { fr: "fr_FR", en: "en_US" };
const IN_LANGUAGE: Record<Lang, string> = { fr: "fr-FR", en: "en-US" };

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FOUNDER_ID = `${SITE_URL}/#founder`;

const ORG_DESCRIPTION: Record<Lang, string> = {
  fr: "DaTable est un service de pilotage de la rentabilité pour les restaurants : il analyse les données de caisse et la concurrence, puis indique quoi faire pour gagner plus, avec une IA et un accompagnement humain.",
  en: "DaTable is a profitability copilot for restaurants: it analyzes POS data and local competition, then tells operators what to do to earn more, combining AI with hands-on human support.",
};

type Json = Record<string, unknown>;

function organization(lang: Lang): Json {
  const sameAs = [LINKEDIN_URL].filter(Boolean);
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "DaTable",
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: `${SITE_URL}/logo-mark.png`,
      contentUrl: `${SITE_URL}/logo-mark.png`,
      width: 509,
      height: 512,
      caption: "DaTable",
    },
    image: { "@id": `${SITE_URL}/#logo` },
    slogan: lang === "fr" ? "Chaque table compte" : "Every table counts",
    description: ORG_DESCRIPTION[lang],
    founder: { "@id": FOUNDER_ID },
    address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
    areaServed: "FR",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+33695992662",
      contactType: "customer service",
      availableLanguage: ["French", "English"],
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

function founder(lang: Lang): Json {
  const sameAs = [FOUNDER_LINKEDIN_URL].filter(Boolean);
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "Maverick Bouillot",
    jobTitle: lang === "fr" ? "Fondateur de DaTable, directeur de restaurant" : "Founder of DaTable, restaurant general manager",
    worksFor: { "@id": ORG_ID },
    address: { "@type": "PostalAddress", addressLocality: "Paris", addressCountry: "FR" },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

function website(): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: "DaTable",
    alternateName: "datableia.com",
    inLanguage: ["fr-FR", "en-US"],
    publisher: { "@id": ORG_ID },
  };
}

function softwareApplication(lang: Lang): Json {
  const currency = PLAN_CURRENCY[lang];
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software-${lang}`,
    name: "DaTable",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: IN_LANGUAGE[lang],
    url: urlFor("home", lang),
    description: ORG_DESCRIPTION[lang],
    publisher: { "@id": ORG_ID },
    offers: PLANS.map((plan) => ({
      "@type": "Offer",
      name: plan.name[lang],
      description: `${plan.audience[lang]} ${PLAN_TERMS[lang].basis}`,
      price: plan.price,
      priceCurrency: currency,
      url: urlFor("pricing", lang),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: plan.price,
        priceCurrency: currency,
        unitCode: "MON",
        unitText: lang === "fr" ? "mois" : "month",
        valueAddedTaxIncluded: false,
      },
    })),
  };
}

function breadcrumbList(key: RouteKey, lang: Lang): Json {
  return {
    "@type": "BreadcrumbList",
    "@id": `${urlFor(key, lang)}#breadcrumb`,
    itemListElement: breadcrumbTrail(key, lang).map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function pageType(key: RouteKey): string {
  if (key === "faq") return "FAQPage";
  if (key === "about") return "AboutPage";
  if (key === "blog" || key === "services") return "CollectionPage";
  return "WebPage";
}

function webPage(key: RouteKey, lang: Lang): Json {
  const url = urlFor(key, lang);
  const meta = META[key][lang];
  const node: Json = {
    "@type": pageType(key),
    "@id": `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: IN_LANGUAGE[lang],
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", ...OG_IMAGE },
    dateModified: CONTENT_UPDATED,
  };
  if (key !== "home") node.breadcrumb = { "@id": `${url}#breadcrumb` };
  if (key === "faq") {
    node.mainEntity = FAQ[lang].flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: toPlainText(item.a) },
      })),
    );
  }
  if (key === "about") node.mainEntity = { "@id": FOUNDER_ID };
  return node;
}

function article(key: GuideKey, lang: Lang): Json {
  const guide = GUIDES.find((g) => g.key === key)!;
  const url = urlFor(key, lang);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide[lang].title,
    description: META[key][lang].description,
    inLanguage: IN_LANGUAGE[lang],
    datePublished: guide.published,
    dateModified: CONTENT_UPDATED,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    image: OG_IMAGE.url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
  };
}

function service(key: ServiceKey, lang: Lang): Json {
  const entry = SERVICES.find((s) => s.key === key)!;
  return {
    "@type": "Service",
    "@id": `${urlFor(key, lang)}#service`,
    name: META[key][lang].nav,
    serviceType: entry[lang].title,
    description: entry[lang].intro,
    url: urlFor(key, lang),
    provider: { "@id": ORG_ID },
    areaServed: "FR",
    audience: {
      "@type": "BusinessAudience",
      audienceType: lang === "fr" ? "Restaurateurs, gérants et directeurs de restaurants" : "Restaurant owners, operators and general managers",
    },
    offers: { "@type": "AggregateOffer", lowPrice: 199, highPrice: 699, priceCurrency: PLAN_CURRENCY[lang], offerCount: PLANS.length, url: urlFor("pricing", lang) },
  };
}

export function jsonLd(key: RouteKey, lang: Lang): Json {
  const graph: Json[] = [organization(lang), founder(lang), website(), webPage(key, lang)];
  if (key !== "home") graph.push(breadcrumbList(key, lang));
  if (key === "home" || key === "pricing") graph.push(softwareApplication(lang));
  if (key.startsWith("guide-")) graph.push(article(key as GuideKey, lang));
  if (key.startsWith("service-")) graph.push(service(key as ServiceKey, lang));
  return { "@context": "https://schema.org", "@graph": graph };
}

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** All per-page <head> tags: title, description, canonical, hreflang, Open Graph, Twitter, JSON-LD. */
export function headTags(key: RouteKey, lang: Lang): string {
  const meta = META[key][lang];
  const url = urlFor(key, lang);
  const other: Lang = lang === "fr" ? "en" : "fr";
  const title = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);
  const json = JSON.stringify(jsonLd(key, lang)).replace(/</g, "\\u003c");
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="fr" href="${urlFor(key, "fr")}" />`,
    `<link rel="alternate" hreflang="en" href="${urlFor(key, "en")}" />`,
    `<link rel="alternate" hreflang="x-default" href="${urlFor(key, "fr")}" />`,
    `<meta property="og:type" content="${key.startsWith("guide-") ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="DaTable" />`,
    `<meta property="og:locale" content="${LOCALE[lang]}" />`,
    `<meta property="og:locale:alternate" content="${LOCALE[other]}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${OG_IMAGE.url}" />`,
    `<meta property="og:image:secure_url" content="${OG_IMAGE.url}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${title}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE.url}" />`,
    `<meta name="twitter:image:alt" content="${title}" />`,
    `<script type="application/ld+json">${json}</script>`,
  ].join("\n  ");
}

/** sitemap.xml with every FR and EN URL, their hreflang alternates and lastmod. */
export function sitemapXml(): string {
  const urls = ROUTE_KEYS.flatMap((key) =>
    (["fr", "en"] as Lang[]).map((lang) =>
      [
        "  <url>",
        `    <loc>${urlFor(key, lang)}</loc>`,
        `    <lastmod>${CONTENT_UPDATED}</lastmod>`,
        `    <xhtml:link rel="alternate" hreflang="fr" href="${urlFor(key, "fr")}" />`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${urlFor(key, "en")}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(key, "fr")}" />`,
        "  </url>",
      ].join("\n"),
    ),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

const LLMS_GROUPS: { title: Record<Lang, string>; keys: RouteKey[] }[] = [
  { title: { fr: "Pages principales", en: "Main pages" }, keys: ["home", "pricing", "faq", "about"] },
  {
    title: { fr: "Services", en: "Services" },
    keys: ["services", "service-revenue", "service-staff", "service-competition", "service-market-prices", "service-suppliers", "service-food-cost"],
  },
  { title: { fr: "Guides", en: "Guides" }, keys: ["blog", "guide-food-cost", "guide-pos-data", "guide-check-average"] },
  { title: { fr: "Informations légales", en: "Legal" }, keys: ["legal", "privacy"] },
];

/** /llms.txt: a plain summary of the site and its key pages for AI assistants. */
export function llmsTxt(): string {
  const plans = (lang: Lang) =>
    PLANS.map((p) => (lang === "fr" ? `${p.name.fr} ${p.price} € HT/mois` : `${p.name.en} $${p.price}/month`)).join(", ");
  const section = (lang: Lang) =>
    LLMS_GROUPS.map((group) =>
      [`### ${group.title[lang]}`, ...group.keys.map((key) => `- [${META[key][lang].nav}](${urlFor(key, lang)}): ${META[key][lang].description}`)].join("\n"),
    ).join("\n\n");
  return [
    "# DaTable",
    "",
    `> ${ORG_DESCRIPTION.fr}`,
    "",
    "DaTable s'adresse aux gérants et directeurs de restaurants, coffee shops, brasseries et tables gastronomiques, en France puis aux États-Unis. Rythme : un message chaque jour (les chiffres de la veille, et quoi faire), un rapport chaque mois, une visite sur place chaque mois. Rien à installer, premier mois offert, engagement 6 ou 12 mois.",
    "",
    `Formules (prix HT par mois et par établissement) : ${plans("fr")}.`,
    "",
    "Confidentialité : accord de confidentialité signé avant tout export, données jamais revendues, comparaisons anonymes, noms des serveurs remplacés par un code, suppression sur demande, hébergement dans l'Union européenne.",
    "",
    "Fondateur : Maverick Bouillot, directeur de restaurant à Paris, issu de la restauration haut de gamme.",
    "",
    "## Pages en français",
    "",
    section("fr"),
    "",
    "## English pages",
    "",
    `> ${ORG_DESCRIPTION.en}`,
    "",
    `Plans (monthly, per location, excluding tax): ${plans("en")}.`,
    "",
    section("en"),
    "",
  ].join("\n");
}
