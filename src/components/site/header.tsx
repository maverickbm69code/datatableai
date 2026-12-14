import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "@/lib/router";

import { Wordmark } from "@/components/site/logo";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const CTA_LABEL = "Demander mon analyse gratuite";
export const CTA2_LABEL = "Réserver un rendez-vous";

const NAV = [
  { href: "/#fonctionnalites", label: "Fonctionnalités" },
  { href: "/#exemple", label: "Rapport" },
  { href: "/#simulateur", label: "Simulateur" },
  { href: "/#methode", label: "Méthode" },
  { href: "/#tarifs", label: "Abonnements" },
  { href: "/#securite", label: "Sécurité" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-200",
        scrolled || open ? "border-navy/10 bg-cream/95 backdrop-blur" : "border-transparent bg-cream/80 backdrop-blur-sm",
      )}
    >
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Aller au contenu
      </a>
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="DaTable, retour à l'accueil" className="rounded-md" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-1 xl:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="nav-link whitespace-nowrap rounded-md px-2.5 py-2 text-[15px] font-medium text-muted hover:text-navy">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/#analyse" className="hidden min-h-[44px] whitespace-nowrap px-4 py-2 text-[15px] lg:inline-flex">
            {CTA_LABEL}
          </ButtonLink>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-12 w-12 items-center justify-center rounded-md text-navy hover:bg-indigo-pale xl:hidden"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="menu-mobile" className="border-t border-navy/10 bg-cream xl:hidden">
          <nav aria-label="Navigation mobile" className="shell flex flex-col py-2">
            {NAV.map((item, index) => (
              <a
                key={item.href}
                ref={index === 0 ? firstLink : undefined}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-navy/10 py-4 font-display text-[19px] font-semibold tracking-[-0.02em]"
              >
                {item.label}
              </a>
            ))}
            <a href="/#rendez-vous" onClick={() => setOpen(false)} className="border-b border-navy/10 py-4 font-display text-[19px] font-semibold tracking-[-0.02em]">
              {CTA2_LABEL}
            </a>
            <Link to="/securite" onClick={() => setOpen(false)} className="py-4 text-[15.5px] text-muted underline underline-offset-4">
              Page Sécurité et confidentialité
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
