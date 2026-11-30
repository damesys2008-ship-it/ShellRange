// Page /mentions-legales : structure standard française. Rien n'est inventé :
// toute information de l'éditeur ou de l'hébergeur est à compléter.
import { creerPageTexte } from '../components/page-texte.js';

export const titre = 'Mentions légales — ShellRange';

const SECTIONS = [
  {
    titre: 'Éditeur du site',
    champs: [
      { libelle: 'Nom', valeur: '[À COMPLÉTER]' },
      { libelle: 'Statut', valeur: '[À COMPLÉTER]' },
      { libelle: 'Adresse', valeur: '[À COMPLÉTER]' },
      { libelle: 'E-mail', valeur: '[À COMPLÉTER]' },
      { libelle: 'Directeur de la publication', valeur: '[À COMPLÉTER]' },
    ],
  },
  {
    titre: 'Hébergeur',
    champs: [
      { libelle: 'Nom', valeur: '[À COMPLÉTER]' },
      { libelle: 'Adresse', valeur: '[À COMPLÉTER]' },
      { libelle: 'Contact', valeur: '[À COMPLÉTER]' },
    ],
  },
  {
    titre: 'Propriété intellectuelle',
    paragraphes: [
      "Les textes, illustrations et le code de ShellRange sont protégés par le droit d'auteur. Les polices utilisées (Syne, Inter, JetBrains Mono) sont distribuées sous licence SIL Open Font License.",
    ],
    champs: [
      { libelle: 'Licence du code et des contenus', valeur: '[À COMPLÉTER]' },
    ],
  },
  {
    titre: 'Données personnelles',
    paragraphes: [
      "ShellRange ne collecte que les données nécessaires au fonctionnement du site. Le détail (données traitées, finalités, durée de conservation, droits d'accès, de rectification et de suppression) sera précisé lors de la mise en place des comptes.",
    ],
    champs: [
      { libelle: 'Responsable du traitement', valeur: '[À COMPLÉTER]' },
    ],
  },
  {
    titre: 'Cookies et stockage local',
    paragraphes: [
      "Le site n'utilise ni publicité ni outil d'analyse d'audience. Il peut enregistrer dans ton navigateur (stockage local) des informations techniques, comme ta progression, pour que le site fonctionne.",
    ],
  },
  {
    titre: 'Responsabilité',
    paragraphes: [
      "ShellRange est un outil pédagogique fourni tel quel. L'éditeur ne peut être tenu responsable d'une utilisation des connaissances acquises en dehors du cadre fixé par la charte éthique.",
    ],
  },
  {
    titre: 'Contact',
    paragraphes: ['Pour toute question sur le site : [À COMPLÉTER]'],
  },
];

/** @returns {HTMLElement} La page /mentions-legales. */
export function creerPage() {
  return creerPageTexte({ titre: 'Mentions légales', sections: SECTIONS });
}
