// Scène 3D du héros : un serveur sur un socle, un cadenas et des cubes qui flottent (SVG de 520 × 460).
import { creerSvg } from '../../components/svg.js';

const TEXTE_ALTERNATIF_SCENE =
  'Illustration 3D : un serveur sur un socle, un cadenas et des cubes qui flottent';

function creerFace(points, couleur, attributsEnPlus = {}) {
  return creerSvg('polygon', { points, fill: couleur, ...attributsEnPlus });
}

function creerGroupeQuiLevite(classesDeLevitation, ...formes) {
  return creerSvg('g', { class: classesDeLevitation }, ...formes);
}

function creerSocleDuServeur() {
  const bord = { stroke: '#3B2A5C' };
  return [
    creerSvg('ellipse', { cx: 290, cy: 300, rx: 230, ry: 130, fill: '#9B6BFF', opacity: 0.07 }),
    creerFace('120,302 290,400 290,378 120,280', '#15141C', bord),
    creerFace('290,400 460,302 460,280 290,378', '#101016', bord),
    creerFace('290,378 460,280 290,182 120,280', '#1D1B27', bord),
    creerFace('290,350 410,280 290,210 170,280', 'none', { stroke: '#2E2645', 'stroke-dasharray': '4 6' }),
  ];
}

function creerCorpsDuServeur() {
  const contour = { stroke: '#4A3A75' };
  const fentes = 'M298 190 L342 164.6 M298 212 L342 186.6 M298 234 L342 208.6 M298 256 L342 230.6 M298 278 L342 252.6';
  const voyants = [
    { y: 170, couleur: '#FF3D5A' },
    { y: 192, couleur: '#C4A8FF' },
    { y: 214, couleur: '#C4A8FF' },
    { y: 236, couleur: '#FF3D5A' },
  ];
  return [
    creerFace('230,280 290,315 290,165 230,130', '#2A2640', contour),
    creerFace('290,315 350,280 350,130 290,165', '#1E1B2E', contour),
    creerFace('290,165 350,130 290,95 230,130', '#3A3550', contour),
    creerSvg('path', { d: fentes, fill: 'none', stroke: '#4A3A75', 'stroke-width': 6, 'stroke-linecap': 'round' }),
    ...voyants.map(({ y, couleur }) => creerSvg('circle', { cx: 336, cy: y, r: 2.6, fill: couleur })),
    creerSvg('path', { d: 'M245 150 L245 280', stroke: '#9B6BFF', 'stroke-width': 3, opacity: 0.7 }),
  ];
}

function creerCadenasDuHeros() {
  const anse = 'M110 124 V98 a20 20 0 0 1 40 0 V118';
  return creerGroupeQuiLevite(
    'iso-levite iso-levite--moyen',
    creerSvg('path', { d: anse, fill: 'none', stroke: '#C4A8FF', 'stroke-width': 8, 'stroke-linecap': 'round' }),
    creerFace('96,170 130,190 130,150 96,130', '#7B4DEB'),
    creerFace('130,190 164,170 164,130 130,150', '#5A32B8'),
    creerFace('130,150 164,130 130,110 96,130', '#B794FF'),
    creerSvg('circle', { cx: 147, cy: 155, r: 4.5, fill: '#1E1B2E' }),
    creerFace('145,158 149,156 149,166 145,168', '#1E1B2E'),
  );
}

function creerCubeAlerte() {
  const pointExclamation = 'M463 133 V146';
  return creerGroupeQuiLevite(
    'iso-levite iso-levite--rapide iso-decale-1',
    creerFace('424,155 450,170 450,140 424,125', '#FF3D5A'),
    creerFace('450,170 476,155 476,125 450,140', '#C42642'),
    creerFace('450,140 476,125 450,110 424,125', '#FF7088'),
    creerSvg('path', { d: pointExclamation, stroke: '#ECEAE3', 'stroke-width': 3, 'stroke-linecap': 'round' }),
    creerSvg('circle', { cx: 463, cy: 152, r: 1.8, fill: '#ECEAE3' }),
  );
}

function creerPetitsCubes() {
  return creerGroupeQuiLevite(
    'iso-levite iso-levite--lent iso-decale-2',
    creerFace('184,61 200,70 200,52 184,43', '#7B4DEB'),
    creerFace('200,70 216,61 216,43 200,52', '#5A32B8'),
    creerFace('200,52 216,43 200,34 184,43', '#B794FF'),
    creerFace('398,61 410,68 410,54 398,47', '#FF3D5A'),
    creerFace('410,68 422,61 422,47 410,54', '#C42642'),
    creerFace('410,54 422,47 410,40 398,47', '#FF7088'),
  );
}

/** @returns {SVGSVGElement} Le dessin de la scène du héros. */
export function creerSceneHeros() {
  return creerSvg(
    'svg',
    {
      class: 'scene__dessin',
      width: 520,
      height: 460,
      viewBox: '0 0 520 460',
      role: 'img',
      'aria-label': TEXTE_ALTERNATIF_SCENE,
      focusable: 'false',
    },
    ...creerSocleDuServeur(),
    ...creerCorpsDuServeur(),
    creerCadenasDuHeros(),
    creerCubeAlerte(),
    creerPetitsCubes(),
  );
}
