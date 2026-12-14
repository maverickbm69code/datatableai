import type { Localized, Section } from "@/content/types";

/**
 * Legal notice and privacy policy. The privacy commitments are those already shown
 * on the home page.
 */
export type LegalDoc = { eyebrow: string; title: string; intro: string; updated: string; sections: Section[] };

export const LEGAL_NOTICE: Localized<LegalDoc> = {
  fr: {
    eyebrow: "Informations légales",
    title: "Mentions légales",
    intro: "Cette page présente l'éditeur du site datableia.com et son hébergeur, conformément à la loi pour la confiance dans l'économie numérique.",
    updated: "Dernière mise à jour : 8 décembre 2026",
    sections: [
      {
        id: "editeur",
        title: "Éditeur du site",
        blocks: [
          {
            ul: [
              "**Siège social** : Paris",
              "**Téléphone** : 06 95 99 26 62",
            ],
          },
        ],
      },
      {
        id: "hebergeur",
        title: "Hébergeur",
        blocks: [
          {
            ul: [
              "**Netlify, Inc.**",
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
    intro: "This page identifies the publisher of datableia.com and its hosting provider.",
    updated: "Last updated: December 8, 2026",
    sections: [
      {
        id: "publisher",
        title: "Site publisher",
        blocks: [
          {
            ul: [
              "**Registered office**: Paris, France",
              "**Phone**: +33 6 95 99 26 62",
            ],
          },
        ],
      },
      {
        id: "hosting",
        title: "Hosting provider",
        blocks: [
          {
            ul: ["**Netlify, Inc.**", "**Website**: netlify.com"],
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
          { p: "Le responsable du traitement est DaTable, éditeur du site datableia.com." },
          { p: "Contact pour toute question sur vos données : 06 95 99 26 62." },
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
        ],
      },
      {
        id: "destinataires",
        title: "Destinataires et sous-traitants",
        blocks: [
          { p: "Vos données sont destinées à l'équipe DaTable. Elles ne sont ni vendues ni louées." },
          {
            ul: [
              "**Netlify, Inc.** : hébergement du site et réception des formulaires de contact.",
            ],
          },
        ],
      },
      {
        id: "droits",
        title: "Vos droits",
        blocks: [
          { p: "Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données." },
          { p: "Pour les exercer, contactez-nous au 06 95 99 26 62. Vous pouvez aussi introduire une réclamation auprès de la CNIL (cnil.fr)." },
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
          { p: "The data controller is DaTable, publisher of datableia.com." },
          { p: "Privacy contact: +33 6 95 99 26 62." },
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
        ],
      },
      {
        id: "recipients",
        title: "Recipients and service providers",
        blocks: [
          { p: "Your data is used by the DaTable team only. It is never sold or rented." },
          {
            ul: [
              "**Netlify, Inc.**: website hosting and contact form processing.",
            ],
          },
        ],
      },
      {
        id: "rights",
        title: "Your rights",
        blocks: [
          { p: "Under the GDPR you can access, correct, delete, restrict, object to and port your data." },
          { p: "To exercise your rights, call us at +33 6 95 99 26 62." },
        ],
      },
    ],
  },
};
