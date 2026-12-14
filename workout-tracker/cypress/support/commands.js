// Comandos Cypress personalizados
// Ejemplo de uso: cy.visitHome() navega al inicio de la app

Cypress.Commands.add('visitHome', () => {
  cy.visit('/');
});

Cypress.Commands.add('waitForWorkoutList', () => {
  cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
});

Cypress.Commands.add('clickWorkoutCard', (id) => {
  cy.get(`[data-testid="workout-card-${id}"]`).click();
});
