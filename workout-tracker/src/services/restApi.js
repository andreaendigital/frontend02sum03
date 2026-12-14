// URL base de la API REST mock (json-server corriendo en puerto 3001)
const BASE_URL = 'http://localhost:3001';

/**
 * Obtiene la lista completa de entrenamientos desde json-server.
 * Endpoint: GET http://localhost:3001/entrenamientos
 * Retorna array con id, title, duration, category y level.
 */
export async function fetchWorkouts() {
  const response = await fetch(`${BASE_URL}/entrenamientos`);
  if (!response.ok) {
    throw new Error(`Error al obtener entrenamientos: ${response.status}`);
  }
  return response.json();
}

/**
 * Obtiene un entrenamiento por ID desde json-server.
 * Endpoint: GET http://localhost:3001/entrenamientos/:id
 */
export async function fetchWorkoutById(id) {
  const response = await fetch(`${BASE_URL}/entrenamientos/${id}`);
  if (!response.ok) {
    throw new Error(`Error al obtener el entrenamiento ${id}: ${response.status}`);
  }
  return response.json();
}
