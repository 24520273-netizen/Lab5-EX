import userEvent from '@testing-library/user-event'
import { StrictMode } from 'react'
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'
import {waitFor,
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react'
import { ReelCard } from './ReelCard'
import { reels } from '../data/reels'
import App from '../App'
import { AppProvider } from '../context/AppProvider'
import { initialState } from '../context/appReducer'

let observers
let play
let pause

class MockIntersectionObserver {
  constructor(callback, options) {
    this.callback = callback
    this.options = options
    this.observe = vi.fn()
    this.unobserve = vi.fn()
    this.disconnect = vi.fn()

    observers.push(this)
  }

  emit(ratio, isIntersecting = ratio > 0) {
    const target = this.observe.mock.calls[0][0]

    this.callback([
      {
        target,
        intersectionRatio: ratio,
        isIntersecting,
      },
    ], this)
  }
}

function createCard(reel = reels[0]) {
  return (
    <section className="reels-feed">
      <ReelCard reel={reel} />
    </section>
  )
}

function renderCard() {
  return render(createCard())
}

beforeEach(() => {
  observers = []

  vi.stubGlobal(
    'IntersectionObserver',
    MockIntersectionObserver
  )

  play = vi.spyOn(
    HTMLMediaElement.prototype,
    'play'
  ).mockResolvedValue(undefined)

  pause = vi.spyOn(
    HTMLMediaElement.prototype,
    'pause'
  ).mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

async function emit(observer, ratio, isIntersecting) {
  await act(async () => {
    observer.emit(ratio, isIntersecting)
  })
}

describe('Reel playback lifecycle contract', () => {
  it('creates an observer with the feed root and threshold 0.75', () => {
    const { container } = renderCard()

    expect(observers).toHaveLength(1)

    const observer = observers[0]

    expect(observer.options.threshold).toBe(0.75)

    expect(observer.options.root).toBe(
      container.querySelector('.reels-feed')
    )

    expect(observer.observe).toHaveBeenCalledWith(
      container.querySelector('.reel-card')
    )
  })

  it('plays when visibility reaches 75 percent', async () => {
    renderCard()

    expect(observers).toHaveLength(1)

    await emit(observers[0], 0.75, true)

    expect(play).toHaveBeenCalledTimes(1)
  })

  it('pauses below 75 percent even when intersecting', async () => {
    renderCard()

    expect(observers).toHaveLength(1)

    const observer = observers[0]

    await emit(observer, 1, true)

    play.mockClear()
    pause.mockClear()

    await emit(observer, 0.74, true)

    expect(pause).toHaveBeenCalled()
    expect(play).not.toHaveBeenCalled()
  })

  it('pauses when the reel becomes offscreen', async () => {
    renderCard()

    expect(observers).toHaveLength(1)

    const observer = observers[0]

    await emit(observer, 1, true)

    pause.mockClear()

    await emit(observer, 0, false)

    expect(pause).toHaveBeenCalled()
  })

  it('handles rejected autoplay without an unhandled rejection', async () => {
    play.mockRejectedValueOnce(
      new DOMException(
        'Autoplay blocked',
        'NotAllowedError'
      )
    )

    renderCard()

    expect(observers).toHaveLength(1)

    await emit(observers[0], 1, true)

    expect(play).toHaveBeenCalledTimes(1)
  })

  it('disconnects the observer and pauses video on unmount', async () => {
    const { unmount } = renderCard()

    expect(observers).toHaveLength(1)

    const observer = observers[0]

    await emit(observer, 1, true)

    pause.mockClear()

    unmount()

    expect(observer.disconnect).toHaveBeenCalledTimes(1)
    expect(pause).toHaveBeenCalled()
  })

  it('preserves the observer during unrelated rerenders', () => {
    const { rerender } = renderCard()

    expect(observers).toHaveLength(1)

    const observer = observers[0]

    rerender(createCard({
      ...reels[0],
      description: 'Updated synthetic description',
    }))

    expect(observers).toHaveLength(1)
    expect(observer.disconnect).not.toHaveBeenCalled()
  })

  it('cleans up every observer under StrictMode', () => {
    const { unmount } = render(
      <StrictMode>
        {createCard()}
      </StrictMode>
    )

    expect(observers).toHaveLength(2)

    expect(
      observers[0].disconnect
    ).toHaveBeenCalledTimes(1)

    expect(
      observers[1].disconnect
    ).not.toHaveBeenCalled()

    unmount()

    for (const observer of observers) {
      expect(
        observer.disconnect
      ).toHaveBeenCalledTimes(1)
    }
  })

  it('prevents stale playback after rapid scrolling', async () => {
    let resolvePlayback

    play.mockImplementationOnce(
      () => new Promise(resolve => {
        resolvePlayback = resolve
      })
    )

    renderCard()

    expect(observers).toHaveLength(1)

    const observer = observers[0]

    act(() => {
      observer.emit(1, true)
    })

    expect(play).toHaveBeenCalledTimes(1)

    pause.mockClear()

    await emit(observer, 0, false)

    expect(pause).toHaveBeenCalled()

    pause.mockClear()

    await act(async () => {
      resolvePlayback()
    })

    expect(pause).toHaveBeenCalled()
    expect(play).toHaveBeenCalledTimes(1)
  })

  it('cleans up reel playback when leaving the Reels tab', async () => {
    render(
      <AppProvider initialAppState={{
        ...initialState,
        activeTab: 'reels',
      }}>
        <App />
      </AppProvider>
    )

    await waitFor(() => {
      expect(observers).toHaveLength(reels.length)
    })

    await emit(observers[0], 1, true)

    pause.mockClear()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Evidence',
      })
    )

    expect(
      screen.queryByRole('region', {
        name: 'Vertical reels feed',
      })
    ).not.toBeInTheDocument()

    for (const observer of observers) {
      expect(
        observer.disconnect
      ).toHaveBeenCalledTimes(1)
    }

    expect(pause).toHaveBeenCalled()
  })
})

describe('Accessible reel controls', () => {
  it('uses a semantic button and reflects native media events', () => {
    const { container } = renderCard()
    const video = container.querySelector('video')

    let paused = true

    Object.defineProperty(video, 'paused', {
      configurable: true,
      get: () => paused,
    })

    const button = screen.getByRole('button', {
      name: 'Toggle reel playback',
    })

    expect(button.tagName).toBe('BUTTON')
    expect(button).toHaveAttribute('aria-pressed', 'false')

    paused = false
    fireEvent.play(video)

    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveTextContent('Pause')

    paused = true
    fireEvent.pause(video)

    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).toHaveTextContent('Play')
  })

  it('preserves manual pause while the reel remains visible', async () => {
    const { container } = renderCard()
    const video = container.querySelector('video')

    let paused = true

    Object.defineProperty(video, 'paused', {
      configurable: true,
      get: () => paused,
    })

    play.mockImplementation(function () {
      paused = false
      fireEvent.play(this)
      return Promise.resolve()
    })

    pause.mockImplementation(function () {
      paused = true
      fireEvent.pause(this)
    })

    const observer = observers[0]

    await emit(observer, 1, true)

    const button = screen.getByRole('button', {
      name: 'Toggle reel playback',
    })

    expect(button).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(button)

    expect(button).toHaveAttribute('aria-pressed', 'false')

    play.mockClear()

    await emit(observer, 0.9, true)

    expect(play).not.toHaveBeenCalled()

    await emit(observer, 0, false)
    await emit(observer, 1, true)

    expect(play).toHaveBeenCalledTimes(1)
  })

  it('allows keyboard playback retry after autoplay rejection', async () => {
    play.mockRejectedValueOnce(
      new DOMException('Autoplay blocked', 'NotAllowedError')
    )

    const user = userEvent.setup()

    renderCard()

    await emit(observers[0], 1, true)

    const button = screen.getByRole('button', {
      name: 'Toggle reel playback',
    })

    expect(button).toHaveAttribute('aria-pressed', 'false')

    button.focus()

    expect(button).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(play).toHaveBeenCalledTimes(2)
  })

  it('cancels pending playback when the user presses pause', async () => {
    let resolvePlayback

    play.mockImplementationOnce(
      () => new Promise(resolve => {
        resolvePlayback = resolve
      })
    )

    renderCard()

    act(() => {
      observers[0].emit(1, true)
    })

    const button = screen.getByRole('button', {
      name: 'Toggle reel playback',
    })

    fireEvent.click(button)

    expect(pause).toHaveBeenCalled()

    pause.mockClear()

    await act(async () => {
      resolvePlayback()
    })

    expect(pause).toHaveBeenCalled()
    expect(button).toHaveAttribute('aria-pressed', 'false')
  })

  it('toggles the ticker and hides duplicate text from assistive technology', () => {
    const { container } = renderCard()

    const button = screen.getByRole('button', {
      name: 'Toggle telemetry animation',
    })

    const ticker = container.querySelector('.reel-ticker')
    const duplicate = container.querySelector('.ticker-duplicate')

    expect(duplicate).toHaveAttribute('aria-hidden', 'true')
    expect(ticker).toHaveAttribute('data-paused', 'false')
    expect(button).toHaveAttribute('aria-pressed', 'false')

    fireEvent.click(button)

    expect(ticker).toHaveAttribute('data-paused', 'true')
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveTextContent('Resume ticker')

    fireEvent.click(button)

    expect(ticker).toHaveAttribute('data-paused', 'false')
    expect(button).toHaveAttribute('aria-pressed', 'false')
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
