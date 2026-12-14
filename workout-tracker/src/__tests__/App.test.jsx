import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { server } from '../mocks/server.js';
import App from '../App.jsx';

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('App (integración)', () => {
  test('1. renderiza el header con el titulo', () => {
    render(<App />);
    expect(screen.getByText('WorkoutTracker')).toBeInTheDocument();
  });

  test('2. muestra la lista de entrenamientos en la pantalla inicial', async () => {
    render(<App />);
    await waitFor(() => screen.getByTestId('workout-list'));
    expect(screen.getByTestId('workout-list')).toBeInTheDocument();
  });

  test('3. el footer esta presente', async () => {
    render(<App />);
    expect(screen.getByText(/WorkoutTracker/i, { selector: 'p' })).toBeInTheDocument();
  });

  test('4. navegar a detalle al hacer click en una tarjeta', async () => {
    render(<App />);
    await waitFor(() => screen.getByTestId('workout-card-1'));
    fireEvent.click(screen.getByTestId('workout-card-1'));
    await waitFor(() => screen.getByTestId('workout-detail'));
    expect(screen.getByTestId('workout-detail')).toBeInTheDocument();
  });

  test('5. el detalle muestra el nombre del entrenamiento seleccionado', async () => {
    render(<App />);
    await waitFor(() => screen.getByTestId('workout-card-1'));
    fireEvent.click(screen.getByTestId('workout-card-1'));
    await waitFor(() => screen.getByTestId('detail-title'));
    expect(screen.getByTestId('detail-title')).toHaveTextContent('Cardio Intenso');
  });

  test('6. volver desde el detalle regresa a la lista', async () => {
    render(<App />);
    await waitFor(() => screen.getByTestId('workout-card-1'));
    fireEvent.click(screen.getByTestId('workout-card-1'));
    await waitFor(() => screen.getByTestId('back-btn'));
    fireEvent.click(screen.getByTestId('back-btn'));
    await waitFor(() => screen.getByTestId('workout-list'));
    expect(screen.getByTestId('workout-list')).toBeInTheDocument();
  });

  test('7. el boton Inicio del header regresa a la lista desde el detalle', async () => {
    render(<App />);
    await waitFor(() => screen.getByTestId('workout-card-2'));
    fireEvent.click(screen.getByTestId('workout-card-2'));
    await waitFor(() => screen.getByTestId('workout-detail'));
    fireEvent.click(screen.getByTestId('nav-home'));
    await waitFor(() => screen.getByTestId('workout-list'));
    expect(screen.getByTestId('workout-list')).toBeInTheDocument();
  });

  test('8. el detalle de Fuerza Total muestra 380 calorias', async () => {
    render(<App />);
    await waitFor(() => screen.getByTestId('workout-card-2'));
    fireEvent.click(screen.getByTestId('workout-card-2'));
    await waitFor(() => screen.getByTestId('detail-calories'));
    expect(screen.getByTestId('detail-calories')).toHaveTextContent('380');
  });

  test('9. el root de la app tiene el data-testid correcto', () => {
    render(<App />);
    expect(screen.getByTestId('app-root')).toBeInTheDocument();
  });

  test('10. la lista no muestra el detalle al inicio', async () => {
    render(<App />);
    await waitFor(() => screen.getByTestId('workout-list'));
    expect(screen.queryByTestId('workout-detail')).not.toBeInTheDocument();
  });
});
