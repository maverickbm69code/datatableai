import { LegalLayout } from "@/components/site/legal-layout";
import { SITE } from "@/content/site";
import { usePageMeta } from "@/lib/use-page-meta";

/** Seules les informations communiquées sont publiées. Une information manquante n'est jamais remplacée par un repère ou une valeur inventée. */
export default function MentionsLegales() {
  const c = SITE.company;
  usePageMeta({
    title: "Mentions légales | DaTable",
    description: "Mentions légales du site DaTable : éditeur, directeur de la publication, hébergeur, propriété intellectuelle et responsabilité.",
    path: "/mentions-legales/",
  });

  const adresse = [c.address, c.postalCity].filter(Boolean).join(", ");
  // Ligne RCS publiée seulement avec un numéro : la ville seule (non vérifiée auprès du greffe) n'est pas affichée.
  const rcs = c.rcsNumber && c.rcsCity ? `${c.rcsNumber} RCS ${c.rcsCity}` : null;

  return (
    <LegalLayout title="Mentions légales" intro="Conformément à la loi pour la confiance dans l'économie numérique, voici les informations relatives à l'éditeur de ce site.">
      <section aria-labelledby="ml-editeur">
        <h2 id="ml-editeur">Éditeur du site</h2>
        <p>
          {c.legalName ? (
            <>
              <strong>{c.legalName}</strong>
              {c.legalForm ? `, ${c.legalForm}` : ""}
              <br />
            </>
          ) : null}
          {c.capital ? (
            <>
              Capital social : {c.capital}
              <br />
            </>
          ) : null}
          {adresse ? (
            <>
              Siège social : {adresse}
              <br />
            </>
          ) : null}
          {rcs ? (
            <>
              {rcs}
              <br />
            </>
          ) : null}
          {c.vat ? <>TVA intracommunautaire : {c.vat}</> : null}
        </p>
        <p>
          {c.publisher ? (
            <>
              Directeur de la publication : {c.publisher}
              <br />
            </>
          ) : null}
          {SITE.email ? (
            <>
              E-mail :{" "}
              <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
                {SITE.email}
              </a>
              <br />
            </>
          ) : null}
          Téléphone :{" "}
          <a href={SITE.phone.href} className="underline underline-offset-4">
            {SITE.phone.display}
          </a>
          <br />
          Site : {SITE.url.replace(/^https?:\/\//, "")}
        </p>
      </section>

      {c.host ? (
        <section aria-labelledby="ml-hebergement">
          <h2 id="ml-hebergement">Hébergement</h2>
          <p>
            Ce site est hébergé par {c.host}
            {c.hostAddress ? ` (${c.hostAddress})` : ""}.
          </p>
        </section>
      ) : null}

      <section aria-labelledby="ml-pi">
        <h2 id="ml-pi">Propriété intellectuelle</h2>
        <p>
          Les contenus originaux de DaTable, notamment ses textes, éléments graphiques, logiciels, méthodologies et rapports, sont protégés par
          les dispositions applicables en matière de propriété intellectuelle. Toute reproduction, représentation ou adaptation, totale ou
          partielle, sans autorisation écrite préalable de DaTable est interdite, sauf exceptions prévues par la loi.
        </p>
        <p>
          Les droits appartenant aux clients et aux tiers (marques, logos, données, contenus) restent la propriété de leurs titulaires. Leur
          présence sur ce site n'emporte aucune cession de droits.
        </p>
        <p>Les exemples de rapport présentés sont des démonstrations fondées sur des données fictives, signalées comme telles.</p>
      </section>

      <section aria-labelledby="ml-resp">
        <h2 id="ml-resp">Responsabilité</h2>
        <p>
          DaTable fournit des prestations d'analyse de données et d'aide à la décision. Les recommandations et les estimations financières
          qu'elle formule ne constituent pas une garantie de résultats économiques.
        </p>
        <p>
          Les décisions opérationnelles et commerciales relèvent de la responsabilité du restaurateur, sans exclure les responsabilités légales
          et contractuelles de DaTable.
        </p>
      </section>

      <section aria-labelledby="ml-donnees">
        <h2 id="ml-donnees">Données personnelles</h2>
        <p>
          Les informations sur le traitement de vos données figurent dans la{" "}
          <a href="/confidentialite" className="underline underline-offset-4">
            politique de confidentialité
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
