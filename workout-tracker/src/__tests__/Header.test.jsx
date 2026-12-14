import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../components/Header.jsx';

describe('Header', () => {
  test('1. renderiza el titulo WorkoutTracker', () => {
    render(<Header onHome={() => {}} />);
    expect(screen.getByText('WorkoutTracker')).toBeInTheDocument();
  });

  test('2. renderiza el boton de Inicio', () => {
    render(<Header onHome={() => {}} />);
    expect(screen.getByTestId('nav-home')).toBeInTheDocument();
  });

  test('3. el boton Inicio tiene el texto correcto', () => {
    render(<Header onHome={() => {}} />);
    expect(screen.getByTestId('nav-home')).toHaveTextContent('Inicio');
  });

  test('4. llama a onHome al hacer click en el boton Inicio', () => {
    const onHome = jest.fn();
    render(<Header onHome={onHome} />);
    fireEvent.click(screen.getByTestId('nav-home'));
    expect(onHome).toHaveBeenCalledTimes(1);
  });

  test('5. llama a onHome al hacer click en el logo', () => {
    const onHome = jest.fn();
    render(<Header onHome={onHome} />);
    fireEvent.click(screen.getByText('WorkoutTracker'));
    expect(onHome).toHaveBeenCalledTimes(1);
  });

  test('6. el header tiene el data-testid correcto', () => {
    render(<Header onHome={() => {}} />);
    expect(screen.getByTestId('app-header')).toBeInTheDocument();
  });

  test('7. el icono del logo esta presente en el DOM', () => {
    render(<Header onHome={() => {}} />);
    expect(screen.getByText('💪')).toBeInTheDocument();
  });

  test('8. el header es un elemento <header> semantico', () => {
    render(<Header onHome={() => {}} />);
    const header = screen.getByTestId('app-header');
    expect(header.tagName.toLowerCase()).toBe('header');
  });
});
