import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "@/components/site/language-switcher";
import { DatableWordmark } from "@/components/site/logo-mark";
import { ReadingProgress } from "@/components/site/reading-progress";
import { Button } from "@/components/ui/button";
import { useCopy, useLang } from "@/lib/i18n";
import { EASE_OUT } from "@/lib/motion";
import { contactHref, useCurrentPage } from "@/lib/page-context";
import { pathFor, type RouteKey } from "@/lib/routes";
import { cn } from "@/lib/utils";

type NavItem = { key: RouteKey; label: string };

const COPY = {
  fr: {
    nav: [
      { key: "services", label: "Services" },
      { key: "pricing", label: "Tarifs" },
      { key: "blog", label: "Guides" },
      { key: "faq", label: "FAQ" },
      { key: "about", label: "À propos" },
    ] as NavItem[],
    home: "DaTable, page d'accueil",
    mainNav: "Navigation principale",
    mobileNav: "Navigation mobile",
    cta: "Être contacté",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  en: {
    nav: [
      { key: "services", label: "Services" },
      { key: "pricing", label: "Pricing" },
      { key: "blog", label: "Guides" },
      { key: "faq", label: "FAQ" },
      { key: "about", label: "About" },
    ] as NavItem[],
    home: "DaTable, home page",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    cta: "Contact me",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
};

/** "Services" stays highlighted on each service page, "Guides" on each guide. */
function isActive(item: RouteKey, page: RouteKey) {
  if (item === page) return true;
  if (item === "services") return page.startsWith("service-");
  if (item === "blog") return page.startsWith("guide-");
  return false;
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useCopy(COPY);
  const lang = useLang();
  const page = useCurrentPage();
  const cta = contactHref(page, lang);
  const nav = t.nav.map((item) => ({ ...item, href: pathFor(item.key, lang) }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border bg-background/85 shadow-card backdrop-blur-xl"
          : "border-transparent bg-background/60 backdrop-blur-sm",
      )}
    >
      <div
        className={cn(
          "shell flex items-center justify-between transition-[height] duration-300",
          scrolled ? "h-14" : "h-16",
        )}
      >
        <a href={pathFor("home", lang)} className="rounded-sm" aria-label={t.home}>
          <DatableWordmark />
        </a>

        <nav aria-label={t.mainNav} className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.key}
              href={item.href}
              aria-current={isActive(item.key, page) ? "page" : undefined}
              className="rounded-sm px-3 py-2 text-[14px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground aria-[current=page]:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={cta}>{t.cta}</a>
          </Button>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-foreground transition-colors hover:bg-primary-soft lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <ReadingProgress />

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="absolute inset-x-0 top-full border-b border-border bg-background px-5 pb-6 pt-2 shadow-card lg:hidden"
          >
            <nav aria-label={t.mobileNav} className="flex flex-col">
              {nav.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-4 font-display text-lg font-semibold tracking-[-0.02em] text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button asChild size="lg" className="mt-6 w-full">
              <a href={cta} onClick={() => setMenuOpen(false)}>
                {t.cta}
              </a>
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
