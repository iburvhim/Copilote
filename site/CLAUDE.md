# Brief du site urmate.

Ce fichier sert de brief à Claude Code pour construire et faire évoluer le site vitrine de **urmate.** (« your mate » ; ex-umate., ex-Copilote). Il est tenu à jour avec l'app et avec l'idée du projet. Nom retenu le 28/11/2026 : **urmate.** (l'app est renommée « urmate. bêta »). Dernière mise à jour : 28/11/2026.

## 1. Le projet en une phrase

urmate. est ton copilote d'entraînement, un assistant vers ton objectif : il t'aide à clarifier ce que tu vises, le transforme en plan concret, te dit si c'est possible et quels seront tes obstacles, puis ajuste ton entraînement au jour le jour avec tes données (montre, bague, capteur de puissance, tapis) et ton ressenti.

Le site a un seul objectif pour l'instant : **remplir une liste d'attente de testeurs** pour la bêta privée.

## 2. Positionnement (à respecter partout)

- urmate. est un **copilote**, un **assistant**. C'est toi qui pilotes : il lit, propose, ajuste ; tu valides, refuses ou annules.
- urmate. n'est **ni un coach, ni un pote, ni un médecin, ni un professionnel de santé**. Le site le dit clairement (bloc « Ce qu'urmate. ne fait pas », FAQ, pied de page).
- Vocabulaire : pour parler de l'app, écrire « copilote » ou « assistant ». Jamais « coach » ni « mate » comme nom commun, et on ne traduit jamais « mate » par « pote » (le nom de marque urmate. reste). Exception assumée : la phrase de marque « One life. One body. One mate. » (jeu de mots avec urmate.), sous les modules.

## 3. Fondateur

- Brama Jallow (@bramajallow), ancien athlète (400 m en 47"), 35 ans et plus, entraînement hybride, prépare un 10 km et le Hyrox.
- Il a construit urmate. pour lui-même, l'utilise tous les jours, et l'ouvre maintenant à des sportifs comme lui.
- Le site raconte cette histoire à la première personne : « Je l'ai construit pour moi. »

## 4. Cible

- Ceux qui ont **toujours su faire du sport seuls**, mais qui ont besoin d'un peu de suivi pour voir des **progrès concrets**.
- Surtout des hommes de 35 ans et plus, catégorie master, sportifs réguliers.
- Hybrides : course + salle, Hyrox, trail, 10 km / semi.
- Amateurs de tech et de gadgets : Whoop, bague Ultrahuman ou Oura, montre COROS / Garmin / Apple Watch, capteur Stryd.
- Leur problème : des données partout que personne ne relie, aucune app qui comprend un entraînement mixte course + force, et des progrès flous.

## 5. Promesse

Titre du hero retenu : **« Tes données. Ton ressenti. Ton copilote. »**

Sous-titre : urmate. t'aide à clarifier ton objectif, le transforme en plan concret et te dit s'il est réaliste. Chaque jour, il lit ta montre, ta bague et ton ressenti pour ajuster ta séance. Tu pilotes, il garde le cap.

## 6. Ce que fait l'app (à mettre en avant)

1. **Clarifier et rendre concret l'objectif.** La **Road map** (mois par mois) : « Cap sur » ton objectif, ton objectif face à la **projection urmate.** (elle bouge avec chaque séance clé), les 4 prochaines semaines, l'objectif de chaque semaine, les obstacles.
2. **Il agit, tu valides.** Il propose de modifier le plan (déplacer, alléger, remplacer une séance). Tu appliques d'un bouton ; chaque changement est noté dans un journal et peut être annulé.
3. **Trois indicateurs, P¹ P² P³ (écran Aujourd'hui de l'app, depuis la version « céro⁺ »).** P¹ Perception : ressenti noté matin, midi et soir de 1 à 5 (5 = au mieux, même pour le stress) : énergie, mobilité, courbatures, moral, motivation, stress. P² Physiologie : score sur 100 (sommeil, VFC, FC de repos, récupération), chaque valeur comparée à la normale de la personne, lecture source par source ; « en forme » dès 75, « correct » dès 55, « à surveiller » en dessous. P³ Performance : séance du jour, semaine en grille (3 carrés = séance complète, 2 = en partie, 1 = à peine, aucun = pas faite, contour = à venir ; la couleur dit la nature de la séance, jamais la difficulté) et régularité (fait vs prévu jusqu'ici). Quand ressenti et capteurs divergent, urmate. en parle. P³ n'est plus un indice global.
4. **Une charge pensée pour l'hybride.** Moyenne d'une part cœur (temps par zone) et d'une part mécanique (puissance de course, ou séries × répétitions × % du max en force). Course et salle sur la même échelle.
5. **Le brief de la séance.** Pourquoi cette séance, ce qu'on travaille, comment mesurer la réussite, quand sentir les effets, précautions, et des questions dont les réponses peuvent proposer des options à appliquer.
6. **La séance en 3 temps.** Avant (état, routines, brief), pendant (étapes à cocher, charges, notes), après (récap : exécution, rendement, charge). Les jours sans séance : résumé de la journée.
7. **Toutes les données au même endroit (écran Connexions).** En direct : COROS, Ultrahuman, Strava, Stryd, Technogym. Par capture d'écran (lue par l'IA, confirmée avant enregistrement) : Garmin, Apple Watch, Samsung, Polar, Suunto, Oura, Whoop, Boditrax et balances. Ceinture et brassard cardio passent par la montre.
8. **Pensé pour les masters.** Récupération, tendons, soins (chiro, ostéo, kiné) pris en compte.
9. **Autres nouveautés de l'app** : respiration guidée (Mental), analyse de posture par photos semaine après semaine (pré-séance), routines rangées dans Plan › Pré-séance et suivies dans Progrès, couleur d'accent au choix et réglages.

## 6 bis. Trois formats d'assistance

Jusqu'où urmate. intervient dans tes séances, du moins au plus présent (noms affichés réglés dans `src/config.ts`, `assistModes`) :

- **Discret** (nom de travail : anonyme) : il reste en retrait, tu t'entraînes à ta façon, il note tout et te débriefe.
- **En duo** (collaboratif) : vous construisez ensemble, il propose, tu ajustes, vous décidez à deux.
- **Guidé** (guidé) : il prépare tout, tu suis le plan, il l'ajuste pour toi au jour le jour.

Présents dans une section dédiée (« Trois formats »), la FAQ (« Je dois suivre urmate. à la lettre ? ») et le formulaire (« Quel format te tente ? »). Ne pas écrire « aveuglément ».

## 7. The ecosystem (architecture des modules, validée le 28/11/2026)

urmate. est le produit principal ; les autres univers l'enrichissent selon les besoins. Noms anglais, courts, premium. On parle de **modules activables**, pas de modules payants. Pas de prix (« forfaits annoncés à l'ouverture »). Section du site : sur-titre « The ecosystem », titre « Ton entraînement. Ton univers. », phrase « Une intelligence commune. Des modules adaptés à tes ambitions. »

- **urmate.** · Inclus · « Your training. » · Ton copilote d'entraînement au quotidien : planification personnalisée, séances structurées par blocs, briefs et bilans de séance, journal d'entraînement et sensations, synchronisation des capteurs, P¹ P² P³ (ressenti, physiologie, performance), assistant intelligent.
- **Performance** · Module optionnel · « Your progress. » · Comprends ta progression et affine ton entraînement : charge hybride et rendement, planifié vs réalisé, analyse approfondie des performances, synthèses hebdomadaires, road map et projections, bilans de cycles de 8 et 16 semaines.
- **Bio** · Module optionnel · « Your body. » · Tout ce qui influence ton équilibre, au-delà de tes entraînements : physiologie et récupération, composition corporelle, suivi des bilans biologiques, historique des soins, alimentation, stress, mental et motivation. (Onglet encore appelé « Biologie » dans la bêta.)
- **Human Support** · Rendez-vous · « Your connection. » · **Prestation ponctuelle à 100 €** (pas un abonnement, prix non affiché sur le site) : un rendez-vous avec un coach diplômé d'une salle partenaire, avec bilan, mesures (Boditrax par exemple), objectifs et travail du plan. Proposée au démarrage puis à chaque bilan de cycle. Brama est le Provider (supervision humaine), il n'entraîne pas.
- Les abonnements plafonnent à 35 € par mois (Complete). Grille complète et modèle économique : `STRATEGIE.md`.
- Phrase de fin : « One life. One body. One mate. », avec juste en dessous le logotype « urmate. » en grand et en vert (urmate. se lit « your mate »), puis « Quatre univers, une seule identité. »
- La répartition des fonctions entre modules reste à valider (par exemple les bilans de 8 et 16 semaines).
- **Vigilance réglementaire** : si Human Support comprend un accompagnement sportif rémunéré, vérifier le cadre français (carte professionnelle d'éducateur sportif, Code du sport) ; le nom ne change pas la nature juridique. Pour Bio : données de santé et lecture des bilans sanguins sans interprétation médicale.

## 8. Structure du site (une seule page, défilement)

1. **Hero** : titre, sous-titre, « Rejoindre la bêta », maquette de l'écran du jour sur iPhone (capture réelle à fournir).
2. **Pour qui** : « Tu t'es toujours entraîné seul. Il te manque juste un peu de suivi. » 3 points.
3. **Ton objectif** : clarifier, rendre concret, savoir si c'est possible ; carte d'exemple façon Road map.
4. **Au quotidien** : 3 étapes, la séance en 3 temps, exemple de brief.
5. **P¹ · P² · P³** : « Trois lectures de ta journée. », une carte par indicateur avec un exemple fictif (ressenti en ronds, score physiologie, semaine en grille).
6. **La charge hybride** : cœur et mécanique, échelle en 5 couleurs.
7. **Un copilote qui agit** : conversation fictive (présentée comme une illustration) où il propose de déplacer une séance et l'utilisateur valide.
8. **Ce qu'urmate. ne fait pas** : ni médecin, ni coach, ni professionnel de santé.
9. **The ecosystem** : les 4 cartes (urmate., Performance, Bio, Human Support) et la phrase « One life. One body. One mate. ».
10. **Compatible avec** : connexions directes (COROS, Ultrahuman, Stryd, Strava, Technogym) en cartes, et sources par capture d'écran en pastilles, en texte simple (pas de logos sans autorisation).
11. **L'histoire de Brama** : texte à la première personne et photo (à fournir).
12. **FAQ** : montres et capteurs, prix (urmate. inclus, Performance et Bio activables, Human Support en prestation ponctuelle, forfaits annoncés à l'ouverture), données (hébergées en Europe, jamais revendues), remplace un coach ou un médecin ? (non), pas expert ?, quand ça ouvre.
13. **Liste d'attente** : prénom, email, âge en tranche, sports, capteurs, objectif principal, consentement RGPD obligatoire, message de confirmation.
14. **Pied de page** : mentions légales, confidentialité, Instagram @bramajallow, mention « ne remplace ni un médecin, ni un coach, ni un professionnel de santé ».

## 9. Ton et écriture

- Français, tutoiement, direct et concret, comme un sportif qui parle à un autre sportif.
- Phrases courtes, chiffrées quand c'est possible.
- **Jamais de tiret cadratin.** Ponctuation standard uniquement.
- Bannir les formules creuses : « révolutionnaire », « au cœur de l'écosystème », « dans un monde en constante évolution », « il ne s'agit pas seulement de… », « ce n'est pas un X, c'est un Y ».
- Pas de promesse médicale ni de garantie de résultat : les projections et délais sont des estimations.
- Aucun faux témoignage, aucun faux chiffre d'utilisateurs. Tant qu'il n'y a pas de vrais testeurs, pas de section avis. Tout exemple chiffré est marqué « exemple » ou « fictif ».
- L'app dit « VFC », pas « HRV ».
- Attention aux phrases qui finissent par le nom : pas de double point (« urmate.. »).

## 10. Direction visuelle (alignée sur l'app et le skill urmate-design)

Le skill **urmate-design** fait référence pour le visuel et la rédaction. Méthode : avant de modifier un écran existant, montrer un avant / après et attendre la validation.


- Fond `#08080a`, cartes `#141416` sans bordure visible (rayon 20 px), encadrés d'explication `#1a1b1f` bordés `#26272c` (classe `.box`), séparateurs `#1b1c20`, texte `#f4f4f5`, texte secondaire `#9a9ba2`.
- Signatures : « Your ultimate performance companion. » en introduction (hero) ; « Your training. Your rules. » ailleurs (Trois formats, pied de page).
- Hiérarchie : en-têtes de section centrés (composant `SectionHeader` : sur-titre, titre, une phrase, pastilles `.pill`). Vert réservé à l'essentiel (titre, objectif, intensité, statut, bouton principal), jamais sur les encadrés d'explication. Intensité en ronds ●●●○ (classe `.dots`).
- Couleurs des séances : VMA `#e8735a`, seuil `#f5e6a3`, EF `#bbd3ea`, force et allure `#d6c7e8`, course `#d9f26b`, repos `#55565c` (barre de 4 px). Déclarées dans un `:root` hors `@theme` (noms construits à l'affichage, invisibles pour Tailwind).
- L'app permet de changer la couleur d'accent (vert, rose, bleu, violet, orange, jaune, turquoise, rouge). Le site reste en vert `#36e28a`.
- Accent vert `#36e28a` (variante or `#d6a86b` possible). Statuts : ok `#36e28a`, attention `#f5b941`, alerte `#ff5c61`.
- Indicateurs : P¹ Perception `#a37cff`, P² Physiologie `#4d9bff`, P³ Performance `#f0a43a`.
- Séparation des sections (variante « Halo », validée par Brama) : fin trait vert dégradé et lueur verte douce en tête de chaque section ; texte secondaire `#9a9ba2` pour la lisibilité. Garder la lueur à ce niveau, sans la renforcer.
- Échelle de charge (noms du skill) : `#4d9bff` récup, `#36e28a` légère, `#f5c542` modérée, `#ff7a3d` soutenue, `#b3263e` intense et au-delà.
- Logotype : « urmate. » en minuscules avec le point, Inter Tight 800, pastille « BÊTA » cerclée d'accent.
- Polices : Inter (texte) et Inter Tight (titres), via Google Fonts. Sur-titres en petites capitales grises.
- Style premium et technique : grands chiffres, anneaux de progression, graphiques fins, beaucoup d'espace. Mobile d'abord, parfait sur iPhone. Animations légères au défilement.

## 11. Technique

- Astro + Tailwind CSS. Hébergement Vercel ou Netlify (offre gratuite au départ), nom de domaine à acheter.
- Liste d'attente : stockage simple (Supabase, ou Tally / Formspree), export CSV possible, hébergement en Europe (promis dans la FAQ).
- Mesure d'audience respectueuse de la vie privée (Plausible ou équivalent), sans bannière cookies.
- Pages légales RGPD, à compléter avec les vraies informations de l'éditeur.
- Lighthouse mobile au-dessus de 90, images optimisées.
- Nom et logo centralisés dans `src/config.ts`.

## 12. Contenus à fournir par Brama

- Captures d'écran de l'app (Plan, P³, Road map, Brief, Synthèse), sur iPhone.
- Une photo de lui en entraînement.
- Validation du texte d'histoire.
- Le nom de domaine choisi.
- Les informations légales de l'éditeur.

## 12 bis. Chantier à venir : connexion automatique des connecteurs (app)

Objectif : le testeur ne crée rien à la main. Il coche ce qu'il utilise, l'app gère le reste, il valide une fois (« verrouiller »).

- Écran « Mise en route » dans l'app, en 3 étapes : 1) ce que tu utilises (cases à cocher) ; 2) connexion : état de chaque marque (branché, à ajouter, via Strava), Claude propose lui-même l'ajout d'un connecteur manquant ; 3) verrouiller : une seule demande d'autorisation pour tous les connecteurs cochés, puis une lecture test par source, choix enregistrés.
- Outils côté page (capacité `mcp`) : `listTools()` pour l'état des connecteurs, `permissions.request(["mcp:<connecteur>", ...])` pour l'autorisation groupée, une lecture test par source.
- Limites : la connexion au compte de la marque (identifiant chez COROS, Strava…) reste faite par le testeur, guidée par Claude. Seules les marques qui ont un connecteur Claude sont branchables (Garmin à vérifier ; repli : ses activités arrivent via Strava).
- **À tester en premier** : la documentation indique que les connecteurs ne sont pas disponibles pour un visiteur d'une autre organisation que celle du propriétaire. Ouvrir l'app avec un compte externe avant d'inviter des testeurs.
- Le formulaire du site collecte déjà les capteurs utilisés : s'en servir pour préparer chaque testeur et prioriser les connecteurs.

## 13. Hors périmètre pour l'instant

- Pas de paiement ni de création de compte sur le site.
- Pas de version anglaise (à prévoir plus tard).
- L'app elle-même n'est pas reconstruite ici : pendant la bêta, les testeurs utilisent la version actuelle.

## 14. Notes techniques

- Le site vit dans le dossier `site/` du dépôt (l'app est dans `app/`, avec son propre brief). Toutes les commandes se lancent depuis `site/`.
- `npm install`, puis `npm run dev` (local), `npm run build` (sortie statique dans `dist/`).
- Nom, logo, réseaux, titres du hero, sources compatibles et formulaire : `src/config.ts`. Couleurs : tokens dans `src/styles/global.css`.
- Les styles de base (fond, texte, police) sont hors couche Tailwind pour résister aux feuilles par défaut injectées (aperçu Claude, navigateurs intégrés).
- Formulaire : erreurs affichées sous chaque champ, toutes à la fois, défilement jusqu'au premier champ à corriger ; choix à cocher de 44 px de haut minimum.
- Liste d'attente : `PUBLIC_WAITLIST_ENDPOINT` (voir `.env.example`), POST JSON compatible Formspree. Sans adresse, le formulaire le signale au lieu de faire semblant d'envoyer.
- Mesure d'audience : `PUBLIC_PLAUSIBLE_DOMAIN` (vide = aucun script chargé).
- Avant chaque commit : `npm run check:text` (aucun tiret cadratin).
- Pour suivre l'app : relire l'artifact de référence (aujourd'hui titré « urmate. céro⁺ ») et comparer avec la version précédente avant de mettre le site à jour. Les apps testeurs (delta, gamma, phi, epsilon, sigma, zero) en sont des copies, avec l'accueil Discret / En duo / Guidé.
