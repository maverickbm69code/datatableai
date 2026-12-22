import { Link } from "@/lib/router";

import { Wordmark } from "@/components/site/logo";
import { SITE } from "@/content/site";

const linkClass = "hover:text-indigo-deep hover:underline";
const titleClass = "font-mono text-[12px] uppercase tracking-[0.14em] text-muted";

export function Footer() {
  const { company } = SITE;
  return (
    <footer className="border-t border-navy/10 bg-cream pb-24 md:pb-0">
      <div className="shell grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-[16ch] font-display text-[1.4rem] font-bold leading-tight tracking-[-0.03em]">{SITE.tagline}</p>
          {company.legalName ? (
            <p className="mt-4 text-[14.5px] text-muted">
              {company.legalName}
              {company.legalForm ? `, ${company.legalForm}` : ""}
            </p>
          ) : null}
        </div>

        <nav aria-label="Le site">
          <p className={titleClass}>Le site</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to="/" className={linkClass}>
                Accueil
              </Link>
            </li>
            <li>
              <a href="/#fonctionnalites" className={linkClass}>
                Fonctionnalités
              </a>
            </li>
            <li>
              <a href="/#methode" className={linkClass}>
                Notre méthode
              </a>
            </li>
            <li>
              <a href="/#tarifs" className={linkClass}>
                Abonnements
              </a>
            </li>
            <li>
              <Link to="/services/" className={linkClass}>
                Les analyses
              </Link>
            </li>
            <li>
              <Link to="/blog/" className={linkClass}>
                Guides pour restaurateurs
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Contact">
          <p className={titleClass}>Contact</p>
          <ul className="mt-3 space-y-2">
            {SITE.email ? (
              <li>
                <a href={`mailto:${SITE.email}`} className={linkClass}>
                  {SITE.email}
                </a>
              </li>
            ) : null}
            <li>
              <a href={SITE.phone.href} className={linkClass}>
                {SITE.phone.display}
              </a>
            </li>
            <li>
              <a href="/#rendez-vous" className={linkClass}>
                Prendre rendez-vous
              </a>
            </li>
            <li>
              <a href="/#analyse" className={linkClass}>
                Demander mon analyse gratuite
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Informations légales">
          <p className={titleClass}>Informations</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to="/mentions-legales" className={linkClass}>
                Mentions légales
              </Link>
            </li>
            <li>
              <Link to="/confidentialite" className={linkClass}>
                Politique de confidentialité
              </Link>
            </li>
            <li>
              <Link to="/securite" className={linkClass}>
                Sécurité et confidentialité
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-navy/10 py-5">
        <p className="shell text-[14px] text-muted">© {new Date().getFullYear()} DaTable. Tous droits réservés.</p>
        <p className="shell mt-2 text-[14px] text-muted">
          Site créé par{" "}
          <a href="https://lr-agency.fr" target="_blank" rel="noopener" className="text-navy underline underline-offset-4 hover:text-indigo">
            lr-agency.fr
          </a>
        </p>
      </div>
    </footer>
  );
}
