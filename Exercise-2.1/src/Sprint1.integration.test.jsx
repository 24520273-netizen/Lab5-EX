import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { AppProvider } from './context/AppProvider'
import { initialState } from './context/appReducer'
import {
  useAppState,
  useAppDispatch,
} from './context/useAppContext'
import { evidenceClips } from './data/evidenceClips'

const dashboardState = {
  ...initialState,
  activeTab: 'evidence',
  evidenceList: evidenceClips,
}

function renderDashboard(children = null) {
  return render(
    <AppProvider initialAppState={dashboardState}>
      <App />
      {children}
    </AppProvider>
  )
}

function DispatchProbe({ onRender }) {
  const dispatch = useAppDispatch()
  onRender(dispatch)

  return <span>Dispatch probe</span>
}

function StateProbe({ onRender }) {
  const state = useAppState()
  const dispatch = useAppDispatch()

  onRender(state, dispatch)

  return null
}

describe('Sprint 1 integrated dashboard', () => {
  it('integrates branding and the evidence archive', () => {
    renderDashboard()

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: '#JusticeForHimassTanVuu',
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Evidence Dashboard',
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText('20 evidence items')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Page 1 of 4')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: 'Previous' })
    ).toBeDisabled()
  })

  it('preserves theme and DOM identity during page shifts', async () => {
    const user = userEvent.setup()

    renderDashboard()

    const toggle = screen.getByRole('button', {
      name: 'Toggle theme',
    })

    const main = screen.getByRole('main')

    await user.click(toggle)

    expect(
      document.documentElement.dataset.theme
    ).toBe('light')

    await user.click(
      screen.getByRole('button', { name: 'Next' })
    )

    expect(
      screen.getByText('Page 2 of 4')
    ).toBeInTheDocument()

    expect(
      document.documentElement.dataset.theme
    ).toBe('light')

    await user.click(
      screen.getByRole('button', { name: 'Previous' })
    )

    expect(
      screen.getByText('Page 1 of 4')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: 'Toggle theme' })
    ).toBe(toggle)

    expect(screen.getByRole('main')).toBe(main)

    expect(
      document.documentElement.dataset.theme
    ).toBe('light')
  })

  it('resets pagination when switching player filters', async () => {
    const user = userEvent.setup()

    renderDashboard()

    await user.click(
      screen.getByRole('button', { name: 'Next' })
    )

    await user.click(
      screen.getByRole('button', { name: 'Next' })
    )

    expect(
      screen.getByText('Page 3 of 4')
    ).toBeInTheDocument()

    for (const tag of ['Himass', 'TanVuu']) {
      const filter = screen.getByRole('button', {
        name: tag,
      })

      await user.click(filter)

      expect(filter).toHaveAttribute('aria-pressed', 'true')

      expect(
        screen.getByText('10 evidence items')
      ).toBeInTheDocument()

      expect(
        screen.getByText('Page 1 of 2')
      ).toBeInTheDocument()
    }

    await user.click(
      screen.getByRole('button', { name: 'All' })
    )

    expect(
      screen.getByText('20 evidence items')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Page 1 of 4')
    ).toBeInTheDocument()
  })

  it('preserves dispatch identity and isolates dispatch consumers', async () => {
    const user = userEvent.setup()
    const dispatchSpy = vi.fn()
    const stateSpy = vi.fn()

    renderDashboard(
      <>
        <DispatchProbe onRender={dispatchSpy} />
        <StateProbe onRender={stateSpy} />
      </>
    )

    const initialDispatch = dispatchSpy.mock.calls[0][0]
    const initialRenderCount = dispatchSpy.mock.calls.length

    const probe = screen.getByText('Dispatch probe')

    await user.click(
      screen.getByRole('button', { name: 'Next' })
    )

    await user.click(
      screen.getByRole('button', { name: 'Previous' })
    )

    expect(dispatchSpy).toHaveBeenCalledTimes(
      initialRenderCount
    )

    expect(stateSpy.mock.calls.length).toBeGreaterThan(1)

    for (const [, dispatch] of stateSpy.mock.calls) {
      expect(dispatch).toBe(initialDispatch)
    }

    expect(
      screen.getByText('Dispatch probe')
    ).toBe(probe)
  })
})
