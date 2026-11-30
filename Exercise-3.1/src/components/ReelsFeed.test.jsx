import {vi, afterEach, beforeEach,  describe, expect, it } from 'vitest'
import {render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { AppProvider } from '../context/AppProvider'
import { initialState } from '../context/appReducer'
import { evidenceClips } from '../data/evidenceClips'
import { reels } from '../data/reels'
import { ReelsFeed } from './ReelsFeed'

function renderApplication() {
  return render(
    <AppProvider initialAppState={{
      ...initialState,
      activeTab: 'evidence',
      evidenceList: evidenceClips,
    }}>
      <App />
    </AppProvider>
  )
}

describe('Vertical reels layout', () => {
  it('renders every reel in dataset order', async () => {
    render(<ReelsFeed />)

    const feed = screen.getByRole('region', {
      name: 'Vertical reels feed',
    })

    const cards = await within(feed).findAllByRole('article')

    expect(cards).toHaveLength(reels.length)

    cards.forEach((card, index) => {
      expect(card).toHaveAccessibleName(reels[index].title)

      const video = card.querySelector('video')

      expect(video).toHaveAttribute(
        'src',
        reels[index].videoUrl
      )

      expect(video.muted).toBe(true)
      expect(video).toHaveAttribute('playsinline')
    })
  })

  it('switches between reels and evidence', async () => {
    const user = userEvent.setup()

    renderApplication()

    await user.click(
      screen.getByRole('button', { name: 'Reels' })
    )

    expect(
      screen.getByRole('region', {
        name: 'Vertical reels feed',
      })
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', {
        name: 'Evidence Dashboard',
      })
    ).not.toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Evidence' })
    )

    expect(
      screen.queryByRole('region', {
        name: 'Vertical reels feed',
      })
    ).not.toBeInTheDocument()

    expect(
      screen.getByText('20 evidence items')
    ).toBeInTheDocument()
  })

  it('preserves filter, pagination and theme across tabs', async () => {
    const user = userEvent.setup()

    renderApplication()

    await user.click(
      screen.getByRole('button', { name: 'Himass' })
    )

    await user.click(
      screen.getByRole('button', { name: 'Next' })
    )

    await user.click(
      screen.getByRole('button', { name: 'Toggle theme' })
    )

    expect(
      screen.getByText('Page 2 of 2')
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: 'Reels' })
    )

    await user.click(
      screen.getByRole('button', { name: 'Evidence' })
    )

    expect(
      screen.getByText('Page 2 of 2')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: 'Himass' })
    ).toHaveAttribute('aria-pressed', 'true')

    expect(
      document.documentElement.dataset.theme
    ).toBe('light')
  })
})

const backendReelFixtures = reels.map((reel, index) => ({
  ...reel,
  _id: (index + 1).toString(16).padStart(24, '0'),
}))

function mockBackendReels() {
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    if (url !== '/api/v2/reels') {
      throw new Error(`Unexpected API request: ${url}`)
    }

    return {
      ok: true,
      status: 200,
      json: async () => backendReelFixtures,
    }
  }))
}

beforeEach(() => {
  mockBackendReels()
})

afterEach(() => {
  vi.unstubAllGlobals()
})
