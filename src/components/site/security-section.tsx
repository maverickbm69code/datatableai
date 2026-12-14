import { ArrowRight, EyeOff, FileSignature, Plug, Trash2, UserRound, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "@/lib/router";

import { Reveal } from "@/components/motion/reveal";
import { claimById } from "@/content/claims";

/** Les cartes viennent de claims.ts : seules celles marquées `verifie: true` existent. */
const ITEMS: { id: string; Icon: LucideIcon }[] = [
  { id: "accord-signe", Icon: FileSignature },
  { id: "pas-acces-caisse", Icon: Plug },
  { id: "jamais-revendues", Icon: EyeOff },
  { id: "equipe-anonymisee", Icon: UserRound },
  { id: "acces-limite", Icon: Users },
  { id: "suppression-fin", Icon: Trash2 },
];

export function SecuritySection() {
  const cards = ITEMS.map(({ id, Icon }) => ({ claim: claimById(id), Icon })).filter((c) => c.claim);
  return (
    <section id="securite" aria-labelledby="titre-secu" className="on-navy bg-navy py-16 text-white md:py-24">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Sécurité et confidentialité</p>
          <h2 id="titre-secu" className="h2 mt-3 max-w-[20ch] !text-white">
            Vos chiffres restent les vôtres.
          </h2>
          <p className="mt-4 max-w-[40rem] text-[1.1rem] text-white/80">
            Vos marges, vos factures et vos chiffres sont des informations sensibles. Nous les traitons avec sérieux et discrétion. Voici ce que nous nous engageons à faire, et à ne jamais faire.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ claim, Icon }, i) => (
            <li key={claim!.id}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="hover-lift h-full rounded-lg border border-white/12 bg-white/[0.05] p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-indigo/25 text-indigo-soft">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[1.2rem] font-bold leading-snug tracking-[-0.02em] !text-white">{claim!.titre}</h3>
                  <p className="mt-2 text-[15.5px] text-white/75">{claim!.texte}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal delay={0.1} className="mt-10">
          <Link
            to="/securite"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/30 px-5 py-3 font-semibold text-white hover:border-white hover:bg-white/10"
          >
            Tout lire sur la page Sécurité <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
