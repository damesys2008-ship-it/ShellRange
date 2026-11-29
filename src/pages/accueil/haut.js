// Haut de la page d'accueil : le héros (titre, boutons, scène 3D, aperçu d'une salle)
// et le bandeau d'atouts. Les textes viennent de maquettes/Main.dc.html.
import { creer } from '../../components/dom.js';
import { creerSvg } from '../../components/svg.js';

const TEXTE_ALTERNATIF_SCENE =
  'Illustration 3D : un serveur sur un socle, un cadenas et des cubes qui flottent';

const ATOUTS = [
  { numero: '[01]', titre: 'Machine dans le navigateur', texte: 'Terminal et bureau d’attaque prêts, rien à installer.' },
  { numero: '[02]', titre: 'Consignes à côté', texte: 'Le cours et la pratique sur le même écran.' },
  { numero: '[03]', titre: 'Flags à valider', texte: 'Chaque réponse vérifiée, chaque salle notée.' },
  { numero: '[04]', titre: 'Indices progressifs', texte: 'Un coup de pouce, jamais la solution d’office.' },
];

// Chaque ligne du terminal est une liste de morceaux ; `classe` colore un morceau.
const LIGNES_TERMINAL = [
  [
    { texte: 'dan@shellrange', classe: 'apercu__rouge' },
    { texte: ':' },
    { texte: '~', classe: 'apercu__pale' },
    { texte: '$ nmap -sV 10.10.42.7' },
  ],
  [{ texte: 'Starting Nmap scan…' }],
  [{ texte: 'PORT     STATE SERVICE    VERSION' }],
  [{ texte: '22/tcp   open  ssh        OpenSSH 9.2' }],
  [{ texte: '80/tcp   open  http       Apache 2.4.57' }],
  [{ texte: '8080/tcp open  http-proxy' }],
  [{ texte: 'Nmap done: 1 IP address (1 host up)', classe: 'apercu__pale' }],
  [
    { texte: 'dan@shellrange', classe: 'apercu__rouge' },
    { texte: ':' },
    { texte: '~', classe: 'apercu__pale' },
    { texte: '$ ' },
    { texte: ' ', classe: 'apercu__curseur' },
  ],
];

// ---------- Scène 3D (SVG de 520 × 460) ----------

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

function creerDessinDeLaScene() {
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

// ---------- Aperçu d'une salle (texte statique) ----------

function creerBarreDuTitre() {
  const pastilleGrise = () => creer('span', { classe: 'apercu__bouton-fenetre' });
  return creer(
    'div',
    { classe: 'apercu__barre' },
    pastilleGrise(),
    pastilleGrise(),
    pastilleGrise(),
    creer('span', { classe: 'apercu__nom-salle', texte: 'salle/nmap-01' }),
    creer('span', { classe: 'apercu__etat', texte: '● machine active · 58:12' }),
  );
}

function creerColonneDesConsignes() {
  return creer(
    'div',
    { classe: 'apercu__consignes' },
    creer('div', { classe: 'apercu__tache', texte: 'TÂCHE 2 / 5' }),
    creer('div', { classe: 'apercu__titre', texte: 'Scanner les ports' }),
    creer('p', { classe: 'apercu__texte', texte: 'Lance un scan sur la cible pour découvrir les services exposés.' }),
    creer('div', { classe: 'apercu__commande', texte: 'nmap -sV 10.10.42.7' }),
    creer('div', { classe: 'apercu__question', texte: 'Combien de ports sont ouverts ?' }),
    creer(
      'div',
      { classe: 'apercu__reponse' },
      creer('div', { classe: 'apercu__champ', texte: '3' }),
      creer('div', { classe: 'apercu__juste', texte: '✓ Juste' }),
    ),
  );
}

function creerLigneDuTerminal(morceaux) {
  const elements = morceaux.map(({ texte, classe }) => creer('span', { classe, texte }));
  return creer('div', { classe: 'apercu__ligne' }, ...elements);
}

function creerColonneDuTerminal() {
  return creer('div', { classe: 'apercu__terminal' }, ...LIGNES_TERMINAL.map(creerLigneDuTerminal));
}

function creerApercuDeSalle() {
  return creer(
    'div',
    { classe: 'apercu', attributs: { 'aria-hidden': 'true' } },
    creerBarreDuTitre(),
    creer('div', { classe: 'apercu__corps' }, creerColonneDesConsignes(), creerColonneDuTerminal()),
  );
}

// ---------- Héros ----------

function creerTitreDuHeros() {
  const mot = (texte, classe) =>
    creer('span', { classe: `heros__mot ${classe}`.trim(), texte, attributs: { 'data-testid': 'mot-heros' } });
  return creer(
    'h1',
    { classe: 'heros__titre', attributs: { id: 'titre-heros', 'data-testid': 'titre-heros' } },
    mot('Entre.', ''),
    mot('Casse.', 'heros__mot--rouge'),
    mot('Comprends.', ''),
  );
}

function creerColonneDuTexte() {
  return creer(
    'div',
    { classe: 'heros__texte' },
    creer(
      'div',
      { classe: 'pastille pastille--violet' },
      creer('span', { classe: 'heros__point' }),
      "terrain d'entraînement au pentest · gratuit",
    ),
    creerTitreDuHeros(),
    creer('p', {
      classe: 'heros__sous-titre',
      texte:
        'Attaque ou défense, à toi de choisir ton camp. Une vraie machine dans ton navigateur à droite, les consignes pas à pas à gauche. Tu trouves les flags, tu valides, tu montes en niveau.',
    }),
    creer(
      'div',
      { classe: 'heros__boutons' },
      creer('a', {
        classe: 'bouton bouton--violet bouton--grand',
        texte: 'Lancer ma première salle →',
        attributs: { href: '/salles' },
      }),
      creer('a', {
        classe: 'bouton bouton--contour bouton--grand',
        texte: 'Voir les parcours',
        attributs: { href: '/parcours' },
      }),
    ),
  );
}

function creerScene() {
  return creer(
    'div',
    { classe: 'scene', attributs: { 'data-testid': 'scene-heros' } },
    creer('div', { classe: 'scene__contenu' }, creerDessinDeLaScene(), creerApercuDeSalle()),
  );
}

function creerHeros() {
  return creer(
    'section',
    { classe: 'conteneur heros', attributs: { 'aria-labelledby': 'titre-heros' } },
    creerColonneDuTexte(),
    creerScene(),
  );
}

// ---------- Bandeau d'atouts ----------

function creerAtout({ numero, titre, texte }) {
  return creer(
    'li',
    { classe: 'atout' },
    creer('span', { classe: 'atout__numero', texte: numero, attributs: { 'aria-hidden': 'true' } }),
    creer(
      'div',
      {},
      creer('p', { classe: 'atout__titre', texte: titre }),
      creer('p', { classe: 'atout__texte', texte }),
    ),
  );
}

function creerBandeauDAtouts() {
  return creer(
    'section',
    { classe: 'atouts', attributs: { 'aria-label': 'Les atouts de ShellRange' } },
    creer('ul', { classe: 'conteneur atouts__liste' }, ...ATOUTS.map(creerAtout)),
  );
}

/** @returns {DocumentFragment} Le héros puis le bandeau d'atouts. */
export function creerHautAccueil() {
  const fragment = document.createDocumentFragment();
  fragment.append(creerHeros(), creerBandeauDAtouts());
  return fragment;
}
