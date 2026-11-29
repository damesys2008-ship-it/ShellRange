// Pied de page : signature à gauche, liens légaux à droite.
import { creer } from './dom.js';

const SEPARATEUR = ' · ';

/** Crée le pied de page. « GitHub » reste du texte simple tant que Dan n'a pas fourni l'adresse. */
export function creerPiedDePage() {
  const liens = creer('nav', { classe: 'pied__liens', attributs: { 'aria-label': 'Liens légaux' } },
    creer('a', { texte: 'Mentions légales', attributs: { href: '/mentions-legales' } }),
    SEPARATEUR,
    creer('a', { texte: 'Charte éthique', attributs: { href: '/charte' } }),
    SEPARATEUR,
    creer('span', { texte: 'GitHub' }),
  );
  return creer('footer', { classe: 'pied' },
    creer('div', { classe: 'pied__interieur' },
      creer('p', { classe: 'pied__signature', texte: `shellrange_${SEPARATEUR}fait à Orléans, construit avec Clyde` }),
      liens,
    ),
  );
}
