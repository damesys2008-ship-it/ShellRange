// Rendu commun des pages de texte (/charte, /mentions-legales).
import { creer } from './dom.js';

const MARQUEUR_A_COMPLETER = '[À COMPLÉTER]';

/**
 * Construit une page de texte : un h1, une introduction facultative, des sections (h2 + paragraphes).
 * @param {{ titre: string, introduction?: string, sections: {titre: string, paragraphes: string[]}[] }} contenu
 * @returns {HTMLElement}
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
  return creer(
    'section',
    { classe: 'page-texte__section', attributs: { 'aria-labelledby': idTitre } },
    creer('h2', { classe: 'page-texte__sous-titre', texte: section.titre, attributs: { id: idTitre } }),
    ...section.paragraphes.map(creerParagraphe),
  );
}

// Le marqueur « [À COMPLÉTER] » est mis en évidence pour qu'on ne l'oublie pas.
function creerParagraphe(texte) {
  const morceaux = texte.split(MARQUEUR_A_COMPLETER);
  const paragraphe = creer('p', { classe: 'page-texte__paragraphe' }, morceaux[0]);
  for (const suite of morceaux.slice(1)) {
    paragraphe.append(creer('mark', { classe: 'a-completer', texte: MARQUEUR_A_COMPLETER }), suite);
  }
  return paragraphe;
}
