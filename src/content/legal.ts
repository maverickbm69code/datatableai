import type { Localized, Section } from "@/content/types";

/**
 * Legal notice and privacy policy. Company identity fields are [À COMPLÉTER]
 * until provided; the privacy commitments are those already shown on the home page.
 */
export type LegalDoc = { eyebrow: string; title: string; intro: string; updated: string; sections: Section[] };

export const LEGAL_NOTICE: Localized<LegalDoc> = {
  fr: {
    eyebrow: "Informations légales",
    title: "Mentions légales",
    intro: "Cette page présente l'éditeur du site datableia.com, son directeur de la publication et son hébergeur, conformément à la loi pour la confiance dans l'économie numérique.",
    updated: "Dernière mise à jour : 8 décembre 2026",
    sections: [
      {
        id: "editeur",
        title: "Éditeur du site",
        blocks: [
          {
            ul: [
              "**Raison sociale** : [À COMPLÉTER]",
              "**Forme juridique et capital social** : [À COMPLÉTER]",
              "**Siège social** : [À COMPLÉTER : adresse complète], Paris",
              "**Immatriculation (RCS)** : [À COMPLÉTER]",
              "**SIRET** : [À COMPLÉTER]",
              "**Numéro de TVA intracommunautaire** : [À COMPLÉTER]",
              "**Téléphone** : 06 95 99 26 62",
              "**E-mail** : [À COMPLÉTER]",
            ],
          },
        ],
      },
      {
        id: "publication",
        title: "Directeur de la publication",
        blocks: [{ p: "[À COMPLÉTER : nom et qualité du directeur de la publication]" }],
      },
      {
        id: "hebergeur",
        title: "Hébergeur",
        blocks: [
          {
            ul: [
              "**Netlify, Inc.**",
              "**Adresse** : [À COMPLÉTER : adresse postale de l'hébergeur]",
              "**Site** : netlify.com",
            ],
          },
        ],
      },
      {
        id: "propriete",
        title: "Propriété intellectuelle",
        blocks: [
          { p: "La marque DaTable, son logo, les textes, visuels et guides publiés sur ce site sont la propriété de leur éditeur. Toute reproduction ou réutilisation, totale ou partielle, sans autorisation écrite préalable est interdite." },
        ],
      },
      {
        id: "responsabilite",
        title: "Responsabilité",
        blocks: [
          { p: "Les guides publiés sur ce site sont fournis à titre informatif. Les exemples chiffrés qu'ils contiennent sont fictifs et servent uniquement à illustrer une méthode de calcul." },
        ],
      },
      {
        id: "donnees",
        title: "Données personnelles",
        blocks: [{ p: "Le traitement de vos données personnelles est décrit dans notre [politique de confidentialité](/politique-de-confidentialite)." }],
      },
    ],
  },
  en: {
    eyebrow: "Legal information",
    title: "Legal notice",
    intro: "This page identifies the publisher of datableia.com, its publication director and its hosting provider.",
    updated: "Last updated: December 8, 2026",
    sections: [
      {
        id: "publisher",
        title: "Site publisher",
        blocks: [
          {
            ul: [
              "**Company name**: [À COMPLÉTER]",
              "**Legal form and share capital**: [À COMPLÉTER]",
              "**Registered office**: [À COMPLÉTER : full address], Paris, France",
              "**Company registration (RCS)**: [À COMPLÉTER]",
              "**SIRET**: [À COMPLÉTER]",
              "**EU VAT number**: [À COMPLÉTER]",
              "**US entity, if any**: [À COMPLÉTER]",
              "**Phone**: +33 6 95 99 26 62",
              "**Email**: [À COMPLÉTER]",
            ],
          },
        ],
      },
      {
        id: "director",
        title: "Publication director",
        blocks: [{ p: "[À COMPLÉTER : name and title of the publication director]" }],
      },
      {
        id: "hosting",
        title: "Hosting provider",
        blocks: [
          {
            ul: ["**Netlify, Inc.**", "**Address**: [À COMPLÉTER : hosting provider's postal address]", "**Website**: netlify.com"],
          },
        ],
      },
      {
        id: "ip",
        title: "Intellectual property",
        blocks: [
          { p: "The DaTable name and logo, and the text, visuals and guides published on this site belong to their publisher. Any full or partial reproduction or reuse without prior written permission is prohibited." },
        ],
      },
      {
        id: "liability",
        title: "Liability",
        blocks: [
          { p: "The guides on this site are provided for information only. The numbers used in their examples are made up and only illustrate a calculation method." },
        ],
      },
      {
        id: "personal-data",
        title: "Personal data",
        blocks: [{ p: "How we handle personal data is described in our [privacy policy](/en/privacy-policy)." }],
      },
    ],
  },
};

export const PRIVACY_POLICY: Localized<LegalDoc> = {
  fr: {
    eyebrow: "Confidentialité",
    title: "Politique de confidentialité",
    intro: "Cette politique explique quelles données DaTable collecte, pourquoi, combien de temps elles sont conservées et comment exercer vos droits. Vos données de caisse ne sont jamais revendues.",
    updated: "Dernière mise à jour : 8 décembre 2026",
    sections: [
      {
        id: "responsable",
        title: "Responsable du traitement",
        blocks: [
          { p: "Le responsable du traitement est [À COMPLÉTER : raison sociale et adresse de la société], éditeur du site datableia.com." },
          { p: "Contact pour toute question sur vos données : [À COMPLÉTER : adresse e-mail dédiée]." },
        ],
      },
      {
        id: "formulaire",
        title: "Données collectées par le formulaire de contact",
        blocks: [
          {
            table: {
              head: ["Donnée", "Pourquoi"],
              rows: [
                ["Adresse e-mail professionnelle", "Vous recontacter sous 48 heures"],
                ["Formule choisie, le cas échéant", "Préparer l'échange avec vous"],
                ["Langue du site et emplacement du formulaire", "Vous répondre dans la bonne langue"],
              ],
            },
          },
          { p: "**Base légale** : mesures précontractuelles prises à votre demande (article 6.1.b du RGPD)." },
          { p: "**Durée de conservation** : [À COMPLÉTER]." },
        ],
      },
      {
        id: "donnees-caisse",
        title: "Données de caisse confiées dans le cadre du service",
        blocks: [
          { p: "Lorsque vous utilisez DaTable, vos données de caisse sont traitées selon six engagements :" },
          {
            ol: [
              "**Accord signé d'abord** : un accord de confidentialité est signé avant tout export.",
              "**Jamais revendues** : vos données ne sont jamais revendues.",
              "**Comparaisons anonymes** : aucun nom d'établissement, seulement des moyennes.",
              "**Équipe protégée** : les noms des serveurs sont remplacés par un code.",
              "**Supprimées sur demande** : vos données sont effacées quand vous le voulez.",
              "**Hébergé en Europe** : les serveurs sont situés dans l'Union européenne.",
            ],
          },
          { p: "**Hébergeur des données de caisse** : [À COMPLÉTER]." },
          { p: "**Durée de conservation pendant et après l'abonnement** : [À COMPLÉTER]." },
        ],
      },
      {
        id: "destinataires",
        title: "Destinataires et sous-traitants",
        blocks: [
          { p: "Vos données sont destinées à l'équipe DaTable. Elles ne sont ni vendues ni louées." },
          {
            ul: [
              "**Netlify, Inc.** : hébergement du site et réception des formulaires de contact. Garanties encadrant le transfert de données hors de l'Union européenne : [À COMPLÉTER].",
              "**Autres sous-traitants** : [À COMPLÉTER : liste des autres prestataires ayant accès aux données]",
            ],
          },
        ],
      },
      {
        id: "cookies",
        title: "Cookies et mesure d'audience",
        blocks: [{ p: "[À COMPLÉTER : outil de mesure d'audience utilisé, cookies ou traceurs déposés, durée, et recueil du consentement le cas échéant]." }],
      },
      {
        id: "droits",
        title: "Vos droits",
        blocks: [
          { p: "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données." },
          { p: "Pour les exercer, écrivez à [À COMPLÉTER : adresse e-mail]. Vous pouvez aussi introduire une réclamation auprès de la CNIL (cnil.fr)." },
        ],
      },
    ],
  },
  en: {
    eyebrow: "Privacy",
    title: "Privacy policy",
    intro: "This policy explains what data DaTable collects, why, how long it is kept and how to exercise your rights. Your POS data is never shared, sold or resold.",
    updated: "Last updated: December 8, 2026",
    sections: [
      {
        id: "controller",
        title: "Who is responsible for your data",
        blocks: [
          { p: "The data controller is [À COMPLÉTER : company name and address], publisher of datableia.com." },
          { p: "Privacy contact: [À COMPLÉTER : dedicated email address]." },
        ],
      },
      {
        id: "form",
        title: "Data collected through the contact form",
        blocks: [
          {
            table: {
              head: ["Data", "Why"],
              rows: [
                ["Business email address", "To get back to you within 48 hours"],
                ["Selected plan, if any", "To prepare our conversation"],
                ["Site language and form location", "To reply in the right language"],
              ],
            },
          },
          { p: "**Legal basis (GDPR)**: steps taken at your request before entering into a contract (Article 6.1.b)." },
          { p: "**Retention period**: [À COMPLÉTER]." },
        ],
      },
      {
        id: "pos-data",
        title: "POS data shared as part of the service",
        blocks: [
          { p: "When you use DaTable, your POS data is handled under six commitments:" },
          {
            ol: [
              "**NDA signed first**: a confidentiality agreement is signed before any data leaves your POS.",
              "**Never sold**: your POS data is never shared, sold or resold.",
              "**Anonymous benchmarks**: no restaurant names, only averages.",
              "**Your staff stays protected**: server names are replaced with an ID code.",
              "**Deleted on request**: and automatically when your subscription ends.",
              "**GDPR compliant**: data hosted in the European Union.",
            ],
          },
          { p: "**POS data hosting provider**: [À COMPLÉTER]." },
          { p: "**Retention period**: [À COMPLÉTER]." },
        ],
      },
      {
        id: "recipients",
        title: "Recipients and service providers",
        blocks: [
          { p: "Your data is used by the DaTable team only. It is never sold or rented." },
          {
            ul: [
              "**Netlify, Inc.**: website hosting and contact form processing. Safeguards for transfers outside the European Union: [À COMPLÉTER].",
              "**Other service providers**: [À COMPLÉTER : list of other providers with access to data]",
            ],
          },
        ],
      },
      {
        id: "cookies",
        title: "Cookies and analytics",
        blocks: [{ p: "[À COMPLÉTER : analytics tool used, cookies or trackers set, duration, and how consent is collected where required]." }],
      },
      {
        id: "rights",
        title: "Your rights",
        blocks: [
          { p: "Under the GDPR you can access, correct, delete, restrict, object to and port your data." },
          { p: "US residents: [À COMPLÉTER : state privacy law disclosures (for example California CCPA/CPRA), if applicable]." },
          { p: "To exercise your rights, email [À COMPLÉTER : email address]." },
        ],
      },
    ],
  },
};
