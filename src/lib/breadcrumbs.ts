import { META } from "@/content/meta";
import type { Lang } from "@/lib/i18n";
import { pathFor, type RouteKey } from "@/lib/routes";

/** Parent page of each internal page (home is the root of every trail). */
function parentOf(key: RouteKey): RouteKey | null {
  if (key === "home") return null;
  if (key.startsWith("service-")) return "services";
  if (key.startsWith("guide-")) return "blog";
  return "home";
}

export function breadcrumbTrail(key: RouteKey, lang: Lang): { name: string; path: string }[] {
  const keys: RouteKey[] = [];
  for (let current: RouteKey | null = key; current; current = parentOf(current)) keys.unshift(current);
  return keys.map((k) => ({ name: META[k][lang].nav, path: pathFor(k, lang) }));
}
