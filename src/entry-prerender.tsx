// Build-time only: renders every public page to static HTML so crawlers that
// do not run JavaScript (AI search bots, link previews) can read the full content.
// Used by scripts/prerender.mjs; never imported by the browser bundle.
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";

import { TooltipProvider } from "@/components/ui/tooltip";
import { setRenderLang } from "@/lib/i18n";
import { headTags, llmsTxt, sitemapXml } from "@/lib/seo";
import { PUBLIC_PAGES } from "@/pages/page-registry";

export type RenderedPage = { path: string; lang: string; head: string; html: string };

export function renderAll(): RenderedPage[] {
  return PUBLIC_PAGES.map((page) => {
    setRenderLang(page.lang);
    const html = renderToString(
      <MemoryRouter initialEntries={[page.path]}>
        <TooltipProvider>{page.element}</TooltipProvider>
      </MemoryRouter>,
    );
    return { path: page.path, lang: page.lang, head: headTags(page.key, page.lang), html };
  });
}

export { llmsTxt, sitemapXml };
