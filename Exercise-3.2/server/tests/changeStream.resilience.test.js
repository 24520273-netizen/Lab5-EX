import { EventEmitter } from 'node:events'
import {
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import {
  createMessageStream,
} from '../changeStream.js'

function fixture() {
  const streams = []

  const watch = vi.fn(() => {
    const stream = new EventEmitter()

    stream.close = vi.fn().mockResolvedValue(undefined)

    streams.push(stream)

    return stream
  })

  const trigger = vi.fn().mockResolvedValue(undefined)

  const controller = createMessageStream({
    MessageModel: { watch },
    pusher: { trigger },
    retryDelayMs: 10,
    maxRetries: 2,
  })

  return { controller, streams, watch, trigger }
}

function event() {
  return {
    _id: { token: 'resume-token-001' },
    operationType: 'insert',
    fullDocument: {
      _id: 'demo-message-001',
      roomId: 'general',
      text: 'Synthetic recovery test',
      senderName: 'Demo User',
      createdAt: new Date(),
    },
  }
}

describe('Change Stream resilience', () => {
  it('handles rejected Pusher broadcasts', async () => {
    const { controller, streams, trigger } = fixture()

    trigger.mockRejectedValueOnce(
      new Error('Broadcast rejected')
    )

    try {
      await controller.start()

      streams[0].emit('change', event())

      await vi.waitFor(() => {
        expect(trigger).toHaveBeenCalledTimes(1)
      })

      streams[0].emit('change', event())

      await vi.waitFor(() => {
        expect(trigger).toHaveBeenCalledTimes(2)
      })
    } finally {
      await controller.stop()
    }
  })

  it('closes the previous stream before recovery', async () => {
    const { controller, streams, watch } = fixture()

    try {
      await controller.start()

      streams[0].emit('error', new Error('Disconnected'))

      await vi.waitFor(() => {
        expect(watch).toHaveBeenCalledTimes(2)
      })

      expect(streams[0].close).toHaveBeenCalledTimes(1)
      expect(streams[0].listenerCount('change')).toBe(0)
      expect(streams[1].listenerCount('change')).toBe(1)
    } finally {
      await controller.stop()
    }
  })

  it('cancels reconnect when stopped', async () => {
    const { controller, streams, watch } = fixture()

    await controller.start()

    streams[0].emit('error', new Error('Disconnected'))

    await controller.stop()

    await new Promise(resolve => setTimeout(resolve, 50))

    expect(watch).toHaveBeenCalledTimes(1)
    expect(streams[0].close).toHaveBeenCalledTimes(1)
  })

  it('does not reconnect indefinitely', async () => {
    const { controller, streams, watch } = fixture()

    try {
      await controller.start()

      for (let index = 0; index < 2; index++) {
        streams[index].emit(
          'error',
          new Error('Disconnected')
        )

        await vi.waitFor(() => {
          expect(watch).toHaveBeenCalledTimes(index + 2)
        })
      }

      streams[2].emit('error', new Error('Disconnected'))

      await new Promise(resolve => setTimeout(resolve, 80))

      expect(watch).toHaveBeenCalledTimes(3)
    } finally {
      await controller.stop()
    }
  })
})
