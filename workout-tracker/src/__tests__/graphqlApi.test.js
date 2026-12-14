import { server } from '../mocks/server.js';
import { http, HttpResponse } from 'msw';
import { fetchWorkoutDetail, fetchAllWorkoutDetails } from '../services/graphqlApi.js';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('graphqlApi - fetchWorkoutDetail', () => {
  test('1. retorna el detalle del entrenamiento con id 1', async () => {
    const data = await fetchWorkoutDetail(1);
    expect(data.id).toBe(1);
    expect(data.title).toBe('Cardio Intenso');
  });

  test('2. el detalle incluye la propiedad calories', async () => {
    const data = await fetchWorkoutDetail(1);
    expect(data).toHaveProperty('calories');
    expect(data.calories).toBe(450);
  });

  test('3. el detalle incluye un array de ejercicios', async () => {
    const data = await fetchWorkoutDetail(1);
    expect(Array.isArray(data.exercises)).toBe(true);
    expect(data.exercises.length).toBeGreaterThan(0);
  });

  test('4. cada ejercicio tiene name, sets y duration', async () => {
    const data = await fetchWorkoutDetail(1);
    data.exercises.forEach((ex) => {
      expect(ex).toHaveProperty('name');
      expect(ex).toHaveProperty('sets');
      expect(ex).toHaveProperty('duration');
    });
  });

  test('5. retorna el detalle del entrenamiento con id 2', async () => {
    const data = await fetchWorkoutDetail(2);
    expect(data.title).toBe('Fuerza Total');
    expect(data.calories).toBe(380);
  });

  test('6. el instructor es un string no vacio', async () => {
    const data = await fetchWorkoutDetail(1);
    expect(typeof data.instructor).toBe('string');
    expect(data.instructor.length).toBeGreaterThan(0);
  });

  test('7. lanza error cuando el workoutId no existe', async () => {
    server.use(
      http.get('http://localhost:3001/detalles', () =>
        HttpResponse.json([])
      )
    );
    await expect(fetchWorkoutDetail(999)).rejects.toThrow();
  });

  test('8. lanza error cuando la API responde con 500', async () => {
    server.use(
      http.get('http://localhost:3001/detalles', () =>
        new HttpResponse(null, { status: 500 })
      )
    );
    await expect(fetchWorkoutDetail(1)).rejects.toThrow();
  });
});

describe('graphqlApi - fetchAllWorkoutDetails', () => {
  test('9. retorna todos los detalles', async () => {
    const data = await fetchAllWorkoutDetails();
    expect(Array.isArray(data)).toBe(true);
    expect(data).toHaveLength(6);
  });

  test('10. cada detalle tiene id, title y calories', async () => {
    const data = await fetchAllWorkoutDetails();
    data.forEach((d) => {
      expect(d).toHaveProperty('id');
      expect(d).toHaveProperty('title');
      expect(d).toHaveProperty('calories');
    });
  });
});
