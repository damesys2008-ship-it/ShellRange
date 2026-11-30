import test from 'node:test';
import assert from 'node:assert/strict';
import { compilerRoute, trouverRoute } from '../../src/router.js';

const accueil = { modele: '/' };
const charte = { modele: '/charte' };
const salle = { modele: '/salle/:slug' };
const etape = { modele: '/parcours/:parcours/etape/:numero' };

test('la racine correspond à la route "/"', () => {
  const resultat = trouverRoute([accueil, charte], '/');

  assert.equal(resultat.route, accueil);
  assert.deepEqual(resultat.params, {});
});

test('une route statique correspond', () => {
  assert.equal(trouverRoute([accueil, charte], '/charte').route, charte);
});

test('un paramètre :slug capture un segment', () => {
  const resultat = trouverRoute([salle], '/salle/injection-sql');

  assert.deepEqual(resultat.params, { slug: 'injection-sql' });
});

test('deux paramètres sont capturés', () => {
  const resultat = trouverRoute([etape], '/parcours/web/etape/3');

  assert.deepEqual(resultat.params, { parcours: 'web', numero: '3' });
});

test('le "/" final est toléré', () => {
  assert.equal(trouverRoute([charte], '/charte/').route, charte);
});

test('la query est ignorée', () => {
  assert.equal(trouverRoute([charte], '/charte?page=2').route, charte);
});

test('le hash est ignoré', () => {
  assert.equal(trouverRoute([salle], '/salle/xss#debut').params.slug, 'xss');
});

test('un paramètre encodé est décodé', () => {
  assert.equal(trouverRoute([salle], '/salle/a%20b').params.slug, 'a b');
});

test('un encodage invalide renvoie null', () => {
  assert.equal(trouverRoute([salle], '/salle/%E0%A4%A'), null);
});

test('une route inconnue renvoie null', () => {
  assert.equal(trouverRoute([accueil, charte], '/xyz'), null);
});

test('une liste de routes vide renvoie null', () => {
  assert.equal(trouverRoute([], '/'), null);
});

test('un chemin trop court ou trop long ne correspond pas', () => {
  assert.equal(trouverRoute([salle], '/salle'), null);
  assert.equal(trouverRoute([salle], '/salle/a/b'), null);
});

test('la première route qui correspond gagne', () => {
  const generique = { modele: '/salle/:slug' };
  const specifique = { modele: '/salle/nouvelle' };

  assert.equal(trouverRoute([generique, specifique], '/salle/nouvelle').route, generique);
});

test('compilerRoute refuse un nom de paramètre invalide', () => {
  assert.throws(() => compilerRoute('/salle/:'), /paramètre invalide/);
  assert.throws(() => compilerRoute('/salle/:1a'), /paramètre invalide/);
});

test('compilerRoute refuse un modèle sans "/" initial', () => {
  assert.throws(() => compilerRoute('salle'), /commencer par/);
});
