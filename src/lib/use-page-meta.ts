import { useEffect } from "react";

import { SITE } from "@/content/site";

type Meta = { title: string; description: string; path: string; noindex?: boolean };

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/** Met à jour titre, description, URL canonique et robots à chaque changement de page. */
export function usePageMeta({ title, description, path, noindex }: Meta) {
  useEffect(() => {
    document.title = title;
    const meta = (name: string, content: string, prop = false) =>
      setTag(
        `meta[${prop ? "property" : "name"}="${name}"]`,
        () => {
          const m = document.createElement("meta");
          m.setAttribute(prop ? "property" : "name", name);
          return m;
        },
        "content",
        content,
      );
    meta("description", description);
    meta("og:title", title, true);
    meta("og:description", description, true);
    meta("og:url", `${SITE.url}${path}`, true);
    meta("robots", noindex ? "noindex, nofollow" : "index, follow");
    if (noindex) {
      // Une page non indexée n'a pas d'adresse canonique.
      document.head.querySelector('link[rel="canonical"]')?.remove();
    } else {
      setTag(
        'link[rel="canonical"]',
        () => {
          const l = document.createElement("link");
          l.setAttribute("rel", "canonical");
          return l;
        },
        "href",
        `${SITE.url}${path}`,
      );
    }
  }, [title, description, path, noindex]);
}
