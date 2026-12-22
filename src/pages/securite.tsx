import { Check } from "lucide-react";

import { LegalLayout } from "@/components/site/legal-layout";
import { ButtonLink } from "@/components/ui/button";
import { claimById } from "@/content/claims";
import { SITE } from "@/content/site";
import { usePageMeta } from "@/lib/use-page-meta";

const GROUPES: { titre: string; ids: string[] }[] = [
  { titre: "Avant tout échange", ids: ["accord-signe", "pas-acces-caisse", "analyse-sans-caisse"] },
  { titre: "Ce que nous faisons de vos données", ids: ["jamais-revendues", "comparaisons-anonymes", "equipe-anonymisee", "pas-donnees-clients"] },
  { titre: "Qui voit vos données", ids: ["acces-limite", "pas-de-citation"] },
  { titre: "Quand vous arrêtez", ids: ["suppression-demande", "suppression-fin"] },
  { titre: "Ce site", ids: ["https", "pas-de-cookies"] },
];

export default function Securite() {
  usePageMeta({
    title: "Sécurité et confidentialité | DaTable",
    description: "Confidentialité signée avant tout échange, aucun accès à votre caisse, données jamais revendues, équipe anonymisée. Ce que DaTable fait et ne fait pas de vos données.",
    path: "/securite/",
  });
  return (
    <LegalLayout
      title="Sécurité et confidentialité"
      intro="Vos données de caisse sont les vôtres. Voici, en clair, ce que nous faisons et ce que nous ne faisons jamais."
    >
      {GROUPES.map((groupe) => {
        const claims = groupe.ids.map((id) => claimById(id)).filter((c) => c !== undefined);
        if (claims.length === 0) return null;
        return (
          <section key={groupe.titre} aria-labelledby={`g-${groupe.titre}`}>
            <h2 id={`g-${groupe.titre}`}>{groupe.titre}</h2>
            <ul className="!list-none !pl-0">
              {claims.map((claim) => (
                <li key={claim.id} className="flex gap-3">
                  <Check className="mt-1.5 h-5 w-5 shrink-0 text-ok" aria-hidden="true" />
                  <span>
                    <strong>{claim.titre}.</strong> {claim.texte}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <section aria-labelledby="g-limites">
        <h2 id="g-limites">Notre approche</h2>
        <p>
          Aucun système n'est infaillible, et nous ne vous promettons pas le « risque zéro ». Nous limitons les accès à l'essentiel, nous
          signons nos engagements avant tout échange et nous vous disons clairement quels prestataires techniques interviennent. Le détail
          figure dans la{" "}
          <a href="/confidentialite" className="underline underline-offset-4">
            politique de confidentialité
          </a>
          .
        </p>
      </section>

      <section className="rounded-lg bg-indigo-pale p-6">
        <h2>Une question avant de nous transmettre quoi que ce soit ?</h2>
        <p>
          Posez-la nous
          {SITE.email ? (
            <>
              {" "}
              à{" "}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-indigo-deep underline underline-offset-4">
                {SITE.email}
              </a>
            </>
          ) : null}
          , ou appelez le{" "}
          <a href={SITE.phone.href} className="font-semibold text-indigo-deep underline underline-offset-4">
            {SITE.phone.display}
          </a>
          . Vous pouvez aussi demander votre analyse gratuite : elle se fait sur votre carte publique, sans rien nous transmettre d'autre qu'un e-mail, le
          nom de votre restaurant et votre ville.
        </p>
        <div className="mt-5">
          <ButtonLink href="/#analyse">Demander mon analyse gratuite</ButtonLink>
        </div>
      </section>
    </LegalLayout>
  );
}
