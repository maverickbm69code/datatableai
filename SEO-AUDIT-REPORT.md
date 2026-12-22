# Rapport SEO : DaTable (14 décembre 2026)

Travail réalisé en local, sans aucun déploiement Netlify, sans API ni CLI Netlify, sans envoi sur GitHub. Tout est prêt pour un prochain déploiement.

## 1. Ce que l'audit Search Console disait, et ce que j'ai vérifié

| Constat de l'audit | Vérification | Cause réelle |
|---|---|---|
| 8 URL en 404 (`/a-propos`, `/blog/ticket-moyen`, `/services/ventes-par-collaborateur`, `/en/`, 4 pages `/en/...`) | Testées en direct : toutes répondent bien 404 | Ces pages appartenaient à l'**ancien site** (branche `main`, 34 URL FR/EN). La V2, mise en ligne le 14/12/2026, les a remplacées sans les reprendre. |
| 34 URL dans le sitemap | Sitemap de l'ancien site | La V2 n'en déclarait que 4 : Google gardait donc 30 adresses mortes. |
| 8 mots et aucun lien dans le HTML de l'accueil | Vrai pour la V2 d'avant : la page était vide sans JavaScript (un simple bloc `noscript`) | Application React rendue uniquement dans le navigateur. |

Les chiffres Search Console (76 impressions, 12 clics, position 11,34) sont ceux de l'ancien site : ils servent de point de départ, ils ne sont pas vérifiables ici.

## 2. Corrigé

### 404 et anciennes adresses
- Les 8 URL signalées, et les 34 anciennes adresses connues, ont maintenant une page équivalente ou une **redirection 301** vers elle (27 règles, dans `netlify.toml` et générées dans `dist/_redirects`).
- La version anglaise n'existe plus dans la V2 (site en français uniquement, décision d'origine). Chaque page `/en/...` redirige vers son équivalent français. Aucune redirection vers l'accueil par défaut, sauf `/en/` et `/en`.
- Pages restaurées : `/services/ventes-par-collaborateur/`, `/services/veille-concurrentielle/`, `/services/fournisseurs/`, `/blog/ticket-moyen/`, `/blog/calculer-food-cost/`, `/blog/lire-donnees-de-caisse/`.
- `/a-propos`, `/faq`, `/tarifs` (et leurs équivalents anglais) renvoient vers la section correspondante de l'accueil (`/#expertise`, `/#faq`, `/#tarifs`).
- Vraie page 404 (`404.html`, `noindex`), plus de règle de repli vers l'accueil (déjà déployée le 14/12).

### HTML lisible sans JavaScript
- Prérendu au build : chaque page est rendue par React puis écrite en HTML. L'accueil passe d'une page vide à environ **2 190 mots visibles et 53 liens** dans le HTML initial. Le navigateur reprend ce HTML (hydratation) sans rien recréer.
- Présents dans le HTML initial : title, meta description, H1, texte principal, liens internes, canonical, Open Graph, Twitter Cards, données structurées.
- Le formulaire, l'agenda et le simulateur sont inchangés.

### Accueil
- Title : « DaTable | Logiciel IA de pilotage pour restaurants ».
- Meta description et H1 repris tels que fournis dans le brief.
- Nouvelle section « Pour aller plus loin » (liens vers les 7 analyses et les 6 guides), plus deux liens dans le pied de page.

### Pages de contenu créées (13 + 2 index)
- Analyses : pilotage du restaurant, analyse des ventes, performance des serveurs, food cost, beverage cost, veille concurrentielle, achats et fournisseurs. Index `/services/`.
- Guides : calcul du food cost, ticket moyen, données de caisse, marge, seuil de rentabilité, 10 KPI. Index `/blog/`.
- Chaque page : title et description uniques, H1, structure H2/H3, fil d'Ariane, appel à l'action (analyse gratuite et rendez-vous), pages liées, FAQ quand elle apporte quelque chose.
- Aucun chiffre de marché, témoignage, client, étude ou promesse de résultat. Les exemples chiffrés sont des calculs fictifs annoncés comme tels, et vérifiés (par exemple 4 000 + 12 000 - 3 500 = 12 500 ; 12 500 ÷ 40 000 = 31,25 %).
- Les fonctionnalités citées sont uniquement celles déclarées disponibles dans `modules.ts`.

### Technique
- `sitemap.xml` : 19 URL, toutes canoniques (avec barre finale, comme Netlify les sert), toutes fonctionnelles. `robots.txt` référence le sitemap.
- Canonicals et `og:url` cohérents avec les URL servies. Pas de hreflang (site en une seule langue : `fr` et `x-default` sur l'accueil).
- Données structurées : Organization, WebSite, SoftwareApplication (accueil, sans note ni tarif), FAQPage (accueil et pages avec FAQ visible), BreadcrumbList (toutes les pages de contenu), BlogPosting (guides).
- `llms.txt` régénéré avec les analyses et les guides (expérimental, sans garantie de classement).
- Liens internes : 19 pages, aucun lien cassé, aucune page orpheline (chaque page est liée depuis l'accueil, le pied de page ou son index).

## 3. Fichiers modifiés ou créés

- Créés : `src/content/seo-pages.ts`, `src/pages/seo-route.tsx`, `src/components/site/resources.tsx`, `src/entry-prerender.tsx`, ce rapport.
- Modifiés : `src/App.tsx`, `src/main.tsx`, `src/lib/router.tsx`, `src/pages/home.tsx`, `src/pages/below-fold.tsx`, `src/components/site/hero.tsx`, `src/components/site/footer.tsx`, `index.html`, `scripts/postbuild.mjs`, `netlify.toml`, `package.json` (étape de build du prérendu), `.gitignore`.

## 4. Tests réellement exécutés (en local)

- TypeScript : aucune erreur. Build complet : réussi.
- Suite de bout en bout Playwright (mobile 390 px, CSP de production appliquée) : **61/61**.
- Chargement réel dans Chromium, ordinateur et mobile, de 5 pages : aucune erreur ni avertissement en console (donc pas d'erreur d'hydratation), aucun débordement horizontal.
- Liens internes de toutes les pages générées : aucun cassé. 27 redirections : toutes les cibles existent.
- Lighthouse (build local) : accueil mobile 100 / 100 / 100 / 100 (LCP 1,5 s), accueil ordinateur 99 / 100 / 100 / 100, page analyse et guide mobile 100 sur les 4 critères.
- Capture visuelle de l'accueil, d'une page d'analyse, d'un guide et d'un index : mise en page conforme au design existant.

## 5. Ce qui n'est PAS vérifié

- Le comportement des 27 redirections et de la 404 **sur Netlify** : testés seulement sur un serveur local qui imite Netlify. À vérifier après déploiement.
- Search Console : aucune donnée réelle. Aucun volume de mots-clés vérifié ; la liste de mots-clés du brief reste une hypothèse stratégique.
- Safari, Firefox, lecteurs d'écran : non testés.
- Le LCP mobile de l'accueil passe de 0,8 s à 1,5 s en local, le score reste à 100 : le HTML est plus lourd et le héros attend l'hydratation pour apparaître.

## 6. Décisions et validations qui vous reviennent

1. **Wording « logiciel »** (title, H1) : DaTable est aujourd'hui présenté comme un service avec rapport mensuel et accompagnement. Le titre fourni parle de « logiciel » : à confirmer.
2. **Pages non créées volontairement** :
   - `/services/ticket-moyen/` : le sujet est traité par le guide `/blog/ticket-moyen/` (éviter la cannibalisation).
   - `/services/tableau-de-bord-restaurant/` : aucun tableau de bord n'est déclaré dans le produit (c'est un rapport mensuel).
   - `/services/intelligence-artificielle/` : rien de vérifié à publier au-delà de la réponse déjà donnée dans la FAQ. À écrire avec vous si vous voulez cette page.
3. **Guides restant à écrire** (de votre liste) : rentabilité d'un restaurant, intelligence artificielle dans la restauration, performance des serveurs, réduction des coûts. Les six premiers sont rédigés.
4. **Relire les textes** des 7 analyses et des 6 guides : ils sont rédigés sans information inventée, mais ce sont des textes commerciaux à valider.
5. **Anglais** : abandonné dans la V2. Reconstruire une version anglaise est un chantier séparé.
6. **Adresse e-mail** : `contact@datable.com` est publiée partout (domaine qui ne semble pas vous appartenir). À corriger en un seul endroit : `src/content/site.ts`.

## 7. À faire après le prochain déploiement

1. Vérifier en ligne : `/page-inexistante` en 404 ; `/a-propos` → `/#expertise` ; `/en/blog/check-average` → `/blog/ticket-moyen/` ; `/services/food-cost/` en 200 avec son H1 dans le HTML (« afficher le code source »).
2. Search Console : soumettre le nouveau `sitemap.xml`, inspecter `/`, `/services/food-cost/` et `/blog/ticket-moyen/`, demander l'indexation.
3. Surveiller le rapport Pages (404, « explorée, non indexée ») pendant 4 semaines.
4. Compléter les informations légales et l'adresse e-mail.
