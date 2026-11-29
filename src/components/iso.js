// Objets 3D isométriques en aplats (dessus clair, face gauche moyenne, face droite foncée),
// posés sur un socle sombre. Tout est dessiné dans un repère commun de 140 × 130
// (viewBox « 30 0 140 130 »), le centre du socle est en (100, 85).

import { creerSvg } from './svg.js';

const COULEUR_BLANC = '#ECEAE3';
const COULEUR_FOND = '#0E0F12';
const COULEUR_PIED_ECRAN = '#3A3550';

const ORIGINE_X_REPERE = 30;
const LARGEUR_REPERE = 140;
const HAUTEUR_REPERE = 130;
const TAILLE_PAR_DEFAUT = 170;

const NIVEAUX_LEVITATION = ['lent', 'moyen', 'rapide'];
const DECALAGE_MAX = 3;

/** Couleurs des trois faces, de la bordure du socle et du halo, pour chaque camp. */
export const PALETTES = {
  rouge: {
    dessus: '#FF7088',
    gauche: '#FF3D5A',
    droite: '#C42642',
    bord: '#5C2533',
    halo: '#FF3D5A',
    opaciteHalo: 0.1,
  },
  bleu: {
    dessus: '#8AB6FF',
    gauche: '#4D8DFF',
    droite: '#2F5FC4',
    bord: '#24395C',
    halo: '#4D8DFF',
    opaciteHalo: 0.12,
  },
  violet: {
    dessus: '#B794FF',
    gauche: '#7B4DEB',
    droite: '#5A32B8',
    bord: '#3B2A5C',
    halo: '#9B6BFF',
    opaciteHalo: 0.07,
  },
};

function creerPolygone(points, couleur, attributsEnPlus = {}) {
  return creerSvg('polygon', { points, fill: couleur, ...attributsEnPlus });
}

function creerTrait(forme, { couleur, epaisseur, ...attributsEnPlus }) {
  return creerSvg('path', {
    d: forme,
    fill: 'none',
    stroke: couleur,
    'stroke-width': epaisseur,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    ...attributsEnPlus,
  });
}

function creerRond({ x, y, rayon }, couleur, opacite = 1) {
  return creerSvg('circle', { cx: x, cy: y, r: rayon, fill: couleur, opacity: opacite });
}

function creerSocle(palette) {
  const bord = { stroke: palette.bord };
  return [
    creerSvg('ellipse', {
      cx: 100,
      cy: 88,
      rx: 70,
      ry: 40,
      fill: palette.halo,
      opacity: palette.opaciteHalo,
    }),
    creerPolygone('40,95 100,130 100,120 40,85', '#15141C', bord),
    creerPolygone('100,130 160,95 160,85 100,120', '#101016', bord),
    creerPolygone('100,120 160,85 100,50 40,85', '#1D1B27', bord),
  ];
}

// Corps d'un serveur : les trois faces d'un pavé haut posé au centre du socle.
function creerCorpsServeur(palette) {
  return [
    creerPolygone('70,85 100,102 100,40 70,23', palette.gauche),
    creerPolygone('100,102 130,85 130,23 100,40', palette.droite),
    creerPolygone('100,40 130,23 100,6 70,23', palette.dessus),
  ];
}

function dessinerServeur(palette) {
  const fentes = 'M105 55 L125 43.5 M105 67 L125 55.5 M105 79 L125 67.5 M105 91 L125 79.5';
  return [
    ...creerCorpsServeur(palette),
    creerTrait(fentes, { couleur: COULEUR_FOND, epaisseur: 4, 'stroke-opacity': 0.45 }),
    creerRond({ x: 78, y: 40, rayon: 2.4 }, COULEUR_BLANC),
    creerRond({ x: 78, y: 50, rayon: 2.4 }, COULEUR_BLANC, 0.5),
  ];
}

function dessinerServeurFissure(palette) {
  const fissure = 'M112 38 L106 56 L116 58 L108 82';
  return [
    ...creerCorpsServeur(palette),
    creerTrait(fissure, { couleur: COULEUR_BLANC, epaisseur: 3 }),
    creerRond({ x: 78, y: 40, rayon: 2.6 }, COULEUR_BLANC),
  ];
}

function dessinerCadenas(palette) {
  return [
    creerTrait('M86 58 V40 a14 14 0 0 1 28 0 V52', { couleur: palette.dessus, epaisseur: 7 }),
    creerPolygone('74,85 100,100 100,65 74,50', palette.gauche),
    creerPolygone('100,100 126,85 126,50 100,65', palette.droite),
    creerPolygone('100,65 126,50 100,35 74,50', palette.dessus),
    creerRond({ x: 113, y: 70, rayon: 4 }, COULEUR_FOND, 0.7),
    creerPolygone('111,73 115,71 115,80 111,82', COULEUR_FOND, { opacity: 0.7 }),
  ];
}

function dessinerEcran(palette) {
  const lignesDeTexte = 'M91 60 L106 51.3 M91 68 L116 53.6 M91 76 L101 70.2 M91 84 L112 71.9';
  return [
    creerPolygone('94,104 100,107 112,100 106,97', COULEUR_PIED_ECRAN),
    creerPolygone('77.8,99 83,102 83,52 77.8,49', palette.gauche),
    creerPolygone('83,102 128,76 128,26 83,52', palette.droite),
    creerPolygone('83,52 128,26 122.8,23 77.8,49', palette.dessus),
    creerPolygone('87,94 124,72.6 124,32 87,53.4', COULEUR_FOND),
    creerTrait(lignesDeTexte, { couleur: palette.dessus, epaisseur: 2.4 }),
  ];
}

// Le bouclier n'a que deux aplats : l'ombre (face droite) et la face avant (face gauche).
function dessinerBouclier(palette) {
  const contour = 'M0 0 H50 V30 C50 48 25 60 25 60 C25 60 0 48 0 30 Z';
  const coche = 'M13 27 l9 9 l16 -17';
  const inclinaison = (decalageX, decalageY) => `matrix(0.866,-0.5,0,1,${decalageX},${decalageY})`;
  return [
    creerSvg('path', { d: contour, transform: inclinaison(73, 42), fill: palette.droite }),
    creerSvg('path', { d: contour, transform: inclinaison(78, 45), fill: palette.gauche }),
    creerTrait(coche, { couleur: COULEUR_BLANC, epaisseur: 5, transform: inclinaison(78, 45) }),
  ];
}

function dessinerCube(palette) {
  return [
    creerPolygone('70,85 100,102 100,68 70,51', palette.gauche),
    creerPolygone('100,102 130,85 130,51 100,68', palette.droite),
    creerPolygone('100,68 130,51 100,34 70,51', palette.dessus),
  ];
}

function choisirClasses(levitation, decalage) {
  const classes = ['iso'];
  if (levitation) classes.push('iso-levite', `iso-levite--${levitation}`);
  if (decalage > 0) classes.push(`iso-decale-${decalage}`);
  return classes.join(' ');
}

function verifierOptions(levitation, decalage) {
  if (levitation && !NIVEAUX_LEVITATION.includes(levitation)) {
    throw new RangeError(
      `Lévitation inconnue : « ${levitation} » (attendu : ${NIVEAUX_LEVITATION.join(', ')} ou false).`,
    );
  }
  if (!Number.isInteger(decalage) || decalage < 0 || decalage > DECALAGE_MAX) {
    throw new RangeError(`Décalage inconnu : « ${decalage} » (attendu : un entier de 0 à ${DECALAGE_MAX}).`);
  }
}

/**
 * Assemble un objet 3D dans un SVG décoratif.
 * @param {(palette: object) => SVGElement[]} dessiner Fonction qui dessine l'objet.
 * @param {object} palette Une valeur de PALETTES.
 * @param {object} [options]
 * @param {number} [options.taille] Largeur en pixels.
 * @param {'lent'|'moyen'|'rapide'|false} [options.levitation] Vitesse de lévitation.
 * @param {0|1|2|3} [options.decalage] Décalage de l'animation, pour que les objets ne montent pas ensemble.
 * @param {boolean} [options.socle] Dessiner le socle sous l'objet.
 * @returns {SVGElement}
 */
function assemblerObjet(dessiner, palette, options = {}) {
  const { taille = TAILLE_PAR_DEFAUT, levitation = 'moyen', decalage = 0, socle = true } = options;
  verifierOptions(levitation, decalage);
  const hauteur = Math.round((taille * HAUTEUR_REPERE) / LARGEUR_REPERE);
  return creerSvg(
    'svg',
    {
      class: choisirClasses(levitation, decalage),
      width: taille,
      height: hauteur,
      viewBox: `${ORIGINE_X_REPERE} 0 ${LARGEUR_REPERE} ${HAUTEUR_REPERE}`,
      'aria-hidden': 'true',
      focusable: 'false',
    },
    ...(socle ? creerSocle(palette) : []),
    ...dessiner(palette),
  );
}

/** Un serveur avec fentes et voyants. @param {object} palette Une valeur de PALETTES. @param {object} [options] Voir assemblerObjet. @returns {SVGElement} */
export const creerServeur = (palette, options) => assemblerObjet(dessinerServeur, palette, options);

/** Un serveur fissuré (compromis). @param {object} palette Une valeur de PALETTES. @param {object} [options] Voir assemblerObjet. @returns {SVGElement} */
export const creerServeurFissure = (palette, options) => assemblerObjet(dessinerServeurFissure, palette, options);

/** Un cadenas. @param {object} palette Une valeur de PALETTES. @param {object} [options] Voir assemblerObjet. @returns {SVGElement} */
export const creerCadenas = (palette, options) => assemblerObjet(dessinerCadenas, palette, options);

/** Un écran avec des lignes de texte. @param {object} palette Une valeur de PALETTES. @param {object} [options] Voir assemblerObjet. @returns {SVGElement} */
export const creerEcran = (palette, options) => assemblerObjet(dessinerEcran, palette, options);

/** Un bouclier à coche. @param {object} palette Une valeur de PALETTES. @param {object} [options] Voir assemblerObjet. @returns {SVGElement} */
export const creerBouclier = (palette, options) => assemblerObjet(dessinerBouclier, palette, options);

/** Un cube. @param {object} palette Une valeur de PALETTES. @param {object} [options] Voir assemblerObjet. @returns {SVGElement} */
export const creerCube = (palette, options) => assemblerObjet(dessinerCube, palette, options);
