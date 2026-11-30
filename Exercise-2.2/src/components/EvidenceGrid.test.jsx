import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppProvider } from '../context/AppProvider'
import { initialState } from '../context/appReducer'
import { evidenceClips } from '../data/evidenceClips'
import { EvidenceGrid } from './EvidenceGrid'
import App from '../App'

function renderGrid(overrides = {}) {
  return render(
    <AppProvider initialAppState={{
      ...initialState,
      evidenceList: evidenceClips,
      ...overrides,
    }}>
      <EvidenceGrid />
    </AppProvider>
  )
}

function getCards() {
  return within(screen.getByRole('region', {
    name: 'Evidence Clips',
  })).getAllByRole('article')
}

describe('EvidenceGrid component', () => {
  it('displays six cards on the first page', () => {
    renderGrid()

    expect(getCards()).toHaveLength(6)
    expect(screen.getByText('Page 1 of 4')).toBeInTheDocument()
    expect(screen.getByText('20 evidence items')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled()
  })

  it('navigates forward and backward', async () => {
    const user = userEvent.setup()
    renderGrid()

    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(screen.getByText('Page 2 of 4')).toBeInTheDocument()
    expect(getCards()).toHaveLength(6)
    expect(screen.getByRole('heading', {
      name: 'Synthetic Evidence 7',
      exact: true,
    })).toBeInTheDocument()

    expect(screen.queryByRole('heading', {
      name: 'Synthetic Evidence 1',
      exact: true,
    })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Previous' }))

    expect(screen.getByText('Page 1 of 4')).toBeInTheDocument()
  })

  it('disables Next on the partial last page', async () => {
    const user = userEvent.setup()
    renderGrid({ currentPage: 3 })

    await user.click(screen.getByRole('button', { name: 'Next' }))

    expect(screen.getByText('Page 4 of 4')).toBeInTheDocument()
    expect(getCards()).toHaveLength(2)
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled()
  })

  it.each(['Himass', 'TanVuu'])(
    'filters evidence for %s',
    async tag => {
      const user = userEvent.setup()
      renderGrid()

      const filter = screen.getByRole('button', { name: tag })

      await user.click(filter)

      expect(filter).toHaveAttribute('aria-pressed', 'true')
      expect(screen.getByText('10 evidence items')).toBeInTheDocument()
      expect(screen.getByText('Page 1 of 2')).toBeInTheDocument()
      expect(getCards()).toHaveLength(6)

      for (const card of getCards()) {
        expect(within(card).getByText(tag)).toBeInTheDocument()
      }

      await user.click(screen.getByRole('button', { name: 'All' }))

      expect(screen.getByText('20 evidence items')).toBeInTheDocument()
      expect(screen.getByText('Page 1 of 4')).toBeInTheDocument()
    }
  )

  it('resets pagination when filtering from the last page', async () => {
    const user = userEvent.setup()
    renderGrid({ currentPage: 4 })

    await user.click(screen.getByRole('button', { name: 'Himass' }))

    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument()
    expect(getCards()).toHaveLength(6)
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()
  })

  it('handles an empty evidence list', () => {
    renderGrid({ evidenceList: [] })

    expect(screen.getByText('No evidence items found.')).toBeInTheDocument()
    expect(screen.getByText('Page 1 of 1')).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled()
  })

  it('produces no console errors or key warnings', async () => {
    const user = userEvent.setup()
    const errorSpy = vi.spyOn(console, 'error')
    const warnSpy = vi.spyOn(console, 'warn')

    try {
      renderGrid()

      await user.click(screen.getByRole('button', { name: 'Next' }))
      await user.click(screen.getByRole('button', { name: 'TanVuu' }))

      expect(errorSpy).not.toHaveBeenCalled()
      expect(warnSpy).not.toHaveBeenCalled()
    } finally {
      errorSpy.mockRestore()
      warnSpy.mockRestore()
    }
  })

  it('preserves theme and ThemeToggle identity', async () => {
    const user = userEvent.setup()

    render(
      <AppProvider initialAppState={{
        ...initialState,
        evidenceList: evidenceClips,
      }}>
        <App />
      </AppProvider>
    )

    const toggle = screen.getByRole('button', { name: 'Toggle theme' })

    await user.click(toggle)

    expect(document.documentElement.dataset.theme).toBe('light')

    await user.click(screen.getByRole('button', { name: 'Evidence' }))

    await user.click(screen.getByRole('button', { name: 'Next' }))
    await user.click(screen.getByRole('button', { name: 'Himass' }))

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(screen.getByRole('button', { name: 'Toggle theme' })).toBe(toggle)
  })
})
