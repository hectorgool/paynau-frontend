import { render, screen } from '@testing-library/react'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from '@/utils/theme'
import Header from '../Header'

// Mock the apiClient
jest.mock('@/services/apiClient', () => ({
  isAuthenticated: jest.fn(() => false),
}))

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      {component}
    </ThemeProvider>
  )
}

describe('Header Component', () => {
  it('renders the PayNau logo', () => {
    renderWithTheme(<Header />)
    expect(screen.getByText('PayNau')).toBeInTheDocument()
  })

  it('renders navigation menu items', () => {
    renderWithTheme(<Header />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Products')).toBeInTheDocument()
    expect(screen.getByText('Orders')).toBeInTheDocument()
  })

  it('shows login button when not authenticated', () => {
    renderWithTheme(<Header />)
    expect(screen.getByText('Login')).toBeInTheDocument()
  })

  it('has correct navigation links', () => {
    renderWithTheme(<Header />)
    
    const dashboardLink = screen.getByRole('link', { name: /dashboard/i })
    const productsLink = screen.getByRole('link', { name: /products/i })
    const ordersLink = screen.getByRole('link', { name: /orders/i })
    
    expect(dashboardLink).toHaveAttribute('href', '/dashboard')
    expect(productsLink).toHaveAttribute('href', '/products')
    expect(ordersLink).toHaveAttribute('href', '/orders')
  })
})
