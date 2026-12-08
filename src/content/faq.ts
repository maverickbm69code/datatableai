import type { Localized } from "@/content/types";

/**
 * FAQ content. Rendered on /faq and serialized as FAQPage JSON-LD from the very
 * same strings, so the structured data always matches the visible text.
 * Answers only state what the site already promises; unknowns are [À COMPLÉTER].
 */
export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const FAQ: Localized<FaqGroup[]> = {
  fr: [
    {
      id: "service",
      title: "Le service",
      items: [
        {
          q: "Qu'est-ce que DaTable ?",
          a: "DaTable est un service de pilotage de la rentabilité pour les restaurants. Il analyse vos ventes de caisse et votre concurrence, puis vous dit quoi faire pour gagner plus, avec une IA et un accompagnement humain.",
        },
        {
          q: "Pour quels établissements DaTable est-il conçu ?",
          a: "Pour les coffee shops et salons de thé, les restaurants indépendants, les établissements à forte activité comme les brasseries, et les tables gastronomiques et étoilées. Chaque type d'établissement a sa formule.",
        },
        {
          q: "Que contient le message quotidien ?",
          a: "Les chiffres de la veille, et quoi faire. Canal d'envoi : [À COMPLÉTER : e-mail, SMS ou messagerie].",
        },
        {
          q: "Que contient le rapport mensuel ?",
          a: "Le bilan du mois, en clair : chiffre d'affaires, ventes par collaborateur, concurrence, prix, fournisseurs, food cost et bev cost, avec les actions à mener.",
        },
        {
          q: "Quelle est la place de l'IA et celle de l'humain ?",
          a: "L'IA lit et analyse vos données. L'accompagnement humain transforme ces analyses en décisions : une visite sur place chaque mois pour en parler ensemble, chez vous.",
        },
      ],
    },
    {
      id: "donnees",
      title: "Données de caisse et mise en place",
      items: [
        {
          q: "Quelles données de caisse utilisez-vous ?",
          a: "Vos ventes de caisse : chiffre d'affaires par jour, par service et par plat, et ventes par collaborateur. Format et niveau de détail requis : [À COMPLÉTER].",
        },
        {
          q: "Faut-il installer un logiciel ou changer de caisse ?",
          a: "Non. Il n'y a rien à installer : on organise avec vous l'export de vos ventes depuis votre caisse actuelle.",
        },
        {
          q: "Ma caisse est-elle compatible avec DaTable ?",
          a: "[À COMPLÉTER : liste des logiciels de caisse compatibles et procédure si la caisse n'est pas listée].",
        },
        {
          q: "Combien de temps prend la mise en place ?",
          a: "Après votre demande, on vous recontacte sous 48 heures pour organiser l'export de vos ventes. Délai jusqu'au premier message quotidien : [À COMPLÉTER].",
        },
        {
          q: "Où se déroulent les visites mensuelles ?",
          a: "Chez vous, dans votre établissement. Zone géographique couverte : [À COMPLÉTER].",
        },
      ],
    },
    {
      id: "confidentialite",
      title: "Confidentialité",
      items: [
        {
          q: "Mes données sont-elles confidentielles ?",
          a: "Oui. Un accord de confidentialité est signé avant tout export, et vos données ne sont jamais revendues.",
        },
        {
          q: "Où sont hébergées mes données ?",
          a: "Sur des serveurs situés dans l'Union européenne.",
        },
        {
          q: "Les noms de mes serveurs apparaissent-ils dans les analyses ?",
          a: "Non. Les noms des serveurs sont remplacés par un code.",
        },
        {
          q: "Mes chiffres sont-ils comparés à ceux d'autres restaurants ?",
          a: "Les comparaisons sont anonymes : aucun nom d'établissement, seulement des moyennes.",
        },
        {
          q: "Puis-je faire supprimer mes données ?",
          a: "Oui. Vos données sont effacées quand vous le voulez, sur simple demande.",
        },
      ],
    },
    {
      id: "prix",
      title: "Prix et engagement",
      items: [
        {
          q: "Combien coûte DaTable ?",
          a: "Coffee Shop 199 € HT par mois, Restaurant 299 € HT par mois, Brasserie 449 € HT par mois, Gastronomique 699 € HT par mois. Prix par établissement.",
        },
        {
          q: "Le premier mois est-il vraiment offert ?",
          a: "Oui. Vous essayez DaTable un mois, sans rien payer.",
        },
        {
          q: "Y a-t-il un engagement ?",
          a: "Oui, un engagement de 6 ou 12 mois, au choix. Conditions de résiliation : [À COMPLÉTER].",
        },
        {
          q: "Qu'est-ce qui est inclus dans chaque formule ?",
          a: "Toutes les formules incluent le message quotidien, le rapport mensuel et une visite par mois.",
        },
        {
          q: "J'ai plusieurs établissements, comment ça marche ?",
          a: "Les prix s'entendent par établissement. Conditions pour plusieurs établissements : [À COMPLÉTER].",
        },
      ],
    },
  ],
  en: [
    {
      id: "service",
      title: "The service",
      items: [
        {
          q: "What is DaTable?",
          a: "DaTable is a profitability copilot for restaurants. It analyzes your POS sales and local competition, then tells you what to do to earn more, combining AI with hands-on human support.",
        },
        {
          q: "What kind of restaurants is DaTable built for?",
          a: "Coffee shops and tea rooms, independent restaurants, busy high-volume venues, and fine dining and starred restaurants. Each type of venue has its own plan.",
        },
        {
          q: "What is in the daily message?",
          a: "Yesterday's numbers, and what to do. Delivery channel: [À COMPLÉTER : email, text message or messaging app].",
        },
        {
          q: "What is in the monthly report?",
          a: "The month in review, plainly: sales, sales per server, competition, menu prices, suppliers, food cost and beverage cost, with the actions to take.",
        },
        {
          q: "What does the AI do, and what do people do?",
          a: "The AI reads and analyzes your data. Human support turns that analysis into decisions, with an on-site visit every month to talk it through at your place.",
        },
      ],
    },
    {
      id: "data",
      title: "POS data and onboarding",
      items: [
        {
          q: "Which POS data do you use?",
          a: "Your point of sale sales data: sales by day, by shift and by menu item, plus sales per server. Required format and level of detail: [À COMPLÉTER].",
        },
        {
          q: "Do I need to install software or switch POS systems?",
          a: "No. There is nothing to install: we set up the sales export from the POS you already use.",
        },
        {
          q: "Is my POS system compatible?",
          a: "[À COMPLÉTER : list of compatible POS systems in the US and what happens if yours is not listed].",
        },
        {
          q: "How long does onboarding take?",
          a: "Once you reach out, we get back to you within 48 hours to set up your POS sales export. Time to your first daily message: [À COMPLÉTER].",
        },
        {
          q: "Where do the monthly visits take place?",
          a: "At your restaurant. Areas currently covered: [À COMPLÉTER].",
        },
      ],
    },
    {
      id: "privacy",
      title: "Privacy",
      items: [
        {
          q: "Is my data kept confidential?",
          a: "Yes. A confidentiality agreement is signed before any data leaves your POS, and your data is never shared, sold or resold.",
        },
        {
          q: "Where is my data hosted?",
          a: "In the European Union, in line with the GDPR.",
        },
        {
          q: "Do my servers' names appear in the analysis?",
          a: "No. Server names are replaced with an ID code.",
        },
        {
          q: "Are my numbers compared with other restaurants?",
          a: "Benchmarks are anonymous: no restaurant names, only averages.",
        },
        {
          q: "Can I have my data deleted?",
          a: "Yes. Your data is deleted on request, and automatically when your subscription ends.",
        },
      ],
    },
    {
      id: "pricing",
      title: "Pricing and terms",
      items: [
        {
          q: "How much does DaTable cost?",
          a: "Coffee Shop $199 per month, Restaurant $299 per month, High-Volume $449 per month, Fine Dining $699 per month. Prices are per location, excluding tax.",
        },
        {
          q: "Is the first month really free?",
          a: "Yes. You try DaTable for a month, at no cost.",
        },
        {
          q: "Is there a minimum term?",
          a: "Yes, a 6- or 12-month term, your choice. Cancellation terms: [À COMPLÉTER].",
        },
        {
          q: "What is included in each plan?",
          a: "Every plan includes the daily message, the monthly report and one on-site visit a month.",
        },
        {
          q: "I run several locations. How does it work?",
          a: "Pricing is per location. Terms for multi-unit operators: [À COMPLÉTER].",
        },
      ],
    },
  ],
};

/** Short pricing FAQ shown on /tarifs (subset of the main FAQ, same wording). */
export const PRICING_FAQ_IDS = { fr: "prix", en: "pricing" } as const;
