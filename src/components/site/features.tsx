import { ArrowRight, MapPin, Receipt, Tags, Users, type LucideIcon } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { FAMILLES, modulesVisibles, type Famille } from "@/content/modules";

const ICONS: Record<Famille, LucideIcon> = { offre: Tags, equipe: Users, marche: MapPin, achats: Receipt };

/** Demande à l'exemple de rapport d'ouvrir l'onglet qui illustre ce module. */
function openExample(id: string) {
  window.dispatchEvent(new CustomEvent("datable:exemple", { detail: id }));
}

/** Les fonctionnalités, présentées comme un seul écosystème : tout converge vers le rapport mensuel. */
export function Features() {
  const modules = modulesVisibles();
  return (
    <section id="fonctionnalites" aria-labelledby="titre-fonctionnalites" className="py-16 md:py-24">
      <div className="shell">
        <Reveal className="text-center">
          <p className="eyebrow">Fonctionnalités</p>
          <h2 id="titre-fonctionnalites" className="h2 mx-auto mt-3 max-w-[24ch]">
            Toutes vos données. Une seule vision.
          </h2>
          <p className="lead mx-auto mt-4 max-w-[40rem]">
            DaTable ne vous livre pas des outils séparés. Il croise les données de votre établissement, du prix de la carte à la facture du
            fournisseur, pour que chaque analyse éclaire les autres.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-[72rem]">
          <div className="relative flex flex-col items-center" aria-hidden="true">
            <span className="hub-logo relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-2 border-indigo/25 bg-white shadow-lift ring-8 ring-cream">
              <img src="/logo-mark.png" alt="" width={56} height={56} className="h-14 w-14" decoding="async" loading="lazy" />
            </span>
          </div>
          <p className="mt-4 mb-8 text-center font-display text-[1.15rem] font-semibold tracking-[-0.02em]">
            Croisé dans votre rapport mensuel
          </p>

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {FAMILLES.map((famille, i) => {
              const Icon = ICONS[famille.id];
              const items = modules.filter((m) => m.famille === famille.id);
              if (items.length === 0) return null;
              return (
                <li key={famille.id}>
                  <Reveal delay={i * 0.07} className="h-full">
                    <article className="hover-lift flex h-full flex-col rounded-lg border border-navy/10 bg-paper p-6 shadow-card">
                      <span className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-[1.25rem] font-bold leading-snug tracking-[-0.025em]">{famille.titre}</h3>
                      <p className="mt-1 text-[15px] leading-snug text-muted">{famille.accroche}</p>
                      <ul className="mt-5 flex flex-1 flex-col gap-5 border-t border-navy/10 pt-5">
                        {items.map((module) => (
                          <li key={module.id}>
                            <p className="font-semibold leading-snug">{module.nom}</p>
                            <p className="mt-1 text-[14.5px] leading-snug text-muted">{module.texte}</p>
                            {module.exemple ? (
                              <a
                                href="#exemple"
                                onClick={() => openExample(module.exemple!)}
                                className="group mt-2 inline-flex min-h-[32px] items-center gap-1.5 text-[14.5px] font-semibold text-indigo-deep"
                              >
                                Voir l'exemple
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                              </a>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
