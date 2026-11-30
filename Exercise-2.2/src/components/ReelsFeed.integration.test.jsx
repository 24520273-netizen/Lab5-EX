import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'
import * as FeedModule from './ReelsFeed.jsx'

const ReelsFeed = FeedModule.ReelsFeed ?? FeedModule.default

const reelId = '6b0d3e73725a3706ef54db73'
const secondId = '6b0d3e73725a3706ef54db74'

const backendReels = [
  {
    _id: reelId,
    title: 'Server Handcam Demo',
    videoUrl: '/videos/reel-01.mp4',
    fps: 60,
    verticalRecoilDeg: 12.5,
    playerTag: 'Himass',
    description: 'Synthetic backend reel',
    endorsements: 7,
    synthetic: true,
  },
  {
    _id: secondId,
    title: 'Server Movement Demo',
    videoUrl: '/videos/reel-02.mp4',
    fps: 60,
    verticalRecoilDeg: 8.4,
    playerTag: 'TanVuu',
    description: 'Synthetic backend reel',
    endorsements: 3,
    synthetic: true,
  },
]

const fetchMock = vi.fn()
const observers = []

class MockIntersectionObserver {
  constructor(callback, options) {
    this.callback = callback
    this.options = options
    this.observe = vi.fn()
    this.disconnect = vi.fn()
    this.unobserve = vi.fn()

    observers.push(this)
  }
}

function jsonResponse(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  }
}

async function renderBackendFeed() {
  const view = render(<ReelsFeed />)

  const title = await screen.findByText(
    'Server Handcam Demo'
  )

  const card = title.closest('article')

  expect(card).not.toBeNull()

  return {
    ...view,
    card,
    button: within(card).getByRole('button', {
      name: /endorse/i,
    }),
  }
}

function patchCalls() {
  return fetchMock.mock.calls.filter(
    ([, options]) => options?.method === 'PATCH'
  )
}

beforeEach(() => {
  fetchMock.mockReset()
  observers.length = 0

  fetchMock.mockImplementation(async (url, options) => {
    if (
      url === '/api/v2/reels' &&
      (!options?.method || options.method === 'GET')
    ) {
      return jsonResponse(backendReels)
    }

    if (
      url === `/api/v2/reels/${reelId}/endorse` &&
      options?.method === 'PATCH'
    ) {
      return jsonResponse({
        ...backendReels[0],
        endorsements: 8,
      })
    }

    throw new Error(`Unexpected request: ${url}`)
  })

  vi.stubGlobal('fetch', fetchMock)
  vi.stubGlobal(
    'IntersectionObserver',
    MockIntersectionObserver
  )

  vi.spyOn(
    HTMLMediaElement.prototype,
    'play'
  ).mockResolvedValue(undefined)

  vi.spyOn(
    HTMLMediaElement.prototype,
    'pause'
  ).mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Sprint 2 server integration', () => {
  it('loads reels from the backend instead of static demo IDs', async () => {
    render(<ReelsFeed />)

    await screen.findByText('Server Handcam Demo')
    await screen.findByText('Server Movement Demo')

    expect(
      fetchMock.mock.calls.some(
        ([url]) => url === '/api/v2/reels'
      )
    ).toBe(true)
  })

  it('sends PATCH using the real MongoDB ObjectId', async () => {
    const { button } = await renderBackendFeed()

    fireEvent.click(button)

    await waitFor(() => {
      expect(patchCalls()).toHaveLength(1)
    })

    expect(patchCalls()[0][0]).toBe(
      `/api/v2/reels/${reelId}/endorse`
    )
  })

  it('uses the server-confirmed count without changing other reels', async () => {
    const { card, button } = await renderBackendFeed()

    fetchMock.mockResolvedValueOnce(
      jsonResponse({
        ...backendReels[0],
        endorsements: 42,
      })
    )

    fireEvent.click(button)

    await within(card).findByText(
      /^42\s+endorsements?$/i
    )

    const otherCard = screen
      .getByText('Server Movement Demo')
      .closest('article')

    expect(
      within(otherCard).getByText(
        /^3\s+endorsements?$/i
      )
    ).toBeTruthy()
  })

  it('preserves the counter on failure and permits retry', async () => {
    const { card, button } = await renderBackendFeed()

    fetchMock.mockResolvedValueOnce(
      jsonResponse({
        error: 'Internal server error',
      }, 500)
    )

    fireEvent.click(button)

    await within(card).findByRole('alert')

    expect(
      within(card).getByText(
        /^7\s+endorsements?$/i
      )
    ).toBeTruthy()

    await waitFor(() => {
      expect(button.disabled).toBe(false)
    })

    fireEvent.click(button)

    await within(card).findByText(
      /^8\s+endorsements?$/i
    )

    expect(patchCalls()).toHaveLength(2)
  })

  it('preserves video identity and observers after endorsement', async () => {
    const { card, button } = await renderBackendFeed()

    const video = card.querySelector('video')
    const observerCount = observers.length

    expect(video).not.toBeNull()
    expect(observerCount).toBeGreaterThan(0)

    fireEvent.click(button)

    await within(card).findByText(
      /^8\s+endorsements?$/i
    )

    expect(card.querySelector('video')).toBe(video)
    expect(video.isConnected).toBe(true)
    expect(observers).toHaveLength(observerCount)
  })

  it('aborts pending reel loading when the feed unmounts', async () => {
    fetchMock.mockImplementationOnce(
      () => new Promise(() => {})
    )

    const { unmount } = render(<ReelsFeed />)

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalled()
    })

    const options = fetchMock.mock.calls[0][1]

    expect(options?.signal).toBeDefined()
    expect(options.signal.aborted).toBe(false)

    unmount()

    expect(options.signal.aborted).toBe(true)
  })

  it('serializes endorsement requests for the same reel', async () => {
    const { card, button } = await renderBackendFeed()

    let resolvePatch

    fetchMock.mockImplementationOnce(
      () => new Promise(resolve => {
        resolvePatch = resolve
      })
    )

    fireEvent.click(button)
    fireEvent.click(button)

    expect(patchCalls()).toHaveLength(1)
    expect(button.disabled).toBe(true)

    await act(async () => {
      resolvePatch(jsonResponse({
        ...backendReels[0],
        endorsements: 8,
      }))
    })

    await within(card).findByText(
      /^8\s+endorsements?$/i
    )

    expect(button.disabled).toBe(false)
  })
})
