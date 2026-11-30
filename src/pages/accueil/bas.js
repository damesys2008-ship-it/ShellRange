// Bas de la page d'accueil : « Deux camps », « Comment ça marche », parcours,
// bandeau légal et appel à l'action. Les textes viennent de maquettes/Main.dc.html.
import { creer } from '../../components/dom.js';
import { creerSvg } from '../../components/svg.js';
import { PALETTES, creerServeurFissure, creerBouclier } from '../../components/iso.js';
import { CAMPS, ETAPES, PARCOURS, BANDEAU_LEGAL, APPEL_A_ACTION } from './donnees-bas.js';

const TAILLE_OBJET_CAMP = 170;

// Les données ne donnent que le nom de l'objet ; ici on choisit son dessin.
const CREER_OBJET_DE_CAMP = {
  'serveur-fissure': (palette) =>
    creerServeurFissure(palette, { taille: TAILLE_OBJET_CAMP, levitation: 'rapide', decalage: 1 }),
  bouclier: (palette) => creerBouclier(palette, { taille: TAILLE_OBJET_CAMP, levitation: 'moyen' }),
};

/** Section « Deux camps » : deux cartes (rouge, bleue) et le bandeau Purple. */
function creerSectionCamps() {
  const titre = creer(
    'h2',
    { classe: 'titre-section', attributs: { id: 'titre-camps' } },
    'Deux camps. ',
    creer('span', { classe: 'titre-section__suite', texte: 'Un seul terrain.' }),
  );
  const cartes = creer('div', { classe: 'camps__cartes' }, ...CAMPS.map(creerCarteCamp));

  return creer(
    'section',
    { classe: 'conteneur camps', attributs: { 'aria-labelledby': 'titre-camps' } },
    creer('div', { classe: 'surtitre', texte: '$ choose --side' }),
    titre,
    cartes,
    creerBandeauPurple(),
  );
}

function creerCarteCamp(camp) {
  const objet = CREER_OBJET_DE_CAMP[camp.objet](PALETTES[camp.couleur]);
  const [ligne1, ligne2] = camp.titre;
  const contenu = creer(
    'div',
    { classe: 'camp-carte__contenu' },
    creer('div', { classe: `camp-carte__etiquette camp-carte__etiquette--${camp.couleur}`, texte: camp.etiquette }),
    creer('h3', { classe: 'camp-carte__titre' }, ligne1, creer('br'), ligne2),
    creer('p', { classe: 'camp-carte__texte', texte: camp.texte }),
    creerMotsCles(camp),
    creer('a', {
      classe: `bouton bouton--${camp.couleur} camp-carte__bouton`,
      texte: camp.bouton,
      attributs: { href: camp.lien },
    }),
  );
  return creer('article', { classe: `camp-carte camp-carte--${camp.couleur}` }, objet, contenu);
}

function creerMotsCles(camp) {
  const mots = camp.mots.map((mot) => creer('li', { classe: `camp-carte__mot camp-carte__mot--${camp.couleur}`, texte: mot }));
  return creer('ul', { classe: 'camp-carte__mots' }, ...mots);
}

function creerBandeauPurple() {
  const carre = (couleur) => creer('span', { classe: `purple__carre purple__carre--${couleur}`, attributs: { 'aria-hidden': 'true' } });
  const symbole = (texte) => creer('span', { classe: 'purple__symbole', texte, attributs: { 'aria-hidden': 'true' } });

  return creer(
    'p',
    { classe: 'purple' },
    carre('rouge'),
    symbole('+'),
    carre('bleu'),
    symbole('='),
    carre('violet'),
    creer(
      'span',
      {},
      'Valide les deux camps et débloque le rang ',
      creer('strong', { classe: 'purple__rang', texte: 'Purple' }),
      ' : celui qui sait attaquer pour mieux défendre.',
    ),
  );
}

/** Section « Comment ça marche » : trois étapes numérotées. */
function creerSectionEtapes() {
  const cartes = ETAPES.map((etape, index) => creerCarteEtape(etape, index + 1));
  return creer(
    'section',
    { classe: 'conteneur etapes', attributs: { 'aria-labelledby': 'titre-etapes' } },
    creer('div', { classe: 'surtitre', texte: '$ cat comment-ca-marche.txt' }),
    creer(
      'h2',
      { classe: 'titre-section titre-section--etroit', attributs: { id: 'titre-etapes' } },
      'Une salle, deux moitiés.',
      creer('br'),
      creer('span', { classe: 'titre-section__suite', texte: 'Zéro VM à installer.' }),
    ),
    creer('div', { classe: 'etapes__cartes' }, ...cartes),
  );
}

function creerCarteEtape(etape, numero) {
  const numeroSurDeuxChiffres = String(numero).padStart(2, '0');
  return creer(
    'article',
    { classe: 'carte etape' },
    creer('div', { classe: 'etape__numero', texte: numeroSurDeuxChiffres, attributs: { 'aria-hidden': 'true' } }),
    creer('h3', { classe: 'etape__titre', texte: etape.titre }),
    creer('p', { classe: 'etape__texte', texte: etape.texte }),
  );
}

/** Section des parcours : cinq cartes-liens. */
function creerSectionParcours() {
  const entete = creer(
    'div',
    { classe: 'parcours__entete' },
    creer(
      'div',
      {},
      creer('div', { classe: 'surtitre', texte: '$ ls parcours/' }),
      creer('h2', { classe: 'titre-section', texte: 'Des parcours, pas du hasard.', attributs: { id: 'titre-parcours' } }),
    ),
    creer('a', { classe: 'parcours__tous', texte: 'Tous les parcours →', attributs: { href: '/parcours' } }),
  );
  const cartes = PARCOURS.map(creerCarteParcours);

  return creer(
    'section',
    { classe: 'conteneur parcours', attributs: { 'aria-labelledby': 'titre-parcours' } },
    entete,
    creer('div', { classe: 'parcours__cartes' }, ...cartes),
  );
}

function creerCarteParcours(parcours) {
  return creer(
    'a',
    { classe: 'parcours-carte', attributs: { href: `/parcours/${parcours.slug}` } },
    creer('span', { classe: `parcours-carte__niveau parcours-carte__niveau--${parcours.camp}`, texte: parcours.niveau }),
    creer('span', { classe: 'parcours-carte__nom', texte: parcours.nom }),
    creer('span', { classe: 'parcours-carte__description', texte: parcours.description }),
    creer('span', { classe: 'parcours-carte__duree', texte: parcours.duree }),
  );
}

/** Bandeau « Un terrain de jeu 100 % légal » (bordure pointillée). */
function creerBandeauLegal() {
  return creer(
    'section',
    { classe: 'conteneur legal', attributs: { 'aria-labelledby': 'titre-legal' } },
    creer(
      'div',
      { classe: 'legal__cadre' },
      creerIconeBouclier(),
      creer(
        'div',
        { classe: 'legal__texte' },
        creer('h2', { classe: 'legal__titre', texte: BANDEAU_LEGAL.titre, attributs: { id: 'titre-legal' } }),
        creer('p', {
          classe: 'legal__description',
          texte: BANDEAU_LEGAL.description,
        }),
      ),
    ),
  );
}

function creerIconeBouclier() {
  return creerSvg(
    'svg',
    {
      class: 'legal__icone',
      width: 36,
      height: 36,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 1.8,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      focusable: 'false',
    },
    creerSvg('path', { d: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z' }),
    creerSvg('path', { d: 'M9 12l2 2 4-4' }),
  );
}

/** Bloc violet final : une phrase d'accroche et le bouton d'inscription. */
function creerAppelAction() {
  return creer(
    'section',
    { classe: 'conteneur appel', attributs: { 'aria-labelledby': 'titre-appel' } },
    creer(
      'div',
      { classe: 'appel__bloc' },
      creer('h2', {
        classe: 'appel__titre',
        texte: APPEL_A_ACTION.titre,
        attributs: { id: 'titre-appel' },
      }),
      creer('a', { classe: 'appel__bouton', texte: APPEL_A_ACTION.bouton, attributs: { href: APPEL_A_ACTION.lien } }),
    ),
  );
}

/** @returns {DocumentFragment} Les sections du bas de l'accueil, dans l'ordre de la maquette. */
export function creerBasAccueil() {
  const fragment = document.createDocumentFragment();
  fragment.append(
    creerSectionCamps(),
    creerSectionEtapes(),
    creerSectionParcours(),
    creerBandeauLegal(),
    creerAppelAction(),
  );
  return fragment;
}
