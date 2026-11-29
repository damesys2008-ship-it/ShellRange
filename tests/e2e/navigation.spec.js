import { test, expect } from '@playwright/test';

const DOSSIER_CAPTURES = '.equipe/captures';
const NOM_DE_LA_BARRE = 'Navigation principale';

test('une route inconnue affiche la page 404', async ({ page }) => {
  await page.goto('/xyz');

  await expect(page.getByRole('heading', { name: 'Cette salle n’existe pas' })).toBeVisible();
  await expect(page).toHaveTitle('Page introuvable — ShellRange');
  await expect(page.locator('#contenu').getByRole('link', { name: 'Retour à l’accueil' })).toBeVisible();
  await page.screenshot({ path: `${DOSSIER_CAPTURES}/404.png` });
});

test('la charte éthique s’affiche avec son titre', async ({ page }) => {
  await page.goto('/charte');

  await expect(page).toHaveTitle('Charte éthique — ShellRange');
  await expect(page.getByRole('heading', { level: 1, name: 'Charte éthique' })).toBeVisible();
  await page.screenshot({ path: `${DOSSIER_CAPTURES}/charte.png`, fullPage: true });
});

test('les mentions légales s’affichent avec leur titre', async ({ page }) => {
  await page.goto('/mentions-legales');

  await expect(page).toHaveTitle('Mentions légales — ShellRange');
  await expect(page.getByRole('heading', { level: 1, name: 'Mentions légales' })).toBeVisible();
  await page.screenshot({ path: `${DOSSIER_CAPTURES}/mentions-legales.png`, fullPage: true });
});

test('un clic sur un lien interne ne recharge pas la page, et le retour fonctionne', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('titre-heros')).toBeVisible();
  await page.evaluate(() => { window.marqueurDeRechargement = true; });

  await page.getByRole('link', { name: 'Charte éthique' }).click();

  await expect(page).toHaveURL(/\/charte$/);
  await expect(page).toHaveTitle('Charte éthique — ShellRange');
  expect(await page.evaluate(() => window.marqueurDeRechargement)).toBe(true);

  await page.goBack();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByTestId('titre-heros')).toBeVisible();
  expect(await page.evaluate(() => window.marqueurDeRechargement)).toBe(true);
});

test('le lien actif de la barre suit la page affichée', async ({ page }) => {
  const barre = page.getByRole('navigation', { name: NOM_DE_LA_BARRE });
  await page.goto('/');

  await expect(barre.getByRole('link', { name: 'Accueil' })).toHaveAttribute('aria-current', 'page');
  await expect(barre.getByRole('link', { name: 'Salles' })).not.toHaveAttribute('aria-current');

  await page.goto('/charte');

  await expect(barre.getByRole('link', { name: 'Accueil' })).not.toHaveAttribute('aria-current');
});
