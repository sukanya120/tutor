import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from '../theme/theme'
import LandingPage from './LandingPage'

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return { ...actual, useNavigate: () => mockNavigate }
})

function renderLandingPage() {
  return render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>
        <LandingPage />
      </ThemeProvider>
    </MemoryRouter>,
  )
}

describe('LandingPage', () => {
  it('renders the Tutor.in brand name in the hero', () => {
    renderLandingPage()
    // Multiple instances across hero + header
    expect(screen.getAllByText(/tutor\.in/i).length).toBeGreaterThan(0)
  })

  it('renders the Get Started CTA button', () => {
    renderLandingPage()
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument()
  })

  it('renders all three feature cards', () => {
    renderLandingPage()
    expect(screen.getByText(/Structured Assignments/i)).toBeInTheDocument()
    expect(screen.getByText(/Class & Subject Focus/i)).toBeInTheDocument()
    expect(screen.getByText(/Track Your Progress/i)).toBeInTheDocument()
  })

  it('navigates to sign-in when Get Started is clicked', async () => {
    renderLandingPage()
    await userEvent.click(screen.getByRole('button', { name: /get started/i }))
    expect(mockNavigate).toHaveBeenCalledWith('/sign-in')
  })

  it('renders the footer', () => {
    renderLandingPage()
    expect(screen.getByText(/About Us/i)).toBeInTheDocument()
  })
})
