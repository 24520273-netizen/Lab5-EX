import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { AppProvider } from './context/AppProvider'
import {
  useAppState,
  useAppDispatch,
} from './context/useAppContext'

afterEach(() => {
  delete document.documentElement.dataset.theme
})

function renderApplication() {
  return render(
    <AppProvider>
      <App />
    </AppProvider>
  )
}

function DispatchOnlyProbe({ onRender }) {
  const dispatch = useAppDispatch()
  onRender()

  return (
    <button
      type="button"
      onClick={() => dispatch({
        type: 'SET_ACTIVE_TAB',
        payload: 'evidence',
      })}
    >
      Update probe tab
    </button>
  )
}

function StateProbe({ onRender }) {
  const { activeTab } = useAppState()
  onRender()

  return <output aria-label="Probe tab">{activeTab}</output>
}

describe('Demonstration UI', () => {
  it('toggles theme in both directions', async () => {
    const user = userEvent.setup()
    renderApplication()

    const toggle = screen.getByRole('button', {
      name: 'Toggle theme',
    })

    const theme = screen.getByRole('status', {
      name: 'Current theme',
    })

    expect(theme).toHaveTextContent('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')

    await user.click(toggle)

    expect(theme).toHaveTextContent('light')
    expect(document.documentElement.dataset.theme).toBe('light')

    await user.click(toggle)

    expect(theme).toHaveTextContent('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('switches active tabs without resetting theme', async () => {
    const user = userEvent.setup()
    renderApplication()

    await user.click(
      screen.getByRole('button', { name: 'Toggle theme' })
    )

    const evidence = screen.getByRole('button', {
      name: 'Evidence',
    })

    await user.click(evidence)

    expect(evidence).toHaveAttribute('aria-pressed', 'true')

    expect(
      screen.getByRole('status', { name: 'Active tab' })
    ).toHaveTextContent('evidence')

    expect(document.documentElement.dataset.theme).toBe('light')

    await user.click(
      screen.getByRole('button', { name: 'Telemetry' })
    )

    expect(
      screen.getByRole('status', { name: 'Active tab' })
    ).toHaveTextContent('telemetry')

    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('provides accessible controls and landmarks', () => {
    renderApplication()

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()

    const navigation = screen.getByRole('navigation', {
      name: 'Archive sections',
    })

    expect(
      within(navigation).getAllByRole('button')
    ).toHaveLength(3)

    expect(
      screen.getByRole('button', { name: 'Toggle theme' })
    ).toBeInTheDocument()
  })

  it('produces no console errors or warnings', async () => {
    const user = userEvent.setup()
    const errorSpy = vi.spyOn(console, 'error')
    const warnSpy = vi.spyOn(console, 'warn')

    try {
      renderApplication()

      await user.click(
        screen.getByRole('button', { name: 'Toggle theme' })
      )

      await user.click(
        screen.getByRole('button', { name: 'Evidence' })
      )

      expect(errorSpy).not.toHaveBeenCalled()
      expect(warnSpy).not.toHaveBeenCalled()
    } finally {
      errorSpy.mockRestore()
      warnSpy.mockRestore()
    }
  })

  it('preserves DOM identity across state updates', async () => {
    const user = userEvent.setup()
    renderApplication()

    const toggle = screen.getByRole('button', {
      name: 'Toggle theme',
    })

    const main = screen.getByRole('main')

    await user.click(toggle)

    await user.click(
      screen.getByRole('button', { name: 'Evidence' })
    )

    expect(
      screen.getByRole('button', { name: 'Toggle theme' })
    ).toBe(toggle)

    expect(screen.getByRole('main')).toBe(main)
  })
})

describe('Dispatch-only render isolation', () => {
  it('updates state consumers without re-rendering dispatch-only consumers', async () => {
    const user = userEvent.setup()
    const dispatchRender = vi.fn()
    const stateRender = vi.fn()

    render(
      <AppProvider>
        <DispatchOnlyProbe onRender={dispatchRender} />
        <StateProbe onRender={stateRender} />
      </AppProvider>
    )

    const initialDispatchRenders = dispatchRender.mock.calls.length
    const initialStateRenders = stateRender.mock.calls.length

    expect(initialDispatchRenders).toBeGreaterThan(0)
    expect(initialStateRenders).toBeGreaterThan(0)

    await user.click(
      screen.getByRole('button', { name: 'Update probe tab' })
    )

    expect(
      screen.getByRole('status', { name: 'Probe tab' })
    ).toHaveTextContent('evidence')

    expect(dispatchRender).toHaveBeenCalledTimes(
      initialDispatchRenders
    )

    expect(stateRender.mock.calls.length).toBeGreaterThan(
      initialStateRenders
    )
  })
})
