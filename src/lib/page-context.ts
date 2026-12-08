import { createContext, useContext } from "react";

import type { Lang } from "@/lib/i18n";
import { pathFor, type RouteKey } from "@/lib/routes";

/** The page being rendered, so the header can link to its other-language version. */
export const PageContext = createContext<RouteKey>("home");

export function useCurrentPage(): RouteKey {
  return useContext(PageContext);
}

/** Every page except the legal ones has its own contact form (#contact). */
export function contactHref(page: RouteKey, lang: Lang): string {
  return page === "legal" || page === "privacy" ? `${pathFor("home", lang)}#contact` : "#contact";
}
