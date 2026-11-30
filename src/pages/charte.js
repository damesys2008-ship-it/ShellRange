// Page /charte : les règles éthiques de ShellRange.
import { creerPageTexte } from '../components/page-texte.js';

export const titre = 'Charte éthique — ShellRange';

const INTRODUCTION =
  "ShellRange t'apprend à attaquer pour mieux défendre. Cet apprentissage n'a de sens que dans un cadre légal et respectueux : voici les règles que chaque utilisateur s'engage à suivre.";

const SECTIONS = [
  {
    titre: 'Toujours une autorisation écrite',
    paragraphes: [
      "On n'attaque jamais un système sans autorisation écrite de son propriétaire. Sans cette autorisation, tester un système est illégal, même « pour voir » et même sans mauvaise intention.",
    ],
  },
  {
    titre: 'Des cibles fictives',
    paragraphes: [
      "Toutes les cibles de ShellRange sont fictives : ce sont des machines simulées dans ton navigateur. Rien de ce que tu fais sur le site n'atteint un vrai système.",
    ],
  },
  {
    titre: "Ce que tu apprends reste dans le cadre légal",
    paragraphes: [
      "Il est interdit d'utiliser ce que tu apprends ici contre de vrais systèmes sans autorisation. Pour t'entraîner sur du réel, utilise ton propre matériel ou des programmes de bug bounty qui t'y autorisent explicitement.",
    ],
  },
  {
    titre: 'Signaler une faille du site',
    paragraphes: [
      "Tu penses avoir trouvé une faille dans ShellRange lui-même ? Préviens-nous avant d'en parler publiquement, pour que nous puissions la corriger. N'accède pas aux données des autres utilisateurs et ne perturbe pas le service.",
      'Adresse de contact pour le signalement : [À COMPLÉTER]',
    ],
  },
];

/** @returns {HTMLElement} La page /charte. */
export function creerPage() {
  return creerPageTexte({ titre: 'Charte éthique', introduction: INTRODUCTION, sections: SECTIONS });
}
