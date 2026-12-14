# DaTable, site v2

Site vitrine (React 19, Vite, Tailwind, framer-motion). Français uniquement. Aucun cookie, aucun traceur, polices hébergées avec le site.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # vérifie les types, compile, génère les pages, sitemap.xml et robots.txt
npm run preview
```

`npm run build` affiche en fin de course la liste des informations légales encore manquantes (voir `A-CONFIRMER.md`).

## Déployer sur Netlify

1. Projet Netlify lié à ce dossier (ou à son dépôt Git). Netlify lit `netlify.toml` : commande `npm run build`, dossier `dist`.
2. Variable facultative : `VITE_SITE_URL` (ex. `https://datableia.com`), une valeur par défaut est dans `.env.production`.
3. `netlify.toml` pose les en-têtes de sécurité (CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, anti-iframe).

## Formulaire d'analyse gratuite

Les demandes passent par **Netlify Forms** : aucun compte tiers, aucune clé.

- Le formulaire statique `analyse-gratuite` est déclaré dans `index.html` (Netlify le détecte à chaque déploiement) ; l'envoi est fait par `src/lib/leads.ts`.
- Lecture des demandes : Netlify, onglet **Forms**, formulaire `analyse-gratuite`.
- E-mail de notification : Netlify, **Forms, Form notifications, Add notification, Email notification**, choisir le formulaire `analyse-gratuite`.
- Anti-spam : champ piège `website` (honeypot Netlify) et filtre anti-spam de Netlify.
- Si vous renommez le formulaire, changez-le aussi dans `index.html` et `FORM_NAME` (`src/lib/leads.ts`).
