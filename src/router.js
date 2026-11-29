// Routeur pur : aucune dépendance au DOM, il compare seulement des chemins.

const NOM_DE_PARAMETRE_VALIDE = /^[a-zA-Z][a-zA-Z0-9]*$/;

function decouperEnSegments(chemin) {
  return chemin.split('/').filter((segment) => segment !== '');
}

function compilerSegment(segment) {
  if (!segment.startsWith(':')) {
    return { parametre: false, valeur: segment };
  }
  const nom = segment.slice(1);
  if (!NOM_DE_PARAMETRE_VALIDE.test(nom)) {
    throw new Error(`Nom de paramètre invalide dans la route : "${segment}"`);
  }
  return { parametre: true, valeur: nom };
}

/**
 * Prépare un modèle de route comme '/salle/:slug'.
 * @throws {Error} si le modèle ne commence pas par "/" ou si un paramètre est mal nommé.
 */
export function compilerRoute(modele) {
  if (!modele.startsWith('/')) {
    throw new Error(`Le modèle de route doit commencer par "/" : "${modele}"`);
  }
  return { modele, segments: decouperEnSegments(modele).map(compilerSegment) };
}

function nettoyerChemin(chemin) {
  return chemin.split(/[?#]/)[0];
}

function decoder(valeur) {
  try {
    return decodeURIComponent(valeur);
  } catch {
    return null;
  }
}

/** Compare un chemin à une route compilée : renvoie les paramètres, ou null si ça ne correspond pas. */
function extraireParametres(routeCompilee, segmentsDuChemin) {
  if (routeCompilee.segments.length !== segmentsDuChemin.length) return null;
  const params = {};
  for (let i = 0; i < segmentsDuChemin.length; i++) {
    const { parametre, valeur } = routeCompilee.segments[i];
    if (!parametre) {
      if (valeur !== segmentsDuChemin[i]) return null;
      continue;
    }
    const valeurDecodee = decoder(segmentsDuChemin[i]);
    if (valeurDecodee === null) return null;
    params[valeur] = valeurDecodee;
  }
  return params;
}

/**
 * Cherche la première route qui correspond au chemin.
 * Ignore ?query et #hash, tolère le "/" final.
 * @returns {{ route: object, params: object } | null}
 */
export function trouverRoute(routes, chemin) {
  const segmentsDuChemin = decouperEnSegments(nettoyerChemin(chemin));
  for (const route of routes) {
    const params = extraireParametres(compilerRoute(route.modele), segmentsDuChemin);
    if (params !== null) return { route, params };
  }
  return null;
}
