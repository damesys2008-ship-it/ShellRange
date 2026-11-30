import { test, expect } from '@playwright/test';

const LONGUEUR_MAX_DESCRIPTION = 160;
const ICONES = [
  { selecteur: 'link[rel="icon"][type="image/svg+xml"]', type: 'image/svg+xml' },
  { selecteur: 'link[rel="icon"][type="image/png"]', type: 'image/png', cote: 32 },
  { selecteur: 'link[rel="apple-touch-icon"]', type: 'image/png', cote: 180 },
];
// Dans un PNG, la largeur et la hauteur sont deux entiers de 4 octets aux positions 16 et 20.
const POSITION_LARGEUR_PNG = 16;
const POSITION_HAUTEUR_PNG = 20;

test('la description de la page est renseignée et tient dans 160 caractères', async ({ page }) => {
  await page.goto('/');

  const description = await page.locator('meta[name="description"]').getAttribute('content');

  expect(description.trim()).not.toBe('');
  expect(description.length).toBeLessThanOrEqual(LONGUEUR_MAX_DESCRIPTION);
});

for (const icone of ICONES) {
  test(`l’icône ${icone.selecteur} est servie avec le bon type`, async ({ page, request }) => {
    await page.goto('/');

    const adresse = await page.locator(icone.selecteur).getAttribute('href');
    const reponse = await request.get(adresse);

    expect(reponse.status()).toBe(200);
    expect(reponse.headers()['content-type']).toContain(icone.type);
  });
}

for (const icone of ICONES.filter((element) => element.cote)) {
  test(`l’icône ${icone.selecteur} mesure ${icone.cote} × ${icone.cote} px`, async ({ page, request }) => {
    await page.goto('/');

    const adresse = await page.locator(icone.selecteur).getAttribute('href');
    const octets = await (await request.get(adresse)).body();

    expect(octets.readUInt32BE(POSITION_LARGEUR_PNG)).toBe(icone.cote);
    expect(octets.readUInt32BE(POSITION_HAUTEUR_PNG)).toBe(icone.cote);
  });
}
