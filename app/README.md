# urmate. : l'app sur Vercel

La bêta **urmate. céro⁺** à l'identique, en vraie app multi-utilisateurs :

- chaque personne a son compte (lien ou code par e-mail) et ses propres données ;
- chaque personne branche **ses** montres et capteurs (COROS, Strava, Ultrahuman, Stryd, Technogym) ;
- chaque personne peut ajouter **urmate. dans son Claude** (connecteur personnalisé) et parler à son plan depuis une discussion.

## Comment c'est construit

La page céro⁺ (`beta/cero.html`) est servie telle quelle. Elle a été écrite pour tourner dans Claude, qui lui fournit `window.claude.use(...)`. Le fichier `public/urmate-shim.js` fournit exactement les mêmes fonctions, branchées sur nos routes :

| Dans Claude (artefact) | Ici (Vercel) |
|---|---|
| `db` (stockage de l'artefact) | `/api/db` → table `docs` Supabase, une ligne par document, RLS par utilisateur |
| `sample` (demander à Claude) | `/api/sample` → API Anthropic côté serveur, réponse en direct |
| `mcp` (connecteurs Claude de la personne) | `/api/connectors/*` → serveurs MCP des marques, OAuth au nom de chaque utilisateur, jetons gardés côté serveur |
| `assets` (photos, PDF) | `/api/assets` → bucket privé Supabase, servi sous `/_blob/<id>` comme avant |
| `downloads`, `dictation` | navigateur (téléchargement, reconnaissance vocale) |

Pour mettre à jour l'app quand céro⁺ évolue : remplacer `beta/cero.html` par la nouvelle version de l'artefact et redéployer. `scripts/build-beta.mjs` s'arrête net si un point d'accroche a disparu.

Le plan (`RETRO` dans la bêta) devient propre à chaque utilisateur : enregistré en base, sinon le plan embarqué pour le compte propriétaire (`URMATE_OWNER_EMAIL`), sinon un plan vide de 16 semaines à construire.

## Mise en ligne (une seule fois)

### 1. Supabase (base, comptes, fichiers)

1. Vercel → Storage → la base Supabase du compte → **Connect Project** → `urmate-app` (toutes les variables `SUPABASE_*`, `NEXT_PUBLIC_SUPABASE_*` et `POSTGRES_*` sont ajoutées d'office). Les tables se créent seules à chaque déploiement (`scripts/migrate.mjs`, tables préfixées `um_` pour cohabiter avec une autre app sur la même base).
2. (Sans l'intégration Vercel : créer un projet Supabase en région Frankfurt et lancer `supabase/schema.sql` dans le SQL Editor.)
3. Connexion : e-mail + mot de passe, créés par l'app elle-même (`/api/signup`), sans e-mail de confirmation : aucun réglage Supabase n'est nécessaire. Le lien magique reste possible plus tard si on configure les adresses ci-dessous.
4. (Facultatif) Authentication → URL Configuration : *Site URL* = l'adresse Vercel (ex. `https://urmate.vercel.app`), et ajouter `https://<adresse>/auth/callback` dans *Redirect URLs*.
4. Authentication → Emails → modèle « Magic Link » : ajouter `{{ .Token }}` pour que le code s'affiche aussi (utile sur iPhone quand l'app est installée sur l'écran d'accueil).
5. Project Settings → API : noter l'URL, la clé `anon` et la clé `service_role`.

### 2. Vercel

Projet relié au dépôt GitHub, **Root Directory = `app`**. Variables d'environnement :

| Variable | Valeur |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | clé `anon` |
| `SUPABASE_SERVICE_ROLE_KEY` | clé `service_role` (secrète) |
| `ANTHROPIC_API_KEY` | facultatif : sans elle, l'IA passe par la passerelle IA de Vercel (AI Gateway, facturée sur le compte Vercel), sans clé à gérer |
| `URMATE_OWNER_EMAIL` | e-mail de Brama : son compte retrouve le plan de céro⁺ |
| `URMATE_MCP_ULTRAHUMAN`, `URMATE_MCP_STRYD`, `URMATE_MCP_TECHNOGYM` | adresses des serveurs MCP de ces marques (facultatif : chacun peut aussi la coller dans Mes accès) |

Facultatif : `URMATE_MODEL` (défaut `claude-opus-5-5`), `URMATE_MODEL_QUICK` (défaut `claude-haiku-5-5`, pour les appels marqués « rapides » par la bêta).

`/api/sample` accepte 30 demandes IA par compte et par jour UTC. Une demande
admise consomme une unité avant l'appel au fournisseur. Au-delà, l'API renvoie
`429` avec `Retry-After`. Le compteur se crée avec le reste du schéma Supabase
lors de la compilation Vercel.

### 3. Domaine

Vercel → Domains → `urmate.fit` (à confirmer), puis mettre à jour les URL dans Supabase (étape 1.3).

## Utilisation

- **Mes accès** (`/connexions`, ou « À connecter » dans la feuille Connexions de l'app) : brancher ses sources, créer son lien Claude, se déconnecter.
- **urmate. dans Claude** : Mes accès → « Créer mon lien », puis dans Claude : Réglages → Connecteurs → Ajouter un connecteur personnalisé → coller le lien. Outils disponibles : `aujourdhui`, `plan`, `modifier_seance`, `definir_plan`, `collections`, `lire`, `ecrire`. Le lien est secret ; en créer un nouveau coupe l'ancien.

## Commandes

```bash
npm install
npm run dev     # http://localhost:3000 (avec un .env.local contenant les variables ci-dessus)
npm run build
```

## Points ouverts

- Adresses MCP officielles d'Ultrahuman, Stryd et Technogym à récupérer. COROS (`https://mcp.coros.com/mcp`) et Strava (`https://mcp.strava.com/mcp`) sont préremplies.
- Les marques doivent accepter l'inscription d'un client tiers (urmate.) sur leur serveur MCP : à tester marque par marque, et à valider pour un usage commercial.
- céro⁺ contient encore des éléments propres à Brama (photos d'exercices, objectifs, compte à rebours) : visibles par tous les comptes tant que l'accueil n'est pas reconstruit.
- Migration des données de Brama depuis l'artefact : à faire (export de la base de l'artefact vers la table `docs`).
- Hébergement de données de santé (HDS) et RGPD : à valider avec un juriste avant l'ouverture commerciale.
