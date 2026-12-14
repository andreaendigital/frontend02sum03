import { http, HttpResponse } from 'msw';
import { workoutsList, workoutsDetails } from './workoutsData.js';

/**
 * Handlers MSW que interceptan las mismas URLs que consumen los servicios
 * en producción (localhost:3001), de forma que los tests unitarios no
 * necesitan json-server corriendo.
 */
export const handlers = [
  // ── REST: lista de entrenamientos ──────────────────────────────────────
  http.get('http://localhost:3001/entrenamientos', () => {
    return HttpResponse.json(workoutsList);
  }),

  // ── REST: entrenamiento individual por ID ─────────────────────────────
  http.get('http://localhost:3001/entrenamientos/:id', ({ params }) => {
    const id = parseInt(params.id);
    const workout = workoutsList.find((w) => w.id === id);
    if (!workout) {
      return new HttpResponse(null, { status: 404 });
    }
    return HttpResponse.json(workout);
  }),

  // ── GraphQL simulado: detalle por workoutId ───────────────────────────
  http.get('http://localhost:3001/detalles', ({ request }) => {
    const url = new URL(request.url);
    const workoutId = url.searchParams.get('workoutId');

    if (workoutId) {
      const id = parseInt(workoutId);
      const detail = workoutsDetails[id];
      if (!detail) {
        return HttpResponse.json([]);
      }
      return HttpResponse.json([detail]);
    }

    // Sin filtro → devuelve todos los detalles
    return HttpResponse.json(Object.values(workoutsDetails));
  }),
];
