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

for (const r of ROUTES) {
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${esc(r.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE}/${r.path}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}/${r.path}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(r.title)}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[\s\S]*?("\s*\/>)/, `$1${esc(r.description)}$2`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><div style="max-width:40rem;margin:4rem auto;padding:0 1.25rem;font-family:system-ui,sans-serif;line-height:1.6"><h1>${esc(r.h1)}</h1><p>${esc(r.body)}</p><p><a href="/">Retour à l'accueil</a></p></div></noscript>`);
  // Précharge le morceau de code de la page : le titre s'affiche sans attendre la cascade index puis page.
  const chunks = readdirSync(join(dist, "assets")).filter((f) => f.endsWith(".js") && [`${r.path}-`, "legal-layout-", "claims-", "leads-"].some((pre) => f.startsWith(pre)));
  html = html.replace("</head>", `${chunks.map((f) => `    <link rel="modulepreload" href="/assets/${f}" />`).join("\n")}\n  </head>`);
  if (r.noindex) html = html.replace("</head>", '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
  const dir = join(dist, r.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}

// Le HTML de l'accueil porte déjà les bonnes balises (%VITE_SITE_URL% remplacé par Vite).
const urls = ["", ...ROUTES.filter((r) => !r.noindex).map((r) => r.path)];
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}/${u}</loc><lastmod>${today}</lastmod></url>`)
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
  const index = readFileSync(join(dist, "index.html"), "utf8").replace("</head>", tag);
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
writeFileSync(join(dist, "_redirects"), "/*  /index.html  200\n");
console.log("dist/_headers et dist/_redirects générés depuis netlify.toml");
