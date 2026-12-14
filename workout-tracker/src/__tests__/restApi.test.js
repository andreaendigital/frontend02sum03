import { server } from '../mocks/server.js';
import { http, HttpResponse } from 'msw';
import { fetchWorkouts, fetchWorkoutById } from '../services/restApi.js';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('restApi - fetchWorkouts', () => {
  test('1. retorna un array de entrenamientos', async () => {
    const data = await fetchWorkouts();
    expect(Array.isArray(data)).toBe(true);
  });

  test('2. retorna 6 entrenamientos', async () => {
    const data = await fetchWorkouts();
    expect(data).toHaveLength(6);
  });

  test('3. cada entrenamiento tiene las propiedades requeridas', async () => {
    const data = await fetchWorkouts();
    data.forEach((w) => {
      expect(w).toHaveProperty('id');
      expect(w).toHaveProperty('title');
      expect(w).toHaveProperty('duration');
      expect(w).toHaveProperty('category');
      expect(w).toHaveProperty('level');
    });
  });

  test('4. el primer entrenamiento es Cardio Intenso', async () => {
    const data = await fetchWorkouts();
    expect(data[0].title).toBe('Cardio Intenso');
  });

  test('5. lanza error cuando la API responde con 500', async () => {
    server.use(
      http.get('http://localhost:3001/entrenamientos', () =>
        new HttpResponse(null, { status: 500 })
      )
    );
    await expect(fetchWorkouts()).rejects.toThrow();
  });

  test('6. lanza error cuando la API responde con 404', async () => {
    server.use(
      http.get('http://localhost:3001/entrenamientos', () =>
        new HttpResponse(null, { status: 404 })
      )
    );
    await expect(fetchWorkouts()).rejects.toThrow('404');
  });

  test('7. el mensaje de error incluye el codigo de estado', async () => {
    server.use(
      http.get('http://localhost:3001/entrenamientos', () =>
        new HttpResponse(null, { status: 503 })
      )
    );
    await expect(fetchWorkouts()).rejects.toThrow('503');
  });
});

describe('restApi - fetchWorkoutById', () => {
  test('8. retorna un entrenamiento por ID', async () => {
    const data = await fetchWorkoutById(1);
    expect(data.id).toBe(1);
    expect(data.title).toBe('Cardio Intenso');
  });

  test('9. retorna el entrenamiento con id 2', async () => {
    const data = await fetchWorkoutById(2);
    expect(data.title).toBe('Fuerza Total');
  });

  test('10. lanza error cuando el ID no existe', async () => {
    await expect(fetchWorkoutById(999)).rejects.toThrow();
  });
});
