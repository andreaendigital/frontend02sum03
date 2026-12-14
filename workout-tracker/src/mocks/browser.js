import { setupWorker } from 'msw/browser';
import { handlers } from './handlers.js';

// Service worker MSW para el browser (desarrollo)
export const worker = setupWorker(...handlers);
