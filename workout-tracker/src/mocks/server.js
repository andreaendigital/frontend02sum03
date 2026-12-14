import { setupServer } from 'msw/node';
import { handlers } from './handlers.js';

// Servidor MSW para pruebas con Node (Jest)
export const server = setupServer(...handlers);
