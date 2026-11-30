// Serveur de développement : Node natif, sans dépendance.
// Il ne sert que index.html et src/ (liste blanche) et applique les en-têtes
// de _headers, pour que la CSP de production soit aussi testée en local.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT_PAR_DEFAUT = 4173;
const PAGE_ACCUEIL = 'index.html';
const DOSSIER_PUBLIC = 'src';

// Dossiers du dépôt qui ne doivent jamais recevoir la page d'accueil de repli.
const DOSSIERS_NON_PUBLICS = [
  'prive', 'node_modules', 'scripts', 'tests', 'supabase', 'missions', 'maquettes',
];

const TYPES_MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};
const TYPE_MIME_PAR_DEFAUT = 'application/octet-stream';
const TYPE_TEXTE = { 'Content-Type': 'text/plain; charset=utf-8' };

/** Lit le bloc `/*` d'un fichier _headers et renvoie { 'Nom-En-Tete': 'valeur' }. */
export function lireEntetes(texteHeaders) {
  const entetes = {};
  let dansBlocGeneral = false;
  for (const ligne of texteHeaders.split(/\r?\n/)) {
    if (ligne.trim() === '' || ligne.trim().startsWith('#')) continue;
    if (!/^\s/.test(ligne)) {
      dansBlocGeneral = ligne.trim() === '/*';
      continue;
    }
    if (!dansBlocGeneral) continue;
    const separateur = ligne.indexOf(':');
    if (separateur === -1) throw new Error(`Ligne d'en-tête invalide dans _headers : "${ligne.trim()}"`);
    entetes[ligne.slice(0, separateur).trim()] = ligne.slice(separateur + 1).trim();
  }
  return entetes;
}

/**
 * Nettoie l'URL demandée : sans ?query ni #hash, décodée.
 * Renvoie null si elle est suspecte (encodage invalide, octet nul, antislash, "..").
 */
export function nettoyerChemin(urlBrute) {
  const sansRequete = urlBrute.split(/[?#]/)[0];
  let chemin;
  try {
    chemin = decodeURIComponent(sansRequete);
  } catch {
    return null;
  }
  if (chemin.includes('\0') || chemin.includes('\\')) return null;
  if (chemin.split('/').includes('..')) return null;
  return chemin;
}

function estUneRouteDeLApplication(segments) {
  const nomDuDernierSegment = segments[segments.length - 1] ?? '';
  if (path.extname(nomDuDernierSegment) !== '') return false;
  return !DOSSIERS_NON_PUBLICS.includes(segments[0]);
}

/**
 * Dit quel fichier servir pour un chemin nettoyé :
 * le chemin relatif au dépôt, ou null pour répondre 404.
 */
export function trouverFichierPublic(chemin) {
  const segments = chemin.split('/').filter(Boolean);
  if (segments.some((segment) => segment.startsWith('.'))) return null;
  if (segments.length === 0) return PAGE_ACCUEIL;
  if (estUneRouteDeLApplication(segments)) return PAGE_ACCUEIL;
  if (segments.join('/') === PAGE_ACCUEIL) return PAGE_ACCUEIL;
  if (segments[0] === DOSSIER_PUBLIC && segments.length > 1) return segments.join('/');
  return null;
}

const ERREURS_FICHIER_ABSENT = ['ENOENT', 'EISDIR'];

async function servirFichier(fichier, racine, repondre) {
  const type = TYPES_MIME[path.extname(fichier).toLowerCase()] ?? TYPE_MIME_PAR_DEFAUT;
  try {
    const contenu = await readFile(path.join(racine, fichier));
    repondre(200, { 'Content-Type': type }, contenu);
  } catch (erreur) {
    if (ERREURS_FICHIER_ABSENT.includes(erreur.code)) {
      repondre(404, TYPE_TEXTE, 'Introuvable');
      return;
    }
    console.error(erreur);
    repondre(500, TYPE_TEXTE, 'Erreur du serveur');
  }
}

// Fabrique la fonction qui envoie une réponse : en-têtes communs, pas de corps pour HEAD.
function creerReponseur(requete, reponse, entetes) {
  const estUneRequeteHead = requete.method === 'HEAD';
  return (statut, entetesDeLaReponse, corps) => {
    reponse.writeHead(statut, { ...entetes, ...entetesDeLaReponse, 'Cache-Control': 'no-store' });
    reponse.end(estUneRequeteHead ? undefined : corps);
  };
}

function creerGestionnaire({ racine, entetes }) {
  return async (requete, reponse) => {
    const repondre = creerReponseur(requete, reponse, entetes);
    if (requete.method !== 'GET' && requete.method !== 'HEAD') {
      repondre(405, { ...TYPE_TEXTE, Allow: 'GET, HEAD' }, 'Méthode non autorisée');
      return;
    }
    const chemin = nettoyerChemin(requete.url ?? '/');
    const fichier = chemin === null ? null : trouverFichierPublic(chemin);
    if (fichier === null) {
      repondre(404, TYPE_TEXTE, 'Introuvable');
      return;
    }
    await servirFichier(fichier, racine, repondre);
  };
}

/** Crée le serveur HTTP (sans le démarrer). */
export function creerServeur({ racine, entetes }) {
  return http.createServer(creerGestionnaire({ racine, entetes }));
}

async function demarrer() {
  const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const entetes = lireEntetes(await readFile(path.join(racine, '_headers'), 'utf8'));
  const port = Number(process.env.PORT) || PORT_PAR_DEFAUT;
  creerServeur({ racine, entetes }).listen(port, () => {
    console.log(`ShellRange : http://localhost:${port}`);
  });
}

const estLanceDirectement = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (estLanceDirectement) {
  await demarrer();
}
