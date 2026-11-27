import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AppProvider } from '../context/AppProvider'
import { initialState } from '../context/appReducer'
import { useAppDispatch } from '../context/useAppContext'
import { evidenceClips } from '../data/evidenceClips'
import { EvidenceGrid } from './EvidenceGrid'

function DispatchOnlyProbe({ onRender }) {
  useAppDispatch()
  onRender()

  return <span>Dispatch-only consumer</span>
}

describe('Evidence accessibility and render isolation', () => {
  it('isolates dispatch-only consumers from pagination and filtering updates', async () => {
    const user = userEvent.setup()
    const renderSpy = vi.fn()

    render(
      <AppProvider initialAppState={{
        ...initialState,
        evidenceList: evidenceClips,
      }}>
        <DispatchOnlyProbe onRender={renderSpy} />
        <EvidenceGrid />
      </AppProvider>
    )

    const initialRenderCount = renderSpy.mock.calls.length

    expect(initialRenderCount).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', {
      name: 'Next',
    }))

    expect(screen.getByText('Page 2 of 4')).toBeInTheDocument()
    expect(renderSpy).toHaveBeenCalledTimes(initialRenderCount)

    await user.click(screen.getByRole('button', {
      name: 'Himass',
    }))

    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument()
    expect(screen.getByText('10 evidence items')).toBeInTheDocument()
    expect(renderSpy).toHaveBeenCalledTimes(initialRenderCount)
  })

  it('supports keyboard filtering and pagination', async () => {
    const user = userEvent.setup()

    render(
      <AppProvider initialAppState={{
        ...initialState,
        evidenceList: evidenceClips,
      }}>
        <EvidenceGrid />
      </AppProvider>
    )

    await user.tab()

    expect(screen.getByRole('button', {
      name: 'All',
    })).toHaveFocus()

    await user.tab()

    const himass = screen.getByRole('button', {
      name: 'Himass',
    })

    expect(himass).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(himass).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Page 1 of 2')).toBeInTheDocument()

    await user.tab()
    await user.tab()

    expect(screen.getByRole('button', {
      name: 'Next',
    })).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(screen.getByText('Page 2 of 2')).toBeInTheDocument()
  })
})
