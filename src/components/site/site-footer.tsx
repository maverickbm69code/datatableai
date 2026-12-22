import { DatableWordmark } from "@/components/site/logo-mark";
import { META } from "@/content/meta";
import { useLang } from "@/lib/i18n";
import { useCurrentPage } from "@/lib/page-context";
import { pathFor, type RouteKey } from "@/lib/routes";

const SERVICE_KEYS: RouteKey[] = [
  "service-revenue",
  "service-staff",
  "service-competition",
  "service-market-prices",
  "service-suppliers",
  "service-food-cost",
];

const COLUMNS: { title: { fr: string; en: string }; keys: RouteKey[] }[] = [
  { title: { fr: "Le service", en: "The service" }, keys: SERVICE_KEYS },
  {
    title: { fr: "Ressources", en: "Resources" },
    keys: ["pricing", "faq", "blog", "guide-food-cost", "guide-pos-data", "guide-check-average"],
  },
  { title: { fr: "DaTable", en: "DaTable" }, keys: ["about", "legal", "privacy"] },
];

const COPY = {
  fr: {
    tagline: "Chaque table compte",
    subline: "Every table counts.",
    footerNav: "Plan du site",
    contact: "Contact",
    phone: "06 95 99 26 62",
    madeBy: "Site créé par",
    other: { label: "English version", lang: "en" as const },
  },
  en: {
    tagline: "Every table counts",
    subline: "Chaque table compte.",
    footerNav: "Site map",
    contact: "Contact",
    phone: "+33 6 95 99 26 62",
    madeBy: "Site created by",
    other: { label: "Version française", lang: "fr" as const },
  },
};

export function SiteFooter() {
  const lang = useLang();
  const t = COPY[lang];
  const page = useCurrentPage();
  return (
    <footer className="border-t border-border">
      <div className="shell grid gap-12 py-14 md:grid-cols-[1.2fr_repeat(3,minmax(0,1fr))]">
        <div>
          <a href={pathFor("home", lang)} className="inline-block rounded-sm">
            <DatableWordmark />
          </a>
          <p className="mt-6 font-display text-[22px] font-bold tracking-[-0.03em] text-foreground">{t.tagline}</p>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{t.subline}</p>
          <p className="mt-6 text-[14px] text-muted-foreground">
            {t.contact} :{" "}
            <a href="tel:+33695992662" className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary">
              {t.phone}
            </a>
          </p>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.title.en} aria-label={`${t.footerNav} : ${column.title[lang]}`}>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-primary">{column.title[lang]}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {column.keys.map((key) => (
                <li key={key}>
                  <a
                    href={pathFor(key, lang)}
                    className="text-[14px] leading-snug text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {META[key][lang].nav}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="shell flex flex-col gap-3 pt-6 text-[13.5px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DaTable · Paris</p>
          <a href={pathFor(page, t.other.lang)} hrefLang={t.other.lang} lang={t.other.lang} className="hover:text-foreground">
            {t.other.label}
          </a>
        </div>
        <p className="shell pb-6 pt-3 text-[13.5px] text-muted-foreground">
          {t.madeBy}{" "}
          <a
            href="https://lr-agency.fr"
            target="_blank"
            rel="noopener"
            className="text-foreground underline decoration-border-strong underline-offset-4 hover:text-primary"
          >
            lr-agency.fr
          </a>
        </p>
      </div>
    </footer>
  );
}
