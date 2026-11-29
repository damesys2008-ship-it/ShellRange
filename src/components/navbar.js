// Barre de navigation unique, en haut de toutes les pages.
import { creer } from './dom.js';
import { creerLogoComplet, creerSymbole } from './logo.js';

const LIENS_PRINCIPAUX = [
  { texte: 'Accueil', chemin: '/' },
  { texte: 'Salles', chemin: '/salles' },
  { texte: 'Parcours', chemin: '/parcours' },
  { texte: 'Classement', chemin: '/classement' },
];

const ENTREES_DU_MENU = [
  { texte: 'Mon profil', chemin: '/profil' },
  { texte: 'Mes notes', chemin: '/profil#notes' },
];

const TAILLE_SYMBOLE_PROFIL = 22;
const ID_MENU_PROFIL = 'menu-profil';

function creerLien(texte, chemin, classe) {
  return creer('a', { classe, texte, attributs: { href: chemin } });
}

function creerNavigationPrincipale() {
  const liens = LIENS_PRINCIPAUX.map(({ texte, chemin }) => creerLien(texte, chemin, 'navbar__lien'));
  return creer('nav', { classe: 'navbar__nav', attributs: { 'aria-label': 'Navigation principale' } }, ...liens);
}

function creerActionsVisiteur() {
  return creer('div', { classe: 'navbar__actions' },
    creerLien('Se connecter', '/connexion', 'navbar__connexion'),
    creerLien('Commencer', '/inscription', 'bouton bouton--violet'),
  );
}

function creerEntreeDeconnexion() {
  const bouton = creer('button', {
    classe: 'navbar__entree',
    texte: 'Se déconnecter',
    attributs: { type: 'button' },
    evenements: {
      click: () => bouton.dispatchEvent(new CustomEvent('deconnexion', { bubbles: true })),
    },
  });
  return creer('li', {}, bouton);
}

function creerListeDuMenu() {
  const entrees = ENTREES_DU_MENU.map(({ texte, chemin }) => creer('li', {}, creerLien(texte, chemin, 'navbar__entree')));
  return creer('ul', { classe: 'navbar__menu', attributs: { id: ID_MENU_PROFIL, hidden: '' } },
    ...entrees,
    creerEntreeDeconnexion(),
  );
}

// Le clic « à l'extérieur » n'est écouté que pendant que le menu est ouvert,
// pour ne laisser aucun écouteur global quand la barre est recréée.
function creerCommandesDuMenu(conteneur, bouton, menu) {
  const fermerSiClicExterieur = (evenement) => {
    if (!conteneur.contains(evenement.target)) fermer();
  };

  function ouvrir() {
    menu.hidden = false;
    bouton.setAttribute('aria-expanded', 'true');
    document.addEventListener('click', fermerSiClicExterieur);
  }

  function fermer() {
    menu.hidden = true;
    bouton.setAttribute('aria-expanded', 'false');
    document.removeEventListener('click', fermerSiClicExterieur);
  }

  return { ouvrir, fermer };
}

function brancherLeMenu(conteneur, bouton, menu) {
  const { ouvrir, fermer } = creerCommandesDuMenu(conteneur, bouton, menu);
  bouton.addEventListener('click', () => (menu.hidden ? ouvrir() : fermer()));
  menu.addEventListener('click', fermer);
  conteneur.addEventListener('keydown', (evenement) => {
    if (evenement.key !== 'Escape' || menu.hidden) return;
    fermer();
    bouton.focus();
  });
  conteneur.addEventListener('focusout', (evenement) => {
    const nouvelElement = evenement.relatedTarget;
    if (nouvelElement && !conteneur.contains(nouvelElement)) fermer();
  });
}

function creerMenuProfil(pseudo) {
  const bouton = creer('button', {
    classe: 'navbar__profil',
    attributs: { type: 'button', 'aria-expanded': 'false', 'aria-controls': ID_MENU_PROFIL },
  }, creerSymbole(TAILLE_SYMBOLE_PROFIL), creer('span', { texte: pseudo }));
  const menu = creerListeDuMenu();
  const conteneur = creer('div', { classe: 'navbar__profil-conteneur' }, bouton, menu);
  brancherLeMenu(conteneur, bouton, menu);
  return conteneur;
}

function creerActionsConnecte({ pseudo, serie, xp }) {
  return creer('div', { classe: 'navbar__actions' },
    creer('span', { classe: 'pastille pastille--rouge' },
      creer('span', { texte: '●', attributs: { 'aria-hidden': 'true' } }),
      ` série ${serie} j`,
    ),
    creer('span', { classe: 'pastille pastille--violet', texte: `${xp.toLocaleString('fr-FR')} XP` }),
    creerMenuProfil(pseudo),
  );
}

/**
 * Crée la barre de navigation.
 * @param {object} [options] Sans options : version visiteur.
 * @param {boolean} [options.connecte] Affiche la série, l'XP et le menu du profil.
 * @param {string} [options.pseudo]
 * @param {number} [options.serie] Jours consécutifs.
 * @param {number} [options.xp]
 * @returns {HTMLElement}
 */
export function creerNavbar({ connecte = false, pseudo = 'Profil', serie = 0, xp = 0 } = {}) {
  const logo = creer('a', {
    classe: 'navbar__logo',
    attributs: { href: '/', 'aria-label': 'ShellRange, retour à l’accueil' },
  }, creerLogoComplet());
  const actions = connecte ? creerActionsConnecte({ pseudo, serie, xp }) : creerActionsVisiteur();
  return creer('header', { classe: 'navbar' },
    creer('div', { classe: 'navbar__interieur' }, logo, creerNavigationPrincipale(), actions),
  );
}

function estLienActif(cheminDuLien, chemin) {
  if (cheminDuLien === '/') return chemin === '/';
  return chemin === cheminDuLien || chemin.startsWith(`${cheminDuLien}/`);
}

/** Marque d'un aria-current="page" le lien de la barre qui correspond au chemin. */
export function mettreAJourLienActif(navbar, chemin) {
  for (const lien of navbar.querySelectorAll('.navbar__lien')) {
    if (estLienActif(lien.getAttribute('href'), chemin)) lien.setAttribute('aria-current', 'page');
    else lien.removeAttribute('aria-current');
  }
}
