// Configuration centrale du site.
// Nom de la marque : « umate. » (ex-Copilote, renommé dans l'app). Le changer ici le change partout (titres, logo, textes, pages légales).

export const brand = {
  name: 'umate.',
  /** Logotype affiché dans l'en-tête et le pied de page (comme dans l'app : minuscules, point final). */
  wordmark: 'umate.',
  /** Logo (dans /public). Remplacer le fichier ou le chemin pour changer de logo. */
  logo: '/logo.svg',
  /** Accent principal. Variante or possible : '#d6a86b'. */
  accent: '#36e28a',
  tagline: "Ton copilote d'entraînement, jusqu'à ton objectif.",
};

export const founder = {
  name: 'Brama Jallow',
  firstName: 'Brama',
  instagram: 'bramajallow',
  instagramUrl: 'https://www.instagram.com/bramajallow/',
  /** Photo à déposer dans /public (ex. '/brama.jpg'). Vide = emplacement réservé. */
  photo: '',
};

/** Capture d'écran de l'app pour le hero (ex. '/app-plan.png', format iPhone). Vide = maquette dessinée. */
export const heroScreenshot = '';

/**
 * Variantes de titre du hero. Choisir la variante active avec `heroVariant`.
 * Les trois sont visibles côte à côte sur la page /titres (non indexée).
 */
export const heroVariants = [
  { id: 'A', title: ['Tes données.', 'Ton ressenti.', 'Ton copilote.'] },
  { id: 'B', title: ['Ton objectif,', 'enfin concret.'] },
  { id: 'C', title: ['Tu fixes le cap.', "umate. t'y emmène."] },
] as const;
export const heroVariant: (typeof heroVariants)[number]['id'] = 'A';

export const heroSubtitle =
  "umate. t'aide à clarifier ton objectif, le transforme en plan concret et te dit s'il est réaliste. Chaque jour, il lit ta montre, ta bague et ton ressenti pour ajuster ta séance. Tu pilotes, il garde le cap.";

/** Sources compatibles aujourd'hui (texte simple, pas de logos de marques). */
export const integrations = [
  { name: 'COROS', what: 'Sommeil, VFC, FC de repos, charge, séances envoyées sur la montre' },
  { name: 'Ultrahuman', what: 'Récupération, VFC, sommeil, stress' },
  { name: 'Stryd', what: 'Puissance de course, tours, foulée' },
  { name: 'Strava', what: 'Activités, performances, meilleurs efforts, zones' },
  { name: 'Technogym', what: 'Séances sur tapis : programme lancé, vitesse, temps par zone cardio' },
];

export const waitlist = {
  /** Adresse de réception (POST JSON). Définie par la variable d'environnement PUBLIC_WAITLIST_ENDPOINT. */
  endpoint: import.meta.env.PUBLIC_WAITLIST_ENDPOINT ?? '',
  ages: ['Moins de 35 ans', '35 à 39 ans', '40 à 44 ans', '45 à 49 ans', '50 à 54 ans', '55 ans et plus'],
  sports: ['Course sur route', 'Trail', 'Hyrox', 'Musculation / force', 'CrossFit', 'Vélo / triathlon', 'Natation', 'Autre'],
  sensors: ['COROS', 'Garmin', 'Apple Watch', 'Polar', 'Suunto', 'Whoop', 'Ultrahuman', 'Oura', 'Stryd', 'Technogym', 'Aucun'],
  goals: [
    'Un 10 km ou un semi',
    'Un marathon',
    'Un Hyrox',
    'Un trail',
    'Gagner en force sans perdre en course',
    'Rester en forme et durer',
    'Autre',
  ],
};

export const analytics = {
  /** Domaine Plausible. Vide = aucun script chargé. */
  plausibleDomain: import.meta.env.PUBLIC_PLAUSIBLE_DOMAIN ?? '',
};

/** Informations de l'éditeur pour les pages légales. À compléter avant la mise en ligne. */
export const legal = {
  publisher: '[À COMPLÉTER : nom ou raison sociale]',
  status: '[À COMPLÉTER : statut (micro-entreprise, SAS…) et numéro SIREN]',
  address: '[À COMPLÉTER : adresse]',
  email: '[À COMPLÉTER : adresse e-mail de contact]',
  director: founder.name,
  host: '[À COMPLÉTER : hébergeur (ex. Netlify, Inc. ou Vercel Inc.), adresse]',
  formProvider: '[À COMPLÉTER : service qui stocke la liste d\'attente et son pays d\'hébergement]',
  updated: '27 novembre 2026',
};
