// Page 404 : affichée pour toute adresse que le routeur ne connaît pas.
import { creer } from '../components/dom.js';
import { creerServeurFissure, PALETTES } from '../components/iso.js';

export const titre = 'Page introuvable — ShellRange';

const TAILLE_OBJET = 240;

/** @returns {HTMLElement} La page 404. */
export function creerPage() {
  return creer('section', { classe: 'introuvable conteneur' },
    creerServeurFissure(PALETTES.rouge, { taille: TAILLE_OBJET }),
    creer('p', { classe: 'surtitre', texte: '$ erreur 404' }),
    creer('h1', { classe: 'introuvable__titre', texte: 'Cette salle n’existe pas' }),
    creer('p', {
      classe: 'introuvable__texte',
      texte: 'L’adresse demandée ne mène nulle part. Reviens à l’accueil pour choisir une salle.',
    }),
    creer('a', { classe: 'bouton bouton--violet bouton--grand', texte: 'Retour à l’accueil', attributs: { href: '/' } }),
  );
}
