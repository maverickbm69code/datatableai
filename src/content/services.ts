import type { Block, GuideKey, Localized, ServiceKey } from "@/content/types";

/**
 * The 6 DaTable services, one page each. The wording sticks to what the home
 * page promises; anything not yet documented is marked [À COMPLÉTER].
 */
export type ServiceCopy = {
  eyebrow: string;
  title: string;
  /** Opening definition, 1 to 2 sentences. */
  intro: string;
  problem: Block[];
  does: Block[];
  /** The home page card text, reused on the services hub. */
  card: string;
};

export type Service = { key: ServiceKey; guide?: GuideKey } & Localized<ServiceCopy>;

export const SERVICES: Service[] = [
  {
    key: "service-revenue",
    guide: "guide-pos-data",
    fr: {
      eyebrow: "Service · Chiffre d'affaires",
      title: "Analyse du chiffre d'affaires de votre restaurant",
      intro:
        "DaTable analyse le chiffre d'affaires de votre restaurant par jour, par service et par plat, à partir de vos données de caisse. Chaque jour, vous recevez les chiffres de la veille et ce qu'il faut faire.",
      card: "Par jour, par service, par plat.",
      problem: [
        { p: "Votre caisse enregistre chaque vente, mais ses rapports sont rarement lus. En plein service, personne n'a le temps de comparer un mardi midi au mardi précédent, ni de repérer le plat qui décroche." },
        {
          ul: [
            "Le chiffre du jour est connu, mais pas ce qui l'explique.",
            "Les écarts entre services (midi, soir, week-end) passent inaperçus.",
            "Les plats qui se vendent moins ne sont repérés qu'au moment de changer la carte.",
          ],
        },
      ],
      does: [
        { p: "DaTable lit vos ventes de caisse et les découpe pour vous :" },
        {
          ul: [
            "**Par jour** : l'évolution de votre chiffre d'affaires, comparée aux périodes comparables.",
            "**Par service** : midi, soir, week-end, pour savoir où se gagne et où se perd l'argent.",
            "**Par plat** : ce qui se vend, ce qui décroche, ce qui mérite une place sur la carte.",
          ],
        },
        { p: "Les constats sont transformés en actions concrètes, chiffrées en euros, puis suivies avec vous chaque mois." },
        { p: "Pour aller plus loin, lisez notre guide [Comment lire ses données de caisse pour piloter son restaurant](/blog/lire-donnees-de-caisse)." },
      ],
    },
    en: {
      eyebrow: "Service · Revenue analytics",
      title: "Restaurant revenue analytics, straight from your POS",
      intro:
        "DaTable breaks down your restaurant's sales by day, by shift and by menu item, using the data already in your point of sale. Every day you get yesterday's numbers and what to do about them.",
      card: "By day, by shift, by dish.",
      problem: [
        { p: "Your POS captures every sale, but its reports rarely get read. In the middle of a shift, nobody has time to compare this Tuesday lunch with last Tuesday, or to spot the item that is slipping." },
        {
          ul: [
            "You know today's sales, but not what drove them.",
            "Gaps between dayparts (lunch, dinner, weekends) go unnoticed.",
            "Slow-moving items only get flagged when the menu is reprinted.",
          ],
        },
      ],
      does: [
        { p: "DaTable reads your POS sales and slices them for you:" },
        {
          ul: [
            "**By day**: how sales are trending against comparable periods.",
            "**By shift**: lunch, dinner and weekends, so you see where you make and lose money.",
            "**By menu item**: what sells, what is slipping, what deserves its spot on the menu.",
          ],
        },
        { p: "Findings become concrete actions with a dollar value attached, reviewed with you every month." },
        { p: "Want the method behind it? Read our guide [How to read your POS data to run your restaurant](/en/blog/how-to-read-pos-data)." },
      ],
    },
  },
  {
    key: "service-staff",
    guide: "guide-check-average",
    fr: {
      eyebrow: "Service · Ventes par collaborateur",
      title: "Ventes par collaborateur : qui vend quoi, et où progresser",
      intro:
        "DaTable analyse les ventes de chaque membre de votre équipe de salle à partir de vos données de caisse, pour savoir qui vend quoi et où chacun peut progresser. Les noms sont remplacés par un code.",
      card: "Qui vend quoi, et où progresser.",
      problem: [
        { p: "Deux serveurs peuvent servir le même nombre de couverts et rapporter des montants très différents. Sans chiffres, ces écarts restent des impressions, et la formation se fait au ressenti." },
        {
          ul: [
            "Les points forts de chacun ne sont pas identifiés, donc pas partagés.",
            "Les occasions de vente (boissons, desserts, cafés) sont manquées sans que personne ne le voie.",
            "Le brief d'avant-service manque d'éléments concrets.",
          ],
        },
      ],
      does: [
        { p: "DaTable relie chaque vente de caisse au collaborateur qui l'a enregistrée :" },
        {
          ul: [
            "Ce que chacun vend, par famille de produits.",
            "Les écarts entre collaborateurs sur les mêmes services.",
            "Les pistes de progression, à aborder avec l'équipe.",
          ],
        },
        { p: "**Votre équipe est protégée** : les noms des serveurs sont remplacés par un code dans nos analyses. Voir [nos engagements de confidentialité](/politique-de-confidentialite)." },
        { p: "Pour comprendre l'indicateur clé, lisez [Ticket moyen : comment l'analyser et l'améliorer](/blog/ticket-moyen)." },
      ],
    },
    en: {
      eyebrow: "Service · Sales per server",
      title: "Sales per server: who sells what, and where to improve",
      intro:
        "DaTable analyzes sales for each front-of-house team member from your POS data, so you can see who sells what and where each person can grow. Names are replaced with an ID code.",
      card: "Who sells what, and where to improve.",
      problem: [
        { p: "Two servers can cover the same number of guests and ring up very different checks. Without numbers, those gaps stay a gut feeling, and coaching happens by instinct." },
        {
          ul: [
            "Each server's strengths are not identified, so they never get shared.",
            "Add-on opportunities (drinks, desserts, coffee) are missed and nobody sees it.",
            "Pre-shift lineups lack concrete talking points.",
          ],
        },
      ],
      does: [
        { p: "DaTable ties every POS sale to the team member who rang it in:" },
        {
          ul: [
            "What each server sells, by product category.",
            "Gaps between servers working the same shifts.",
            "Coaching opportunities to discuss with your team.",
          ],
        },
        { p: "**Your staff stays protected**: server names are replaced with an ID code in our analysis. See [our privacy commitments](/en/privacy-policy)." },
        { p: "For the key metric behind it, read [Check average: how to analyze and improve it](/en/blog/check-average)." },
      ],
    },
  },
  {
    key: "service-competition",
    fr: {
      eyebrow: "Service · Concurrence d'en face",
      title: "Veille concurrentielle pour restaurants",
      intro:
        "DaTable suit ce qui bouge chez les restaurants concurrents de votre quartier et vous dit ce que cela change pour votre établissement. Vous restez informé sans y passer vos soirées.",
      card: "Ce qui bouge dans votre quartier.",
      problem: [
        { p: "Une ouverture, une nouvelle carte, un changement de prix en face : vous l'apprenez souvent par un client, parfois trop tard. Faire sa veille soi-même prend du temps qu'un restaurateur n'a pas." },
        {
          ul: [
            "Les nouveautés du quartier sont découvertes après coup.",
            "Il est difficile de savoir si une baisse de fréquentation vient de vous ou du marché.",
            "La veille faite à la main est irrégulière.",
          ],
        },
      ],
      does: [
        { p: "DaTable observe votre environnement concurrentiel et le met en regard de vos propres ventes :" },
        {
          ul: [
            "Ce qui change autour de vous : ouvertures, cartes, prix.",
            "Ce que ces changements signifient pour votre établissement.",
            "Les actions à envisager, discutées lors de la visite mensuelle.",
          ],
        },
        { p: "Sources de la veille : [À COMPLÉTER : préciser les sources utilisées (sites, plateformes, avis en ligne, visites terrain)]." },
        { p: "Les comparaisons restent anonymes : aucun nom d'établissement, seulement des moyennes." },
      ],
    },
    en: {
      eyebrow: "Service · Competitor monitoring",
      title: "Competitor monitoring for restaurants",
      intro:
        "DaTable keeps track of what is changing at competing restaurants in your neighborhood and tells you what it means for your business. You stay informed without spending your nights on it.",
      card: "What's changing in your area.",
      problem: [
        { p: "A new opening, a new menu, a price change across the street: you often hear about it from a guest, sometimes too late. Doing competitive research yourself takes time operators simply don't have." },
        {
          ul: [
            "Local changes are discovered after the fact.",
            "It is hard to tell whether slower traffic comes from you or from the market.",
            "Manual research is inconsistent.",
          ],
        },
      ],
      does: [
        { p: "DaTable watches your competitive landscape and puts it side by side with your own sales:" },
        {
          ul: [
            "What is changing around you: openings, menus, prices.",
            "What those changes mean for your restaurant.",
            "Actions worth considering, discussed during the monthly visit.",
          ],
        },
        { p: "Monitoring sources: [À COMPLÉTER : list the sources used (websites, delivery and review platforms, on-site visits)]." },
        { p: "Benchmarks stay anonymous: no restaurant names, only averages." },
      ],
    },
  },
  {
    key: "service-market-prices",
    guide: "guide-food-cost",
    fr: {
      eyebrow: "Service · Vos prix sur le marché",
      title: "Comparer les prix de votre carte au marché",
      intro:
        "DaTable compare les prix de votre carte à ceux des établissements comparables autour de vous, pour savoir si vous êtes trop cher ou pas assez. Vous fixez vos prix avec des repères, pas au hasard.",
      card: "Trop cher, pas assez : on compare.",
      problem: [
        { p: "Fixer un prix, c'est arbitrer entre votre marge et ce que vos clients acceptent de payer. Sans comparaison avec le marché local, une carte peut perdre des clients ou laisser de la marge sur la table." },
        {
          ul: [
            "Un prix trop haut fait fuir, un prix trop bas réduit la marge.",
            "Les hausses de prix sont repoussées faute de repères.",
            "Le prix d'un plat est rarement relié à son coût matière.",
          ],
        },
      ],
      does: [
        { p: "DaTable met vos prix en perspective :" },
        {
          ul: [
            "Vos prix comparés aux moyennes du marché local, plat par plat ou par catégorie.",
            "Le lien avec votre coût matière, pour vérifier que chaque prix reste rentable.",
            "Des recommandations d'ajustement, chiffrées en euros.",
          ],
        },
        { p: "Les comparaisons sont anonymes : aucun nom d'établissement, seulement des moyennes." },
        { p: "Pour relier prix et marge, lisez [Comment calculer son food cost](/blog/calculer-food-cost)." },
      ],
    },
    en: {
      eyebrow: "Service · Your prices vs. the market",
      title: "Menu price benchmarking for restaurants",
      intro:
        "DaTable benchmarks your menu prices against comparable restaurants around you, so you know whether you are priced too high or too low. You set prices with real reference points, not guesswork.",
      card: "Too high, too low: we compare.",
      problem: [
        { p: "Pricing is a trade-off between your margin and what guests are willing to pay. Without a view of your local market, a menu can push guests away or leave margin on the table." },
        {
          ul: [
            "Priced too high, guests walk. Priced too low, margins shrink.",
            "Price increases get postponed for lack of reference points.",
            "An item's price is rarely tied back to its plate cost.",
          ],
        },
      ],
      does: [
        { p: "DaTable puts your prices in context:" },
        {
          ul: [
            "Your prices against local market averages, by item or by category.",
            "The link to your food cost, to check that every price still pays off.",
            "Pricing recommendations with a dollar value attached.",
          ],
        },
        { p: "Benchmarks are anonymous: no restaurant names, only averages." },
        { p: "To connect price and margin, read [How to calculate food cost](/en/blog/how-to-calculate-food-cost)." },
      ],
    },
  },
  {
    key: "service-suppliers",
    guide: "guide-food-cost",
    fr: {
      eyebrow: "Service · Fournisseurs",
      title: "Suivi des prix fournisseurs pour restaurants",
      intro:
        "DaTable repère tout de suite les hausses de prix de vos fournisseurs et montre leur effet sur vos marges. Vous pouvez réagir avant la fin du mois, pas après.",
      card: "Les hausses repérées tout de suite.",
      problem: [
        { p: "Une hausse de quelques centimes sur un produit acheté chaque semaine passe facilement inaperçue sur une facture. Cumulée sur le mois, elle pèse directement sur votre marge." },
        {
          ul: [
            "Les factures sont vérifiées vite, souvent sans comparaison avec les précédentes.",
            "L'impact d'une hausse sur le coût de chaque plat n'est pas calculé.",
            "La négociation arrive tard, une fois la marge déjà entamée.",
          ],
        },
      ],
      does: [
        { p: "DaTable suit l'évolution des prix d'achat et vous alerte :" },
        {
          ul: [
            "Les hausses repérées dès qu'elles apparaissent.",
            "Leur effet sur votre food cost et sur la marge des plats concernés.",
            "Les options à étudier : renégocier, remplacer, ajuster une recette ou un prix.",
          ],
        },
        { p: "Données utilisées : [À COMPLÉTER : préciser la source des prix fournisseurs (factures, mercuriales, export comptable) et la façon de les transmettre]." },
        { p: "Pour mesurer l'effet sur vos marges, lisez [Comment calculer son food cost](/blog/calculer-food-cost)." },
      ],
    },
    en: {
      eyebrow: "Service · Suppliers",
      title: "Supplier price tracking for restaurants",
      intro:
        "DaTable flags supplier price increases right away and shows how they hit your margins and COGS. You can react before month end, not after.",
      card: "Price increases spotted right away.",
      problem: [
        { p: "A few cents more on a product you buy every week is easy to miss on an invoice. Over a month, it eats straight into your margin." },
        {
          ul: [
            "Invoices get a quick look, rarely a line-by-line comparison with the last ones.",
            "The impact of an increase on each plate cost is never calculated.",
            "Negotiation happens late, once margin is already gone.",
          ],
        },
      ],
      does: [
        { p: "DaTable tracks purchase prices over time and alerts you:" },
        {
          ul: [
            "Price increases flagged as soon as they show up.",
            "Their effect on your food cost percentage and on the affected menu items.",
            "Options to consider: renegotiate, switch, adjust a recipe or a menu price.",
          ],
        },
        { p: "Data used: [À COMPLÉTER : specify the source of supplier prices (invoices, vendor price lists, accounting export) and how it is shared]." },
        { p: "To measure the effect on margins, read [How to calculate food cost](/en/blog/how-to-calculate-food-cost)." },
      ],
    },
  },
  {
    key: "service-food-cost",
    guide: "guide-food-cost",
    fr: {
      eyebrow: "Service · Food cost et bev cost",
      title: "Suivi du food cost et du bev cost, plat par plat",
      intro:
        "Le food cost est la part du prix de vente consacrée aux matières premières, le bev cost son équivalent pour les boissons. DaTable les suit plat par plat pour que vos marges restent sous contrôle.",
      card: "Vos marges suivies, plat par plat.",
      problem: [
        { p: "Le food cost se calcule souvent une fois, à la création de la carte, puis n'est plus vérifié. Entre-temps, les prix d'achat changent, les portions dérivent et la marge réelle s'éloigne de la marge prévue." },
        {
          ul: [
            "Les fiches techniques ne sont pas mises à jour.",
            "La marge de chaque plat est inconnue, seule la moyenne l'est.",
            "Le bev cost est souvent suivi encore moins que le food cost.",
          ],
        },
      ],
      does: [
        { p: "DaTable croise vos ventes de caisse et vos coûts pour suivre :" },
        {
          ul: [
            "Le food cost et le bev cost, plat par plat et boisson par boisson.",
            "L'évolution de vos marges dans le temps.",
            "Les plats à revoir en priorité : prix, recette, portion ou place sur la carte.",
          ],
        },
        { p: "Données nécessaires : [À COMPLÉTER : préciser ce que le restaurateur fournit (fiches techniques, inventaires, factures d'achat)]." },
        { p: "Pour la méthode de calcul, lisez notre guide [Comment calculer son food cost](/blog/calculer-food-cost)." },
      ],
    },
    en: {
      eyebrow: "Service · Food & beverage cost",
      title: "Food cost and beverage cost tracking, item by item",
      intro:
        "Food cost is the share of a menu price spent on ingredients; beverage cost is the same for drinks. DaTable tracks both, item by item, so your margins stay under control.",
      card: "Your margins tracked, dish by dish.",
      problem: [
        { p: "Plate costs are often calculated once, when the menu is built, and never checked again. Meanwhile purchase prices move, portions drift and actual margin moves away from target." },
        {
          ul: [
            "Recipe cards are not kept up to date.",
            "Each item's margin is unknown; only the overall average is.",
            "Beverage cost is often tracked even less than food cost.",
          ],
        },
      ],
      does: [
        { p: "DaTable combines your POS sales and your costs to track:" },
        {
          ul: [
            "Food cost and beverage cost percentages, item by item.",
            "How your margins and COGS move over time.",
            "The items to fix first: price, recipe, portion or menu placement.",
          ],
        },
        { p: "Data required: [À COMPLÉTER : specify what the operator provides (recipe cards, inventory counts, purchase invoices, labor data)]." },
        { p: "For the method, read our guide [How to calculate food cost (and prime cost)](/en/blog/how-to-calculate-food-cost)." },
      ],
    },
  },
];

/** The 3 steps shown on every service page (from the home page "rhythm" section). */
export const HOW_IT_WORKS: Localized<{ title: string; steps: { title: string; body: string }[] }> = {
  fr: {
    title: "Comment ça se passe",
    steps: [
      { title: "Vous laissez votre e-mail", body: "On vous recontacte sous 48 heures. Un accord de confidentialité est signé avant tout export de données." },
      { title: "On organise l'export de vos ventes", body: "Rien à installer : vos données de caisse sont exportées, puis analysées par DaTable." },
      { title: "Chaque jour un message", body: "Les chiffres de la veille, et quoi faire." },
      { title: "Chaque mois un rapport et une visite", body: "Le bilan du mois, en clair, puis une visite sur place pour en parler ensemble, chez vous." },
    ],
  },
  en: {
    title: "How it works",
    steps: [
      { title: "Leave your email", body: "We reach out within 48 hours. A confidentiality agreement is signed before any data is exported." },
      { title: "We set up your sales export", body: "Nothing to install: your POS data is exported, then analyzed by DaTable." },
      { title: "A message every day", body: "Yesterday's numbers, and what to do." },
      { title: "A report and a visit every month", body: "The month in review, plainly, then an on-site visit to talk it through at your place." },
    ],
  },
};
