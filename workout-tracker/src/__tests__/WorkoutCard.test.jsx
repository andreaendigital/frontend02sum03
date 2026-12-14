import { render, screen, fireEvent } from '@testing-library/react';
import WorkoutCard from '../components/WorkoutCard.jsx';

const mockWorkout = {
  id: 1,
  title: 'Cardio Intenso',
  duration: 45,
  category: 'cardio',
  level: 'intermedio',
};

const mockWorkoutFuerza = {
  id: 2,
  title: 'Fuerza Total',
  duration: 60,
  category: 'fuerza',
  level: 'avanzado',
};

const mockWorkoutFlexibilidad = {
  id: 3,
  title: 'Yoga y Flexibilidad',
  duration: 30,
  category: 'flexibilidad',
  level: 'principiante',
};

describe('WorkoutCard', () => {
  test('1. renderiza el titulo del entrenamiento', () => {
    render(<WorkoutCard workout={mockWorkout} onSelect={() => {}} />);
    expect(screen.getByText('Cardio Intenso')).toBeInTheDocument();
  });

  test('2. muestra la duracion en minutos', () => {
    render(<WorkoutCard workout={mockWorkout} onSelect={() => {}} />);
    expect(screen.getByTestId('card-duration')).toHaveTextContent('45 min');
  });

  test('3. muestra la categoria correcta', () => {
    render(<WorkoutCard workout={mockWorkout} onSelect={() => {}} />);
    expect(screen.getByTestId('card-category')).toHaveTextContent('cardio');
  });

  test('4. muestra el nivel del entrenamiento', () => {
    render(<WorkoutCard workout={mockWorkout} onSelect={() => {}} />);
    expect(screen.getByTestId('card-level')).toHaveTextContent('intermedio');
  });

  test('5. llama a onSelect al hacer click en la tarjeta', () => {
    const onSelect = jest.fn();
    render(<WorkoutCard workout={mockWorkout} onSelect={onSelect} />);
    fireEvent.click(screen.getByTestId('workout-card-1'));
    expect(onSelect).toHaveBeenCalledWith(mockWorkout);
  });

  test('6. llama a onSelect al presionar Enter sobre la tarjeta', () => {
    const onSelect = jest.fn();
    render(<WorkoutCard workout={mockWorkout} onSelect={onSelect} />);
    fireEvent.keyDown(screen.getByTestId('workout-card-1'), { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledWith(mockWorkout);
  });

  test('7. muestra el icono de fuerza para categoria fuerza', () => {
    render(<WorkoutCard workout={mockWorkoutFuerza} onSelect={() => {}} />);
    expect(screen.getByText('🏋️')).toBeInTheDocument();
  });

  test('8. muestra el icono de flexibilidad para categoria flexibilidad', () => {
    render(<WorkoutCard workout={mockWorkoutFlexibilidad} onSelect={() => {}} />);
    expect(screen.getByText('🧘')).toBeInTheDocument();
  });

  test('9. tiene el aria-label correcto para accesibilidad', () => {
    render(<WorkoutCard workout={mockWorkout} onSelect={() => {}} />);
    expect(screen.getByLabelText('Ver detalles de Cardio Intenso')).toBeInTheDocument();
  });

  test('10. el nivel avanzado aplica clase level-red', () => {
    render(<WorkoutCard workout={mockWorkoutFuerza} onSelect={() => {}} />);
    expect(screen.getByTestId('card-level')).toHaveClass('level-red');
  });

  test('11. el nivel principiante aplica clase level-green', () => {
    render(<WorkoutCard workout={mockWorkoutFlexibilidad} onSelect={() => {}} />);
    expect(screen.getByTestId('card-level')).toHaveClass('level-green');
  });

  test('12. no llama onSelect al presionar una tecla distinta de Enter', () => {
    const onSelect = jest.fn();
    render(<WorkoutCard workout={mockWorkout} onSelect={onSelect} />);
    fireEvent.keyDown(screen.getByTestId('workout-card-1'), { key: 'Space' });
    expect(onSelect).not.toHaveBeenCalled();
  });
});
