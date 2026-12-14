import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { server } from '../mocks/server.js';
import { http, HttpResponse } from 'msw';
import WorkoutList from '../components/WorkoutList.jsx';

// Levanta el servidor MSW antes/después de los tests
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('WorkoutList', () => {
  test('1. muestra el spinner de carga inicialmente', () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    expect(screen.getByTestId('loading')).toBeInTheDocument();
  });

  test('2. muestra la lista de entrenamientos tras cargar', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => expect(screen.getByTestId('workout-list')).toBeInTheDocument());
    expect(screen.getByTestId('workouts-grid')).toBeInTheDocument();
  });

  test('3. renderiza 6 tarjetas de entrenamientos', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('workouts-grid'));
    const cards = screen.getAllByRole('button', { name: /ver detalles de/i });
    expect(cards).toHaveLength(6);
  });

  test('4. muestra el titulo de la seccion', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('workout-list'));
    expect(screen.getByText('Entrenamientos Disponibles')).toBeInTheDocument();
  });

  test('5. muestra la barra de filtros', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('filter-bar'));
    expect(screen.getByTestId('filter-bar')).toBeInTheDocument();
  });

  test('6. el filtro "todos" esta activo por defecto', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('filter-todos'));
    expect(screen.getByTestId('filter-todos')).toHaveClass('active');
  });

  test('7. filtrar por cardio muestra solo entrenamientos de cardio', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('filter-cardio'));
    fireEvent.click(screen.getByTestId('filter-cardio'));
    await waitFor(() => {
      const cards = screen.getAllByTestId(/^workout-card-/);
      expect(cards).toHaveLength(2);
    });
  });

  test('8. filtrar por fuerza muestra solo entrenamientos de fuerza', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('filter-fuerza'));
    fireEvent.click(screen.getByTestId('filter-fuerza'));
    await waitFor(() => {
      const cards = screen.getAllByTestId(/^workout-card-/);
      expect(cards).toHaveLength(2);
    });
  });

  test('9. muestra el contador de resultados', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('results-count'));
    expect(screen.getByTestId('results-count')).toHaveTextContent('6');
  });

  test('10. llama a onSelectWorkout al hacer click en una tarjeta', async () => {
    const onSelect = jest.fn();
    render(<WorkoutList onSelectWorkout={onSelect} />);
    await waitFor(() => screen.getByTestId('workout-card-1'));
    fireEvent.click(screen.getByTestId('workout-card-1'));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  test('11. muestra mensaje de error cuando la API falla', async () => {
    server.use(
      http.get('http://localhost:3001/entrenamientos', () =>
        new HttpResponse(null, { status: 500 })
      )
    );
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('error-message'));
    expect(screen.getByTestId('error-message')).toBeInTheDocument();
  });

  test('12. el filtro activo cambia al hacer click', async () => {
    render(<WorkoutList onSelectWorkout={() => {}} />);
    await waitFor(() => screen.getByTestId('filter-cardio'));
    fireEvent.click(screen.getByTestId('filter-cardio'));
    expect(screen.getByTestId('filter-cardio')).toHaveClass('active');
    expect(screen.getByTestId('filter-todos')).not.toHaveClass('active');
  });
});
