export type Faq = { q: string; a: string };

/** Réponses limitées à ce qui est établi (claims.ts, tarifs en ligne). Le reste est dit comme tel. */
export const FAQ: Faq[] = [
  {
    q: "Combien ça coûte ?",
    a: "L'analyse découverte est gratuite et le premier mois d'abonnement est offert. Ensuite, l'abonnement va de 199 € à 699 € HT par mois et par établissement, selon la complexité de votre activité. Le détail est dans la section Abonnements.",
  },
  {
    q: "Suis-je engagé ?",
    a: "L'analyse gratuite n'engage à rien. Les conditions de l'abonnement, dont sa durée, vous sont présentées avant toute souscription.",
  },
  {
    q: "Mes données sont-elles en sécurité ?",
    a: "Une confidentialité signée avant tout échange, aucun accès à votre caisse, des données jamais revendues, des collaborateurs anonymisés par un code. Aucun système n'est infaillible : nous limitons donc les accès à l'essentiel. Tout est détaillé sur la page Sécurité.",
  },
  {
    q: "Faut-il un accès à ma caisse ?",
    a: "Non. Pour l'analyse gratuite, nous travaillons à partir de votre carte publique. Pour le rapport mensuel, vous nous envoyez des rapports exportés de votre caisse. Nous ne nous connectons à rien.",
  },
  {
    q: "Comment l'intelligence artificielle est-elle utilisée ?",
    a: "Elle aide à lire, croiser et comparer vos données et les informations publiques (cartes, avis). Les chiffres sont contrôlés, puis commentés avec vous lors du rendez-vous. Le détail des outils utilisés vous est donné par écrit avant tout échange de données.",
  },
  {
    q: "Qui accompagne mon établissement ?",
    a: "Chaque mois, un rendez-vous sur place permet de passer en revue le rapport et de décider des actions à mener. L'accompagnement humain fait partie du service : DaTable ne vous laisse pas seul face à vos chiffres.",
  },
  {
    q: "Les montants du rapport sont-ils garantis ?",
    a: "Non. Les montants présentés sont des estimations de potentiel : ils ne constituent pas une garantie de résultats. Les décisions opérationnelles et commerciales restent les vôtres. Seuls les gains effectivement constatés dans vos chiffres sont présentés comme réalisés.",
  },
  {
    q: "Qui voit mes données ?",
    a: "Uniquement les personnes qui en ont strictement besoin pour produire votre analyse, toutes tenues à la confidentialité. Vos chiffres ne sont jamais cités sans votre accord écrit.",
  },
  {
    q: "Combien de temps ça prend ?",
    a: "Une demande prend 30 secondes. Vous recevez votre analyse sous 48 h. Le rendez-vous qui suit dure 20 minutes.",
  },
  {
    q: "Que se passe-t-il si j'arrête ?",
    a: "Vous nous demandez la suppression de vos données quand vous voulez : c'est fait sous 7 jours ouvrés. À la fin de l'abonnement, elles sont supprimées sous 30 jours, sauf demande contraire.",
  },
];
