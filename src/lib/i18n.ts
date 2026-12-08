import { useSyncExternalStore } from "react";

export type Lang = "fr" | "en";

const listeners = new Set<() => void>();

/**
 * The language comes from the URL only: "/en/..." is English, everything else is
 * French. Each language has its own indexable URLs (with hreflang), so crawlers and
 * visitors always get the version that matches the address they opened.
 */
export function langFromPath(pathname: string): Lang {
  return /^\/en(\/|$)/.test(pathname) ? "en" : "fr";
}

let current: Lang = typeof window === "undefined" ? "fr" : langFromPath(window.location.pathname);

if (typeof document !== "undefined") {
  document.documentElement.lang = current;
}

/** Build-time only: the prerender script sets the language before rendering each page. */
export function setRenderLang(lang: Lang) {
  current = lang;
  listeners.forEach((listener) => listener());
}

export function getLang(): Lang {
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, () => current, () => current);
}

/** Returns the copy for the active language from a `{ fr, en }` dictionary. */
export function useCopy<T>(copy: Record<Lang, T>): T {
  return copy[useLang()];
}

export const NUMBER_LOCALE: Record<Lang, string> = { fr: "fr-FR", en: "en-US" };

/**
 * Money is shown with the same amounts in both languages, only the symbol changes:
 * "199 €" for French visitors, "$199" for US English visitors (no conversion).
 */
export function formatMoney(amount: number, lang: Lang, decimals = 0): string {
  const number = new Intl.NumberFormat(NUMBER_LOCALE[lang], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
  return lang === "en" ? `$${number}` : `${number} €`;
}
