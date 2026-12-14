import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { server } from '../mocks/server.js';
import { http, HttpResponse } from 'msw';
import WorkoutDetail from '../components/WorkoutDetail.jsx';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const mockWorkout = {
  id: 1,
  title: 'Cardio Intenso',
  duration: 45,
  category: 'cardio',
  level: 'intermedio',
};

describe('WorkoutDetail', () => {
  test('1. muestra el spinner de carga mientras obtiene los detalles', () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    expect(screen.getByTestId('detail-loading')).toBeInTheDocument();
  });

  test('2. muestra el titulo del entrenamiento tras cargar', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('detail-title'));
    expect(screen.getByTestId('detail-title')).toHaveTextContent('Cardio Intenso');
  });

  test('3. muestra las calorias del entrenamiento', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('detail-calories'));
    expect(screen.getByTestId('detail-calories')).toHaveTextContent('450');
  });

  test('4. muestra la duracion del entrenamiento', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('detail-duration'));
    expect(screen.getByTestId('detail-duration')).toHaveTextContent('45');
  });

  test('5. muestra el instructor del entrenamiento', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('detail-instructor'));
    expect(screen.getByTestId('detail-instructor')).toHaveTextContent('Carlos Rodriguez');
  });

  test('6. muestra la lista de ejercicios', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('exercises-section'));
    expect(screen.getByTestId('exercises-section')).toBeInTheDocument();
  });

  test('7. muestra 4 ejercicios para Cardio Intenso', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('exercise-0'));
    const exercises = screen.getAllByTestId(/^exercise-\d/);
    expect(exercises).toHaveLength(4);
  });

  test('8. muestra la seccion de equipamiento', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('equipment-section'));
    expect(screen.getByTestId('equipment-section')).toBeInTheDocument();
  });

  test('9. muestra la seccion de musculos trabajados', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('muscles-section'));
    expect(screen.getByTestId('muscles-section')).toBeInTheDocument();
  });

  test('10. el boton volver esta presente', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('back-btn'));
    expect(screen.getByTestId('back-btn')).toBeInTheDocument();
  });

  test('11. llama a onBack al hacer click en volver', async () => {
    const onBack = jest.fn();
    render(<WorkoutDetail workout={mockWorkout} onBack={onBack} />);
    await waitFor(() => screen.getByTestId('back-btn'));
    fireEvent.click(screen.getByTestId('back-btn'));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  test('12. muestra error cuando la API de detalles falla', async () => {
    server.use(
      http.get('http://localhost:3001/detalles', () =>
        new HttpResponse(null, { status: 500 })
      )
    );
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('detail-error'));
    expect(screen.getByTestId('detail-error')).toBeInTheDocument();
  });

  test('13. muestra la categoria del workout en el encabezado', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('detail-category'));
    expect(screen.getByTestId('detail-category')).toHaveTextContent('cardio');
  });

  test('14. muestra el nivel del workout en las estadisticas', async () => {
    render(<WorkoutDetail workout={mockWorkout} onBack={() => {}} />);
    await waitFor(() => screen.getByTestId('detail-level'));
    expect(screen.getByTestId('detail-level')).toHaveTextContent('intermedio');
  });
});
