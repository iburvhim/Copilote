# Brief du site Copilote

Ce fichier sert de brief à Claude Code pour construire le site vitrine de Copilote. À placer à la racine du projet (nom de fichier `CLAUDE.md`).

## 1. Le projet en une phrase

Copilote est un coach d'entraînement hybride (course, force, ergos, Hyrox) qui lit toutes tes données (montre, bague, capteur de puissance) et ton ressenti, puis adapte ton plan au jour le jour.

Le site a un seul objectif pour l'instant : **remplir une liste d'attente de testeurs** pour la bêta privée.

## 2. Fondateur

- Brama Jallow (@bramajallow), ancien athlète (400 m en 47"), 35 ans et plus, entraînement hybride, prépare un 10 km et le Hyrox.
- Il a construit Copilote pour lui-même, l'utilise tous les jours, et l'ouvre maintenant à des sportifs comme lui.
- Le site doit raconter cette histoire à la première personne : « Je l'ai construit pour moi. »

## 3. Cible

- Hommes de 35 ans et plus, catégorie master, sportifs réguliers.
- Hybrides : course + salle, Hyrox, trail, 10 km / semi.
- Amateurs de tech et de gadgets : Whoop, bague Ultrahuman ou Oura, montre COROS / Garmin / Apple Watch, capteur Stryd.
- Leur problème : ils ont des données partout, mais personne ne les relie, et aucune app ne comprend un entraînement mixte course + force.

## 4. Promesse

Titre principal (à décliner, plusieurs options à proposer) :
- « Tes données. Ton ressenti. Un seul coach. »
- « Le coach hybride qui lit tout. »

Sous-titre : Copilote relie ta montre, ta bague et ton ressenti pour te dire chaque jour quoi faire, et ajuste ton plan quand la vie s'en mêle.

## 5. Ce qui différencie Copilote (à mettre en avant)

1. **Le coach agit.** Il ne se contente pas de conseiller : il modifie ton plan, déplace une séance, allège une semaine. Tu valides d'un bouton.
2. **P³, l'indice de forme du jour.** Physiologie (capteurs), Perception (ton ressenti) et Performance (ce que tu as vraiment fait). Les autres apps ne regardent que la montre.
3. **Une charge pensée pour l'hybride.** Cœur (temps passé dans chaque zone) + mécanique (puissance de course, ou séries × répétitions × % de ton max en force). Course et salle se comparent enfin sur la même échelle.
4. **Toutes tes données au même endroit.** COROS, Ultrahuman, Stryd, Strava (d'autres à venir).
5. **La séance vécue en 3 temps.** Pré-séance (état, routines), séance (étapes à cocher, notes), post-séance (récap automatique).
6. **Pensé pour les masters.** Récupération, tendons, soins (chiro, ostéo, kiné) pris en compte dans le plan.

## 6. Modules (l'app fonctionne par options)

Présenter l'app comme un socle et des modules activables. Ne pas afficher de prix pour l'instant (« forfaits annoncés à l'ouverture »).

- **Socle** : plan, séances, coach Copilote, synchro des capteurs, P³.
- **Performance** : charge, rendement, synthèses de semaine, progression, road map vers l'objectif.
- **Biologie** : physiologie et soins, alimentation (optionnelle, saisie en une phrase ou une photo), mental.
- **Coaching humain** : suivi par Brama en personne (offre premium, places limitées).

## 7. Structure du site (une seule page, défilement)

1. **Hero** : titre, sous-titre, bouton « Rejoindre la bêta », visuel de l'app sur iPhone (emplacement prévu, capture fournie plus tard).
2. **Le problème** : « Des données partout, aucun coach qui les relie. » 3 points courts.
3. **Comment ça marche** : 3 étapes. Connecte tes capteurs. Dis comment tu te sens. Copilote ajuste ton plan.
4. **P³** : explication visuelle des 3 piliers, avec un exemple de score.
5. **La charge hybride** : cœur + mécanique, avec l'échelle en 5 couleurs (bleu légère, vert modérée, jaune soutenue, orange intense, bordeaux surintensité).
6. **Le coach qui agit** : exemple de conversation (fictive, présentée comme une illustration) où le coach propose de déplacer une séance et l'utilisateur valide.
7. **Les modules** : les 4 cartes de la section 6.
8. **Compatible avec** : COROS, Ultrahuman, Stryd, Strava, en texte simple (pas de logos de marques sans autorisation).
9. **L'histoire de Brama** : court texte à la première personne et photo (fournie plus tard).
10. **FAQ** : Quelles montres ? Combien ça coûte ? (annoncé à l'ouverture) Mes données ? (hébergées en Europe, jamais revendues) Je ne suis pas expert, c'est pour moi ? Quand ça ouvre ?
11. **Liste d'attente** : formulaire (prénom, email, âge en tranche, sports pratiqués, capteurs utilisés, objectif principal), case de consentement RGPD obligatoire, message de confirmation.
12. **Pied de page** : mentions légales, politique de confidentialité, Instagram @bramajallow.

## 8. Ton et écriture

- Français, tutoiement, direct, comme un coach qui parle à un pote sportif.
- Phrases courtes, concrètes, chiffrées quand c'est possible.
- **Jamais de tiret cadratin.** Ponctuation standard uniquement.
- Bannir les formules creuses : « révolutionnaire », « au cœur de l'écosystème », « dans un monde en constante évolution », « il ne s'agit pas seulement de… », « ce n'est pas un X, c'est un Y ».
- Pas de promesse médicale ni de garantie de résultat.
- Aucun faux témoignage, aucun faux chiffre d'utilisateurs. Tant qu'il n'y a pas de vrais testeurs, pas de section avis.

## 9. Direction visuelle

Reprendre l'identité de l'app :
- Fond très sombre `#08080a`, cartes `#141416`, texte clair.
- Accent vert `#36e28a` (variante or `#d6a86b` possible).
- Polices : Inter (texte) et Inter Tight (titres), via Google Fonts.
- Style premium et technique, proche de Whoop / Ultrahuman : grands chiffres, anneaux de progression, graphiques fins, beaucoup d'espace.
- Mobile d'abord (la cible arrive depuis Instagram), parfait sur iPhone.
- Animations légères au défilement, rien de lourd.

## 10. Technique

- Framework : Astro (ou Next.js si besoin d'interactivité plus tard), Tailwind CSS.
- Hébergement : Vercel ou Netlify (offre gratuite au départ), nom de domaine à acheter.
- Liste d'attente : stockage simple (Supabase, ou un service de formulaire type Tally / Formspree). Export CSV possible.
- Mesure d'audience respectueuse de la vie privée (Plausible ou équivalent), sans bannière cookies intrusive si possible.
- Pages légales : mentions légales et politique de confidentialité (RGPD), à compléter avec les vraies informations de l'éditeur.
- Performance : score Lighthouse mobile au-dessus de 90, images optimisées.
- Le nom « Copilote » est provisoire (proche de Microsoft Copilot) : centraliser le nom et le logo dans une seule config pour pouvoir changer facilement.

## 11. Contenus à fournir par Brama

- Captures d'écran de l'app (Plan, P³, Synthèse, Coach), sur iPhone.
- Une photo de lui en entraînement.
- Son texte d'histoire (ou validation d'un brouillon).
- Le nom de domaine choisi.
- Les informations légales de l'éditeur.

## 12. Étapes de travail pour Claude Code

1. Initialiser le projet (Astro + Tailwind), mettre en place la palette, les polices et la config du nom.
2. Construire la page section par section, en commençant par le hero et la liste d'attente.
3. Brancher le formulaire et tester l'envoi.
4. Ajouter les pages légales.
5. Vérifier sur mobile, puis mettre en ligne sur Vercel ou Netlify.
6. Proposer 3 variantes de titre pour le hero avant de figer.

## 13. Hors périmètre pour l'instant

- Pas de paiement ni de création de compte sur le site.
- Pas de version anglaise (à prévoir plus tard).
- L'app elle-même n'est pas reconstruite ici : pendant la bêta, les testeurs utilisent la version actuelle.

## 14. Notes techniques (projet en place)

- `npm install`, puis `npm run dev` (local), `npm run build` (sortie statique dans `dist/`).
- Nom, logo, réseaux, titres du hero et adresse du formulaire : tout est dans `src/config.ts`.
- Liste d'attente : `PUBLIC_WAITLIST_ENDPOINT` (voir `.env.example`). Le formulaire envoie un POST JSON compatible Formspree. Sans adresse configurée, le formulaire le signale au lieu de faire semblant d'envoyer.
- Mesure d'audience : `PUBLIC_PLAUSIBLE_DOMAIN` (vide = aucun script chargé).
- Vérifier l'absence de tiret cadratin avant chaque commit : `npm run check:text`.

## 15. Mises à jour depuis l'app (28/11/2026)

- **Nouveau nom : « umate. »** (ex-Copilote), en minuscules avec le point, Inter Tight 800, pastille « BÊTA » en accent. Réglé dans `src/config.ts`. Attention aux phrases qui finissent par le nom : pas de double point.
- **P³ est noté sur 100** : « en forme » à partir de 75 (vert), « correct » à partir de 55 (orange), « à surveiller » en dessous (rouge).
- **Couleurs reprises de l'app** (tokens dans `src/styles/global.css`) : piliers P³ Physiologie `#4d9bff`, Perception `#a37cff`, Performance `#f0a43a` ; échelle de charge `#4d9bff` (jusqu'à 25), `#36e28a` (50), `#f5c542` (75), `#ff7a3d` (100), `#b3263e` (au-delà), « Récup » sous 10. Fond de carte `#131316` comme l'app.
- **Charge d'une séance = moyenne** de la part cœur et de la part mécanique (pas une somme).
- **Vocabulaire** : l'app dit « VFC », pas « HRV ».
- **Nouvelle fonction : le Brief de la séance** (pourquoi, ce qu'on travaille, comment mesurer la réussite, quand sentir les effets, précautions, questions au coach).
- **Positionnement (précisé par Brama le 28/11/2026) : umate. est un copilote, un assistant vers ton objectif.** Ni un coach, ni un pote. Il lit tes données, propose et ajuste ; c'est toi qui pilotes et valides. Pour parler de l'app, écrire « copilote » ou « assistant », jamais « coach » ni « mate » comme nom commun (le nom de marque umate. reste). Seule exception : l'offre « Coaching humain » (suivi par Brama en personne).
- **Promesse (précisée par Brama le 28/11/2026)** : umate. t'aide à clarifier ta vision (ton objectif), la rend concrète (un plan, des jalons) et te dit si c'est possible et quels seront tes obstacles. Il ne remplace ni un médecin, ni un coach, ni un professionnel : le dire clairement sur le site.
- **Cible précisée** : ceux qui ont toujours su faire du sport seuls, mais qui ont besoin d'un peu de suivi pour voir des progrès concrets.
