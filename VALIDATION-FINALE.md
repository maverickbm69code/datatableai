# VALIDATION-FINALE : ce qui demande votre intervention

Document interne. Rien n'est coché à votre place. Le site n'a **pas** été déployé.

Mise à jour du 14/12/2026 : le fondateur a décidé de laisser les informations légales **à compléter** et de ne plus bloquer la mise en ligne. Le build affiche seulement un avertissement (variable `STRICT_LEGAL=1` pour le rendre bloquant). Les points 🔴 restent ouverts et obligatoires pour un site professionnel : à traiter dès que possible. Étapes de mise en ligne : `MISE-EN-LIGNE.md`.

---

## 🔴 Bloquant avant publication

### 1. Informations légales (mentions légales)
Aujourd'hui, la page publie uniquement ce que vous avez communiqué : DaTable, SASU, capital 1 000 €, « 16 rue Heyrault », directeur de la publication Maverick Bouillot, contact@datable.com, téléphone, site, hébergeur Netlify. Les lignes dont l'information manque **ne sont pas affichées** (aucun repère, aucun faux numéro).

À me fournir ou à saisir dans `src/content/site.ts` (champs `null`) :
- [ ] **SIREN** (`siren`) et **SIRET**
- [ ] **Numéro RCS** (`rcsNumber`) : la ligne « n° RCS Paris » n'apparaît qu'avec ce numéro
- [ ] **Adresse complète du siège** : code postal et commune (`postalCity`). Vérifier au passage que Paris est bien le greffe compétent au regard de l'adresse (« 16 rue Heyrault ») : le Kbis tranche.
- [ ] **TVA intracommunautaire** (`vat`), si la société y est assujettie
- [ ] **Numéro de téléphone professionnel** : le `06 95 99 26 62` est celui de l'ancien site, il est publié partout (formulaire, pied de page, mentions). Confirmez qu'il doit rester, ou donnez le bon.
- [ ] **Coordonnées légales de Netlify** (`hostAddress`) : nom de la société, adresse. Je ne les ai pas écrites de mémoire.
- [ ] **contact@datable.com fonctionne-t-elle ?** Le domaine (`datable.com`) n'est pas celui du site (`datableia.com`). Faites un envoi test dans les deux sens. Si l'adresse change, une seule ligne à modifier (`SITE.email`), plus le JSON-LD dans `index.html`.

### 2. Politique de confidentialité : relecture et validation
La page est rédigée (16 rubriques, visiteurs distingués des clients, responsable de traitement distingué du sous-traitant). **Ne la publiez pas comme définitive avant d'avoir validé ces points** :
- [ ] **Stockage des demandes** (Netlify Forms) : pays de stockage non établi ; la page dit « Société établie aux États-Unis : des traitements hors de l'Union européenne sont possibles ».
- [ ] **Localisation de Yuply** et cookies que l'agenda dépose : à vérifier chez Yuply. La page dit « précisé sur demande ».
- [ ] **Accords de traitement (DPA)** signés avec Netlify, Yuply, Anthropic ? La page ne l'affirme pas.
- [ ] **Entraînement des modèles d'IA** : la page ne dit **pas** que vos données ne servent pas à entraîner des modèles. Elle renvoie au contrat et aux paramètres de votre compte. Vérifiez les paramètres de votre compte Anthropic, puis, si c'est établi, on pourra l'affirmer.
- [ ] **« Hébergées en France »** : volontairement **non affiché** (`claims.ts`, `hebergement-france`, `verifie: false`), car votre outil d'analyse envoie du contenu à Anthropic (société américaine) : les données ne restent donc pas toutes en France. Si vous prouvez le stockage en France, voici la phrase prête, à ajouter au point 9 : « Les documents confiés par les établissements clients sont stockés en France ; certains traitements d'analyse peuvent faire appel à des prestataires situés hors de l'Union européenne. »
- [ ] **Accès interne « réservé au fondateur »** : vous me l'avez indiqué, mais la page reprend la formulation de l'Engagement de confidentialité (« personnes qui en ont strictement besoin, toutes tenues à la confidentialité »). Si vous seul y avez accès, on peut le dire, à condition que ce soit exact (apporteurs d'affaires, prestataires ?).
- [ ] **Durée de conservation des demandes d'analyse** : la page dit « le temps nécessaire, puis suppression ou anonymisation », sans chiffre. Un délai précis est préférable (usage courant : 3 ans après le dernier contact). À vous de le fixer.
- [ ] **Rôle « sous-traitant »** : la page indique que, pour les données d'activité d'un client, DaTable intervient en règle générale **pour le compte** du restaurant. C'est le cadre RGPD habituel, mais il implique un accord de sous-traitance (voir documents ci-dessous).
- [ ] **Empreinte d'IP conservée 24 h** : vrai **dans le code** (purge à chaque envoi), mais seulement une fois les nouvelles fonctions déployées.
- [ ] Faire relire la page par un juriste ou le DPO de votre choix. Je ne suis pas juriste.

### 3. Abonnements : validation commerciale
Les quatre prix (199, 299, 449, 699 € HT) et le « premier mois offert » sont ceux que vous avez confirmés. À valider avant publication :
- [ ] **Le socle commun** (10 prestations + premier mois offert) est-il réellement livrable **pour chaque formule**, y compris le « rendez-vous mensuel sur place » pour un Coffee Shop ? Quel périmètre géographique pour « sur place » ?
- [ ] **Ce qui change entre les formules** : « profondeur d'analyse » en 4 niveaux (barres sur les cartes) et listes de focus par formule. Ce sont des repères de comparaison issus de votre texte, pas des mesures. Confirmez ou corrigez.
- [ ] **Articulation analyse gratuite / premier mois offert** : le site dit « l'analyse découverte est gratuite » et « le premier mois d'abonnement est offert si vous décidez de continuer ». Confirmez que c'est bien deux offres distinctes, dans cet ordre.
- [ ] **Engagement** : aucune durée ni « sans engagement » n'est affiché (non validé). La FAQ dit seulement « les conditions de l'abonnement, dont sa durée, vous sont présentées avant toute souscription ». Votre proposition (sans engagement, paiement après accord explicite à la fin de l'essai) est à valider ; une fois décidée, on l'écrit.
- [ ] **« Sous 48 h »** : présent dans le bandeau, le hero, la méthode, le formulaire, la FAQ et les balises de partage. À garder seulement si vous pouvez le tenir à chaque demande.
- [ ] Les lignes des anciennes formules **retirées** : suivi de la masse salariale, analyse approfondie des marges, recommandations stratégiques, analyse sur mesure, suivi détaillé des coûts, accompagnement personnalisé. Elles ne figurent plus dans la grille (le nouveau socle les remplace). Dites-moi si l'une doit réapparaître.
- [ ] Le badge « Le plus choisi » sur la formule Restaurant a été **retiré** : aucune donnée ne le soutenait.

### 4. Fonctionnalités : disponibilité réelle
Affichées sur votre déclaration du 14/12/2026 (je ne peux pas les vérifier) : Menu, Sales, Beverage, Team, Competitive, Customer Intelligence ; Food & Beverage Cost ; Price Watch ; Invoice Intelligence.
- [ ] **Supplier Benchmark** et **Smart Sourcing** sont **masqués** : vous ne les avez pas déclarés disponibles. Pour les afficher, passer `disponible: true` dans `src/content/modules.ts`.
- [ ] Gardez une preuve ou un exemple de chaque fonctionnalité affichée.
- [ ] **Team Intelligence** : les noms des collaborateurs sont remplacés par un code (affirmé sur le site). Cette pratique est-elle bien appliquée, et les règles applicables aux données des salariés (information des équipes, etc.) sont-elles respectées ?

### 5. Technique : à faire avant le premier déploiement
- [ ] Régler l'e-mail de notification dans Netlify (Forms, Form notifications) pour le formulaire `analyse-gratuite`.
- [ ] Faire un envoi réel du formulaire et vérifier la demande dans Netlify, Forms, `analyse-gratuite` (puis la supprimer).
- [ ] Tester l'agenda Yuply **sur le site en https** : il ne peut pas être testé en local (Yuply n'autorise l'intégration que depuis des pages https). Le lien « Ouvrir dans un nouvel onglet » fonctionne dans tous les cas.
- [ ] Définir `VITE_SITE_URL` (domaine définitif) si le site est construit par Netlify.
- [ ] Mettre `legalValidated: true` quand tout est traité, puis seulement alors me demander l'autorisation de déployer.

---

## 🟠 Important

- [ ] **« Pensé par un restaurateur. Conçu pour les restaurateurs. »** : texte repris tel que fourni. C'est une affirmation factuelle sur votre parcours : elle doit être exacte et justifiable. (Elle remplace la section « fondateur » avec photo, que vous aviez demandé de retirer.)
- [ ] **Références clients** (Le Margaux, Les Coltineurs, Brasserie Pub Saint Germain) : affichées sur votre déclaration d'accords écrits. Votre `registre_restaurants.csv` indique encore « Non » (Margaux) et « À confirmer » (Coltineurs). Mettez-le à jour, et renseignez `date_accord` dans `references.ts` si vous voulez la tracer. Confirmez aussi que « Pub Saint Germain » est bien l'établissement dont le logo a été repris (17 rue de l'Ancienne Comédie, Paris 6e : hypothèse).
- [ ] **Chiffres de l'exemple** (Maison Albertine, 15 156 €/an) : fictifs, étiquetés « Démonstration, données fictives ». Le simulateur repose sur deux hypothèses affichées (48 semaines d'ouverture, 30 % des couverts sur des plats sous le prix du marché) : à valider comme raisonnables.
- [ ] **« 10 restaurants de votre quartier »** et **« rendez-vous de 20 minutes »** : repris de l'existant. À confirmer comme promesses tenables.
- [ ] **Mesure d'audience** : étude ci-dessous, rien n'est installé. Votre décision requise.
- [ ] **Documents contractuels à préparer séparément** (ils ne remplacent pas la politique publique) : conditions générales de vente B2B, contrat de prestation, engagement de confidentialité (une v1.0 existe : y ajouter l'anonymisation des collaborateurs et la position sur l'entraînement des modèles), accord de sous-traitance RGPD, registre des traitements. Les CGV ne figurent pas dans le pied de page tant qu'elles ne sont pas finalisées.
- [ ] **Version anglaise** : le site (v1 comme v2) est en français uniquement ; il n'existe pas de version anglaise à tenir cohérente. Si vous en voulez une, c'est un chantier à part (textes, URL, hreflang).
- [ ] **Réseaux sociaux** : aucun lien dans le pied de page, aucun n'a été confirmé.

### Étude : mesure d'audience respectueuse de la vie privée (rien d'installé)
| Option | Données mesurées | Cookie | Remarques |
|---|---|---|---|
| **Plausible** (cloud UE ou auto-hébergé) | visiteurs, sources, pages, **événements personnalisés** (demande d'analyse, clic « Réserver un rendez-vous », clic par formule) | aucun | Le plus adapté à vos objectifs. Demande un script externe : à autoriser dans la CSP (`script-src`) et à citer dans la politique de confidentialité. Payant. |
| **Umami** (auto-hébergé) | idem | aucun | Gratuit mais à héberger et maintenir. |
| **Netlify Analytics** (côté serveur) | visiteurs, sources, pages | aucun, sans script | Plus simple, mais **pas d'événements** (donc pas les conversions du formulaire ni les clics de rendez-vous). |

Recommandation : Plausible. Je ne l'installe pas sans votre accord (la CSP et la politique de confidentialité sont à modifier avec lui). À noter : la demande d'analyse est déjà comptée côté base (table des demandes), ce qui donne les conversions réelles sans outil externe.

---

## 🟡 Amélioration facultative

- Vrai pré-rendu HTML des pages (aujourd'hui chaque page a ses balises propres, mais le contenu de l'accueil est dessiné par JavaScript ; Google l'exécute, mais un pré-rendu serait plus robuste).
- Témoignages et chiffres clients : uniquement quand vous aurez des accords écrits et des mesures documentées.
- Page « sous-traitants » dédiée, si le nombre de prestataires grandit.
- Image de partage dédiée par page.
- Soumettre `sitemap.xml` à la Search Console après la mise en ligne.
