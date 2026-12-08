import { ChevronRight } from "lucide-react";

import { breadcrumbTrail } from "@/lib/breadcrumbs";
import { useLang } from "@/lib/i18n";
import { useCurrentPage } from "@/lib/page-context";

/** Visible breadcrumb trail; the same trail feeds the BreadcrumbList JSON-LD. */
export function Breadcrumbs() {
  const lang = useLang();
  const page = useCurrentPage();
  const trail = breadcrumbTrail(page, lang);
  return (
    <nav aria-label={lang === "fr" ? "Fil d'Ariane" : "Breadcrumb"}>
      <ol className="flex flex-wrap items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.1em] text-muted-foreground">
        {trail.map((item, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-foreground">
                  {item.name}
                </span>
              ) : (
                <>
                  <a href={item.path} className="transition-colors hover:text-foreground">
                    {item.name}
                  </a>
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
