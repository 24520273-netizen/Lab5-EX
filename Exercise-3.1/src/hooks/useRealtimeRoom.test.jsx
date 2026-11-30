import { StrictMode } from 'react'
import {
  act,
  cleanup,
  renderHook,
} from '@testing-library/react'
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'
import { useRealtimeRoom } from './useRealtimeRoom.js'

const mocks = vi.hoisted(() => ({
  clients: [],
  dispatch: vi.fn(),
}))

vi.mock('pusher-js', () => ({
  default: class MockPusher {
    constructor(key, options) {
      this.key = key
      this.options = options
      this.active = true
      this.handlers = new Map()

      this.channel = {
        bind: vi.fn((event, handler) => {
          this.handlers.set(event, handler)
        }),
        unbind_all: vi.fn(() => {
          this.handlers.clear()
        }),
      }

      this.subscribe = vi.fn(() => this.channel)
      this.unsubscribe = vi.fn()

      this.disconnect = vi.fn(() => {
        this.active = false
      })

      this.connection = {
        state: 'connected',
        bind: vi.fn(),
        unbind: vi.fn(),
      }

      mocks.clients.push(this)
    }
  },
}))

function emit(client, message) {
  act(() => {
    client.handlers.get('chat-message')?.(message)
  })
}

function message(index = 1, roomId = 'telemetry') {
  return {
    _id: `message-${index}`,
    roomId,
    text: `Synthetic message ${index}`,
    senderName: 'Demo User',
    createdAt: '2026-01-01T00:00:00.000Z',
  }
}

function activeClients() {
  return mocks.clients.filter(client => client.active)
}

function useTestRoom(roomId) {
  useRealtimeRoom(roomId, mocks.dispatch)
}

beforeEach(() => {
  mocks.clients.length = 0
  mocks.dispatch.mockReset()

  vi.stubEnv('VITE_PUSHER_KEY', 'public-test-key')
  vi.stubEnv('VITE_PUSHER_CLUSTER', 'ap1')
})

afterEach(() => {
  cleanup()
  vi.unstubAllEnvs()
})

describe('Realtime room lifecycle contract', () => {
  it('creates a client and subscribes to the correct room', () => {
    renderHook(() => useTestRoom('telemetry'))

    expect(mocks.clients).toHaveLength(1)

    const client = mocks.clients[0]

    expect(client.key).toBe('public-test-key')
    expect(client.options.cluster).toBe('ap1')

    expect(client.subscribe).toHaveBeenCalledExactlyOnceWith(
      'room-telemetry'
    )

    expect(client.channel.bind).toHaveBeenCalledWith(
      'chat-message',
      expect.any(Function)
    )
  })

  it('dispatches APPEND_MESSAGE for incoming events', () => {
    renderHook(() => useTestRoom('telemetry'))

    expect(mocks.clients).toHaveLength(1)

    const payload = message()

    emit(mocks.clients[0], payload)

    expect(mocks.dispatch).toHaveBeenCalledExactlyOnceWith({
      type: 'APPEND_MESSAGE',
      payload,
    })
  })

  it('keeps one connection across 20 messages and rerenders', () => {
    const { rerender } = renderHook(
      ({ roomId }) => useTestRoom(roomId),
      {
        initialProps: {
          roomId: 'telemetry',
          messageCount: 0,
        },
      }
    )

    expect(mocks.clients).toHaveLength(1)

    const client = mocks.clients[0]

    for (let index = 1; index <= 20; index += 1) {
      emit(client, message(index))

      rerender({
        roomId: 'telemetry',
        messageCount: index,
      })
    }

    expect(mocks.dispatch).toHaveBeenCalledTimes(20)
    expect(mocks.clients).toHaveLength(1)
    expect(activeClients()).toHaveLength(1)
    expect(client.disconnect).not.toHaveBeenCalled()
    expect(client.subscribe).toHaveBeenCalledTimes(1)
    expect(client.channel.bind).toHaveBeenCalledTimes(1)
  })

  it('does not reconnect on unrelated state updates', () => {
    const { rerender } = renderHook(
      ({ roomId }) => useTestRoom(roomId),
      {
        initialProps: {
          roomId: 'telemetry',
          theme: 'dark',
        },
      }
    )

    expect(mocks.clients).toHaveLength(1)

    rerender({
      roomId: 'telemetry',
      theme: 'light',
    })

    expect(mocks.clients).toHaveLength(1)
    expect(activeClients()).toHaveLength(1)
  })

  it('cleans up the old room before subscribing to a new room', () => {
    const { rerender } = renderHook(
      ({ roomId }) => useTestRoom(roomId),
      {
        initialProps: {
          roomId: 'telemetry',
        },
      }
    )

    expect(mocks.clients).toHaveLength(1)

    const previous = mocks.clients[0]

    rerender({
      roomId: 'general',
    })

    expect(previous.channel.unbind_all).toHaveBeenCalledTimes(1)

    expect(previous.unsubscribe).toHaveBeenCalledWith(
      'room-telemetry'
    )

    expect(previous.disconnect).toHaveBeenCalledTimes(1)

    expect(mocks.clients).toHaveLength(2)
    expect(activeClients()).toHaveLength(1)

    const current = activeClients()[0]

    expect(current.subscribe).toHaveBeenCalledWith(
      'room-general'
    )

    emit(previous, message(1, 'telemetry'))

    expect(mocks.dispatch).not.toHaveBeenCalled()

    emit(current, message(2, 'general'))

    expect(mocks.dispatch).toHaveBeenCalledTimes(1)
  })

  it('unbinds, unsubscribes and disconnects on unmount', () => {
    const { unmount } = renderHook(
      () => useTestRoom('telemetry')
    )

    expect(mocks.clients).toHaveLength(1)

    const client = mocks.clients[0]

    unmount()

    expect(client.channel.unbind_all).toHaveBeenCalledTimes(1)

    expect(client.unsubscribe).toHaveBeenCalledWith(
      'room-telemetry'
    )

    expect(client.disconnect).toHaveBeenCalledTimes(1)
    expect(activeClients()).toHaveLength(0)
  })

  it('does not leak active connections under StrictMode', () => {
    const { unmount } = renderHook(
      () => useTestRoom('telemetry'),
      {
        wrapper: StrictMode,
      }
    )

    expect(mocks.clients.length).toBeGreaterThanOrEqual(2)
    expect(activeClients()).toHaveLength(1)

    unmount()

    expect(activeClients()).toHaveLength(0)

    for (const client of mocks.clients) {
      expect(client.channel.unbind_all).toHaveBeenCalledTimes(1)
      expect(client.unsubscribe).toHaveBeenCalledTimes(1)
      expect(client.disconnect).toHaveBeenCalledTimes(1)
    }
  })
})
