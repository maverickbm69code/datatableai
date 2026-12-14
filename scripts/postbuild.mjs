#!/usr/bin/env node
// Après `vite build` : une page HTML par route (titre, description, canonique), sitemap.xml, robots.txt,
// et contrôle des informations de société manquantes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

function readEnv() {
  const env = { ...process.env };
  const file = join(root, ".env.production");
  if (existsSync(file)) {
    for (const line of readFileSync(file, "utf8").split("\n")) {
      const m = line.match(/^([A-Z_]+)=(.*)$/);
      if (m && env[m[1]] === undefined) env[m[1]] = m[2].trim();
    }
  }
  return env;
}
const SITE = (readEnv().VITE_SITE_URL || "https://datableia.com").replace(/\/$/, "");

import { readdirSync } from "node:fs";
// Polices critiques (latin) préchargées sur toutes les pages : le texte du haut de page s'affiche sans saut.
const fonts = readdirSync(join(dist, "assets")).filter((f) => /^(bricolage-grotesque|instrument-sans)-latin-wght-normal-.*\.woff2$/.test(f));
const preload = fonts.map((f) => `    <link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join("\n");
const home = readFileSync(join(dist, "index.html"), "utf8").replace("</head>", `${preload}\n  </head>`);
writeFileSync(join(dist, "index.html"), home);
const template = home;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const ROUTES = [
  {
    path: "securite",
    title: "Sécurité et confidentialité | DaTable",
    description: "Confidentialité signée avant tout échange, aucun accès à votre caisse, données jamais revendues, équipe anonymisée. Ce que DaTable fait et ne fait pas de vos données.",
    h1: "Sécurité et confidentialité",
    body: "Confidentialité signée avant tout échange, aucun accès à votre caisse, données jamais revendues, équipe anonymisée.",
  },
  {
    path: "mentions-legales",
    title: "Mentions légales | DaTable",
    description: "Mentions légales du site DaTable : éditeur, directeur de la publication, hébergeur, propriété intellectuelle et responsabilité.",
    h1: "Mentions légales",
    body: "Mentions légales du site DaTable : éditeur, hébergeur, propriété intellectuelle et responsabilité.",
  },
  {
    path: "confidentialite",
    title: "Politique de confidentialité | DaTable",
    description: "Quelles données DaTable collecte via ce site et auprès de ses clients, pourquoi, avec quels prestataires, combien de temps, et comment exercer vos droits.",
    h1: "Politique de confidentialité",
    body: "Quelles données DaTable collecte, pourquoi, avec quels prestataires, combien de temps, et comment exercer vos droits.",
  },
];

// Pages d'analyses et guides : une seule source (src/content/seo-pages.ts), lue aussi par le site.
const seo = await import("../src/content/seo-pages.ts");
const bare = (p) => p.replace(/^\/|\/$/g, "");
for (const page of seo.ALL_PAGES) ROUTES.push({ path: bare(page.path), title: page.title, description: page.description, h1: page.h1, body: page.intro, seo: page });
for (const hub of Object.values(seo.HUBS)) ROUTES.push({ path: bare(hub.path), title: hub.title, description: hub.description, h1: hub.h1, body: hub.intro, seo: { kind: "hub" } });

// HTML complet de chaque page (rendu React au build) : le contenu est lisible sans JavaScript.
const { renderPage } = await import("../dist-ssr/entry-prerender.js");
const rootRe = /<div id="root">[\s\S]*?<\/noscript>\s*<\/div>/;
const withContent = (html, path) => {
  if (!rootRe.test(html)) throw new Error("conteneur #root introuvable dans le modèle HTML");
  return html.replace(rootRe, () => `<div id="root" data-prerendered="1">${renderPage(path)}</div>`);
};
const ldTag = (obj) => `    <script type="application/ld+json">${JSON.stringify(obj)}</script>\n`;
const ORG = { "@type": "Organization", "@id": `${SITE}/#organisation`, name: "DaTable", url: `${SITE}/` };
function seoJsonLd(r) {
  const url = `${SITE}/${r.path}/`;
  const crumbs = [{ name: "Accueil", url: `${SITE}/` }];
  if (r.seo.kind === "service" || (r.seo.kind === "hub" && r.path === "services")) crumbs.push({ name: "Analyses", url: `${SITE}/services/` });
  if (r.seo.kind === "guide" || (r.seo.kind === "hub" && r.path === "blog")) crumbs.push({ name: "Guides", url: `${SITE}/blog/` });
  if (r.seo.kind !== "hub") crumbs.push({ name: r.h1, url });
  const out = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })) },
  ];
  if (r.seo.kind === "guide") {
    out.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: r.h1,
      description: r.description,
      inLanguage: "fr",
      mainEntityOfPage: url,
      datePublished: r.seo.published,
      dateModified: r.seo.published,
      author: ORG,
      publisher: ORG,
    });
  }
  if (r.seo.faq?.length) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: r.seo.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return out;
}

for (const r of ROUTES) {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${esc(r.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE}/${r.path}/$2`)
    .replace(/(<link rel="alternate" hreflang="[^"]*" href=")[^"]*(")/g, `$1${SITE}/${r.path}/$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}/${r.path}/$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${esc(r.description)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${esc(r.description)}$2`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><div style="max-width:40rem;margin:4rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.6"><h1>${esc(r.h1)}</h1><p>${esc(r.body)}</p><p><a href="/">Retour à l'accueil</a></p></div></noscript>`);
  // Précharge le morceau de code de la page : le titre s'affiche sans attendre la cascade index puis page.
  const prefixes = r.seo ? ["seo-route-", "seo-pages-", "not-found-"] : [`${r.path}-`, "legal-layout-", "claims-", "leads-"];
  const chunks = readdirSync(join(dist, "assets")).filter((f) => f.endsWith(".js") && prefixes.some((pre) => f.startsWith(pre)));
  html = html.replace("</head>", `${chunks.map((f) => `    <link rel="modulepreload" href="/assets/${f}" />`).join("\n")}\n  </head>`);
  if (r.noindex) html = html.replace("</head>", '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
  if (r.seo) html = html.replace("</head>", `${seoJsonLd(r).map(ldTag).join("")}  </head>`);
  html = withContent(html, `/${r.path}/`);
  const dir = join(dist, r.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}

// Vraie page 404 : Netlify la sert avec le code 404 pour toute adresse inconnue (aucune règle de repli global).
{
  const title = "Page introuvable | DaTable";
  const description = "Cette page n'existe pas.";
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${esc(description)}$2`)
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, "")
    .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/g, "")
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}/$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${esc(description)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${esc(description)}$2`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><div style="max-width:40rem;margin:4rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.6"><h1>Cette page n'existe pas.</h1><p><a href="/">Retour à l'accueil</a></p></div></noscript>`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "")
    .replace("</head>", '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
  writeFileSync(join(dist, "404.html"), html);
}

// llms.txt : résumé factuel pour les moteurs IA, généré depuis les sources du site (jamais écrit à la main).
try {
  const { SITE: S } = await import("../src/content/site.ts");
  const { PLANS, PREMIER_MOIS_OFFERT } = await import("../src/content/pricing.ts");
  const { FAMILLES, modulesVisibles } = await import("../src/content/modules.ts");
  const mods = modulesVisibles();
  const lines = [
    `# ${S.name}`,
    "",
    `> ${S.name} associe intelligence artificielle, analyse de données et expertise métier pour identifier les opportunités de rentabilité d'un restaurant et accompagner chaque mois ses décisions. L'analyse découverte est gratuite : résultat sous 48 h, sans accès à la caisse. Site officiel : datableia.com.`,
    "",
    "## Pages",
    `- [Accueil](${SITE}/) : offre, fonctionnalités, exemple de rapport, simulateur, méthode, abonnements, FAQ.`,
    `- [Sécurité et confidentialité](${SITE}/securite/) : ce que ${S.name} fait et ne fait pas des données.`,
    `- [Politique de confidentialité](${SITE}/confidentialite/) : données collectées, prestataires, durées, droits.`,
    `- [Mentions légales](${SITE}/mentions-legales/)`,
    "",
    "## Analyses",
    ...seo.SERVICES.map((x) => `- [${x.h1}](${SITE}${x.path}) : ${x.card}`),
    "",
    "## Guides",
    ...seo.GUIDES.map((x) => `- [${x.h1}](${SITE}${x.path}) : ${x.card}`),
    "",
    "## Fonctionnalités",
    ...FAMILLES.map((f) => {
      const list = mods.filter((m) => m.famille === f.id);
      return list.length ? `- ${f.titre} : ${list.map((m) => m.nom).join(", ")}.` : null;
    }).filter(Boolean),
    "",
    "## Abonnements (prix HT par mois et par établissement)",
    ...PLANS.map((p) => `- ${p.nom} : ${p.prix} €. ${p.pour}`),
    ...(PREMIER_MOIS_OFFERT ? ["- Le premier mois d'abonnement est offert."] : []),
    "",
    "## Contact",
    ...(S.email ? [`- E-mail : ${S.email}`] : []),
    ...(S.phone ? [`- Téléphone : ${S.phone.display}`] : []),
    ...(S.agenda?.page ? [`- Prise de rendez-vous : ${S.agenda.page}`] : []),
    "",
  ];
  writeFileSync(join(dist, "llms.txt"), lines.join("\n"));
  console.log("llms.txt généré");
} catch (error) {
  console.warn("llms.txt non généré :", error.message);
}

// Le HTML de l'accueil porte déjà les bonnes balises (%VITE_SITE_URL% remplacé par Vite).
const urls = ["", ...ROUTES.filter((r) => !r.noindex).map((r) => r.path)];
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}/${u ? u + "/" : ""}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// Données structurées FAQPage sur l'accueil, générées depuis src/content/faq.ts (une seule source de vérité).
try {
  const { FAQ } = await import("../src/content/faq.ts");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const tag = `    <script type="application/ld+json">${JSON.stringify(faqLd)}</script>\n  </head>`;
  const software = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "DaTable",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "fr",
    url: `${SITE}/`,
    description: "Analyse des ventes, des marges, des coûts matières, de la concurrence et des achats d'un restaurant, avec intelligence artificielle et accompagnement mensuel.",
    publisher: ORG,
  };
  let index = readFileSync(join(dist, "index.html"), "utf8").replace("</head>", `${ldTag(software)}${tag}`);
  index = withContent(index, "/");
  writeFileSync(join(dist, "index.html"), index);
  console.log(`JSON-LD : Organization, WebSite, FAQPage (${FAQ.length} questions)`);
} catch (error) {
  console.warn("JSON-LD FAQPage non généré :", error.message);
}

// Garde-fou de mise en production : informations légales manquantes et validation finale (VALIDATION-FINALE.md).
const site = readFileSync(join(root, "src/content/site.ts"), "utf8");
const missing = ["siren", "rcsNumber", "postalCity", "hostAddress"].filter((k) => new RegExp(`${k}:\\s*null`).test(site));
const notValidated = /legalValidated:\s*false/.test(site);
const vatMissing = /vat:\s*null/.test(site);
console.log(`\nPages générées : ${ROUTES.map((r) => "/" + r.path).join(", ")} + sitemap.xml + robots.txt (domaine ${SITE})`);
const problems = [...missing.map((k) => `information légale manquante : ${k}`), ...(notValidated ? ["legalValidated est false (VALIDATION-FINALE.md non traité)"] : [])];
if (problems.length || vatMissing) {
  console.warn(`\n⚠  AVANT MISE EN PRODUCTION (src/content/site.ts, VALIDATION-FINALE.md) :\n${problems.map((x) => `   - ${x}`).join("\n")}${vatMissing ? "\n   - TVA intracommunautaire : à renseigner si assujetti (vat)" : ""}\n`);
}
// Décision du fondateur (14/12/2026) : les informations légales restent à compléter, la mise en ligne n'est pas bloquée.
// Pour réactiver le blocage de la production : variable STRICT_LEGAL=1 sur Netlify.
if (process.env.STRICT_LEGAL === "1" && problems.length) {
  console.error("✖ Build refusé (STRICT_LEGAL=1) : les mentions légales ne sont pas complètes ou validées.");
  process.exit(1);
}

// _headers et _redirects générés depuis netlify.toml : le dossier dist/ seul porte alors les mêmes protections
// (utile pour un dépôt par glisser-déposer, où netlify.toml n'est pas lu).
const toml = readFileSync(join(root, "netlify.toml"), "utf8");
const blocks = toml.split("[[headers]]").slice(1);
let headersFile = "";
for (const block of blocks) {
  const target = block.match(/for\s*=\s*"([^"]+)"/)?.[1];
  if (!target) continue;
  const lines = [...block.matchAll(/^\s{4}([A-Za-z-]+)\s*=\s*"([^"]*)"/gm)].map((m) => `  ${m[1]}: ${m[2]}`);
  headersFile += `${target}\n${lines.join("\n")}\n\n`;
}
writeFileSync(join(dist, "_headers"), headersFile);
const redirects = toml
  .split("[[redirects]]")
  .slice(1)
  .map((block) => {
    const from = block.match(/from\s*=\s*"([^"]+)"/)?.[1];
    const to = block.match(/to\s*=\s*"([^"]+)"/)?.[1];
    const status = block.match(/status\s*=\s*(\d+)/)?.[1] ?? "301";
    return from && to ? `${from}  ${to}  ${status}` : null;
  })
  .filter(Boolean);
if (redirects.length) writeFileSync(join(dist, "_redirects"), `${redirects.join("\n")}\n`);
console.log(`dist/_headers et ${redirects.length} redirections 301 générés depuis netlify.toml (aucune redirection de repli : les adresses inconnues renvoient la page 404)`);
