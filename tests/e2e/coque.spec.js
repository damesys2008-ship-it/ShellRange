import { test, expect } from '@playwright/test';

const DOSSIER_CAPTURES = '.equipe/captures';
const HAUTEUR_CAPTURE_BARRE = 260;
const DEFILEMENT = 800;

// Remplace la barre visiteur par la barre connectée (valeurs factices, le lot 3 branchera le vrai compte).
async function monterLaBarreConnectee(page) {
  await page.evaluate(async () => {
    const { creerNavbar } = await import('/src/components/navbar.js');
    const barre = creerNavbar({ connecte: true, pseudo: 'Ada', serie: 7, xp: 1240 });
    document.querySelector('#entete').replaceChildren(barre);
  });
}

test('la barre visiteur propose les liens et les boutons d’accès', async ({ page }) => {
  await page.goto('/charte');
  const barre = page.locator('.navbar');

  await expect(barre.getByRole('link', { name: 'Accueil', exact: true })).toHaveAttribute('href', '/');
  await expect(barre.getByRole('link', { name: 'Salles' })).toHaveAttribute('href', '/salles');
  await expect(barre.getByRole('link', { name: 'Parcours' })).toHaveAttribute('href', '/parcours');
  await expect(barre.getByRole('link', { name: 'Classement' })).toHaveAttribute('href', '/classement');
  await expect(barre.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/connexion');
  await expect(barre.getByRole('link', { name: 'Commencer' })).toHaveAttribute('href', '/inscription');
});

test('la barre connectée affiche série, XP et un menu qui s’ouvre au clavier', async ({ page }) => {
  await page.goto('/charte');
  await monterLaBarreConnectee(page);
  const barre = page.locator('.navbar');
  const boutonProfil = barre.getByRole('button', { name: /Ada/ });

  await expect(barre.getByText('série 7 j')).toBeVisible();
  await expect(barre.getByText('1 240 XP')).toBeVisible();
  await expect(boutonProfil).toHaveAttribute('aria-expanded', 'false');

  await boutonProfil.focus();
  await page.keyboard.press('Enter');

  await expect(boutonProfil).toHaveAttribute('aria-expanded', 'true');
  await expect(barre.getByRole('link', { name: 'Mon profil' })).toBeVisible();
  await expect(barre.getByRole('button', { name: 'Se déconnecter' })).toBeVisible();
  await page.screenshot({
    path: `${DOSSIER_CAPTURES}/navbar-connectee.png`,
    clip: { x: 0, y: 0, width: 1440, height: HAUTEUR_CAPTURE_BARRE },
  });

  await page.keyboard.press('Escape');

  await expect(boutonProfil).toHaveAttribute('aria-expanded', 'false');
  await expect(boutonProfil).toBeFocused();
});

test('le menu du profil se ferme quand on clique ailleurs', async ({ page }) => {
  await page.goto('/charte');
  await monterLaBarreConnectee(page);
  const boutonProfil = page.getByRole('button', { name: /Ada/ });

  await boutonProfil.click();
  await expect(boutonProfil).toHaveAttribute('aria-expanded', 'true');
  await page.getByRole('heading', { level: 1 }).click();

  await expect(boutonProfil).toHaveAttribute('aria-expanded', 'false');
});

test('« Se déconnecter » émet l’évènement deconnexion sur la barre', async ({ page }) => {
  await page.goto('/charte');
  await monterLaBarreConnectee(page);
  await page.evaluate(() => {
    window.deconnexions = 0;
    document.querySelector('.navbar').addEventListener('deconnexion', () => { window.deconnexions += 1; });
  });

  await page.getByRole('button', { name: /Ada/ }).click();
  await page.getByRole('button', { name: 'Se déconnecter' }).click();

  expect(await page.evaluate(() => window.deconnexions)).toBe(1);
});

test('la barre reste collée en haut de la page quand on défile', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('titre-heros')).toBeVisible();

  await page.evaluate((hauteur) => window.scrollTo(0, hauteur), DEFILEMENT);

  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  const haut = await page.evaluate(() => document.querySelector('.navbar').getBoundingClientRect().top);
  expect(haut).toBe(0);
});
