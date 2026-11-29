// Page d'accueil : le haut (héros, atouts) puis le bas (camps, étapes, parcours, appel à l'action).
import { creerHautAccueil } from './accueil/haut.js';
import { creerBasAccueil } from './accueil/bas.js';

export const titre = 'ShellRange — terrain d’entraînement au pentest';

/** @returns {DocumentFragment} Toutes les sections de la page d'accueil. */
export function creerPage() {
  const fragment = document.createDocumentFragment();
  fragment.append(creerHautAccueil(), creerBasAccueil());
  return fragment;
}
