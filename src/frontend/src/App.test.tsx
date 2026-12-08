import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche l\'en-tête et le canal par défaut', () => {
  render(<App />);
  expect(screen.getByText('TILT')).toBeInTheDocument();
  expect(screen.getByText('CANAUX')).toBeInTheDocument();
});
