# urmate. : organisation du dépôt

Ce dépôt contient deux projets distincts. Chacun a son propre brief `CLAUDE.md`, lu automatiquement quand Claude Code travaille dans son dossier.

- **`site/`** : le site vitrine (Astro + Tailwind). Objectif unique : remplir la liste d'attente de la bêta privée. Brief : `site/CLAUDE.md`. Commandes à lancer depuis `site/` (`npm install`, `npm run dev`, `npm run build`, `npm run check:text`).
- **`app/`** : l'app urmate. multi-utilisateurs (Next.js + Supabase + API Anthropic), reprend la bêta céro⁺ à l'identique (`app/beta/cero.html` + pont `app/public/urmate-shim.js`). Brief : `app/CLAUDE.md`, mise en ligne : `app/README.md`.

La stratégie (identité, offre, modèle économique, points ouverts) est dans **`STRATEGIE.md`**. Les deux briefs s'y alignent.

Règles communes aux deux projets :

- Le nom s'écrit toujours « urmate. » : minuscules, avec le point (point ouvert : urmate. ou umate., voir `STRATEGIE.md`).
- Ni coach, ni médecin. On ne traduit jamais « mate » par « pote ».
- Français, tutoiement, phrases courtes, jamais de tiret cadratin, pas de promesse médicale.
- Le skill **urmate-design** fait référence pour le visuel et la rédaction : montrer un avant / après et attendre la validation avant de modifier un écran existant.
- Quand le site et l'app divergent (vocabulaire, noms des formats, couleurs), signaler l'écart à Brama plutôt que trancher seul.
