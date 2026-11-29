import { test, expect } from '@playwright/test';

const DOSSIER_CAPTURES = '.equipe/captures';
const LARGEURS_A_VERIFIER = [1280, 1440];
const TAILLE_TITRE_HEROS = '84px';
const MARGE_ENTRE_LIGNES = 60;

// Écoute la console avant le chargement : toute erreur ou violation de CSP doit faire échouer le test.
async function surveillerLaConsole(page) {
  const problemes = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problemes.push(message.text());
  });
  page.on('pageerror', (erreur) => problemes.push(erreur.message));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (evenement) => {
      console.error(`Violation CSP : ${evenement.violatedDirective}`);
    });
  });
  return problemes;
}

// Largeur réellement occupée par le texte d'un élément (un bloc occupe toute sa colonne).
function boiteDuTexte(element) {
  return element.evaluate((noeud) => {
    const zone = document.createRange();
    zone.selectNodeContents(noeud);
    const { x, y, width, height } = zone.getBoundingClientRect();
    return { x, y, width, height };
  });
}

function seChevauchent(a, b) {
  const horizontal = a.x < b.x + b.width && b.x < a.x + a.width;
  const vertical = a.y < b.y + b.height && b.y < a.y + a.height;
  return horizontal && vertical;
}

test('l’accueil affiche ses sections principales', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('titre-heros')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Des parcours, pas du hasard.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Un terrain de jeu 100 % légal' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Créer mon compte' })).toBeVisible();
  await expect(page).toHaveTitle(/ShellRange/);
});

test('aucune erreur console ni violation de CSP sur l’accueil', async ({ page }) => {
  const problemes = await surveillerLaConsole(page);

  await page.goto('/');
  await expect(page.getByTestId('titre-heros')).toBeVisible();

  expect(problemes).toEqual([]);
});

test('le DOM ne contient ni style ni script en ligne', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('titre-heros')).toBeVisible();

  const enLigne = await page.evaluate(() => ({
    attributsStyle: document.querySelectorAll('[style]').length,
    balisesStyle: document.querySelectorAll('style').length,
    scriptsEnLigne: document.querySelectorAll('script:not([src])').length,
  }));

  expect(enLigne).toEqual({ attributsStyle: 0, balisesStyle: 0, scriptsEnLigne: 0 });
});

for (const largeur of LARGEURS_A_VERIFIER) {
  test(`le titre du héros est lisible et libre à ${largeur} px`, async ({ page }) => {
    await page.setViewportSize({ width: largeur, height: 900 });
    await page.goto('/');
    const mots = page.getByTestId('mot-heros');
    await expect(mots).toHaveCount(3);

    const lignes = [];
    for (let i = 0; i < 3; i++) {
      await expect(mots.nth(i)).toHaveCSS('font-size', TAILLE_TITRE_HEROS);
      const boite = await mots.nth(i).boundingBox();
      const texte = await boiteDuTexte(mots.nth(i));
      expect(texte.x).toBeGreaterThanOrEqual(0);
      expect(texte.x + texte.width).toBeLessThanOrEqual(largeur);
      lignes.push({ haut: boite.y, texte });
    }

    expect(lignes[1].haut).toBeGreaterThan(lignes[0].haut + MARGE_ENTRE_LIGNES);
    expect(lignes[2].haut).toBeGreaterThan(lignes[1].haut + MARGE_ENTRE_LIGNES);

    const illustration = await page.getByTestId('scene-heros').locator('svg').first().boundingBox();
    for (const ligne of lignes) {
      expect(seChevauchent(ligne.texte, illustration)).toBe(false);
    }

    await page.screenshot({ path: `${DOSSIER_CAPTURES}/accueil-${largeur}.png`, fullPage: true });
  });
}

test('la navigation au clavier suit l’ordre logique et montre le focus', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('titre-heros')).toBeVisible();
  const attendu = [
    'Aller au contenu',
    'ShellRange, retour à l’accueil',
    'Accueil',
    'Salles',
    'Parcours',
    'Classement',
    'Se connecter',
    'Commencer',
    'Lancer ma première salle →',
    'Voir les parcours',
  ];

  const parcours = [];
  for (let i = 0; i < attendu.length; i++) {
    await page.keyboard.press('Tab');
    parcours.push(
      await page.evaluate(() => {
        const element = document.activeElement;
        const style = getComputedStyle(element);
        const contourVisible = style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
        return { nom: element.getAttribute('aria-label') ?? element.textContent.trim(), contourVisible };
      }),
    );
  }

  expect(parcours.map((etape) => etape.nom)).toEqual(attendu);
  expect(parcours.filter((etape) => !etape.contourVisible)).toEqual([]);
});
