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

async function chargerPage(chemin) {
  try {
    return await construirePage(chemin);
  } catch {
    return { titre: TITRE_ERREUR, contenu: creerPageErreur() };
  }
}

function donnerLeFocusAuContenu() {
  window.scrollTo(0, 0);
  document.querySelector('#contenu').focus({ preventScroll: true });
}

/**
 * Renvoie l'adresse interne visée par un clic, ou null s'il faut laisser le
 * navigateur faire (nouvel onglet, téléchargement, autre site…).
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
  return adresse;
}

function demarrer() {
  const navbar = monterCoque();
  let dernierAffichage = 0;

  async function afficherPage() {
    const numeroAffichage = ++dernierAffichage;
    const chemin = window.location.pathname;
    const { titre, contenu } = await chargerPage(chemin);
    if (numeroAffichage !== dernierAffichage) return;
    document.querySelector('#contenu').replaceChildren(contenu);
    document.title = titre;
    mettreAJourLienActif(navbar, chemin);
  }

  async function aller(adresse) {
    const destination = adresse.pathname + adresse.search + adresse.hash;
    const actuelle = window.location.pathname + window.location.search + window.location.hash;
    if (destination !== actuelle) window.history.pushState({}, '', destination);
    await afficherPage();
    donnerLeFocusAuContenu();
  }

  document.addEventListener('click', (evenement) => {
    const adresse = trouverAdresseInterne(evenement);
    if (!adresse) return;
    evenement.preventDefault();
    aller(adresse);
  });
  window.addEventListener('popstate', async () => {
    await afficherPage();
    donnerLeFocusAuContenu();
  });

  return afficherPage();
}

await demarrer();
