import { test, expect } from '@playwright/test';

// Objets qui flottent, plus le curseur clignotant de l'aperçu de salle.
const ELEMENTS_ANIMES = '.iso-levite, .apercu__curseur';

function nomsDesAnimations(page) {
  return page.locator(ELEMENTS_ANIMES).evaluateAll((elements) =>
    elements.map((element) => getComputedStyle(element).animationName),
  );
}

test.describe('sans préférence de mouvement', () => {
  test('les objets 3D et le curseur sont animés', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('titre-heros')).toBeVisible();

    const noms = await nomsDesAnimations(page);

    expect(noms.length).toBeGreaterThan(0);
    expect(noms.filter((nom) => nom === 'none')).toEqual([]);
  });
});

test.describe('avec mouvement réduit', () => {
  test.use({ reducedMotion: 'reduce' });

  test('plus aucune animation sur les objets 3D ni sur le curseur', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('titre-heros')).toBeVisible();

    const noms = await nomsDesAnimations(page);

    expect(noms.length).toBeGreaterThan(0);
    expect(noms.filter((nom) => nom !== 'none')).toEqual([]);
  });
});
