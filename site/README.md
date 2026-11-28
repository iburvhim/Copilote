# urmate. · site vitrine

Site d'une page pour remplir la liste d'attente de la bêta privée. Le brief complet est dans `CLAUDE.md`.

## Lancer en local

```sh
cd site
npm install
npm run dev        # http://localhost:4321
npm run build      # site statique dans dist/
npm run check:text # refuse les tirets cadratins
```

## Réglages (un seul fichier : `src/config.ts`)

- Nom, logo, accent (vert ou or).
- Titre du hero : `heroVariant` (A, B ou C). Comparer les trois sur `/titres`.
- Capture d'écran de l'app : `heroScreenshot` (fichier dans `public/`).
- Photo du fondateur : `founder.photo`.
- Informations légales : objet `legal` (champs `[À COMPLÉTER]`).

## Variables d'environnement

Voir `.env.example` :

- `PUBLIC_WAITLIST_ENDPOINT` : adresse qui reçoit les inscriptions (POST JSON, compatible Formspree).
- `PUBLIC_PLAUSIBLE_DOMAIN` : active la mesure d'audience Plausible.

## Mise en ligne (Netlify ou Vercel)

- Commande de build : `npm run build`
- Dossier publié : `dist`
- Ajouter les variables d'environnement ci-dessus dans le tableau de bord de l'hébergeur.
- Mettre le vrai domaine dans `astro.config.mjs` (`site`).
