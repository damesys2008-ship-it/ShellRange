// Table des routes. Chaque page est chargée à la demande (import dynamique).
// Les pages des prochains lots (/salles, /parcours/:slug, /salle/:slug…) s'ajouteront ici.

export const routes = [
  { modele: '/', charger: () => import('./pages/accueil.js') },
  { modele: '/charte', charger: () => import('./pages/charte.js') },
  { modele: '/mentions-legales', charger: () => import('./pages/mentions-legales.js') },
];

export const pageIntrouvable = {
  charger: () => import('./pages/introuvable.js'),
};
