/**
 * Pruebas E2E - WorkoutTracker
 * Requiere: Terminal 1 → npm run api  |  Terminal 2 → npm run dev
 * Luego: npm run cy:open  o  npm run cy:run
 */

describe('E2E 1 - Pantalla principal: lista de entrenamientos', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra el header con el titulo WorkoutTracker', () => {
    cy.get('[data-testid="app-header"]').should('be.visible');
    cy.contains('WorkoutTracker').should('be.visible');
  });

  it('carga y muestra la grilla de entrenamientos', () => {
    cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
    cy.get('[data-testid="workouts-grid"]').should('be.visible');
  });

  it('muestra exactamente 6 tarjetas de entrenamientos', () => {
    cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
    cy.get('[data-testid^="workout-card-"]').should('have.length', 6);
  });

  it('muestra la barra de filtros con la opcion "Todos" activa', () => {
    cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
    cy.get('[data-testid="filter-bar"]').should('be.visible');
    cy.get('[data-testid="filter-todos"]').should('have.class', 'active');
  });
});

describe('E2E 2 - Filtrar entrenamientos por categoria', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
  });

  it('al filtrar por cardio muestra solo 2 entrenamientos', () => {
    cy.get('[data-testid="filter-cardio"]').click();
    cy.get('[data-testid^="workout-card-"]').should('have.length', 2);
  });

  it('al filtrar por fuerza muestra solo 2 entrenamientos', () => {
    cy.get('[data-testid="filter-fuerza"]').click();
    cy.get('[data-testid^="workout-card-"]').should('have.length', 2);
  });

  it('al filtrar por flexibilidad muestra solo 2 entrenamientos', () => {
    cy.get('[data-testid="filter-flexibilidad"]').click();
    cy.get('[data-testid^="workout-card-"]').should('have.length', 2);
  });

  it('al volver a "Todos" muestra los 6 entrenamientos', () => {
    cy.get('[data-testid="filter-cardio"]').click();
    cy.get('[data-testid^="workout-card-"]').should('have.length', 2);
    cy.get('[data-testid="filter-todos"]').click();
    cy.get('[data-testid^="workout-card-"]').should('have.length', 6);
  });
});

describe('E2E 3 - Ver detalle de un entrenamiento', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
    cy.get('[data-testid="workout-card-1"]').click();
  });

  it('navega a la vista de detalle al hacer click en una tarjeta', () => {
    cy.get('[data-testid="workout-detail"]', { timeout: 8000 }).should('be.visible');
  });

  it('el detalle muestra el titulo "Cardio Intenso"', () => {
    cy.get('[data-testid="detail-title"]', { timeout: 8000 })
      .should('be.visible')
      .and('contain.text', 'Cardio Intenso');
  });

  it('el detalle muestra las calorias del entrenamiento', () => {
    cy.get('[data-testid="detail-calories"]', { timeout: 8000 })
      .should('be.visible')
      .and('contain.text', '450');
  });

  it('el detalle muestra la lista de ejercicios', () => {
    cy.get('[data-testid="exercises-section"]', { timeout: 8000 }).should('be.visible');
    cy.get('[data-testid^="exercise-"]').should('have.length.greaterThan', 0);
  });

  it('muestra el equipamiento y los musculos trabajados', () => {
    cy.get('[data-testid="equipment-section"]', { timeout: 8000 }).should('be.visible');
    cy.get('[data-testid="muscles-section"]').should('be.visible');
  });
});

describe('E2E 4 - Navegacion: volver a la lista desde el detalle', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
    cy.get('[data-testid="workout-card-2"]').click();
    cy.get('[data-testid="workout-detail"]', { timeout: 8000 }).should('be.visible');
  });

  it('el boton "Volver" regresa a la lista de entrenamientos', () => {
    cy.get('[data-testid="back-btn"]').click();
    cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
  });

  it('el boton "Inicio" del header regresa a la lista', () => {
    cy.get('[data-testid="nav-home"]').click();
    cy.get('[data-testid="workout-list"]', { timeout: 8000 }).should('be.visible');
  });

  it('despues de volver, se pueden ver los 6 entrenamientos de nuevo', () => {
    cy.get('[data-testid="back-btn"]').click();
    cy.get('[data-testid^="workout-card-"]').should('have.length', 6);
  });

  it('se puede seleccionar otro entrenamiento distinto despues de volver', () => {
    cy.get('[data-testid="back-btn"]').click();
    cy.get('[data-testid="workout-card-3"]').click();
    cy.get('[data-testid="detail-title"]', { timeout: 8000 })
      .should('contain.text', 'Yoga y Flexibilidad');
  });
});
