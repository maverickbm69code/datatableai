Tu travailles sur le site DaTable (https://datableia.com, projet Netlify « datatableai »). Objectif : le rendre opérationnel, mieux référencé (Google et moteurs IA) et prêt à convertir, sans inventer la moindre information.

## 0. Version de référence (à faire en premier)

La version en production est la « V2 » (React 19, Vite 7, Tailwind 3, framer-motion), déployée par envoi manuel le 14/12/2026. Elle remplace une ancienne version du dépôt (≈36 pages FR/EN, slogan « Chaque table compte »). Le code de la V2 n'est peut-être pas dans ce dépôt. Vérifie : si tu ne trouves pas `src/content/claims.ts`, `src/content/modules.ts`, `scripts/postbuild.mjs` et un `netlify.toml` avec une CSP stricte, ARRÊTE-TOI et dis-moi d'ajouter la V2 au dépôt (dossier datable-site-v2). Ne fusionne jamais l'ancienne version par-dessus la V2. Travaille sur une branche, jamais directement sur `main`, et ouvre une demande de fusion que je valide.

## 1. Règles absolues (elles priment sur tout le reste)

- AUCUNE fausse promesse. Toute affirmation passe par `src/content/claims.ts` (seules les entrées `verifie: true` s'affichent) et les références par `references.ts` (`accord_ecrit`). Ni chiffre, ni témoignage, ni logo, ni information d'entreprise inventés. Potentiel identifié ≠ gain réalisé. Pas de rentabilité garantie, pas de superlatif creux.
- Pas de placeholder visible. Une information légale manquante n'est pas publiée (ne pas la remplir à ma place, ne rien inventer : SIREN, RCS, code postal, TVA, hébergeur).
- Conserver l'identité : fond crème #F6F3EC, indigo #4B4FF0, marine #0E132F ; polices Bricolage Grotesque, Instrument Sans, IBM Plex Mono ; vouvoiement ; aucun tiret cadratin ; slogan « Dining and Data, Better Together. ».
- CTA principal « Demander mon analyse gratuite », secondaire « Réserver un rendez-vous » (https://agenda.yuply.fr/datable/decouverte).
- Ne rien installer comme mesure d'audience, traceur ou cookie sans mon accord écrit. Ne jamais mettre de clé secrète dans le code ni dans le navigateur. Ne pas déployer en production sans mon accord : produis un déploiement de prévisualisation.
- Garder la CSP stricte de `netlify.toml` (pas de `unsafe-inline` pour les scripts). Garder les scores Lighthouse mobile ≥ 95.

## 2. Déjà fait, ne pas refaire ni casser

- Le formulaire d'analyse gratuite envoie à Netlify Forms (formulaire `analyse-gratuite`, déclaré en HTML statique dans `index.html`, envoi par `src/lib/leads.ts`). Supabase, Resend et `/admin` ont été retirés (l'hôte Supabase n'existe plus). Les anciens fichiers sont dans `archive-supabase/`. Un envoi de test a été reçu.
- Pages pré-générées avec titre, description et canonical propres : `/`, `/securite`, `/mentions-legales`, `/confidentialite` (script `scripts/postbuild.mjs`), sitemap.xml, robots.txt, JSON-LD Organization, WebSite et FAQPage.

## 3. À faire, dans cet ordre

1. **Vraie page 404.** Aujourd'hui toute URL inconnue répond 200 (règle `/* → /index.html 200` dans `netlify.toml`). Génère une `404.html` (même habillage, `noindex`), supprime la règle globale, et vérifie que toutes les routes réelles sont servies par leur propre HTML. Test : `/page-inexistante` doit répondre 404.
2. **`/llms.txt`** généré au build (description de l'entreprise, liste des pages utiles, contact), uniquement avec des faits présents dans le site et marqués vérifiés. Aujourd'hui `/llms.txt` renvoie l'accueil.
3. **HTML lisible sans JavaScript.** Les robots IA n'exécutent pas le JS. Pré-rends dans le HTML de l'accueil le texte principal (H1, proposition de valeur, les 4 familles de modules, tarifs, FAQ) au lieu du seul bloc `<noscript>`, sans dupliquer ni casser l'hydratation et sans dégrader le LCP.
4. **Données structurées.** Compléter `Organization` avec ce qui est réellement connu (nom, url, logo, téléphone, adresse partielle si publiée dans les mentions légales) ; `sameAs` uniquement avec les URL LinkedIn que je te donnerai. Ajouter `Service`/`Offer` pour les 4 abonnements (199, 299, 449, 699 € HT par mois, premier mois offert). Une phrase définitoire « DaTable est … » en début d'accueil pour distinguer la marque des homonymes « Datable ».
5. **Pages dédiées par famille d'analyse** (carte et prix, ventes, concurrence, achats et fournisseurs, food et beverage cost), chacune avec son titre, sa description, son canonical, son maillage interne, des exemples clairement signalés fictifs et le CTA. Reprendre uniquement ce que `modules.ts` déclare disponible. Ajouter au sitemap.
6. **Guides métier (3 à 5)** utiles et vérifiables (par exemple « comment calculer son food cost »), sans chiffre de marché inventé ni promesse de gain. Ils doivent expliquer une méthode, pas faire de la publicité.
7. **Images** : `width` et `height` sur les logos de références ; WebP ou AVIF pour `margaux.png` et `logo-mark.png` (via Netlify Image CDN ou conversion au build).
8. **E-mail de contact** : voir §4, ne rien changer avant ma réponse, mais centraliser l'adresse dans `src/content/site.ts` partout (pied de page, mentions, confidentialité, JSON-LD, noscript) pour un changement en un seul endroit.
9. **Tests et rapport** : `npx tsc --noEmit -p tsconfig.app.json`, `npm run build`, Lighthouse mobile et desktop sur 3 pages, liens internes, absence de débordement à 320 px, aucune violation CSP en console. Ne coche rien à ma place dans `VALIDATION-FINALE.md`.

## 4. Décisions qui sont à moi : pose la question, n'invente pas

- **Adresse e-mail.** Le site publie `contact@datable.com`. Le domaine `datable.com` ne semble pas m'appartenir (pas de MX, erreur DNS) et `datableia.com` n'a aucun enregistrement MX. Propose-moi les options (ex. créer `contact@datableia.com` avec une messagerie, puis ajouter MX, SPF, DKIM, DMARC dans la zone DNS Netlify). N'écris aucun enregistrement DNS sans mon accord.
- Informations légales manquantes : code postal et ville du siège, SIREN, numéro RCS, TVA, adresse de l'hébergeur. Je les donnerai ; d'ici là elles restent absentes.
- GPTBot (entraînement d'OpenAI) : autorisé ou bloqué dans `robots.txt` ? Ne change rien sans réponse.
- Mesure d'audience : propose 2 options respectueuses de la vie privée avec leur coût, sans rien installer.

## 5. Ce que tu ne dois pas faire

Pas de déploiement en production, pas de modification des DNS, pas de souscription payante, pas de changement des réglages du domaine, pas de suppression des demandes reçues dans Netlify Forms, pas de nouvelle dépendance sans justification.

## 6. Livrable

Une branche, une demande de fusion avec : liste des changements, captures avant/après, résultats des tests, ce qui reste bloqué par mes décisions du §4, et le lien d'un déploiement de prévisualisation.
