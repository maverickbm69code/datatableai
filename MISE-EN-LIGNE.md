# Mise en ligne : état au 14 décembre 2026

Le site est déployé sur **https://datableia.com** (projet Netlify « datatableai »). Les demandes d'analyse passent par **Netlify Forms**.

## Ce qui reste à faire de votre côté

1. **E-mail de notification** : Netlify, projet datatableai, **Forms**, puis **Form notifications**, **Add notification**, **Email notification**. Choisissez le formulaire `analyse-gratuite` et votre adresse. Sans cela, les demandes arrivent seulement dans l'onglet Forms.
2. **Un envoi de test** sur https://datableia.com (adresse à vous, faux restaurant). Vérifiez qu'il apparaît dans Netlify, Forms, `analyse-gratuite`, puis supprimez-le (bouton de suppression de la demande).
3. **Domaine et HTTPS** : Netlify, Domain management : `datableia.com` doit être le domaine principal avec certificat actif.
4. **Informations légales** : à compléter dans `src/content/site.ts` (SIREN, numéro RCS, code postal et ville, adresse de l'hébergeur, TVA si applicable), puis `legalValidated: true`, puis redéploiement. Voir `VALIDATION-FINALE.md`.
5. **Agenda Yuply** : réserver un créneau test depuis le site.

## Redéployer après une modification

Depuis ce dossier, `npm run build` puis déposer le dossier `dist` dans Netlify (Deploys, glisser-déposer), ou relier le dossier à un dépôt Git.

## Retour arrière

Netlify, Deploys, choisir l'ancien déploiement (`6b1ffab5458dd2c195c7a07f`), **Publish deploy**.

## Supabase

Plus utilisé. Les fonctions et la migration sont conservées dans `archive-supabase/` au cas où vous voudriez une base plus tard.
