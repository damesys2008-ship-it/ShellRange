// Création d'éléments HTML sans innerHTML : tout le texte passe par textContent.

/**
 * Crée un élément HTML.
 * @param {string} balise Nom de la balise (ex. 'button').
 * @param {object} [options]
 * @param {string} [options.classe] Valeur de l'attribut class.
 * @param {string} [options.texte] Texte de l'élément (textContent).
 * @param {Object<string, string>} [options.attributs] Attributs à poser.
 * @param {Object<string, Function>} [options.evenements] Écouteurs : { click: fonction }.
 * @param {...(Node|string)} enfants Éléments ou textes à ajouter à la suite.
 * @returns {HTMLElement}
 */
export function creer(balise, { classe, texte, attributs = {}, evenements = {} } = {}, ...enfants) {
  const element = document.createElement(balise);
  if (classe) element.className = classe;
  if (texte !== undefined) element.textContent = texte;
  for (const [nom, valeur] of Object.entries(attributs)) {
    element.setAttribute(nom, valeur);
  }
  for (const [evenement, ecouteur] of Object.entries(evenements)) {
    element.addEventListener(evenement, ecouteur);
  }
  element.append(...enfants);
  return element;
}
