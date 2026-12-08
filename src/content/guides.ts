import type { GuideKey, Localized, Section, ServiceKey } from "@/content/types";

/**
 * The 3 guides of /blog. All numbers are fictitious, clearly labeled examples
 * meant to illustrate a formula; no benchmark or statistic is stated.
 */
export type GuideCopy = {
  eyebrow: string;
  title: string;
  /** Direct answer in 1 to 2 sentences, right under the H1. */
  intro: string;
  /** One-line summary for the blog index and llms.txt. */
  summary: string;
  sections: Section[];
  takeaways: string[];
  serviceCta: string;
};

export type Guide = { key: GuideKey; service: ServiceKey; published: string } & Localized<GuideCopy>;

const ILLUSTRATIVE_FR = "Exemple illustratif (chiffres fictifs)";
const ILLUSTRATIVE_EN = "Illustrative example (made-up numbers)";

export const GUIDES: Guide[] = [
  {
    key: "guide-food-cost",
    service: "service-food-cost",
    published: "2026-12-08",
    fr: {
      eyebrow: "Guide · Marges",
      title: "Comment calculer son food cost en restaurant",
      intro:
        "Le food cost est le coût des matières premières consommées divisé par le chiffre d'affaires hors taxes de la nourriture, exprimé en pourcentage. Il se calcule par plat, à partir de la fiche technique, et sur une période, à partir des achats et des inventaires.",
      summary: "La formule du food cost, le calcul par plat et sur une période, les erreurs à éviter et une routine de suivi mensuelle.",
      serviceCta: "Faire suivre son food cost et son bev cost par DaTable",
      sections: [
        {
          id: "definition",
          title: "Qu'est-ce que le food cost ?",
          blocks: [
            { p: "Le food cost (ou coût matière) mesure la part de votre chiffre d'affaires nourriture qui sert à payer les ingrédients. Son équivalent pour les boissons s'appelle le **bev cost**." },
            { p: "C'est l'un des indicateurs les plus directs de la rentabilité d'une carte : chaque point de food cost gagné ou perdu se retrouve dans votre marge brute." },
            { p: "Il n'existe pas de bon food cost universel. Il dépend de votre concept, de vos prix et de vos autres charges. L'essentiel est de le calculer correctement, de le suivre dans le temps et de comprendre ses écarts." },
          ],
        },
        {
          id: "periode",
          title: "La formule du food cost sur une période",
          blocks: [
            { p: "Sur un mois, le food cost se calcule à partir de ce que vous avez réellement consommé, c'est-à-dire vos achats corrigés de la variation de stock." },
            { formula: "Coût des matières consommées = Stock initial + Achats de la période − Stock final" },
            { formula: "Food cost (%) = Coût des matières consommées ÷ Chiffre d'affaires HT nourriture × 100" },
            {
              example: {
                title: ILLUSTRATIVE_FR,
                lines: [
                  "Stock en début de mois : 4 000 €. Achats du mois : 10 000 €. Stock en fin de mois : 3 500 €.",
                  "Coût des matières consommées : 4 000 + 10 000 − 3 500 = 10 500 €.",
                  "Chiffre d'affaires HT nourriture du mois : 35 000 €.",
                  "Food cost : 10 500 ÷ 35 000 × 100 = **30 %**.",
                ],
              },
            },
            { p: "Utilisez toujours le chiffre d'affaires **hors taxes**, et seulement celui de la nourriture : les boissons ont leur propre calcul." },
          ],
        },
        {
          id: "par-plat",
          title: "Calculer le food cost d'un plat",
          blocks: [
            { p: "Par plat, le calcul part de la **fiche technique** : la liste des ingrédients, leurs quantités et leur prix d'achat." },
            {
              ol: [
                "Listez chaque ingrédient avec la quantité réellement utilisée dans l'assiette.",
                "Tenez compte des pertes (épluchage, parage, cuisson) en partant du poids acheté, pas du poids servi.",
                "Multipliez chaque quantité par son prix d'achat unitaire et additionnez : vous obtenez le coût de revient matière du plat.",
                "Calculez le prix de vente HT : prix TTC ÷ (1 + taux de TVA applicable).",
                "Divisez le coût de revient par le prix de vente HT.",
              ],
            },
            { formula: "Food cost du plat (%) = Coût de revient matière ÷ Prix de vente HT × 100" },
            {
              example: {
                title: ILLUSTRATIVE_FR,
                lines: [
                  "Un plat est vendu 22 € TTC sur place, avec un taux de TVA de 10 % : prix HT = 22 ÷ 1,10 = 20 €.",
                  "Sa fiche technique donne un coût de revient matière de 6 €.",
                  "Food cost du plat : 6 ÷ 20 × 100 = **30 %**.",
                  "Coefficient multiplicateur : 20 ÷ 6 = **3,33**.",
                ],
              },
            },
            { p: "Le **coefficient multiplicateur** (prix de vente HT ÷ coût de revient) est la même information vue dans l'autre sens. Il sert souvent à fixer un prix à partir d'un coût." },
            { p: "Vérifiez le taux de TVA applicable à chaque vente : il varie selon le produit et le mode de consommation (sur place, à emporter, boissons alcoolisées)." },
          ],
        },
        {
          id: "theorique-reel",
          title: "Food cost théorique et food cost réel",
          blocks: [
            { p: "Les deux calculs se complètent :" },
            {
              table: {
                head: ["", "Food cost théorique", "Food cost réel"],
                rows: [
                  ["Source", "Fiches techniques × quantités vendues en caisse", "Achats et inventaires"],
                  ["Ce qu'il mesure", "Ce que vous auriez dû consommer", "Ce que vous avez vraiment consommé"],
                  ["À quoi il sert", "Fixer les prix, comparer les plats", "Contrôler la marge réelle"],
                ],
              },
            },
            { p: "L'écart entre les deux est l'information la plus utile. Il révèle ce qui ne se voit pas sur la carte :" },
            {
              ul: [
                "des portions plus généreuses que la fiche technique ;",
                "des pertes, de la casse ou des produits périmés ;",
                "des plats offerts ou des repas du personnel non enregistrés ;",
                "des erreurs de saisie en caisse ou d'inventaire ;",
                "des prix d'achat qui ont augmenté sans mise à jour des fiches.",
              ],
            },
          ],
        },
        {
          id: "erreurs",
          title: "Les erreurs fréquentes",
          blocks: [
            {
              ul: [
                "**Calculer sur le chiffre d'affaires TTC** : le food cost paraît plus bas qu'il n'est.",
                "**Confondre achats et consommation** : sans inventaire, un gros achat en fin de mois fausse le résultat.",
                "**Faire l'inventaire à des dates irrégulières** : les mois ne sont plus comparables.",
                "**Mélanger nourriture et boissons** : les deux ont des logiques de marge différentes.",
                "**Ne jamais mettre à jour les fiches techniques** : le food cost théorique ne veut plus rien dire.",
              ],
            },
          ],
        },
        {
          id: "suivi",
          title: "Une routine de suivi mensuelle",
          blocks: [
            {
              ol: [
                "Faites l'inventaire à la même date chaque mois.",
                "Calculez le food cost réel de la période.",
                "Calculez le food cost théorique à partir des ventes par plat de votre caisse.",
                "Analysez l'écart et ses causes probables.",
                "Repérez les plats qui se vendent beaucoup avec une marge faible : ce sont vos priorités (prix, recette, portion).",
                "Décidez une ou deux actions, puis mesurez leur effet le mois suivant.",
              ],
            },
            { p: "Le même raisonnement s'applique aux boissons avec le **bev cost** : coût des boissons consommées ÷ chiffre d'affaires HT boissons." },
            { p: "Pour comparer vos prix à ceux de votre quartier, voir aussi [Vos prix sur le marché](/services/prix-du-marche)." },
          ],
        },
      ],
      takeaways: [
        "Food cost (%) = coût des matières consommées ÷ chiffre d'affaires HT nourriture × 100.",
        "Coût des matières consommées = stock initial + achats − stock final.",
        "Par plat, partez de la fiche technique et du prix de vente HT.",
        "Comparez food cost théorique et food cost réel : l'écart montre les pertes et les dérives.",
        "Faites l'inventaire à date fixe et suivez le food cost chaque mois.",
        "Appliquez la même méthode aux boissons avec le bev cost.",
      ],
    },
    en: {
      eyebrow: "Guide · Margins",
      title: "How to calculate food cost (and prime cost)",
      intro:
        "Food cost percentage is your cost of goods sold (COGS) for food divided by your food sales, times 100. You calculate it per menu item from the recipe card, and per period from purchases and inventory counts; add labor cost to COGS and you get prime cost.",
      summary: "The food cost formula, plate cost vs. period food cost, prime cost, common mistakes and a simple routine.",
      serviceCta: "Have DaTable track your food and beverage cost",
      sections: [
        {
          id: "definition",
          title: "What is food cost?",
          blocks: [
            { p: "Food cost tells you how much of every dollar of food sales goes to ingredients. The same metric for drinks is **beverage cost** (often called pour cost for liquor)." },
            { p: "It is one of the most direct levers on profitability: every point of food cost you gain or lose shows up in your gross margin." },
            { p: "There is no universal \"right\" food cost. It depends on your concept, your prices and your other costs. What matters is calculating it correctly, tracking it over time and understanding the gaps." },
          ],
        },
        {
          id: "period",
          title: "The period food cost formula",
          blocks: [
            { p: "Over a week or a month, food cost is based on what you actually used: purchases adjusted for the change in inventory." },
            { formula: "Food COGS = Beginning inventory + Purchases − Ending inventory" },
            { formula: "Food cost % = Food COGS ÷ Food sales × 100" },
            {
              example: {
                title: ILLUSTRATIVE_EN,
                lines: [
                  "Beginning inventory: $4,000. Purchases: $10,000. Ending inventory: $3,500.",
                  "Food COGS: 4,000 + 10,000 − 3,500 = $10,500.",
                  "Food sales for the period: $35,000.",
                  "Food cost: 10,500 ÷ 35,000 × 100 = **30%**.",
                ],
              },
            },
            { p: "Use **net sales** (after discounts and comps, excluding sales tax and tips), and only food sales: beverages get their own calculation." },
          ],
        },
        {
          id: "plate-cost",
          title: "How to calculate plate cost for a menu item",
          blocks: [
            { p: "For a single item, start from the **recipe card**: every ingredient, its quantity and its purchase price." },
            {
              ol: [
                "List each ingredient with the quantity that actually goes on the plate.",
                "Account for yield loss (trimming, peeling, cooking) by costing from the purchased weight, not the served weight.",
                "Multiply each quantity by its unit cost and add them up: that is your plate cost.",
                "Divide plate cost by the menu price (before sales tax).",
              ],
            },
            { formula: "Item food cost % = Plate cost ÷ Menu price × 100" },
            {
              example: {
                title: ILLUSTRATIVE_EN,
                lines: [
                  "An entrée is on the menu at $24. Its recipe card puts plate cost at $7.20.",
                  "Item food cost: 7.20 ÷ 24 × 100 = **30%**.",
                  "Flip it around and you get the markup: 24 ÷ 7.20 = **3.33x** plate cost.",
                ],
              },
            },
          ],
        },
        {
          id: "prime-cost",
          title: "Where prime cost fits in",
          blocks: [
            { p: "**Prime cost** adds your biggest controllable expense, labor, to COGS. Many operators watch it as their main health check because it covers both the kitchen and the schedule." },
            { formula: "Prime cost = Total COGS (food + beverage) + Total labor cost" },
            { formula: "Prime cost % = Prime cost ÷ Total net sales × 100" },
            { p: "Total labor cost includes wages and salaries, payroll taxes and benefits, for both front and back of house." },
            {
              example: {
                title: ILLUSTRATIVE_EN,
                lines: [
                  "Total net sales: $40,000. Total COGS: $12,000. Total labor cost: $12,500.",
                  "Prime cost: 12,000 + 12,500 = $24,500.",
                  "Prime cost %: 24,500 ÷ 40,000 × 100 = **61.25%**.",
                ],
              },
            },
          ],
        },
        {
          id: "theoretical-actual",
          title: "Theoretical vs. actual food cost",
          blocks: [
            {
              table: {
                head: ["", "Theoretical food cost", "Actual food cost"],
                rows: [
                  ["Source", "Recipe cards × items sold (POS product mix)", "Purchases and inventory counts"],
                  ["What it measures", "What you should have used", "What you actually used"],
                  ["What it is for", "Pricing, comparing menu items", "Controlling real margin"],
                ],
              },
            },
            { p: "The gap between the two is where the money goes:" },
            {
              ul: [
                "portions bigger than the recipe card;",
                "waste, spoilage and breakage;",
                "comps and staff meals that are not rung in;",
                "POS or inventory count errors;",
                "vendor price increases that never made it into the recipe cards.",
              ],
            },
          ],
        },
        {
          id: "mistakes",
          title: "Common mistakes",
          blocks: [
            {
              ul: [
                "**Using gross sales or including sales tax**: food cost looks lower than it is.",
                "**Treating purchases as usage**: without an inventory count, a big delivery at period end skews the result.",
                "**Counting inventory on irregular dates**: periods stop being comparable.",
                "**Mixing food and beverage**: they run on different margin logic.",
                "**Never updating recipe cards**: theoretical food cost stops meaning anything.",
              ],
            },
          ],
        },
        {
          id: "routine",
          title: "A simple tracking routine",
          blocks: [
            {
              ol: [
                "Count inventory on the same day each period (weekly or monthly).",
                "Calculate actual food cost and beverage cost.",
                "Calculate theoretical food cost from your POS product mix report.",
                "Look at the gap and its likely causes.",
                "Flag high-volume, low-margin items: they are your first priorities (price, recipe, portion).",
                "Pick one or two actions, then measure their effect next period.",
              ],
            },
            { p: "To see how your menu prices compare locally, see [Menu price benchmarking](/en/services/menu-price-benchmarking)." },
          ],
        },
      ],
      takeaways: [
        "Food cost % = food COGS ÷ food sales × 100.",
        "COGS = beginning inventory + purchases − ending inventory.",
        "Plate cost comes from the recipe card; compare it with the menu price before tax.",
        "Prime cost = total COGS + total labor cost; track it as a share of net sales.",
        "The gap between theoretical and actual food cost shows waste and drift.",
        "Count inventory on a fixed schedule and review the numbers every period.",
      ],
    },
  },
  {
    key: "guide-pos-data",
    service: "service-revenue",
    published: "2026-12-08",
    fr: {
      eyebrow: "Guide · Données de caisse",
      title: "Comment lire ses données de caisse pour piloter son restaurant",
      intro:
        "Lire ses données de caisse, c'est suivre quelques indicateurs tirés des rapports de votre caisse (chiffre d'affaires, couverts, ticket moyen, ventes par plat et par collaborateur) à un rythme fixe. Le but n'est pas de tout regarder, mais de regarder les mêmes chiffres au même moment, et d'en tirer une action.",
      summary: "Les rapports de caisse à utiliser, les indicateurs à suivre, le bon rythme et comment passer du chiffre à l'action.",
      serviceCta: "Faire analyser son chiffre d'affaires par DaTable",
      sections: [
        {
          id: "rapports",
          title: "Ce que contient votre caisse",
          blocks: [
            { p: "La plupart des logiciels de caisse proposent des rapports proches. Les noms changent, le contenu reste le même :" },
            {
              table: {
                head: ["Rapport", "Ce qu'il montre", "La question à se poser"],
                rows: [
                  ["Clôture journalière (ticket Z)", "Le total des ventes du jour, par moyen de paiement et taux de TVA", "La journée est-elle dans la norme ?"],
                  ["Ventes par article et par famille", "Ce qui se vend, en quantité et en montant", "Quels plats portent mon chiffre ?"],
                  ["Ventes par service ou tranche horaire", "La répartition midi, soir, week-end", "Où se gagne et où se perd l'argent ?"],
                  ["Ventes par collaborateur", "Le chiffre et les tickets de chaque serveur", "Où chacun peut-il progresser ?"],
                  ["Annulations, remises, offerts", "Ce qui a été annulé, remisé ou offert", "Ces montants sont-ils maîtrisés ?"],
                ],
              },
            },
          ],
        },
        {
          id: "indicateurs",
          title: "Les indicateurs à suivre",
          blocks: [
            {
              table: {
                head: ["Indicateur", "Calcul", "Ce qu'il dit"],
                rows: [
                  ["Chiffre d'affaires HT", "Total des ventes hors taxes", "Le niveau d'activité"],
                  ["Couverts", "Nombre de clients servis", "La fréquentation"],
                  ["Ticket moyen", "CA ÷ nombre de tickets", "La dépense par addition"],
                  ["Dépense moyenne par couvert", "CA ÷ nombre de couverts", "La dépense par client"],
                  ["Mix produits", "Part de chaque plat ou famille dans les ventes", "Ce que vos clients choisissent"],
                  ["Taux de remises et offerts", "Remises et offerts ÷ CA", "Ce qui est donné sans être vendu"],
                ],
              },
            },
            { p: "Le chiffre d'affaires se décompose simplement : **CA = couverts × dépense moyenne par couvert**. Quand il bouge, cherchez d'abord lequel des deux a changé." },
            { p: "Pour approfondir le ticket moyen, voir [Ticket moyen : comment l'analyser et l'améliorer](/blog/ticket-moyen)." },
          ],
        },
        {
          id: "comparer",
          title: "Comparer ce qui est comparable",
          blocks: [
            { p: "Un chiffre seul ne dit rien. Il prend du sens comparé à une période équivalente :" },
            {
              ul: [
                "le même jour de la semaine précédente (un mardi avec un mardi) ;",
                "la même période de l'année précédente, si vous avez l'historique ;",
                "en notant ce qui sort de l'ordinaire : jour férié, vacances, météo, événement, travaux.",
              ],
            },
            { p: "Évitez de comparer un lundi à un samedi, ou un mois de 4 week-ends à un mois de 5." },
          ],
        },
        {
          id: "rythme",
          title: "Un rythme simple : jour, semaine, mois",
          blocks: [
            { h3: "Chaque jour, quelques minutes" },
            { p: "Chiffre d'affaires de la veille, couverts, ticket moyen, et toute anomalie (annulations inhabituelles, service anormalement calme)." },
            { h3: "Chaque semaine" },
            { p: "Les tendances par service et par jour, les plats qui montent et ceux qui baissent." },
            { h3: "Chaque mois" },
            { p: "Le bilan complet : chiffre d'affaires, mix produits, ventes par collaborateur, food cost. C'est le moment de décider des actions du mois suivant." },
          ],
        },
        {
          id: "action",
          title: "Du chiffre à l'action",
          blocks: [
            { p: "Une bonne lecture de caisse se termine toujours par une décision, puis par une mesure de son effet." },
            {
              example: {
                title: ILLUSTRATIVE_FR,
                lines: [
                  "**Constat** : le mardi soir, les couverts sont stables depuis un mois, mais la dépense moyenne par couvert baisse.",
                  "**Analyse** : les ventes par famille montrent moins de desserts et de cafés ce soir-là.",
                  "**Action** : un brief d'équipe sur la suggestion des desserts, et un dessert du moment mis en avant.",
                  "**Mesure** : comparer les quatre mardis suivants aux quatre précédents.",
                ],
              },
            },
          ],
        },
        {
          id: "pieges",
          title: "Les pièges à éviter",
          blocks: [
            {
              ul: [
                "**Mélanger HT et TTC** d'une analyse à l'autre.",
                "**Des articles mal classés** dans les familles de la caisse : les rapports par famille deviennent faux.",
                "**Des offerts ou des repas du personnel non saisis** : le food cost et le ticket moyen sont faussés.",
                "**Regarder trop de chiffres** : mieux vaut cinq indicateurs suivis qu'un tableau de bord jamais ouvert.",
                "**Oublier la confidentialité** : les ventes par collaborateur sont des données personnelles, à traiter avec soin.",
              ],
            },
          ],
        },
      ],
      takeaways: [
        "Partez de cinq rapports : clôture journalière, ventes par article, par service, par collaborateur, et annulations ou offerts.",
        "Suivez peu d'indicateurs : CA HT, couverts, ticket moyen, dépense par couvert, mix produits.",
        "CA = couverts × dépense moyenne par couvert : identifiez toujours lequel a bougé.",
        "Comparez à une période équivalente, en notant les événements exceptionnels.",
        "Adoptez un rythme fixe : un coup d'œil par jour, une analyse par semaine, un bilan par mois.",
        "Chaque lecture doit déboucher sur une action, puis sur la mesure de son effet.",
      ],
    },
    en: {
      eyebrow: "Guide · POS data",
      title: "How to read your POS data to run your restaurant",
      intro:
        "Reading your POS data means tracking a handful of KPIs from your point of sale reports (net sales, guest count, check average, product mix and sales per server) on a fixed schedule. The goal is not to look at everything, but to look at the same numbers at the same time, and act on them.",
      summary: "Which POS reports to pull, which KPIs to track, how often, and how to turn numbers into action.",
      serviceCta: "Have DaTable analyze your revenue",
      sections: [
        {
          id: "reports",
          title: "What your POS already tells you",
          blocks: [
            { p: "Report names vary from one POS system to another, but the content is largely the same:" },
            {
              table: {
                head: ["Report", "What it shows", "The question to ask"],
                rows: [
                  ["End-of-day (Z report)", "Total sales for the day, by payment type and tax", "Was today a normal day?"],
                  ["Product mix (PMIX)", "Units and sales per menu item and category", "Which items carry my sales?"],
                  ["Sales by daypart", "Breakfast, lunch, dinner, late night, weekends", "Where do I make and lose money?"],
                  ["Server sales report", "Sales, checks and covers per server", "Where can each server improve?"],
                  ["Voids, comps and discounts", "What was voided, comped or discounted", "Are these under control?"],
                ],
              },
            },
          ],
        },
        {
          id: "kpis",
          title: "The KPIs worth tracking",
          blocks: [
            {
              table: {
                head: ["KPI", "Formula", "What it tells you"],
                rows: [
                  ["Net sales", "Gross sales − discounts and comps (excluding tax and tips)", "Business volume"],
                  ["Guest count (covers)", "Number of guests served", "Traffic"],
                  ["Check average", "Net sales ÷ number of checks", "Spend per check"],
                  ["Per person average (PPA)", "Net sales ÷ guest count", "Spend per guest"],
                  ["Product mix", "Share of each item or category in sales", "What guests choose"],
                  ["Voids and comps %", "Voids and comps ÷ net sales", "What is given away or lost"],
                  ["Sales per labor hour (SPLH)", "Net sales ÷ labor hours worked", "Staffing efficiency, if you track labor hours"],
                ],
              },
            },
            { p: "Sales break down simply: **net sales = guest count × per person average**. When sales move, first figure out which of the two changed." },
            { p: "To dig into spend per guest, read [Check average: how to analyze and improve it](/en/blog/check-average)." },
          ],
        },
        {
          id: "compare",
          title: "Compare like with like",
          blocks: [
            { p: "A number on its own says nothing. It only means something against an equivalent period:" },
            {
              ul: [
                "the same day last week (a Tuesday against a Tuesday);",
                "the same period last year, if you have the history;",
                "noting anything unusual: holidays, school breaks, weather, local events, construction.",
              ],
            },
            { p: "Don't compare a Monday with a Saturday, or a month with four weekends against one with five." },
          ],
        },
        {
          id: "rhythm",
          title: "A simple rhythm: daily, weekly, monthly",
          blocks: [
            { h3: "Every day, a few minutes" },
            { p: "Yesterday's net sales, guest count, check average, and anything unusual (voids, an oddly slow shift)." },
            { h3: "Every week" },
            { p: "Trends by daypart and by day, items moving up and items slipping." },
            { h3: "Every month" },
            { p: "The full review: sales, product mix, server performance, food cost, prime cost. That is when you decide next month's actions." },
          ],
        },
        {
          id: "action",
          title: "From numbers to action",
          blocks: [
            { p: "A good POS review always ends with a decision, and then with measuring its effect." },
            {
              example: {
                title: ILLUSTRATIVE_EN,
                lines: [
                  "**Finding**: on Tuesday nights, guest count has been flat for a month, but per person average is going down.",
                  "**Analysis**: the product mix shows fewer desserts and specialty coffees on those nights.",
                  "**Action**: a pre-shift lineup on suggesting dessert, and a featured dessert of the week.",
                  "**Measure**: compare the next four Tuesdays with the previous four.",
                ],
              },
            },
          ],
        },
        {
          id: "pitfalls",
          title: "Pitfalls to avoid",
          blocks: [
            {
              ul: [
                "**Mixing gross and net sales** from one analysis to the next.",
                "**Items in the wrong POS category**: category reports become meaningless.",
                "**Comps and staff meals not rung in**: food cost and check average are skewed.",
                "**Tracking too many numbers**: five KPIs you actually review beat a dashboard nobody opens.",
                "**Forgetting privacy**: server-level data is personal data and should be handled with care.",
              ],
            },
          ],
        },
      ],
      takeaways: [
        "Start with five reports: end-of-day, product mix, daypart, server sales, and voids and comps.",
        "Track a few KPIs: net sales, guest count, check average, per person average, product mix.",
        "Net sales = guest count × per person average: always find which one moved.",
        "Compare against an equivalent period and note anything unusual.",
        "Keep a fixed rhythm: a quick daily look, a weekly review, a monthly deep dive.",
        "Every review should end with one action and a way to measure it.",
      ],
    },
  },
  {
    key: "guide-check-average",
    service: "service-staff",
    published: "2026-12-08",
    fr: {
      eyebrow: "Guide · Ticket moyen",
      title: "Ticket moyen : comment l'analyser et l'améliorer",
      intro:
        "Le ticket moyen est le montant moyen d'une addition : chiffre d'affaires divisé par le nombre de tickets. En restauration, on suit aussi la dépense moyenne par couvert (chiffre d'affaires divisé par le nombre de couverts), plus fiable quand la taille des tables varie.",
      summary: "Calculer le ticket moyen et la dépense par couvert, les analyser par service et par serveur, et les leviers pour les augmenter.",
      serviceCta: "Faire analyser les ventes par collaborateur par DaTable",
      sections: [
        {
          id: "formules",
          title: "Définitions et formules",
          blocks: [
            {
              table: {
                head: ["Indicateur", "Formule", "Quand l'utiliser"],
                rows: [
                  ["Ticket moyen", "CA HT ÷ nombre de tickets", "Coffee shop, comptoir, vente à emporter"],
                  ["Dépense moyenne par couvert", "CA HT ÷ nombre de couverts", "Restaurant à table, tailles de tables variables"],
                  ["Taux de prise", "Quantité vendue d'une famille ÷ nombre de couverts", "Mesurer desserts, cafés, boissons, entrées"],
                ],
              },
            },
            {
              example: {
                title: ILLUSTRATIVE_FR,
                lines: [
                  "Un service du soir : 2 400 € HT de chiffre d'affaires, 40 tickets, 96 couverts, 30 desserts vendus.",
                  "Ticket moyen : 2 400 ÷ 40 = **60 €**.",
                  "Dépense moyenne par couvert : 2 400 ÷ 96 = **25 €**.",
                  "Taux de prise dessert : 30 ÷ 96 = **31 %**.",
                ],
              },
            },
            { p: "Calculez toujours sur le chiffre d'affaires **hors taxes**, et gardez la même définition d'un mois sur l'autre." },
          ],
        },
        {
          id: "limites",
          title: "Pourquoi le ticket moyen ne suffit pas seul",
          blocks: [
            { p: "Le chiffre d'affaires dépend de deux choses : **CA = couverts × dépense moyenne par couvert**. Un ticket moyen qui monte n'est une bonne nouvelle que si la fréquentation tient." },
            {
              ul: [
                "Une hausse de prix peut augmenter le ticket moyen et faire baisser les couverts.",
                "Un ticket moyen stable peut cacher un mix moins rentable : plus de plats à faible marge.",
                "Le ticket moyen ne dit rien de la marge : regardez-le avec votre [food cost](/blog/calculer-food-cost).",
              ],
            },
          ],
        },
        {
          id: "analyser",
          title: "Analyser son ticket moyen",
          blocks: [
            { p: "La moyenne globale cache l'essentiel. Découpez-la :" },
            {
              ul: [
                "**Par service** : midi et soir n'ont ni les mêmes clients ni les mêmes attentes.",
                "**Par jour de la semaine** : comparez un mardi à un mardi.",
                "**Par collaborateur** : à couverts égaux, les écarts montrent où former et quoi partager.",
                "**Par famille de produits** : les taux de prise des entrées, desserts, cafés et boissons montrent où se trouvent les ventes manquées.",
                "**Par canal** : sur place, à emporter et livraison ne se comparent pas entre eux.",
              ],
            },
            { p: "Pour savoir où trouver ces données, lisez [Comment lire ses données de caisse](/blog/lire-donnees-de-caisse)." },
          ],
        },
        {
          id: "leviers",
          title: "Les leviers pour l'améliorer",
          blocks: [
            { h3: "La carte" },
            {
              ul: [
                "Une carte lisible, où les plats à bonne marge sont bien placés.",
                "Des formules ou menus qui incluent naturellement une entrée ou un dessert.",
                "Des prix cohérents avec le marché local : voir [Vos prix sur le marché](/services/prix-du-marche).",
              ],
            },
            { h3: "L'équipe de salle" },
            {
              ul: [
                "La suggestion à table : boisson à l'arrivée, entrée à partager, dessert, café.",
                "Des accords mets et boissons connus de toute l'équipe.",
                "Un brief d'avant-service avec un ou deux produits à mettre en avant.",
              ],
            },
            { h3: "L'expérience" },
            { p: "Le but n'est pas de forcer la vente. Une suggestion utile et sincère augmente la dépense et la satisfaction. Une vente forcée fait l'inverse sur la durée." },
          ],
        },
        {
          id: "mesurer",
          title: "Mesurer l'effet d'une action",
          blocks: [
            {
              ol: [
                "Choisissez une seule action à la fois.",
                "Notez la situation de départ : ticket moyen, dépense par couvert, taux de prise concerné.",
                "Comparez sur des périodes équivalentes (mêmes jours, même nombre de services).",
                "Vérifiez que les couverts et la satisfaction des clients tiennent.",
                "Gardez ce qui marche, abandonnez le reste.",
              ],
            },
          ],
        },
      ],
      takeaways: [
        "Ticket moyen = CA HT ÷ nombre de tickets ; dépense par couvert = CA HT ÷ nombre de couverts.",
        "CA = couverts × dépense par couvert : ne regardez jamais le ticket moyen sans la fréquentation.",
        "Découpez par service, jour, collaborateur, famille de produits et canal.",
        "Les taux de prise (desserts, cafés, boissons) montrent où sont les ventes manquées.",
        "Les leviers : la carte, la suggestion à table, le brief d'équipe et des prix cohérents.",
        "Une action à la fois, mesurée sur des périodes équivalentes.",
      ],
    },
    en: {
      eyebrow: "Guide · Check average",
      title: "Check average: how to analyze and improve it",
      intro:
        "Check average is your net sales divided by the number of checks. Full-service restaurants also track per person average (PPA), net sales divided by guest count, which holds up better when party sizes vary.",
      summary: "How to calculate check average and PPA, break them down by daypart and server, and grow them the right way.",
      serviceCta: "Have DaTable analyze sales per server",
      sections: [
        {
          id: "formulas",
          title: "Definitions and formulas",
          blocks: [
            {
              table: {
                head: ["KPI", "Formula", "When to use it"],
                rows: [
                  ["Check average", "Net sales ÷ number of checks", "Counter service, coffee shops, takeout"],
                  ["Per person average (PPA)", "Net sales ÷ guest count", "Full service, varying party sizes"],
                  ["Attach rate", "Items sold in a category ÷ guest count", "Desserts, appetizers, beverages, coffee"],
                ],
              },
            },
            {
              example: {
                title: ILLUSTRATIVE_EN,
                lines: [
                  "One dinner shift: $2,400 in net sales, 40 checks, 96 guests, 30 desserts sold.",
                  "Check average: 2,400 ÷ 40 = **$60**.",
                  "Per person average: 2,400 ÷ 96 = **$25**.",
                  "Dessert attach rate: 30 ÷ 96 = **31%**.",
                ],
              },
            },
            { p: "Always use **net sales**, excluding sales tax and tips, and keep the same definition from one period to the next." },
          ],
        },
        {
          id: "limits",
          title: "Why check average is not enough on its own",
          blocks: [
            { p: "Sales come from two things: **net sales = guest count × per person average**. A rising check average is only good news if traffic holds." },
            {
              ul: [
                "A price increase can lift check average and cut guest count.",
                "A flat check average can hide a weaker mix: more low-margin items.",
                "Check average says nothing about margin: read it alongside your [food cost](/en/blog/how-to-calculate-food-cost).",
              ],
            },
          ],
        },
        {
          id: "analyze",
          title: "How to analyze your check average",
          blocks: [
            { p: "The overall average hides what matters. Break it down:" },
            {
              ul: [
                "**By daypart**: lunch and dinner bring different guests with different expectations.",
                "**By day of the week**: compare a Tuesday with a Tuesday.",
                "**By server**: with a similar number of covers, gaps show where to coach and what to share.",
                "**By category**: attach rates for appetizers, desserts, coffee and drinks show where sales are being missed.",
                "**By channel**: dine-in, takeout and delivery should not be compared with each other.",
              ],
            },
            { p: "To find this data, read [How to read your POS data](/en/blog/how-to-read-pos-data)." },
          ],
        },
        {
          id: "levers",
          title: "Levers to grow it",
          blocks: [
            { h3: "The menu" },
            {
              ul: [
                "A clear menu layout that puts high-margin items where guests look first (menu engineering).",
                "Bundles, prix fixe or combos that naturally include an appetizer or dessert.",
                "Prices in line with your local market: see [Menu price benchmarking](/en/services/menu-price-benchmarking).",
              ],
            },
            { h3: "The front-of-house team" },
            {
              ul: [
                "Suggestive selling: a drink on arrival, a shareable appetizer, dessert, coffee.",
                "Pairings the whole team knows.",
                "A pre-shift lineup with one or two items to feature.",
              ],
            },
            { h3: "The guest experience" },
            { p: "The goal is not to push. A genuine, useful suggestion raises spend and satisfaction. A hard upsell does the opposite over time." },
          ],
        },
        {
          id: "measure",
          title: "Measure the effect of each action",
          blocks: [
            {
              ol: [
                "Change one thing at a time.",
                "Write down the baseline: check average, PPA, the attach rate you are working on.",
                "Compare equivalent periods (same days, same number of shifts).",
                "Make sure guest count and guest satisfaction hold.",
                "Keep what works, drop the rest.",
              ],
            },
          ],
        },
      ],
      takeaways: [
        "Check average = net sales ÷ checks; per person average = net sales ÷ guest count.",
        "Net sales = guest count × PPA: never read check average without traffic.",
        "Break it down by daypart, day, server, category and channel.",
        "Attach rates (desserts, drinks, coffee, appetizers) show where sales are being missed.",
        "The levers: menu engineering, suggestive selling, pre-shift lineups and market-aligned pricing.",
        "One change at a time, measured over equivalent periods.",
      ],
    },
  },
];
