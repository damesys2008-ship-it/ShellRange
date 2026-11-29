// Création d'éléments SVG sans innerHTML : les attributs passent par setAttribute.

const ESPACE_DE_NOMS_SVG = 'http://www.w3.org/2000/svg';

/**
 * Crée un élément SVG.
 * @param {string} balise Nom de la balise SVG (ex. 'polygon').
 * @param {Object<string, string|number>} [attributs] Attributs à poser (ex. { points: '0,0 10,10' }).
 * @param {...Node} enfants Éléments SVG à ajouter à la suite.
 * @returns {SVGElement}
 */
export function creerSvg(balise, attributs = {}, ...enfants) {
  const element = document.createElementNS(ESPACE_DE_NOMS_SVG, balise);
  for (const [nom, valeur] of Object.entries(attributs)) {
    element.setAttribute(nom, valeur);
  }
  element.append(...enfants);
  return element;
}
