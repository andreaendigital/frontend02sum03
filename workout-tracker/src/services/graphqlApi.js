// URL base de la API REST mock para detalles (json-server, puerto 3001)
// Nota: json-server no soporta GraphQL nativo, por lo que esta capa
// simula una interfaz GraphQL consumiendo los endpoints REST de /detalles.
const BASE_URL = 'http://localhost:3001';

/**
 * Simula una query GraphQL "GetWorkoutDetail".
 * Internamente consume GET http://localhost:3001/detalles?workoutId=:id
 * y retorna el primer resultado, equivalente a workoutDetail(id).
 */
export async function fetchWorkoutDetail(workoutId) {
  const response = await fetch(`${BASE_URL}/detalles?workoutId=${workoutId}`);
  if (!response.ok) {
    throw new Error(`Error GraphQL al obtener detalle ${workoutId}: ${response.status}`);
  }
  const results = await response.json();
  if (!results || results.length === 0) {
    throw new Error(`Entrenamiento con id ${workoutId} no encontrado`);
  }
  return results[0];
}

/**
 * Simula una query GraphQL "GetAllWorkoutDetails".
 * Internamente consume GET http://localhost:3001/detalles
 */
export async function fetchAllWorkoutDetails() {
  const response = await fetch(`${BASE_URL}/detalles`);
  if (!response.ok) {
    throw new Error(`Error GraphQL al obtener todos los detalles: ${response.status}`);
  }
  return response.json();
}
