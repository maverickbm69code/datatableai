import type { Lang } from "@/lib/i18n";
import type { RouteKey } from "@/lib/routes";

/** Editorial building blocks. Strings accept `[label](/path)` links and `**bold**`. */
export type Block =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { ol: string[] }
  | { formula: string }
  | { example: { title: string; lines: string[] } }
  | { table: { caption?: string; head: string[]; rows: string[][] } };

export type Section = { id: string; title: string; blocks: Block[] };

export type Localized<T> = Record<Lang, T>;

export type GuideKey = Extract<RouteKey, `guide-${string}`>;
export type ServiceKey = Extract<RouteKey, `service-${string}`>;
