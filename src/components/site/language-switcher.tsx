import { useLang, type Lang } from "@/lib/i18n";
import { useCurrentPage } from "@/lib/page-context";
import { pathFor } from "@/lib/routes";
import { cn } from "@/lib/utils";

const OPTIONS: { value: Lang; label: string; name: string }[] = [
  { value: "fr", label: "FR", name: "Version française" },
  { value: "en", label: "EN", name: "English version" },
];

/** Compact FR / EN toggle: real links to the same page in the other language. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const lang = useLang();
  const page = useCurrentPage();

  return (
    <div
      role="group"
      aria-label={lang === "fr" ? "Langue du site" : "Site language"}
      className={cn("inline-flex items-center rounded-sm border border-border p-0.5", className)}
    >
      {OPTIONS.map((option) => {
        const active = option.value === lang;
        return (
          <a
            key={option.value}
            href={pathFor(page, option.value)}
            hrefLang={option.value}
            lang={option.value}
            aria-current={active ? "true" : undefined}
            aria-label={option.name}
            className={cn(
              "inline-flex h-8 min-w-[2.25rem] items-center justify-center rounded-[3px] px-2 font-mono text-[11.5px] font-medium tracking-[0.08em] transition-colors duration-200",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </a>
        );
      })}
    </div>
  );
}
