# Brief technique : l'app urmate.

À placer à la racine du projet sous le nom `CLAUDE.md`. Claude Code le lit automatiquement à chaque session.

## 1. Le produit

urmate. (toujours en minuscules, avec le point, se lit « your mate ») est le partenaire d'entraînement des sportifs d'endurance de 35 ans et plus : course, musculation, Hyrox, triathlon, vélo, natation. Il relie montre, bague, capteurs et ressenti, et adapte le plan au jour le jour.

- Signatures : « Your ultimate performance companion. » (introduction) et « Your training. Your rules. » (ailleurs).
- Philosophie : urmate. conseille, l'utilisateur décide. Ce n'est pas un « coach » : ne jamais employer ce mot dans l'interface.
- Référence fonctionnelle : la bêta actuelle (artefact Claude « urmate. bêta »). Tout ce qui y existe doit être repris, en version multi-utilisateurs.

## 2. Architecture

- **Front** : Next.js (App Router) + TypeScript + Tailwind, en PWA installable (manifest, icône « ur. », plein écran, `apple-touch-icon`). Mobile d'abord (iPhone, 393 px).
- **Hébergement** : Vercel (Hobby au départ, Pro dès que l'app est commerciale).
- **Données, comptes, fichiers** : Supabase, région Europe (Frankfurt). Auth par e-mail (lien magique) puis Apple et Google. Row Level Security sur toutes les tables : chaque utilisateur ne voit que ses données.
- **IA** : API Anthropic, appelée uniquement côté serveur (routes API ou Edge Functions). La clé est une variable d'environnement, jamais exposée au navigateur.
- **Tâches planifiées** : Vercel Cron ou Supabase Cron (synchro du matin à 8h29 Europe/Paris, résumés du soir).
- **Domaine** : urmate.fit (à confirmer), DNS chez le registraire.
- **Fonctions modulaires** : système d'options par utilisateur (feature flags) pour activer ou non les modules selon le forfait. Architecture « The ecosystem » (validée le 28/11/2026) : **urmate.** (inclus, « Your training. »), **Performance** (module optionnel, « Your progress. »), **Bio** (module optionnel, « Your body. » ; ex-Biologie), **Human Support** (« Your connection. » : prestation ponctuelle à 100 €, pas un abonnement ; rendez-vous avec un coach diplômé d'une salle partenaire, avec bilan, mesures, objectifs et travail du plan ; proposé au démarrage puis à chaque bilan de cycle, par exemple par un message au bout de 2 semaines). Les abonnements plafonnent à 35 € par mois (Complete). Stratégie complète : `STRATEGIE.md` à la racine du dépôt.
- **Formats d'assistance** à l'accueil : Discret (il note et débriefe), En duo (on décide à deux), Guidé (je suis le plan). Le champ `profiles` correspondant prend ces trois valeurs. Le détail de chaque module est dans `site/CLAUDE.md`, section 7. Parler de modules activables, pas de modules payants.
- **Vigilance réglementaire** : Human Support (accompagnement sportif rémunéré : carte professionnelle d'éducateur sportif, Code du sport) et Bio (données de santé, bilans sanguins sans interprétation médicale) à valider avec un juriste.

## 3. Modèle de données (tables principales)

- `profiles` : prénom, âge, sports, objectifs, séances par semaine, jours, durée, niveau, blessures, montre et capteurs, mode d'accompagnement (discret, en duo, guidé), objectif principal (course, date, temps visé), poids actuel et visé.
- `plans` et `plan_days` : semaines (phase, focus, intensité 1 à 5, séance clé, événement, volume) et jours (date, type, texte de séance, blocs).
- `overrides` + `journal` : modifications du plan et historique (source : utilisateur, brief, road map, discussion).
- `daily_metrics` : par jour et par source (sommeil, VFC, FC repos, récupération, stress, charge).
- `activities` : séances réalisées (source, durée, distance, FC, puissance, allure, effort, zones, tours).
- `checkins` : réveil (jambes, énergie, moral), pré-séance, ressenti post-séance, étapes cochées.
- `routines` : routines prévues et faites.
- `briefs`, `week_briefs`, `day_summaries`, `session_recaps` : textes générés par l'IA, avec une signature pour savoir quand les régénérer.
- `care` (soins) : type (chiro, kiné, ostéo, massage), zones, ce qui a été fait, ressenti, conseils.
- `mental`, `food`, `weights`, `body_scans` (Boditrax ou autres bilans).
- `messages` : fil de discussion avec urmate.
- `logs` : journal technique (ouverture, erreurs, appels IA avec durée et succès, actions clés), invisible pour l'utilisateur.

## 4. Écrans (reprendre la bêta)

Barre du bas : **Aujourd'hui · Plan · Progrès · Biologie · urmate.** (icônes Lucide).

1. **Aujourd'hui** (écran d'ouverture) : semaine en points de couleur, P³ en anneau avec sommeil, VFC et récupération, carte « Ta séance » (titre court, objectif, pastilles, bouton « Voir la séance », Brief, Modifier), réveil en 3 curseurs, routines du jour, une phrase d'urmate., bouton « Ajouter une capture » pour les utilisateurs sans capteur connecté.
2. **Plan** : road map (bouton en haut, livre de 4 semaines plus une couverture, mini brief par semaine, console de questions et de consignes appliquées directement avec Annuler), vue globale, historique, jour en 3 volets (Pré-séance, Séance en blocs à cocher, Post-séance avec récap), brief de séance avec console.
3. **Progrès** : P³ (7, 30 et 91 jours), charge maison (cœur + mécanique, échelle 5 couleurs), synthèses de semaine (exécution, rendement, charge), poids, sommeil, VFC.
4. **Biologie** : Physiologie (capteurs, soins, bilans), Alimentation, Mental (le compagnon voit les capteurs).
5. **urmate.** : discussion, pièces jointes, propositions de changements à valider d'un bouton, derniers changements du plan.

Pas de mode « séance focus avec chrono » pour l'instant.

## 5. Accueil et plan

- Questions courtes (2 minutes maximum) : objectifs, séances par semaine et jours, sports aimés et détestés, niveau avec repères, blessures (obligatoire), montre et capteurs, durée par séance.
- Deux voies : import d'un plan Excel (lecture du fichier, transcription par l'IA dans le format du plan) ou construction du plan avec l'utilisateur.
- Le nombre de séances par semaine pilote la répartition course / force, toujours indicative, jamais imposée.
- Cycles : 8 semaines d'observation, bilan, puis 16 semaines ; prévu vs fait.
- Export Excel du plan, régénéré toutes les 8 semaines et à chaque changement validé.
- Types de séance : vma, seuil, ef, force, course, natation, vélo, off.

## 6. Données des montres

Penser par type de donnée (sommeil, VFC, FC repos, séances, puissance), pas par marque, en gardant la spécificité de chaque source (par exemple le stress Ultrahuman, plus haut = mieux, et le stress COROS, plus haut = plus stressé).
- Strava (OAuth) : séances, pour presque toutes les montres.
- COROS, Ultrahuman, Stryd, Technogym, Garmin (partenariat requis), Suunto : via leurs API quand l'accès est obtenu.
- Apple Watch et Samsung : pas d'accès web. En attendant une app native (Capacitor + HealthKit / Health Connect), import par **captures d'écran** lues par l'IA, avec écran de confirmation avant enregistrement.

## 7. Cadre de l'IA (règles non négociables)

- L'utilisateur reste décisionnaire. urmate. dit une fois « ce n'est pas ce que je te conseille », puis intègre.
- Une seule ligne rouge : la douleur et la sécurité, signalées clairement avec une alternative.
- Toute modification du plan passe par une validation (bouton) sauf consigne explicite de l'utilisateur, appliquée directement avec Annuler.
- Ne jamais inventer un chiffre ; dire quand une donnée manque.
- Pas de diagnostic ni de conseil médical.
- Chaque recommandation a une justification courte.
- Français, tutoiement, phrases courtes, jamais de tiret cadratin, jamais le mot « coach ».
- Chaque appel IA est journalisé (fonction, durée, succès), sans le contenu des données de santé.

## 8. Design

- Fond #08080a, cartes #141416, encadrés d'explication gris #1a1b1f (bordure #26272c) ; vert #36e28a réservé à l'essentiel.
- Inter Tight (titres, 700 à 800) et Inter (texte).
- Couleurs des séances : VMA #e8735a, seuil #f5e6a3, EF #bbd3ea, force et allure #d6c7e8, course #d9f26b, repos #55565c.
- Charge : bleu #4d9bff, vert #36e28a, jaune #f5c542, orange #ff7a3d, bordeaux #b3263e.
- Une info forte par ligne, une info secondaire petite et grise, la couleur à la place du texte, en-têtes centrés, intensité en ronds ●●●●○.
- Changement de page avec fondu léger, chaque page s'ouvre en haut (la discussion sur le dernier message).
- Zone de saisie flottante, fond opaque et fondu au-dessus ; boutons ↑ ↓ toujours au-dessus de la barre du bas.
- Toujours montrer une image avant / après avant de modifier un écran existant.

## 9. Sécurité et RGPD

- Hébergement en Europe, chiffrement, RLS, sauvegardes automatiques.
- Consentement explicite pour les données de santé, page de confidentialité, export et suppression du compte.
- Faire valider par un juriste la question de l'hébergement certifié santé (HDS) avant l'ouverture commerciale.

## 10. Ordre de travail

1. Projet Next.js + Tailwind + PWA (icône « ur. »), déploiement Vercel, domaine.
2. Supabase : tables, RLS, auth.
3. Accueil + création ou import du plan.
4. Aujourd'hui, puis Plan (jour, blocs, road map), brief.
5. Discussion urmate. + propositions validées.
6. Progrès, Biologie.
7. Captures d'écran (Apple Watch), puis Strava, puis les autres capteurs.
8. Tâches du matin et du soir, logs, export Excel.
9. Migration des données de Brama depuis la bêta (export de la base de l'artefact).

## 11. Mise à jour depuis la bêta « céro⁺ » (28/11/2026)

- **Aujourd'hui** : carrousel des trois indicateurs. P¹ Perception (ressenti noté matin, midi et soir de 1 à 5 : énergie, mobilité, courbatures, moral, motivation, stress), P² Physiologie (score sur 100, valeurs comparées à la normale sur 28 jours, détail et lecture croisée source par source), P³ Performance (séance du jour, semaine en grille de 3 carrés par séance, régularité). Widgets dans l'ordre choisi par l'utilisateur. Quand ressenti et capteurs divergent, urmate. en parle.
- **Connexions** : catalogue par catégorie. En direct : COROS, Ultrahuman, Strava, Stryd, Technogym. Par capture d'écran : Garmin, Apple Watch, Samsung, Polar, Suunto, Oura, Whoop, Boditrax et balances. Ceinture et brassard cardio via la montre.
- **Routines** : plus d'onglet dédié. Lecteur et paramétrage dans Plan › Pré-séance, suivi (temps cumulé par semaine) dans Progrès.
- **Nouveautés** : analyse de posture par photos semaine après semaine (pré-séance), respiration guidée (Mental), alimentation en compteur simple, suivi de forme sur 14 jours dans Progrès, journal technique invisible, changement de page en haut avec fondu, réglages (roue dentée), couleur d'accent au choix.
- **Onglets** : Aujourd'hui · Plan · Progrès · Biologie · urmate. (renommer « Biologie » en « Bio » reste à décider).
