import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    // La app React corre en puerto 5173 (Vite por defecto)
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx}',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 720,
    // Tiempo de espera generoso para que json-server responda
    defaultCommandTimeout: 8000,
    video: false,
    screenshotOnRunFailure: true,
  },
});
