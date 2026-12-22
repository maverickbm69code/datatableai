import type { ReactElement } from "react";

import { ButtonLink } from "@/components/ui/button";
import { SITE } from "@/content/site";
import { ALL_PAGES, GUIDES, HUBS, SERVICES, pageByPath, type SeoPage } from "@/content/seo-pages";
import NotFound from "@/pages/not-found";
import { Link } from "@/lib/router";
import { usePageMeta } from "@/lib/use-page-meta";

const LABELS: Record<string, string> = {
  "/securite/": "Sécurité et confidentialité",
  "/services/": "Toutes les analyses",
  "/blog/": "Tous les guides",
};

const proseClass =
  "[&_h2]:font-display [&_h2]:text-[1.5rem] [&_h2]:font-bold [&_h2]:tracking-[-0.02em] [&_li]:mt-2 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6";

function Crumbs({ items }: { items: { to: string; label: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="text-[14.5px] text-muted">
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((item, i) => (
          <li key={item.to} className="flex items-center gap-2">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {i < items.length - 1 ? (
              <Link to={item.to} className="hover:text-indigo-deep hover:underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-navy">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Cta() {
  return (
    <aside className="mt-14 rounded-lg bg-navy p-7 text-white md:p-9" aria-label="Demander une analyse">
      <p className="font-display text-[1.5rem] font-bold leading-tight tracking-[-0.025em]">Voir ce que cela donne pour votre établissement.</p>
      <p className="mt-3 max-w-[40rem] text-white/80">
        L'analyse découverte est gratuite : nous comparons votre carte publique à 10 restaurants de votre quartier. Résultat sous 48 h, sans accès à votre
        caisse.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/#analyse" variant="onNavy">
          Demander mon analyse gratuite
        </ButtonLink>
        <ButtonLink href="/#rendez-vous" variant="ghostOnNavy">
          Réserver un rendez-vous
        </ButtonLink>
      </div>
    </aside>
  );
}

function Related({ paths }: { paths: string[] }) {
  if (!paths.length) return null;
  return (
    <nav aria-label="Pages liées" className="mt-12">
      <h2 className="font-display text-[1.25rem] font-bold tracking-[-0.02em]">Pour aller plus loin</h2>
      <ul className="mt-3 space-y-2">
        {paths.map((p) => {
          const page = pageByPath(p);
          return (
            <li key={p}>
              <Link to={p} className="font-semibold text-indigo-deep hover:underline">
                {page?.h1 ?? LABELS[p] ?? p}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function ContentPage({ page }: { page: SeoPage }) {
  usePageMeta({ title: page.title, description: page.description, path: page.path });
  const hub = page.kind === "service" ? HUBS.services : HUBS.blog;
  const crumbs = [
    { to: "/", label: "Accueil" },
    { to: hub.path, label: page.kind === "service" ? "Analyses" : "Guides" },
    { to: page.path, label: page.h1 },
  ];
  return (
    <article className="shell max-w-[820px] py-14 md:py-20">
      <Crumbs items={crumbs} />
      <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight tracking-[-0.035em]">{page.h1}</h1>
      {page.published ? (
        <p className="mt-3 text-[14.5px] text-muted">
          Par l'équipe {SITE.name} · <time dateTime={page.published}>14 décembre 2026</time> · {page.minutes} min de lecture
        </p>
      ) : null}
      <p className="lead mt-5">{page.intro}</p>
      <div className={`mt-10 space-y-10 ${proseClass}`}>
        {page.blocks.map((block) => (
          <section key={block.h2}>
            <h2>{block.h2}</h2>
            {block.formula ? (
              <div className="mt-3 space-y-2 rounded-md border border-navy/10 bg-paper p-4 font-mono text-[14.5px] leading-relaxed">
                {block.formula.map((f) => (
                  <p key={f} className="!mt-0">
                    {f}
                  </p>
                ))}
              </div>
            ) : null}
            {block.p?.map((t) => <p key={t}>{t}</p>)}
            {block.ul ? (
              <ul>
                {block.ul.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        {page.faq?.length ? (
          <section>
            <h2>Questions fréquentes</h2>
            {page.faq.map((f) => (
              <div key={f.q} className="mt-4">
                <h3 className="font-display text-[1.1rem] font-bold">{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        ) : null}
      </div>
      <Cta />
      <Related paths={page.related} />
    </article>
  );
}

function HubPage({ kind }: { kind: "services" | "blog" }) {
  const hub = HUBS[kind];
  usePageMeta({ title: hub.title, description: hub.description, path: hub.path });
  const list = kind === "services" ? SERVICES : GUIDES;
  return (
    <div className="shell max-w-[900px] py-14 md:py-20">
      <Crumbs items={[{ to: "/", label: "Accueil" }, { to: hub.path, label: kind === "services" ? "Analyses" : "Guides" }]} />
      <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.2rem)] font-bold leading-tight tracking-[-0.035em]">{hub.h1}</h1>
      <p className="lead mt-5">{hub.intro}</p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {list.map((p) => (
          <li key={p.path} className="rounded-lg border border-navy/10 bg-paper p-5 shadow-card">
            <h2 className="font-display text-[1.2rem] font-bold leading-snug tracking-[-0.02em]">
              <Link to={p.path} className="hover:text-indigo-deep hover:underline">
                {p.h1}
              </Link>
            </h2>
            <p className="mt-2 text-[15.5px] text-muted">{p.card}</p>
          </li>
        ))}
      </ul>
      <Cta />
    </div>
  );
}

/** Aiguillage des pages de contenu : retourne null si l'adresse n'en fait pas partie. */
export function seoComponentFor(pathname: string): (() => ReactElement) | null {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (path === HUBS.services.path) return () => <HubPage kind="services" />;
  if (path === HUBS.blog.path) return () => <HubPage kind="blog" />;
  const page = ALL_PAGES.find((p) => p.path === path);
  return page ? () => <ContentPage page={page} /> : null;
}

export default function SeoRoute({ pathname }: { pathname: string }) {
  const Component = seoComponentFor(pathname);
  return Component ? <Component /> : <NotFound />;
}
