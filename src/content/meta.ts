import type { Lang } from "@/lib/i18n";
import type { RouteKey } from "@/lib/routes";

/**
 * Title (< 60 characters) and meta description (< 155 characters) of every page.
 * Both are unique per page and per language. `nav` is the short label used in
 * breadcrumbs and llms.txt.
 */
export type PageMeta = { title: string; description: string; nav: string };

export const META: Record<RouteKey, Record<Lang, PageMeta>> = {
  home: {
    fr: {
      title: "DaTable | Pilotage de la rentabilité des restaurants",
      description:
        "DaTable analyse vos ventes de caisse et votre concurrence, puis vous dit quoi faire pour gagner plus. IA et accompagnement humain. 1er mois offert.",
      nav: "Accueil",
    },
    en: {
      title: "DaTable | Restaurant profitability copilot",
      description:
        "DaTable analyzes your POS sales and local competition, then tells you what to do to earn more. AI plus hands-on human support. First month free.",
      nav: "Home",
    },
  },
  pricing: {
    fr: {
      title: "Tarifs DaTable : 4 formules pour restaurants",
      description:
        "Comparez les 4 formules DaTable : Coffee Shop, Restaurant, Brasserie, Gastronomique. Prix HT par mois et par établissement, premier mois offert.",
      nav: "Tarifs",
    },
    en: {
      title: "DaTable Pricing: 4 plans for restaurants",
      description:
        "Compare DaTable's 4 plans: Coffee Shop, Restaurant, High-Volume and Fine Dining. Monthly price per location, first month free.",
      nav: "Pricing",
    },
  },
  services: {
    fr: {
      title: "Services DaTable : analyse et pilotage de restaurant",
      description:
        "Chiffre d'affaires, ventes par collaborateur, concurrence, prix, fournisseurs, food cost : les 6 analyses DaTable pour piloter votre restaurant.",
      nav: "Services",
    },
    en: {
      title: "DaTable Services: restaurant analytics and support",
      description:
        "Revenue, sales per server, competition, menu prices, suppliers, food and beverage cost: the 6 DaTable analyses to run a more profitable restaurant.",
      nav: "Services",
    },
  },
  "service-revenue": {
    fr: {
      title: "Analyse du chiffre d'affaires d'un restaurant | DaTable",
      description:
        "Suivez le chiffre d'affaires de votre restaurant par jour, par service et par plat, à partir de vos données de caisse. Un message chaque jour.",
      nav: "Chiffre d'affaires",
    },
    en: {
      title: "Restaurant revenue analytics from POS data | DaTable",
      description:
        "Track your restaurant's sales by day, by shift and by menu item, straight from your POS data, with a short daily message on what to do.",
      nav: "Revenue analytics",
    },
  },
  "service-staff": {
    fr: {
      title: "Ventes par collaborateur en restaurant | DaTable",
      description:
        "Qui vend quoi, et où progresser : DaTable analyse les ventes par serveur à partir de votre caisse, avec des codes à la place des noms.",
      nav: "Ventes par collaborateur",
    },
    en: {
      title: "Sales per server for restaurants | DaTable",
      description:
        "See who sells what and where each server can improve. DaTable analyzes sales per server from your POS data, with ID codes instead of names.",
      nav: "Sales per server",
    },
  },
  "service-competition": {
    fr: {
      title: "Veille concurrentielle pour restaurants | DaTable",
      description:
        "Ce qui bouge dans votre quartier : DaTable suit les restaurants concurrents autour de chez vous et vous dit ce que cela change pour vous.",
      nav: "Veille concurrentielle",
    },
    en: {
      title: "Restaurant competitor monitoring | DaTable",
      description:
        "Know what is changing in your neighborhood. DaTable keeps an eye on nearby competing restaurants and tells you what it means for your business.",
      nav: "Competitor monitoring",
    },
  },
  "service-market-prices": {
    fr: {
      title: "Comparer les prix de sa carte au marché | DaTable",
      description:
        "Trop cher, pas assez ? DaTable compare les prix de votre carte à ceux du marché local pour vous aider à fixer des prix justes et rentables.",
      nav: "Prix du marché",
    },
    en: {
      title: "Menu price benchmarking for restaurants | DaTable",
      description:
        "Priced too high or too low? DaTable benchmarks your menu prices against your local market so you can set prices that are fair and profitable.",
      nav: "Menu price benchmarking",
    },
  },
  "service-suppliers": {
    fr: {
      title: "Suivi des prix fournisseurs en restaurant | DaTable",
      description:
        "DaTable repère tout de suite les hausses de prix de vos fournisseurs et leur impact sur vos marges, pour agir avant la fin du mois.",
      nav: "Fournisseurs",
    },
    en: {
      title: "Supplier price tracking for restaurants | DaTable",
      description:
        "DaTable flags supplier price increases right away and shows their impact on your margins and COGS, so you can act before month end.",
      nav: "Supplier price tracking",
    },
  },
  "service-food-cost": {
    fr: {
      title: "Suivi du food cost et du bev cost | DaTable",
      description:
        "Vos marges suivies plat par plat : DaTable calcule et suit votre food cost et votre bev cost pour protéger la rentabilité de votre carte.",
      nav: "Food cost et bev cost",
    },
    en: {
      title: "Food cost and beverage cost tracking | DaTable",
      description:
        "Margins tracked item by item. DaTable monitors your food cost and beverage cost percentages so your menu stays profitable as prices move.",
      nav: "Food and beverage cost",
    },
  },
  faq: {
    fr: {
      title: "FAQ DaTable : questions des restaurateurs",
      description:
        "Données de caisse, confidentialité, mise en place, compatibilité, accompagnement, prix : les réponses aux questions fréquentes sur DaTable.",
      nav: "FAQ",
    },
    en: {
      title: "DaTable FAQ: answers for restaurant operators",
      description:
        "POS data, privacy, onboarding, compatibility, human support and pricing: straight answers to the questions restaurant operators ask about DaTable.",
      nav: "FAQ",
    },
  },
  about: {
    fr: {
      title: "À propos de DaTable et de son fondateur",
      description:
        "DaTable est né du terrain. Découvrez sa mission et son fondateur, Maverick Bouillot, directeur de restaurant à Paris en restauration haut de gamme.",
      nav: "À propos",
    },
    en: {
      title: "About DaTable and its founder",
      description:
        "DaTable was built by a working restaurant manager. Meet founder Maverick Bouillot, a restaurant general manager in Paris with a fine dining background.",
      nav: "About",
    },
  },
  blog: {
    fr: {
      title: "Guides DaTable : piloter la rentabilité d'un restaurant",
      description:
        "Guides pratiques pour restaurateurs : calculer son food cost, lire ses données de caisse, analyser et améliorer son ticket moyen.",
      nav: "Guides",
    },
    en: {
      title: "DaTable Guides: restaurant profitability, explained",
      description:
        "Practical guides for restaurant operators: food cost and prime cost, reading your POS reports, and analyzing and growing your check average.",
      nav: "Guides",
    },
  },
  "guide-food-cost": {
    fr: {
      title: "Comment calculer son food cost en restaurant",
      description:
        "La formule du food cost, le calcul par plat et sur la période, les erreurs à éviter et la méthode pour le suivre chaque mois. Exemples illustratifs.",
      nav: "Calculer son food cost",
    },
    en: {
      title: "How to calculate food cost (and prime cost)",
      description:
        "The food cost formula, plate cost vs. period food cost, how prime cost fits in, common mistakes and a simple monthly routine. Illustrative examples.",
      nav: "How to calculate food cost",
    },
  },
  "guide-pos-data": {
    fr: {
      title: "Lire ses données de caisse pour piloter son restaurant",
      description:
        "Quels rapports de caisse regarder, quels indicateurs suivre et à quel rythme, pour transformer vos données de caisse en décisions concrètes.",
      nav: "Lire ses données de caisse",
    },
    en: {
      title: "How to read your POS data to run your restaurant",
      description:
        "Which POS reports to pull, which KPIs to track and how often, so your point of sale data turns into concrete decisions for your restaurant.",
      nav: "How to read your POS data",
    },
  },
  "guide-check-average": {
    fr: {
      title: "Ticket moyen en restaurant : analyser et l'améliorer",
      description:
        "Calcul du ticket moyen et de la dépense par couvert, analyse par service et par serveur, leviers concrets pour l'augmenter sans abîmer l'expérience.",
      nav: "Ticket moyen",
    },
    en: {
      title: "Check average: how to analyze and improve it",
      description:
        "How to calculate check average and per-person average, break it down by daypart and server, and grow it without hurting the guest experience.",
      nav: "Check average",
    },
  },
  legal: {
    fr: {
      title: "Mentions légales | DaTable",
      description: "Mentions légales du site datableia.com : éditeur, directeur de la publication, hébergeur et propriété intellectuelle.",
      nav: "Mentions légales",
    },
    en: {
      title: "Legal notice | DaTable",
      description: "Legal notice for datableia.com: site publisher, publication director, hosting provider and intellectual property.",
      nav: "Legal notice",
    },
  },
  privacy: {
    fr: {
      title: "Politique de confidentialité | DaTable",
      description:
        "Comment DaTable collecte, utilise et protège vos données personnelles et vos données de caisse, et comment exercer vos droits RGPD.",
      nav: "Politique de confidentialité",
    },
    en: {
      title: "Privacy policy | DaTable",
      description:
        "How DaTable collects, uses and protects your personal data and your POS data, and how to exercise your privacy rights.",
      nav: "Privacy policy",
    },
  },
};
