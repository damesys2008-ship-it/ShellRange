// Rendu commun des pages de texte (/charte, /mentions-legales).
import { creer } from './dom.js';

const MARQUEUR_A_COMPLETER = '[À COMPLÉTER]';

/**
 * Construit une page de texte : un h1, une introduction facultative, des sections.
 * Une section a un h2, des paragraphes et/ou des champs « libellé : valeur » (liste de définitions).
 * @param {{ titre: string, introduction?: string, sections: SectionTexte[] }} contenu
 * @returns {HTMLElement}
 * @typedef {{ titre: string, paragraphes?: string[], champs?: {libelle: string, valeur: string}[] }} SectionTexte
 */
export function creerPageTexte({ titre: titrePage, introduction, sections }) {
  const colonne = creer('div', { classe: 'page-texte__colonne' }, creer('h1', { classe: 'page-texte__titre', texte: titrePage }));
  if (introduction) {
    colonne.append(creer('p', { classe: 'page-texte__introduction', texte: introduction }));
  }
  colonne.append(...sections.map(creerSectionTexte));
  return creer('div', { classe: 'conteneur page-texte' }, colonne);
}

function creerSectionTexte(section, index) {
  const idTitre = `titre-texte-${index + 1}`;
  const { paragraphes = [], champs = [] } = section;
  const contenu = paragraphes.map(creerParagraphe);
  if (champs.length > 0) {
    contenu.push(creerListeDeChamps(champs));
  }
  return creer(
    'section',
    { classe: 'page-texte__section', attributs: { 'aria-labelledby': idTitre } },
    creer('h2', { classe: 'page-texte__sous-titre', texte: section.titre, attributs: { id: idTitre } }),
    ...contenu,
  );
}

function creerParagraphe(texte) {
  return ajouterTexteAvecMarqueur(creer('p', { classe: 'page-texte__paragraphe' }), texte);
}

function creerListeDeChamps(champs) {
  return creer('dl', { classe: 'page-texte__champs' }, ...champs.map(creerChamp));
}

// Chaque paire libellé / valeur est enveloppée dans un div (permis dans un dl) pour tenir sur sa propre ligne.
function creerChamp({ libelle, valeur }) {
  return creer(
    'div',
    { classe: 'page-texte__champ' },
    creer('dt', { classe: 'page-texte__libelle', texte: `${libelle} : ` }),
    ajouterTexteAvecMarqueur(creer('dd', { classe: 'page-texte__valeur' }), valeur),
  );
}

// Le marqueur « [À COMPLÉTER] » est mis en évidence pour qu'on ne l'oublie pas.
function ajouterTexteAvecMarqueur(element, texte) {
  const [debut, ...suites] = texte.split(MARQUEUR_A_COMPLETER);
  element.append(debut);
  for (const suite of suites) {
    element.append(creer('mark', { classe: 'a-completer', texte: MARQUEUR_A_COMPLETER }), suite);
  }
  return element;
}
