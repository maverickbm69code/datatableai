import { useEffect, type ReactElement, type ReactNode } from "react";

import { META } from "@/content/meta";

import type { GuideKey, ServiceKey } from "@/content/types";
import type { Lang } from "@/lib/i18n";
import { PageContext } from "@/lib/page-context";
import { pathFor, ROUTE_KEYS, type RouteKey } from "@/lib/routes";
import AboutPage from "@/pages/about";
import BlogPage from "@/pages/blog";
import GuidePage from "@/pages/blog/guide-page";
import FaqPage from "@/pages/faq";
import Index from "@/pages/Index";
import LegalPage from "@/pages/legal/legal-page";
import PricingPage from "@/pages/pricing";
import ServicesPage from "@/pages/services";
import ServicePage from "@/pages/services/service-page";

/**
 * Every public page, in both languages. Shared by the browser router and the
 * build-time prerender, so each URL gets the same markup in both places.
 * Pages are imported eagerly: their prerendered HTML is replaced on load and a
 * lazy chunk would blank the page in between.
 */
function element(key: RouteKey): ReactElement {
  if (key === "home") return <Index />;
  if (key === "pricing") return <PricingPage />;
  if (key === "services") return <ServicesPage />;
  if (key === "faq") return <FaqPage />;
  if (key === "about") return <AboutPage />;
  if (key === "blog") return <BlogPage />;
  if (key === "legal" || key === "privacy") return <LegalPage doc={key} />;
  if (key.startsWith("service-")) return <ServicePage serviceKey={key as ServiceKey} />;
  return <GuidePage guideKey={key as GuideKey} />;
}

/** Keeps the tab title and description right during client-side use (dev server). */
function DocumentMeta({ pageKey, lang, children }: { pageKey: RouteKey; lang: Lang; children: ReactNode }) {
  useEffect(() => {
    const meta = META[pageKey][lang];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [pageKey, lang]);
  return <>{children}</>;
}

export type PublicPage = { key: RouteKey; lang: Lang; path: string; element: ReactElement };

export const PUBLIC_PAGES: PublicPage[] = ROUTE_KEYS.flatMap((key) =>
  (["fr", "en"] as Lang[]).map((lang) => ({
    key,
    lang,
    path: pathFor(key, lang),
    element: (
      <PageContext.Provider value={key}>
        <DocumentMeta pageKey={key} lang={lang}>
          {element(key)}
        </DocumentMeta>
      </PageContext.Provider>
    ),
  })),
);
