// Écran affiché à la place du site sous 1024 px de large (la règle CSS est dans coque.css).
import { creer } from './dom.js';
import { creerLogoComplet } from './logo.js';

/** Crée l'écran « ShellRange se pratique sur ordinateur ». Caché par défaut. */
export function creerEcranPc() {
  return creer('div', { classe: 'ecran-pc', attributs: { role: 'main' } },
    creerLogoComplet(),
    creer('h1', { classe: 'ecran-pc__titre', texte: 'ShellRange se pratique sur ordinateur' }),
    creer('p', {
      classe: 'ecran-pc__texte',
      texte: 'Le terminal et les salles ont besoin d’un grand écran. Reviens depuis un ordinateur pour t’entraîner.',
    }),
  );
}
