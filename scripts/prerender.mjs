// Post-build step: writes one static HTML file per public page (French and English),
// each with its own <html lang>, title, description, canonical, hreflang and JSON-LD,
// plus sitemap.xml and llms.txt. The browser still mounts the app with createRoot,
// which replaces the prerendered markup with the same page, so behaviour is unchanged.
//
// Usage: node scripts/prerender.mjs [outDir]   (default: dist)
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.resolve(root, process.argv[2] ?? "dist");
const templatePath = path.join(outDir, "index.html");

// Some modules read browser storage when they load; give them a no-op stand-in.
const memoryStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
  clear: () => {},
  key: () => null,
  length: 0,
};
globalThis.localStorage ??= memoryStorage;
globalThis.sessionStorage ??= memoryStorage;

/** "/" -> index.html, "/en/" -> en/index.html, "/tarifs" -> tarifs.html (served at /tarifs). */
function fileFor(urlPath) {
  const clean = urlPath.replace(/^\//, "");
  if (clean === "" || clean.endsWith("/")) return path.join(outDir, clean, "index.html");
  return path.join(outDir, `${clean}.html`);
}

const SEO_BLOCK = /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/;
const ROOT_MARKER = '<div id="root"></div>';

const vite = await createServer({
  root,
  configFile: false,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false },
  resolve: { alias: { "@": path.resolve(root, "src") } },
  esbuild: { jsx: "automatic" },
  ssr: { noExternal: [] },
});

// The static pages are the indexable site: a prerender failure must fail the build
// instead of silently publishing a site without its pages.
try {
  const { renderAll, sitemapXml, llmsTxt } = await vite.ssrLoadModule("/src/entry-prerender.tsx");
  const template = await readFile(templatePath, "utf8");
  if (!template.includes(ROOT_MARKER)) throw new Error(`Root container not found in ${templatePath}`);
  if (!SEO_BLOCK.test(template)) throw new Error(`SEO markers not found in ${templatePath}`);

  const pages = renderAll();
  for (const page of pages) {
    const html = template
      .replace(/<html lang="[^"]*">/, `<html lang="${page.lang}">`)
      .replace(SEO_BLOCK, page.head)
      .replace(ROOT_MARKER, `<div id="root">${page.html}</div>`);
    const file = fileFor(page.path);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  await writeFile(path.join(outDir, "sitemap.xml"), sitemapXml());
  await writeFile(path.join(outDir, "llms.txt"), llmsTxt());
  console.log(`Prerendered ${pages.length} pages, sitemap.xml and llms.txt into ${path.relative(root, outDir) || "."}`);
} catch (error) {
  console.error("Prerender failed:", error);
  process.exitCode = 1;
} finally {
  await vite.close();
}
