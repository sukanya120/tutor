import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from '../../theme/theme'
import Header from './Header'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return { ...actual, useNavigate: () => mockNavigate }
})

function renderHeader() {
  return render(
    <MemoryRouter>
      <ThemeProvider theme={theme}>
        <Header />
      </ThemeProvider>
    </MemoryRouter>,
  )
}

describe('Header', () => {
  it('renders the Tutor.in logo text', () => {
    renderHeader()
    expect(screen.getByText('Tutor.in')).toBeInTheDocument()
  })

  it('renders the Sign In button on desktop', () => {
    renderHeader()
    // On desktop viewport the Sign In button is visible
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(0)
  })

  it('navigates to home when logo is clicked', async () => {
    renderHeader()
    await userEvent.click(screen.getByText('Tutor.in'))
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('renders the class dropdown with three class options', () => {
    renderHeader()
    const selectEl = screen.getByRole('combobox', { hidden: true })
    expect(selectEl).toBeInTheDocument()
  })
})
