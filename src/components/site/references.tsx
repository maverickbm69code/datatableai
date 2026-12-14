import { visibleReferences } from "@/content/references";

/**
 * Bandeau tout en haut de l'accueil : les restaurants qui utilisent déjà DaTable.
 * N'existe que si au moins une référence a un accord écrit (content/references.ts).
 */
export function References() {
  const items = visibleReferences();
  if (items.length === 0) return null;
  return (
    <section aria-label="Restaurants qui utilisent déjà DaTable" className="border-b border-navy/10 bg-paper">
      <div className="shell flex flex-col items-center gap-x-10 gap-y-3 py-5 md:flex-row md:justify-center">
        <p className="shrink-0 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-muted">Ils utilisent déjà DaTable</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-9 gap-y-3">
          {items.map((ref) => (
            <li key={ref.nom}>
              {ref.logo && !ref.anonyme ? (
                <img
                  src={ref.logo}
                  alt={ref.nom}
                  className={`ref-logo mix-blend-multiply ${ref.large ? "h-auto w-56" : "h-[4.5rem] w-auto"}`}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="ref-logo inline-block cursor-default font-display text-[1.15rem] font-bold tracking-[-0.025em]">
                  {ref.anonyme ? ref.texte ?? ref.nom : ref.nom}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
