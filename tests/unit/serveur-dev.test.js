import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import http from 'node:http';
import path from 'node:path';
import { creerServeur, lireEntetes, nettoyerChemin, trouverFichierPublic } from '../../scripts/serveur-dev.js';

const ENTETES = { 'X-Test': 'present' };

async function creerRacineDeTest() {
  const racine = await mkdtemp(path.join(tmpdir(), 'shellrange-'));
  await mkdir(path.join(racine, 'src', 'styles'), { recursive: true });
  await mkdir(path.join(racine, 'prive'));
  await writeFile(path.join(racine, 'index.html'), '<h1>accueil</h1>');
  await writeFile(path.join(racine, 'src', 'styles', 'a.css'), 'body{}');
  await writeFile(path.join(racine, 'src', 'police.woff2'), 'x');
  await writeFile(path.join(racine, 'package.json'), '{}');
  await writeFile(path.join(racine, 'prive', 'x'), 'secret');
  return racine;
}

async function demarrerServeur(racine) {
  const serveur = creerServeur({ racine, entetes: ENTETES });
  await new Promise((resolu) => serveur.listen(0, resolu));
  return { serveur, base: `http://localhost:${serveur.address().port}` };
}

function envoyer(port, { method, path: chemin }) {
  return new Promise((resolu, rejete) => {
    const requete = http.request({ port, method, path: chemin }, (reponse) => {
      let texte = '';
      reponse.on('data', (morceau) => { texte += morceau; });
      reponse.on('end', () => resolu({ statut: reponse.statusCode, entetes: reponse.headers, texte }));
    });
    requete.on('error', rejete);
    requete.end();
  });
}

// Envoie le chemin tel quel (fetch le normaliserait et masquerait les tentatives de traversée).
async function demander(chemin, method = 'GET') {
  const racine = await creerRacineDeTest();
  await mkdir(path.join(racine, 'src', 'dossier.x'));
  const { serveur } = await demarrerServeur(racine);
  try {
    return await envoyer(serveur.address().port, { method, path: chemin });
  } finally {
    serveur.close();
    await rm(racine, { recursive: true });
  }
}

test('nettoyerChemin retire la query et le hash', () => {
  assert.equal(nettoyerChemin('/salles?page=2#haut'), '/salles');
});

test('nettoyerChemin refuse les chemins de traversée', () => {
  const suspects = ['/../package.json', '/%2e%2e/package.json', '/src/..%2fpackage.json', '/src\\x', '/src/%00', '/%E0%A4%A'];
  for (const suspect of suspects) {
    assert.equal(nettoyerChemin(suspect), null, suspect);
  }
});

test('trouverFichierPublic : la racine et les routes sans extension renvoient index.html', () => {
  assert.equal(trouverFichierPublic('/'), 'index.html');
  assert.equal(trouverFichierPublic('/xyz'), 'index.html');
  assert.equal(trouverFichierPublic('/salles/web-1'), 'index.html');
});

test('trouverFichierPublic : sert index.html et src/ uniquement', () => {
  assert.equal(trouverFichierPublic('/src/app.js'), 'src/app.js');
  assert.equal(trouverFichierPublic('/index.html'), 'index.html');
  assert.equal(trouverFichierPublic('/package.json'), null);
  assert.equal(trouverFichierPublic('/prive/x'), null);
  assert.equal(trouverFichierPublic('/.git/config'), null);
  assert.equal(trouverFichierPublic('/src'), 'index.html');
  assert.equal(trouverFichierPublic('/src/.env'), null);
});

test('lireEntetes lit le bloc /* et ignore les commentaires', () => {
  const texte = '/*\n  A: 1\n  B: x: y\n\n# commentaire\n/autre\n  C: 3\n';

  assert.deepEqual(lireEntetes(texte), { A: '1', B: 'x: y' });
});

test('lireEntetes refuse une ligne sans deux-points', () => {
  assert.throws(() => lireEntetes('/*\n  pas-un-entete\n'), /invalide/);
});

test('lireEntetes renvoie un objet vide pour un texte vide', () => {
  assert.deepEqual(lireEntetes(''), {});
});

test('GET / renvoie index.html avec les en-têtes et sans cache', async () => {
  const reponse = await demander('/');

  assert.equal(reponse.statut, 200);
  assert.equal(reponse.texte, '<h1>accueil</h1>');
  assert.equal(reponse.entetes['x-test'], 'present');
  assert.equal(reponse.entetes['cache-control'], 'no-store');
});

test('une route inconnue sans extension renvoie index.html', async () => {
  const reponse = await demander('/xyz');

  assert.equal(reponse.statut, 200);
  assert.equal(reponse.texte, '<h1>accueil</h1>');
});

test('un fichier de src/ est servi avec le bon type MIME', async () => {
  const css = await demander('/src/styles/a.css');
  const police = await demander('/src/police.woff2');

  assert.match(css.entetes['content-type'], /^text\/css/);
  assert.equal(police.entetes['content-type'], 'font/woff2');
});

test('un fichier avec extension absent renvoie 404', async () => {
  const reponse = await demander('/src/inexistant.css');

  assert.equal(reponse.statut, 404);
  assert.equal(reponse.entetes['x-test'], 'present');
});

test('les fichiers hors liste blanche renvoient 404', async () => {
  for (const chemin of ['/package.json', '/.git/config', '/prive/x', '/%2e%2e/package.json']) {
    const reponse = await demander(chemin);
    assert.equal(reponse.statut, 404, chemin);
  }
});

test('un dossier demandé comme un fichier renvoie 404', async () => {
  const reponse = await demander('/src/dossier.x');

  assert.equal(reponse.statut, 404);
});

test('HEAD renvoie les en-têtes sans corps', async () => {
  const reponse = await demander('/', 'HEAD');

  assert.equal(reponse.statut, 200);
  assert.equal(reponse.entetes['x-test'], 'present');
  assert.equal(reponse.texte, '');
});

test('POST renvoie 405 avec la liste des méthodes permises', async () => {
  const reponse = await demander('/', 'POST');

  assert.equal(reponse.statut, 405);
  assert.equal(reponse.entetes.allow, 'GET, HEAD');
});
