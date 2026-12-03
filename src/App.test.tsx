import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the 10th anniversary brand movie banner', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: '10周年ブランドムービー 公開' })
  ).toBeInTheDocument();
  expect(screen.getByText('おかげさまで、10周年。')).toBeInTheDocument();
  expect(screen.getByText(/これまでの感謝と/)).toBeInTheDocument();
});
