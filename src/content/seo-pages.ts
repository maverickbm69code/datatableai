/**
 * Pages de contenu (services et guides). Une seule source : le site, le prérendu HTML, le sitemap, llms.txt
 * et les données structurées la lisent. Règles : aucune statistique inventée, aucun témoignage, aucune promesse
 * de résultat. Les exemples chiffrés sont des calculs fictifs, annoncés comme tels. Les fonctionnalités citées
 * sont celles déclarées disponibles dans `modules.ts`.
 */
export type Block = { h2: string; p?: string[]; ul?: string[]; formula?: string[]; note?: string };
export type Faq = { q: string; a: string };

export type SeoPage = {
  kind: "service" | "guide";
  slug: string;
  /** Adresse canonique, avec barre finale (c'est ainsi que Netlify sert les dossiers). */
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Texte court pour les listes (hub des services, index des guides). */
  card: string;
  blocks: Block[];
  faq?: Faq[];
  /** Adresses liées, affichées en bas de page. */
  related: string[];
  published?: string;
  minutes?: number;
};

const EXEMPLE = "Exemple fictif, uniquement pour illustrer le calcul.";

export const SERVICES: SeoPage[] = [
  {
    kind: "service",
    slug: "pilotage-restaurant",
    path: "/services/pilotage-restaurant/",
    title: "Pilotage de restaurant : suivre sa rentabilité | DaTable",
    description:
      "Piloter un restaurant avec ses propres données : ventes, coûts matières, concurrence et achats réunis dans un rapport mensuel commenté avec vous.",
    h1: "Piloter son restaurant avec ses propres données",
    intro:
      "Piloter un restaurant, c'est décider avec des chiffres fiables plutôt qu'à l'intuition : savoir ce qui se vend, ce que coûte chaque assiette, où vous vous situez face à vos voisins et si vos fournisseurs vous facturent au bon prix. DaTable réunit ces analyses dans un rapport mensuel, commenté avec vous.",
    card: "Vue d'ensemble : ventes, coûts, marché et achats réunis dans un rapport mensuel.",
    blocks: [
      {
        h2: "Ce qu'un restaurateur a besoin de suivre",
        ul: [
          "Les ventes par produit, par service et par période.",
          "Les coûts matières et les marges.",
          "La position tarifaire face aux établissements voisins.",
          "Les factures fournisseurs et leurs variations de prix.",
          "Les avis clients et leurs axes d'amélioration.",
        ],
      },
      {
        h2: "Pourquoi c'est difficile en pratique",
        p: [
          "Ces informations sont dispersées : rapports de caisse, factures, avis en ligne, cartes des concurrents. En plein service, personne n'a le temps de les croiser. Les décisions de prix, de carte ou d'achat reposent alors souvent sur une impression.",
        ],
      },
      {
        h2: "Ce que DaTable réunit",
        p: ["DaTable regroupe neuf analyses, en quatre familles :"],
        ul: [
          "Votre offre : Menu Intelligence, Sales Intelligence, Beverage Intelligence.",
          "Votre équipe : Team Intelligence.",
          "Votre marché : Competitive Intelligence, Customer Intelligence.",
          "Vos achats : Food & Beverage Cost, Price Watch, Invoice Intelligence.",
        ],
      },
      {
        h2: "Comment cela se passe",
        p: [
          "Vous commencez par une analyse découverte gratuite, réalisée à partir de votre carte publique, sans aucun accès à votre caisse. Le résultat arrive sous 48 h, suivi d'un rendez-vous de 20 minutes.",
          "Si vous continuez, vous nous envoyez chaque mois des rapports exportés de votre caisse : nous ne nous connectons à rien. Un rapport et une visite par mois permettent ensuite de décider des actions à mener.",
        ],
      },
      {
        h2: "Potentiel et résultats",
        p: [
          "Les montants du rapport sont des estimations de potentiel, pas des garanties. Seuls les gains effectivement constatés dans vos chiffres sont présentés comme réalisés. Les décisions restent les vôtres.",
        ],
      },
    ],
    faq: [
      {
        q: "Faut-il un accès à ma caisse ?",
        a: "Non. Pour l'analyse gratuite, nous travaillons à partir de votre carte publique. Pour le rapport mensuel, vous nous envoyez des rapports exportés de votre caisse. Nous ne nous connectons à rien.",
      },
      {
        q: "Les montants du rapport sont-ils garantis ?",
        a: "Non. Ce sont des estimations de potentiel. Seuls les gains constatés dans vos chiffres sont présentés comme réalisés.",
      },
    ],
    related: ["/services/analyse-des-ventes/", "/services/food-cost/", "/services/veille-concurrentielle/", "/blog/kpi-restaurant/"],
  },
  {
    kind: "service",
    slug: "analyse-des-ventes",
    path: "/services/analyse-des-ventes/",
    title: "Analyse des ventes d'un restaurant | DaTable",
    description:
      "Analysez les ventes de votre restaurant par produit, par service et par période pour décider quoi mettre en avant, ajuster ou retirer de la carte.",
    h1: "Analyse des ventes d'un restaurant",
    intro:
      "Analyser les ventes d'un restaurant, c'est lire les données de caisse pour comprendre ce qui se vend, quand et à quel prix, afin de décider quoi mettre en avant, ajuster ou retirer de la carte. Sales Intelligence analyse vos ventes, vos produits, vos services et vos performances commerciales.",
    card: "Ce qui se vend, quand et à quel prix : ventes par produit, par service et par période.",
    blocks: [
      {
        h2: "Ce que l'on cherche dans les données de caisse",
        ul: [
          "Les produits qui portent le chiffre d'affaires, et ceux qui se vendent peu.",
          "Les écarts entre le midi et le soir, la semaine et le week-end.",
          "L'évolution d'une période à l'autre.",
          "Le ticket moyen et sa composition.",
        ],
      },
      {
        h2: "Pourquoi les rapports de caisse restent peu lus",
        p: [
          "Une caisse enregistre chaque vente, mais ses rapports sont rarement exploités : en service, personne ne compare un mardi midi au mardi précédent, ni ne repère le plat qui décroche. Les écarts ne sont alors vus qu'au moment de réimprimer la carte.",
        ],
      },
      {
        h2: "Ce que DaTable fait de vos ventes",
        p: [
          "À partir de rapports exportés de votre caisse, DaTable analyse les ventes par produit, par service et par période, et les met en regard de votre carte et de vos prix avec Menu Intelligence. Les constats sont transformés en actions à discuter lors du rendez-vous mensuel.",
        ],
      },
      {
        h2: "Pour aller plus loin",
        p: ["Notre guide explique pas à pas comment lire ses données de caisse, et comment calculer et suivre le ticket moyen."],
      },
    ],
    faq: [
      {
        q: "Quels fichiers de caisse faut-il fournir ?",
        a: "Des rapports exportés de votre caisse, par exemple les ventes par produit et par période. Nous précisons ensemble ce qu'il faut exporter depuis votre logiciel de caisse. Nous ne nous y connectons pas.",
      },
    ],
    related: ["/blog/lire-donnees-de-caisse/", "/blog/ticket-moyen/", "/services/ventes-par-collaborateur/", "/services/food-cost/"],
  },
  {
    kind: "service",
    slug: "ventes-par-collaborateur",
    path: "/services/ventes-par-collaborateur/",
    title: "Performance des serveurs : ventes par collaborateur | DaTable",
    description:
      "Analysez comment votre équipe transforme la carte en chiffre d'affaires : ticket moyen, boissons, desserts. Collaborateurs anonymisés par un code.",
    h1: "Performance des serveurs : analyser les ventes par collaborateur",
    intro:
      "Analyser les ventes par collaborateur permet de comprendre comment le service transforme la carte en chiffre d'affaires. Team Intelligence analyse les performances commerciales des équipes et identifie des pistes d'amélioration, dans le respect des règles applicables aux données des salariés.",
    card: "Comment le service transforme la carte en chiffre d'affaires, avec des collaborateurs anonymisés.",
    blocks: [
      {
        h2: "Ce que l'on peut mesurer",
        ul: [
          "Le chiffre d'affaires et le nombre de couverts par collaborateur ou par service.",
          "Le ticket moyen de chacun.",
          "La part des boissons et des desserts dans les ventes.",
          "Les écarts entre services, entre jours de la semaine.",
        ],
      },
      {
        h2: "Un outil pour progresser, pas pour surveiller",
        p: [
          "L'objectif est d'identifier des pistes de formation et d'animation d'équipe, par exemple partager ce qui fonctionne en salle, pas de classer les personnes. Dans nos analyses, le nom de vos collaborateurs est remplacé par un code.",
          "L'usage de données individuelles de salariés est encadré par des règles applicables, que nous prenons en compte.",
        ],
      },
      {
        h2: "Exemples d'actions possibles",
        ul: [
          "Mettre en place une présentation systématique des boissons et des desserts.",
          "Partager les pratiques des services qui vendent le mieux.",
          "Former l'équipe sur les produits à fort potentiel de marge.",
        ],
      },
    ],
    faq: [
      {
        q: "Les noms de mes collaborateurs apparaissent-ils ?",
        a: "Non. Le nom de vos collaborateurs est remplacé par un code dans nos analyses.",
      },
    ],
    related: ["/services/analyse-des-ventes/", "/blog/ticket-moyen/", "/securite/"],
  },
  {
    kind: "service",
    slug: "food-cost",
    path: "/services/food-cost/",
    title: "Food cost : analyser le coût matières d'un restaurant | DaTable",
    description:
      "Suivez votre food cost et repérez les leviers de rentabilité : plats trop coûteux, pertes, hausses de prix fournisseurs. Formule et méthode.",
    h1: "Food cost : analyser et suivre le coût matières de votre restaurant",
    intro:
      "Le food cost est la part du chiffre d'affaires consommée par les matières premières alimentaires. Le suivre dans le temps permet de repérer les plats trop coûteux, les pertes et les hausses de prix. Food & Beverage Cost analyse vos coûts matières et identifie les leviers de rentabilité.",
    card: "Le coût matières de votre carte, ses écarts et ses leviers de rentabilité.",
    blocks: [
      {
        h2: "Définition et formule",
        formula: [
          "Food cost (%) = coût des matières consommées ÷ chiffre d'affaires HT de la nourriture × 100",
          "Matières consommées = stock initial + achats de la période - stock final",
        ],
        p: ["Le calcul détaillé, avec un exemple, est dans notre guide « Comment calculer le food cost d'un restaurant ? »."],
      },
      {
        h2: "Ce qui fait varier le food cost",
        ul: [
          "Les prix d'achat et leurs variations.",
          "Les grammages réellement servis, comparés aux fiches techniques.",
          "Les pertes, le gaspillage et les offerts.",
          "Le mix des ventes : la part de chaque plat dans les ventes.",
          "Les prix de vente.",
        ],
      },
      {
        h2: "Ce que DaTable apporte",
        p: [
          "À partir de vos rapports de caisse et de vos factures, DaTable analyse les coûts matières et repère les leviers de rentabilité. Price Watch détecte les augmentations tarifaires sur les factures fournisseurs, et Invoice Intelligence identifie les anomalies de facturation et les écarts de prix.",
        ],
      },
    ],
    faq: [
      {
        q: "Quel est un bon food cost ?",
        a: "Il n'existe pas de valeur universelle : cela dépend du concept, de la carte et de la gamme de prix. La référence la plus utile est la vôtre, suivie dans le temps, et son écart avec le coût théorique de vos fiches techniques.",
      },
    ],
    related: ["/blog/calculer-food-cost/", "/services/beverage-cost/", "/services/fournisseurs/", "/blog/marge-restaurant/"],
  },
  {
    kind: "service",
    slug: "beverage-cost",
    path: "/services/beverage-cost/",
    title: "Beverage cost : optimiser les marges boissons | DaTable",
    description:
      "Optimisez les marges au verre et à la bouteille : calcul du beverage cost, leviers de prix et de carte des boissons pour un restaurant.",
    h1: "Beverage cost : optimiser les marges au verre et à la bouteille",
    intro:
      "Le beverage cost est la part du chiffre d'affaires des boissons consommée par leur coût d'achat. Beverage Intelligence optimise les marges au verre et à la bouteille.",
    card: "Marges au verre et à la bouteille : coût d'achat, prix de vente et carte des boissons.",
    blocks: [
      {
        h2: "Définition et formules",
        formula: [
          "Beverage cost (%) = coût d'achat des boissons consommées ÷ chiffre d'affaires HT des boissons × 100",
          "Coût au verre = prix d'achat HT de la bouteille ÷ nombre de verres servis",
        ],
      },
      {
        h2: "Où se jouent les marges sur les boissons",
        ul: [
          "Le vin au verre comparé à la bouteille : la taille de la dose et le prix affiché.",
          "Les pertes de service, comme les bouteilles entamées.",
          "Les prix d'achat et leurs variations chez les fournisseurs.",
          "La mise en avant des boissons à bonne marge sur la carte.",
        ],
      },
      {
        h2: "Ce que DaTable apporte",
        p: [
          "DaTable analyse vos ventes de boissons et vos coûts d'achat à partir de rapports exportés de votre caisse et de vos factures, puis propose des pistes d'ajustement de prix et de carte, à décider avec vous lors du rendez-vous mensuel.",
        ],
      },
    ],
    related: ["/services/food-cost/", "/services/analyse-des-ventes/", "/blog/marge-restaurant/"],
  },
  {
    kind: "service",
    slug: "veille-concurrentielle",
    path: "/services/veille-concurrentielle/",
    title: "Veille concurrentielle pour restaurants | DaTable",
    description:
      "Comparez votre carte et vos prix aux établissements voisins, et suivez les avis clients pour repérer vos axes d'amélioration.",
    h1: "Veille concurrentielle : comparer sa carte et ses prix à ses voisins",
    intro:
      "La veille concurrentielle d'un restaurant consiste à observer les cartes, les prix et les avis des établissements voisins pour situer sa propre offre. Competitive Intelligence analyse la concurrence, les établissements voisins et le positionnement tarifaire ; Customer Intelligence analyse les avis clients.",
    card: "Votre carte et vos prix face aux établissements voisins, et ce que disent vos avis.",
    blocks: [
      {
        h2: "Ce que l'on compare",
        ul: [
          "Les prix de plats comparables dans votre quartier.",
          "Le positionnement de votre carte face à celle de vos voisins.",
          "Les avis clients : points forts et axes d'amélioration.",
        ],
      },
      {
        h2: "À partir d'informations publiques",
        p: [
          "L'analyse découverte gratuite compare votre carte publique à 10 restaurants de votre quartier, sans aucun accès à votre caisse. Elle s'appuie sur des informations publiques : cartes et avis.",
        ],
      },
      {
        h2: "Ce que vous en faites",
        p: [
          "Savoir où se situent vos prix aide à décider d'ajuster un tarif, de repositionner un plat ou de valoriser un point fort. Les décisions restent les vôtres : les montants présentés sont des estimations de potentiel, pas des garanties.",
        ],
      },
    ],
    related: ["/services/analyse-des-ventes/", "/services/pilotage-restaurant/", "/blog/marge-restaurant/"],
  },
  {
    kind: "service",
    slug: "fournisseurs",
    path: "/services/fournisseurs/",
    title: "Achats et fournisseurs : repérer les hausses de prix | DaTable",
    description:
      "Détectez les augmentations tarifaires et les anomalies de facturation sur vos factures fournisseurs pour protéger vos marges.",
    h1: "Achats et fournisseurs : repérer les hausses de prix et les anomalies de facturation",
    intro:
      "Les achats pèsent lourd dans la rentabilité d'un restaurant, et les prix des fournisseurs bougent sans toujours être remarqués. Price Watch détecte les augmentations tarifaires sur les factures fournisseurs, et Invoice Intelligence identifie les anomalies de facturation et les écarts de prix.",
    card: "Hausses de prix et anomalies de facturation repérées sur vos factures fournisseurs.",
    blocks: [
      {
        h2: "Ce qui passe inaperçu sur une facture",
        ul: [
          "Une hausse de prix non annoncée sur un produit acheté régulièrement.",
          "Un écart entre le prix convenu et le prix facturé.",
          "Une quantité ou une référence facturée qui ne correspond pas à la livraison.",
        ],
      },
      {
        h2: "Ce que DaTable analyse",
        p: [
          "À partir de vos factures, DaTable repère les variations de prix d'un produit dans le temps et les anomalies de facturation. Vous disposez ainsi d'éléments concrets pour échanger avec vos fournisseurs.",
        ],
      },
      {
        h2: "Le lien avec votre food cost",
        p: ["Une hausse de prix d'achat se répercute directement sur le coût matières. La repérer tôt permet de réagir avant qu'elle n'érode votre marge."],
      },
    ],
    related: ["/services/food-cost/", "/blog/calculer-food-cost/", "/services/pilotage-restaurant/"],
  },
];

export const GUIDES: SeoPage[] = [
  {
    kind: "guide",
    slug: "calculer-food-cost",
    path: "/blog/calculer-food-cost/",
    title: "Comment calculer le food cost d'un restaurant ? | DaTable",
    description:
      "Formule du food cost, méthode pas à pas avec un exemple chiffré fictif, coefficient multiplicateur et erreurs fréquentes à éviter.",
    h1: "Comment calculer le food cost d'un restaurant ?",
    intro:
      "Le food cost, ou coût matières, mesure la part de votre chiffre d'affaires hors taxes consommée par les produits alimentaires. C'est l'un des indicateurs les plus utiles pour savoir si votre carte est rentable.",
    card: "La formule, un exemple pas à pas et les erreurs à éviter.",
    published: "2026-12-14",
    minutes: 5,
    blocks: [
      {
        h2: "La formule du food cost",
        formula: [
          "Matières consommées = stock initial + achats de la période - stock final",
          "Food cost (%) = matières consommées ÷ chiffre d'affaires HT de la nourriture × 100",
        ],
        p: ["Utilisez la même période pour tous les termes (une semaine ou un mois) et un chiffre d'affaires hors taxes, pour que le résultat soit comparable d'une période à l'autre."],
      },
      {
        h2: "Un exemple pas à pas",
        p: [EXEMPLE],
        ul: [
          "Stock initial : 4 000 €. Achats du mois : 12 000 €. Stock final : 3 500 €.",
          "Matières consommées : 4 000 + 12 000 - 3 500 = 12 500 €.",
          "Chiffre d'affaires HT de la nourriture : 40 000 €.",
          "Food cost : 12 500 ÷ 40 000 × 100 = 31,25 %.",
        ],
      },
      {
        h2: "Le coût matière d'un plat et le coefficient multiplicateur",
        p: [
          "Pour un plat, on part de sa fiche technique : la somme du coût des ingrédients, quantités servies comprises. Le coefficient multiplicateur est le prix de vente HT divisé par le coût matière.",
          "Exemple fictif : un plat coûte 4 € en matières et se vend 14 € HT. Le coefficient est de 3,5 et le coût matière représente 4 ÷ 14 = 28,6 % du prix de vente HT.",
        ],
      },
      {
        h2: "Les erreurs fréquentes",
        ul: [
          "Oublier de faire l'inventaire de fin de période : sans stock final, le calcul est faussé.",
          "Mélanger chiffre d'affaires TTC et HT.",
          "Ne pas compter les pertes, les offerts et les repas du personnel.",
          "Utiliser des fiches techniques périmées alors que les prix d'achat ont changé.",
          "Comparer un food cost global à celui d'un plat : ce ne sont pas les mêmes mesures.",
        ],
      },
      {
        h2: "Quel food cost viser ?",
        p: [
          "Il n'existe pas de valeur universelle : le niveau dépend de votre concept, de votre carte et de votre positionnement. Comparez-vous d'abord à vous-même, période après période, et à votre coût théorique calculé avec les fiches techniques. L'écart entre les deux révèle les pertes et les dérives.",
        ],
      },
    ],
    faq: [
      {
        q: "À quelle fréquence calculer son food cost ?",
        a: "Au moins chaque mois, avec un inventaire. Beaucoup de restaurateurs le suivent aussi chaque semaine pour repérer plus vite les dérives.",
      },
      {
        q: "Le food cost se calcule-t-il hors taxes ?",
        a: "Oui : coûts d'achat et chiffre d'affaires hors taxes, pour que la comparaison soit juste.",
      },
    ],
    related: ["/services/food-cost/", "/services/fournisseurs/", "/blog/marge-restaurant/", "/blog/kpi-restaurant/"],
  },
  {
    kind: "guide",
    slug: "ticket-moyen",
    path: "/blog/ticket-moyen/",
    title: "Ticket moyen d'un restaurant : calcul et leviers | DaTable",
    description:
      "Comment calculer le ticket moyen de son restaurant, comment le lire, et quels leviers actionner pour l'améliorer sans perdre de clients.",
    h1: "Comment calculer et augmenter le ticket moyen de son restaurant ?",
    intro:
      "Le ticket moyen est la dépense moyenne d'un client ou d'une table. Il se lit directement dans les données de caisse et dépend autant de la carte que de la façon dont le service la présente.",
    card: "Calcul, lecture et leviers pour faire progresser le ticket moyen.",
    published: "2026-12-14",
    minutes: 5,
    blocks: [
      {
        h2: "Le calcul",
        formula: [
          "Ticket moyen par couvert = chiffre d'affaires ÷ nombre de couverts",
          "Ticket moyen par table = chiffre d'affaires ÷ nombre de tickets",
        ],
        p: ["Choisissez hors taxes ou toutes taxes comprises et gardez le même choix d'une période à l'autre."],
      },
      {
        h2: "Un exemple",
        p: [EXEMPLE],
        ul: ["Chiffre d'affaires de la semaine : 28 000 € TTC. Nombre de couverts : 700.", "Ticket moyen par couvert : 28 000 ÷ 700 = 40 €."],
      },
      {
        h2: "Comment le lire",
        ul: [
          "Séparez le midi et le soir, la semaine et le week-end : les écarts racontent des clientèles différentes.",
          "Regardez sa composition : part de l'entrée, du dessert, des boissons.",
          "Suivez-le avec le nombre de couverts : un ticket qui monte alors que la fréquentation baisse n'est pas forcément une bonne nouvelle.",
        ],
      },
      {
        h2: "Les leviers pour l'améliorer",
        ul: [
          "Une carte lisible, qui met en avant les plats à bonne marge.",
          "Des formules et des suggestions bien construites.",
          "La présentation des boissons et des desserts par le service.",
          "Une politique de prix cohérente avec celle de vos voisins.",
        ],
        p: ["Aucun levier ne garantit un résultat : testez, mesurez sur plusieurs semaines et gardez ce qui fonctionne dans votre établissement."],
      },
    ],
    faq: [
      {
        q: "Ticket moyen par couvert ou par table ?",
        a: "Les deux se suivent. Par couvert pour comparer vos services entre eux, par table pour comprendre la taille des groupes et la composition des commandes.",
      },
    ],
    related: ["/services/analyse-des-ventes/", "/services/ventes-par-collaborateur/", "/blog/lire-donnees-de-caisse/", "/blog/kpi-restaurant/"],
  },
  {
    kind: "guide",
    slug: "lire-donnees-de-caisse",
    path: "/blog/lire-donnees-de-caisse/",
    title: "Analyser les données de sa caisse enregistreuse | DaTable",
    description:
      "Quels rapports exporter de sa caisse, comment les lire et quelles décisions en tirer : produits, services, jours, remises et annulations.",
    h1: "Comment analyser les données de sa caisse enregistreuse ?",
    intro:
      "Votre caisse enregistre chaque vente. Bien lues, ces données montrent ce qui se vend, quand, et ce qui mérite d'être modifié. Voici une méthode simple pour les exploiter.",
    card: "Quels rapports exporter, comment les lire et quelles décisions en tirer.",
    published: "2026-12-14",
    minutes: 6,
    blocks: [
      {
        h2: "Les rapports à exporter",
        ul: [
          "Les ventes par produit, avec les quantités et le chiffre d'affaires.",
          "Les ventes par période : jour, service, tranche horaire.",
          "Le nombre de couverts et de tickets.",
          "Les remises, les offerts et les annulations.",
          "Les ventes par collaborateur, si vous souhaitez analyser le service.",
        ],
      },
      {
        h2: "Comment les lire",
        ul: [
          "Classez les produits par chiffre d'affaires : une petite part de la carte fait souvent l'essentiel des ventes.",
          "Repérez les produits qui se vendent peu : sont-ils mal placés, mal décrits ou inutiles ?",
          "Comparez des périodes comparables : un mardi midi à un mardi midi.",
          "Surveillez les remises et les annulations : elles se cachent dans le chiffre d'affaires net.",
        ],
      },
      {
        h2: "Croiser popularité et marge",
        p: [
          "Une méthode connue consiste à classer chaque plat selon deux critères : sa popularité (combien il se vend) et sa marge (ce qu'il rapporte). Quatre cas se présentent : les plats populaires et rentables, à protéger ; les populaires mais peu rentables, à retravailler ; les rentables mais peu vendus, à mieux mettre en avant ; les ni populaires ni rentables, à envisager de retirer.",
          "Cette lecture demande de connaître le coût matière de chaque plat : voyez notre guide sur le calcul du food cost.",
        ],
      },
      {
        h2: "Passer de la lecture à l'action",
        p: [
          "Une analyse ne sert que si elle débouche sur une décision : déplacer un plat, ajuster un prix, former l'équipe, renégocier un achat. Notez chaque décision et vérifiez son effet le mois suivant.",
        ],
      },
    ],
    faq: [
      {
        q: "Faut-il connecter sa caisse à un outil pour l'analyser ?",
        a: "Pas nécessairement. Des rapports exportés suffisent pour une analyse. Avec DaTable, vous envoyez des rapports exportés : nous ne nous connectons pas à votre caisse.",
      },
    ],
    related: ["/services/analyse-des-ventes/", "/blog/ticket-moyen/", "/blog/calculer-food-cost/", "/blog/kpi-restaurant/"],
  },
  {
    kind: "guide",
    slug: "marge-restaurant",
    path: "/blog/marge-restaurant/",
    title: "Comment calculer la marge d'un restaurant ? | DaTable",
    description:
      "Marge brute, taux de marque, coefficient multiplicateur et prime cost : les formules pour calculer la marge d'un plat et d'un restaurant.",
    h1: "Comment calculer la marge d'un restaurant ?",
    intro:
      "On parle de marge à plusieurs niveaux : celle d'un plat, celle de la carte, celle de l'établissement. Les formules sont simples, à condition de ne pas mélanger les notions.",
    card: "Marge brute, taux de marque, coefficient et prime cost : les formules et un exemple.",
    published: "2026-12-14",
    minutes: 5,
    blocks: [
      {
        h2: "La marge d'un plat",
        formula: [
          "Marge brute = prix de vente HT - coût matière",
          "Taux de marque (%) = marge brute ÷ prix de vente HT × 100",
          "Coefficient multiplicateur = prix de vente HT ÷ coût matière",
        ],
        p: [EXEMPLE, "Un plat se vend 15 € HT et coûte 4,50 € en matières. La marge brute est de 10,50 €, le taux de marque de 70 % et le coefficient de 3,33."],
      },
      {
        h2: "Taux de marque ou taux de marge ?",
        p: [
          "Le taux de marque se calcule sur le prix de vente ; le taux de marge se calcule sur le coût d'achat. Avec l'exemple précédent, la marge de 10,50 € représente 70 % du prix de vente (taux de marque) mais 233 % du coût matière (taux de marge). Précisez toujours lequel vous utilisez.",
        ],
      },
      {
        h2: "La marge de l'établissement",
        formula: [
          "Marge brute globale = chiffre d'affaires HT - coût des matières consommées",
          "Prime cost = coût des matières consommées + masse salariale",
        ],
        p: [
          EXEMPLE,
          "Chiffre d'affaires HT : 100 000 €. Matières consommées : 30 000 €. Masse salariale : 35 000 €. La marge brute est de 70 000 €. Le prime cost est de 65 000 €, soit 65 % du chiffre d'affaires : il reste 35 000 € pour couvrir les autres charges et dégager un résultat.",
        ],
      },
      {
        h2: "Ce qu'il faut retenir",
        ul: [
          "Calculez toujours hors taxes.",
          "Une bonne marge sur un plat ne suffit pas : le volume vendu compte aussi.",
          "Suivez la marge dans le temps pour repérer les dérives de prix d'achat.",
        ],
      },
    ],
    related: ["/blog/calculer-food-cost/", "/blog/seuil-de-rentabilite/", "/services/food-cost/", "/services/beverage-cost/"],
  },
  {
    kind: "guide",
    slug: "seuil-de-rentabilite",
    path: "/blog/seuil-de-rentabilite/",
    title: "Seuil de rentabilité d'un restaurant : calcul | DaTable",
    description:
      "Calculez le chiffre d'affaires et le nombre de couverts à atteindre pour couvrir vos charges : formule, exemple fictif et limites du calcul.",
    h1: "Comment calculer le seuil de rentabilité d'un restaurant ?",
    intro:
      "Le seuil de rentabilité, ou point mort, est le chiffre d'affaires à partir duquel votre restaurant couvre l'ensemble de ses charges. En dessous, vous perdez de l'argent ; au-dessus, vous dégagez un résultat.",
    card: "Le chiffre d'affaires et le nombre de couverts à atteindre pour couvrir vos charges.",
    published: "2026-12-14",
    minutes: 5,
    blocks: [
      {
        h2: "La formule",
        formula: [
          "Seuil de rentabilité = charges fixes ÷ taux de marge sur coûts variables",
          "Taux de marge sur coûts variables = (chiffre d'affaires - coûts variables) ÷ chiffre d'affaires",
        ],
        p: [
          "Les charges fixes ne dépendent pas de l'activité du mois : loyer, assurances, abonnements, une grande partie de la masse salariale. Les coûts variables évoluent avec les ventes : matières premières, boissons, emballages.",
        ],
      },
      {
        h2: "Un exemple pas à pas",
        p: [EXEMPLE],
        ul: [
          "Charges fixes mensuelles : 30 000 €.",
          "Coûts variables : 30 % du chiffre d'affaires, donc un taux de marge sur coûts variables de 70 %.",
          "Seuil de rentabilité : 30 000 ÷ 0,70 = 42 857 € de chiffre d'affaires HT par mois.",
          "Avec 26 jours d'ouverture : environ 1 648 € de chiffre d'affaires HT par jour.",
          "Avec un ticket moyen de 30 € HT : environ 1 429 couverts par mois.",
        ],
      },
      {
        h2: "Les limites du calcul",
        ul: [
          "Une partie de la masse salariale est semi-variable : classez-la avec soin.",
          "Les ventes varient selon les saisons : calculez-le par mois et non une seule fois par an.",
          "Le seuil dépend de votre marge : améliorer le food cost le fait baisser.",
        ],
      },
      {
        h2: "À quoi sert-il ?",
        p: [
          "Il donne un objectif concret à l'équipe, aide à juger l'effet d'une hausse de loyer ou d'une embauche, et à décider d'ouvrir un jour de plus ou non. Il ne remplace pas l'avis de votre expert-comptable.",
        ],
      },
    ],
    related: ["/blog/marge-restaurant/", "/blog/calculer-food-cost/", "/blog/kpi-restaurant/", "/services/pilotage-restaurant/"],
  },
  {
    kind: "guide",
    slug: "kpi-restaurant",
    path: "/blog/kpi-restaurant/",
    title: "Les 10 KPI essentiels pour piloter un restaurant | DaTable",
    description:
      "Chiffre d'affaires, couverts, ticket moyen, food cost, ratio de personnel, prime cost : les 10 indicateurs à suivre et leurs formules.",
    h1: "Les 10 KPI essentiels pour piloter un restaurant",
    intro:
      "Un tableau de bord utile tient en peu d'indicateurs, suivis régulièrement et toujours calculés de la même façon. Voici dix KPI de restaurant, avec leur formule.",
    card: "Dix indicateurs, leurs formules et ce qu'ils révèlent.",
    published: "2026-12-14",
    minutes: 6,
    blocks: [
      {
        h2: "Les ventes",
        ul: [
          "1. Chiffre d'affaires HT : total des ventes hors taxes, par jour, par service et par mois.",
          "2. Nombre de couverts : nombre de clients servis sur la période.",
          "3. Ticket moyen : chiffre d'affaires ÷ nombre de couverts (ou de tickets).",
          "4. Taux de remplissage : couverts servis ÷ capacité d'accueil du service.",
        ],
      },
      {
        h2: "Les coûts et les marges",
        ul: [
          "5. Food cost : matières consommées ÷ chiffre d'affaires HT de la nourriture.",
          "6. Beverage cost : boissons consommées ÷ chiffre d'affaires HT des boissons.",
          "7. Ratio de personnel : masse salariale ÷ chiffre d'affaires HT.",
          "8. Prime cost : matières consommées + masse salariale, rapporté au chiffre d'affaires HT.",
          "9. Marge brute : chiffre d'affaires HT - matières consommées.",
        ],
      },
      {
        h2: "Le mix des ventes",
        ul: ["10. Part de chaque famille dans les ventes : entrées, plats, desserts, boissons."],
      },
      {
        h2: "Comment s'en servir",
        ul: [
          "Définissez une formule et une période pour chaque indicateur, et gardez-les.",
          "Comparez vos chiffres à vos propres périodes avant de les comparer à ceux des autres.",
          "Pas de seuil universel : un restaurant gastronomique et une brasserie n'ont pas les mêmes ratios.",
          "Reliez chaque écart à une décision : prix, carte, achats, planning.",
        ],
      },
    ],
    related: ["/blog/ticket-moyen/", "/blog/calculer-food-cost/", "/blog/marge-restaurant/", "/services/pilotage-restaurant/"],
  },
];

export const ALL_PAGES: SeoPage[] = [...SERVICES, ...GUIDES];

export const pageByPath = (path: string): SeoPage | undefined => {
  const clean = path.endsWith("/") ? path : `${path}/`;
  return ALL_PAGES.find((p) => p.path === clean);
};

export const HUBS = {
  services: {
    path: "/services/",
    title: "Les analyses DaTable pour piloter un restaurant | DaTable",
    description: "Ventes, coûts matières, boissons, équipe, concurrence et achats : les analyses DaTable pour piloter la rentabilité d'un restaurant.",
    h1: "Les analyses DaTable pour piloter un restaurant",
    intro:
      "DaTable regroupe des analyses sur votre offre, votre équipe, votre marché et vos achats. Chaque page explique ce que l'on mesure, pourquoi, et ce que vous pouvez en décider.",
  },
  blog: {
    path: "/blog/",
    title: "Guides pour restaurateurs : food cost, marge, ticket moyen | DaTable",
    description: "Guides pratiques pour restaurateurs : calcul du food cost, ticket moyen, marge, seuil de rentabilité et indicateurs de pilotage.",
    h1: "Guides pour restaurateurs",
    intro: "Des méthodes de calcul et de lecture des chiffres d'un restaurant, avec des formules et des exemples fictifs. Rien d'estimé ni de garanti.",
  },
} as const;
