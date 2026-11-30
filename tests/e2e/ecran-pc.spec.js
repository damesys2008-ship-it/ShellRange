import { test, expect } from '@playwright/test';

const DOSSIER_CAPTURES = '.equipe/captures';
const MESSAGE = 'ShellRange se pratique sur ordinateur';

test('à 900 px, l’écran « PC uniquement » remplace le site', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 700 });

  await page.goto('/');

  await expect(page.getByRole('heading', { name: MESSAGE })).toBeVisible();
  await expect(page.locator('#app')).toBeHidden();
  await page.screenshot({ path: `${DOSSIER_CAPTURES}/ecran-pc-900.png` });
});

test('à 1280 px, l’écran « PC uniquement » est invisible', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });

  await page.goto('/');

  await expect(page.locator('#app .navbar')).toBeVisible();
  await expect(page.getByRole('heading', { name: MESSAGE })).toBeHidden();
});
