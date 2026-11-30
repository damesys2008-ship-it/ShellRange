// Point d'entrée : monte la coque (barre, pied, écran PC) et affiche la page
// qui correspond à l'adresse, sans recharger le site à chaque clic.
import { trouverRoute } from './router.js';
import { routes, pageIntrouvable } from './routes.js';
import { creerNavbar, mettreAJourLienActif } from './components/navbar.js';
import { creerPiedDePage } from './components/pied-de-page.js';
import { creerEcranPc } from './components/ecran-pc.js';
import { creer } from './components/dom.js';

const TITRE_ERREUR = 'Erreur — ShellRange';

function monterCoque() {
  const navbar = creerNavbar();
  document.querySelector('#entete').replaceChildren(navbar);
  document.querySelector('#pied').replaceChildren(creerPiedDePage());
  document.querySelector('#ecran-pc').replaceChildren(creerEcranPc());
  return navbar;
}

function creerPageErreur() {
  return creer('section', { classe: 'conteneur' },
    creer('p', { texte: 'Impossible d’afficher cette page.' }),
    creer('a', { texte: 'Retour à l’accueil', attributs: { href: '/' } }),
  );
}

async function construirePage(chemin) {
  const trouvee = trouverRoute(routes, chemin);
  const route = trouvee ? trouvee.route : pageIntrouvable;
  const params = trouvee ? trouvee.params : {};
  const module = await route.charger();
  return { titre: module.titre, contenu: module.creerPage(params) };
}

// Une page qui plante affiche un message sobre, mais l'erreur reste visible en console.
async function chargerPage(chemin) {
  try {
    return await construirePage(chemin);
  } catch (erreur) {
    console.error(erreur);
    return { titre: TITRE_ERREUR, contenu: creerPageErreur() };
  }
}

// Renvoie la fonction qui affiche la page de l'adresse courante.
// Si deux navigations se suivent vite, seule la dernière s'affiche.
function creerAffichage(navbar) {
  let dernierAffichage = 0;

  return async function afficherPage() {
    const numeroAffichage = ++dernierAffichage;
    const chemin = window.location.pathname;
    const { titre, contenu } = await chargerPage(chemin);
    if (numeroAffichage !== dernierAffichage) return;
    document.querySelector('#contenu').replaceChildren(contenu);
    document.title = titre;
    mettreAJourLienActif(navbar, chemin);
  };
}

function trouverCibleDuFragment(fragment) {
  if (fragment.length <= 1) return null;
  return document.getElementById(fragment.slice(1));
}

// Après une navigation : va au fragment (#notes) s'il existe, sinon en haut de page.
function placerLeFocus() {
  const cible = trouverCibleDuFragment(window.location.hash);
  if (cible) {
    cible.scrollIntoView();
    return;
  }
  window.scrollTo(0, 0);
  document.querySelector('#contenu').focus({ preventScroll: true });
}

function estUnLienVersLaMemePage(adresse) {
  const memeChemin = adresse.pathname === window.location.pathname;
  const memeRequete = adresse.search === window.location.search;
  return memeChemin && memeRequete && adresse.hash !== '';
}

/**
 * Renvoie l'adresse interne visée par un clic, ou null s'il faut laisser le
 * navigateur faire (nouvel onglet, téléchargement, autre site, fragment de la page…).
 */
function trouverAdresseInterne(evenement) {
  const lien = evenement.target.closest('a[href]');
  if (!lien || evenement.defaultPrevented) return null;
  if (evenement.button !== 0) return null;
  if (evenement.ctrlKey || evenement.metaKey || evenement.shiftKey || evenement.altKey) return null;
  if (lien.hasAttribute('download')) return null;
  if (lien.target && lien.target !== '_self') return null;
  const adresse = new URL(lien.href);
  if (adresse.origin !== window.location.origin) return null;
  if (estUnLienVersLaMemePage(adresse)) return null;
  return adresse;
}

function brancherLesLiens(aller) {
  document.addEventListener('click', (evenement) => {
    const adresse = trouverAdresseInterne(evenement);
    if (!adresse) return;
    evenement.preventDefault();
    aller(adresse);
  });
}

function brancherLeRetour(afficherPage) {
  window.addEventListener('popstate', async () => {
    await afficherPage();
    placerLeFocus();
  });
}

function demarrer() {
  const afficherPage = creerAffichage(monterCoque());

  async function aller(adresse) {
    const destination = adresse.pathname + adresse.search + adresse.hash;
    const actuelle = window.location.pathname + window.location.search + window.location.hash;
    if (destination !== actuelle) window.history.pushState({}, '', destination);
    await afficherPage();
    placerLeFocus();
  }

  brancherLesLiens(aller);
  brancherLeRetour(afficherPage);
  return afficherPage();
}

await demarrer();
