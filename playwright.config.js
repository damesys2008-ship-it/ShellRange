import { defineConfig, devices } from '@playwright/test';

const ADRESSE = 'http://localhost:4173';

export default defineConfig({
  testDir: 'tests/e2e',
  reporter: 'line',
  use: {
    baseURL: ADRESSE,
    viewport: { width: 1440, height: 900 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
  // Démarre le site de développement (et l'arrête à la fin) s'il ne tourne pas déjà.
  webServer: {
    command: 'npm run dev',
    url: ADRESSE,
    reuseExistingServer: true,
  },
});
