import { GUIDES, SERVICES } from "@/content/seo-pages";
import { Link } from "@/lib/router";

/** Liens vers les pages d'analyses et les guides : maillage interne depuis l'accueil, en vrais liens HTML. */
export function Resources() {
  return (
    <section aria-labelledby="titre-ressources" className="py-14 md:py-20">
      <div className="shell">
        <p className="eyebrow">Pour aller plus loin</p>
        <h2 id="titre-ressources" className="h2 mt-3 max-w-[26ch]">
          Comprendre vos chiffres, analyse par analyse.
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <nav aria-label="Les analyses DaTable">
            <h3 className="font-display text-[1.2rem] font-bold">Les analyses</h3>
            <ul className="mt-3 space-y-2">
              {SERVICES.map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="text-indigo-deep hover:underline">
                    {s.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Les guides pour restaurateurs">
            <h3 className="font-display text-[1.2rem] font-bold">Les guides</h3>
            <ul className="mt-3 space-y-2">
              {GUIDES.map((g) => (
                <li key={g.path}>
                  <Link to={g.path} className="text-indigo-deep hover:underline">
                    {g.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
