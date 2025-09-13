// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Tiempo máximo por test
  timeout: 120_000,

  // Timeout por expectativa (esperas de expect(...))
  expect: {
    timeout: 5_000,
  },

  // Reintentos (útil en CI o ambientes inestables)
  retries: process.env.CI ? 1 : 0,

  // Workers (hilos en paralelo); en CI usar 1 para estabilidad
  workers: process.env.CI ? 1 : undefined,

  // Carpeta donde Playwright guardará videos, screenshots y traces
  outputDir: 'artifacts',

  // Reporte HTML (abre con: npx playwright show-report)
  reporter: [['html', { outputFolder: 'reports/html', open: 'never' }]],

  use: {
    video: 'on',

    // Screenshots solo si falla (puedes cambiar a 'on' si quieres siempre)
    screenshot: 'only-on-failure',

    // Trace en el primer retry (puedes poner 'on' si quieres siempre)
    trace: 'on-first-retry',

    // Base URL de tu sitio bajo prueba
    baseURL: 'https://opencart.abstracta.us',

    // Si algún action se queda colgado, 0 = sin timeout específico (usa timeout global)
    actionTimeout: 0,

    // Mismo user agent/viewport por defecto (puedes ajustar en cada proyecto)
    // viewport: { width: 1280, height: 720 },
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // (Opcional) tamaño del video si quieres forzarlo
        // video: { mode: 'on', size: { width: 1280, height: 720 } },
      },
    },
    // Si más adelante quieres correr en otros navegadores, descomenta:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
});
