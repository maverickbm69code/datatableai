import { LegalLayout } from "@/components/site/legal-layout";
import { claimById } from "@/content/claims";
import { SITE } from "@/content/site";
import { usePageMeta } from "@/lib/use-page-meta";

const MISE_A_JOUR = "14 décembre 2026";

const PRESTATAIRES = [
  {
    nom: "Netlify",
    role: "Hébergement du site et diffusion des pages.",
    donnees: "Données techniques de connexion (adresse IP, date, page demandée), comme pour tout site web.",
    lieu: "Société établie aux États-Unis : des traitements hors de l'Union européenne sont possibles.",
  },
  {
    nom: "Netlify Forms",
    role: "Réception et stockage de votre demande d'analyse, ainsi que l'envoi du message qui nous prévient d'une nouvelle demande.",
    donnees: "Adresse e-mail, nom du restaurant, ville, date et version de votre consentement. Netlify peut aussi enregistrer des données techniques de l'envoi (adresse IP, navigateur).",
    lieu: "Société établie aux États-Unis : des traitements hors de l'Union européenne sont possibles.",
  },
  {
    nom: "Yuply",
    role: "Agenda de prise de rendez-vous, affiché seulement après votre clic.",
    donnees: "Informations saisies dans l'agenda (nom, coordonnées, créneau choisi).",
    lieu: "Lieu de traitement précisé sur demande. Les éventuels cookies déposés par l'agenda dépendent de Yuply.",
  },
  {
    nom: "Anthropic (outil d'intelligence artificielle)",
    role: "Aide à la lecture, au croisement et à la comparaison des données lors des analyses.",
    donnees: "Les contenus nécessaires à l'analyse. Pour l'analyse gratuite : des informations publiques (carte, avis).",
    lieu: "Société établie aux États-Unis : des traitements hors de l'Union européenne sont possibles.",
  },
];

const DROITS = [
  "Droit d'accès à vos données.",
  "Droit de rectification.",
  "Droit à l'effacement.",
  "Droit d'opposition.",
  "Droit à la limitation du traitement.",
  "Droit à la portabilité.",
  "Droit de retirer votre consentement à tout moment, lorsque celui-ci est la base du traitement.",
];

export default function Confidentialite() {
  usePageMeta({
    title: "Politique de confidentialité | DaTable",
    description:
      "Quelles données DaTable collecte via ce site et auprès de ses clients, pourquoi, avec quels prestataires, combien de temps, et comment exercer vos droits.",
    path: "/confidentialite/",
  });
  const c = SITE.company;
  const contact = SITE.email;
  const confidentialite = ["accord-signe", "pas-acces-caisse", "jamais-revendues", "comparaisons-anonymes", "pas-de-citation", "acces-limite"]
    .map((id) => claimById(id))
    .filter((x) => x !== undefined);
  const fin = ["suppression-demande", "suppression-fin"].map((id) => claimById(id)).filter((x) => x !== undefined);
  const cookies = claimById("pas-de-cookies");
  const https = claimById("https");

  return (
    <LegalLayout
      title="Politique de confidentialité"
      intro="Ce que DaTable fait des données : celles des visiteurs de ce site, et celles que les établissements clients lui confient."
    >
      <p className="font-mono text-[13px] text-muted">Dernière mise à jour : {MISE_A_JOUR}</p>

      <section aria-labelledby="pc-1">
        <h2 id="pc-1">1. Engagement de confidentialité</h2>
        <p>
          Vos marges, vos factures et vos chiffres sont des informations sensibles. DaTable les traite avec sérieux et discrétion. Des
          engagements de confidentialité sont conclus avec les clients avant tout échange de données.
        </p>
        <p>
          Cette politique distingue deux situations : les données des <strong>visiteurs du site</strong> (demande d'analyse, prise de
          rendez-vous) et les données <strong>confiées par les établissements clients</strong> pour leurs analyses.
        </p>
      </section>

      <section aria-labelledby="pc-2">
        <h2 id="pc-2">2. Responsable du traitement</h2>
        <p>
          Pour les données des visiteurs du site, le responsable du traitement est {c.legalName ?? "DaTable"}
          {c.legalForm ? `, ${c.legalForm}` : ""}
          {c.address ? `, ${[c.address, c.postalCity].filter(Boolean).join(", ")}` : ""}, représentée par {c.publisher ?? "son dirigeant"}.
        </p>
        <p>
          Pour les données issues de l'activité d'un établissement client (rapports de caisse, factures, carte), DaTable intervient en règle
          générale pour le compte de l'établissement, qui reste responsable de ces données. Les conditions de ce traitement sont précisées par
          écrit avant tout échange.
        </p>
      </section>

      <section aria-labelledby="pc-3">
        <h2 id="pc-3">3. Données collectées</h2>
        <p>
          <strong>Visiteurs du site</strong>
        </p>
        <ul>
          <li>Votre adresse e-mail, le nom de votre restaurant et votre ville, saisis dans le formulaire de demande d'analyse.</li>
          <li>La date et la version du texte de consentement que vous avez accepté.</li>
          <li>Des données techniques accompagnant l'envoi du formulaire (adresse IP, navigateur), enregistrées par notre hébergeur pour lutter contre les envois abusifs.</li>
          <li>Si vous utilisez l'agenda : les informations que vous y saisissez (nom, coordonnées, créneau).</li>
        </ul>
        <p>
          <strong>Établissements clients</strong>
        </p>
        <ul>
          <li>
            Les rapports exportés de la caisse, les factures fournisseurs et la carte que l'établissement choisit de nous transmettre. Les
            collaborateurs y sont désignés par un code dans nos analyses.
          </li>
          <li>Des informations publiques : cartes, prix et avis des établissements voisins.</li>
        </ul>
      </section>

      <section aria-labelledby="pc-4">
        <h2 id="pc-4">4. Finalités</h2>
        <ul>
          <li>Répondre à votre demande et réaliser votre analyse découverte gratuite.</li>
          <li>Organiser et tenir un rendez-vous.</li>
          <li>Réaliser, pour les clients, les analyses et le suivi mensuel.</li>
          <li>Protéger le site contre les envois abusifs.</li>
          <li>Respecter nos obligations légales.</li>
        </ul>
      </section>

      <section aria-labelledby="pc-5">
        <h2 id="pc-5">5. Bases légales</h2>
        <ul>
          <li>
            <strong>Votre consentement</strong> pour la demande d'analyse gratuite, que vous donnez en cochant la case du formulaire et que vous
            pouvez retirer à tout moment.
          </li>
          <li>
            <strong>Les mesures précontractuelles et l'exécution du contrat</strong> pour les rendez-vous et les prestations d'analyse.
          </li>
          <li>
            <strong>Notre intérêt légitime</strong> à protéger le site contre les abus.
          </li>
          <li>
            <strong>Nos obligations légales</strong>, par exemple comptables.
          </li>
        </ul>
      </section>

      <section aria-labelledby="pc-6">
        <h2 id="pc-6">6. Destinataires</h2>
        <p>
          Vos données sont accessibles à l'équipe DaTable habilitée et aux prestataires techniques listés au point 9, dans la limite de leur rôle.
          Elles peuvent être communiquées à une autorité lorsque la loi l'exige. Elles ne sont jamais vendues.
        </p>
      </section>

      <section aria-labelledby="pc-7">
        <h2 id="pc-7">7. Confidentialité des informations clients</h2>
        <ul className="!list-none !pl-0">
          {confidentialite.map((claim) => (
            <li key={claim.id}>
              <strong>{claim.titre}.</strong> {claim.texte}
            </li>
          ))}
        </ul>
        <p>
          Voir aussi la page <a href="/securite" className="underline underline-offset-4">Sécurité et confidentialité</a>.
        </p>
      </section>

      <section aria-labelledby="pc-8">
        <h2 id="pc-8">8. Utilisation de l'intelligence artificielle</h2>
        <p>
          DaTable utilise des outils technologiques et d'intelligence artificielle pour lire, croiser et comparer les données lors de ses
          analyses. Les chiffres sont contrôlés puis commentés avec vous : les recommandations sont une aide à la décision, et DaTable ne prend
          aucune décision automatisée produisant des effets juridiques à votre égard.
        </p>
        <p>
          Les conditions dans lesquelles chaque prestataire d'intelligence artificielle peut utiliser les contenus qui lui sont transmis,
          notamment pour améliorer ses modèles, sont fixées par son contrat et par les paramètres de notre compte. Les outils utilisés vous
          sont indiqués par écrit avant tout échange de données.
        </p>
      </section>

      <section aria-labelledby="pc-9">
        <h2 id="pc-9">9. Hébergement et sous-traitants</h2>
        <p>Voici les prestataires techniques utilisés pour ce site et pour les analyses, et ce que chacun traite.</p>
        <ul className="!list-none !pl-0 grid gap-4 md:grid-cols-2">
          {PRESTATAIRES.map((p) => (
            <li key={p.nom} className="rounded-lg border border-navy/10 bg-paper p-5">
              <p className="font-display text-[1.1rem] font-bold tracking-[-0.02em]">{p.nom}</p>
              <dl className="mt-2 space-y-2 text-[15px]">
                <div>
                  <dt className="font-semibold">Rôle</dt>
                  <dd className="text-muted">{p.role}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Données concernées</dt>
                  <dd className="text-muted">{p.donnees}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Localisation</dt>
                  <dd className="text-muted">{p.lieu}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pc-10">
        <h2 id="pc-10">10. Transferts hors de l'Union européenne</h2>
        <p>
          Certains de ces prestataires sont établis hors de l'Union européenne ou peuvent y traiter des données, notamment aux États-Unis.
          Lorsqu'un tel transfert a lieu, il doit reposer sur un mécanisme reconnu par le RGPD (décision d'adéquation, clauses contractuelles
          types ou équivalent). Pour obtenir des précisions, écrivez à {contact ?? "DaTable"}.
        </p>
      </section>

      <section aria-labelledby="pc-11">
        <h2 id="pc-11">11. Durées de conservation</h2>
        <ul>
          <li>
            <strong>Demande d'analyse :</strong> vos données sont conservées le temps nécessaire au traitement de votre demande et au suivi de
            notre relation, puis supprimées ou anonymisées. Vous pouvez demander leur suppression à tout moment.
          </li>
          {fin.map((claim) => (
            <li key={claim.id}>
              <strong>Données des clients :</strong> {claim.texte}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pc-12">
        <h2 id="pc-12">12. Cookies et traceurs</h2>
        <p>{cookies?.texte}</p>
        <p>
          Aucune mesure d'audience n'est installée à ce jour. Si une solution respectueuse de la vie privée était ajoutée, cette page serait mise
          à jour avant sa mise en service.
        </p>
      </section>

      <section aria-labelledby="pc-13">
        <h2 id="pc-13">13. Sécurité des données</h2>
        <p>
          {https?.texte} L'accès aux données des clients est limité aux personnes qui en ont strictement besoin. Aucun système n'est infaillible :
          DaTable met en œuvre des mesures raisonnables pour protéger vos données et vous informe en cas de violation les concernant, conformément
          à la loi.
        </p>
      </section>

      <section aria-labelledby="pc-14">
        <h2 id="pc-14">14. Vos droits</h2>
        <ul>
          {DROITS.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p>
          Pour les exercer, écrivez à{" "}
          {contact ? (
            <a href={`mailto:${contact}`} className="underline underline-offset-4">
              {contact}
            </a>
          ) : (
            "DaTable"
          )}
          . Nous répondons dans un délai d'un mois. Si vous êtes salarié ou client d'un établissement qui nous confie ses données, vous pouvez
          aussi vous adresser directement à lui.
        </p>
      </section>

      <section aria-labelledby="pc-15">
        <h2 id="pc-15">15. Réclamation auprès de la CNIL</h2>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la Commission nationale de
          l'informatique et des libertés (CNIL) :{" "}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            www.cnil.fr
          </a>
          .
        </p>
      </section>

      <section aria-labelledby="pc-16">
        <h2 id="pc-16">16. Contact et mise à jour</h2>
        <p>
          Contact :{" "}
          {contact ? (
            <a href={`mailto:${contact}`} className="underline underline-offset-4">
              {contact}
            </a>
          ) : (
            "voir la page Mentions légales"
          )}
          . Cette politique peut évoluer. La date de dernière mise à jour figure en haut de la page.
        </p>
      </section>
    </LegalLayout>
  );
}
