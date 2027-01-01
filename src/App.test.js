import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

test('shows the logo', () => {
  const { getByAltText } = render(<App />);
  expect(getByAltText('Electro Ultraways')).toBeInTheDocument();
});
