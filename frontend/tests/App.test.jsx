import { render, screen } from '@testing-library/react'
import App from '../src/App'

test('renders CrediCompany header', () => {
  render(<App />)
  const headerElement = screen.getByText(/CrediCompany/i)
  expect(headerElement).toBeInTheDocument()
})