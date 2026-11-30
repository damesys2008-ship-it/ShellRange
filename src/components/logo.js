// Logo ShellRange : un cube isométrique tricolore (dessus violet, face rouge = attaque,
// face bleue = défense) avec un chevron « > » et un tiret « _ » gravés.

import { creerSvg } from './svg.js';
import { creer } from './dom.js';

const COULEUR_DESSUS = '#B794FF';
const COULEUR_FACE_ROUGE = '#FF3D5A';
const COULEUR_FACE_BLEUE = '#4D8DFF';
const COULEUR_GRAVURE = '#ECEAE3';

const TAILLE_SYMBOLE_DANS_LOGO = 30;
const EPAISSEUR_GRAVURE = 8;

function creerGravure(forme, transformation) {
  return creerSvg('path', {
    d: forme,
    transform: transformation,
    fill: 'none',
    stroke: COULEUR_GRAVURE,
    'stroke-width': EPAISSEUR_GRAVURE,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  });
}

/**
 * Cube seul, avec ses gravures. Décoratif : le nom « ShellRange » est porté par le texte voisin.
 * @param {number} [taille] Largeur et hauteur en pixels.
 * @returns {SVGElement}
 */
export function creerSymbole(taille = 32) {
  return creerSvg(
    'svg',
    {
      width: taille,
      height: taille,
      viewBox: '0 0 120 120',
      'aria-hidden': 'true',
      focusable: 'false',
    },
    creerSvg('polygon', { points: '60,10 106,36 60,62 14,36', fill: COULEUR_DESSUS }),
    creerSvg('polygon', { points: '14,36 60,62 60,112 14,86', fill: COULEUR_FACE_ROUGE }),
    creerSvg('polygon', { points: '60,62 106,36 106,86 60,112', fill: COULEUR_FACE_BLEUE }),
    creerGravure('M10 14 l14 10 -14 10', 'matrix(1,0.575,0,1,16,36)'),
    creerGravure('M10 36 h22', 'matrix(1,-0.575,0,1,60,62)'),
  );
}

/**
 * Logo complet : cube + mot « shellrange ». Un lecteur d'écran lit « ShellRange » une seule fois.
 * @returns {HTMLElement}
 */
export function creerLogoComplet() {
  const motVisible = creer(
    'span',
    { classe: 'logo-mot', attributs: { 'aria-hidden': 'true' } },
    'shell',
    creer('span', { classe: 'logo-mot-fin', texte: 'range' }),
  );
  return creer(
    'span',
    { classe: 'logo' },
    creerSymbole(TAILLE_SYMBOLE_DANS_LOGO),
    creer('span', { classe: 'visuellement-cache', texte: 'ShellRange' }),
    motVisible,
  );
}
