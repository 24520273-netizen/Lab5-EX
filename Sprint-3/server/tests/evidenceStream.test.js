import { EventEmitter } from 'node:events'
import { describe, expect, it, vi } from 'vitest'
import { createEvidenceStream } from '../evidenceStream.js'

function fixture() {
  const streams = []

  const watch = vi.fn(() => {
    const stream = new EventEmitter()

    stream.close = vi.fn().mockResolvedValue(undefined)

    streams.push(stream)

    return stream
  })

  const trigger = vi.fn().mockResolvedValue(undefined)

  const controller = createEvidenceStream({
    EvidenceModel: { watch },
    pusher: { trigger },
    retryDelayMs: 10,
    maxRetries: 2,
  })

  return { controller, streams, watch, trigger }
}

function change(operationType) {
  return {
    _id: { token: 'demo-token' },
    operationType,
    fullDocument: {
      _id: 'demo-reel-001',
      title: 'Synthetic evidence reel',
      playerTag: 'Himass',
      fps: 60,
      verticalRecoilDeg: 1.5,
      endorsements: 10,
      synthetic: true,
      privateField: 'not-public',
    },
  }
}

describe('Supplementary evidence Change Stream', () => {
  it('monitors inserts and updates with updateLookup', async () => {
    const { controller, watch } = fixture()

    try {
      await controller.start()

      expect(watch).toHaveBeenCalledWith(
        [{
          $match: {
            operationType: {
              $in: ['insert', 'update'],
            },
          },
        }],
        expect.objectContaining({
          fullDocument: 'updateLookup',
        })
      )
    } finally {
      await controller.stop()
    }
  })

  it('broadcasts scoped and allowlisted evidence events', async () => {
    const { controller, streams, trigger } = fixture()

    try {
      await controller.start()

      streams[0].emit('change', change('insert'))
      streams[0].emit('change', change('update'))
      streams[0].emit('change', change('delete'))

      await vi.waitFor(() => {
        expect(trigger).toHaveBeenCalledTimes(2)
      })

      for (const [channel, event, payload] of trigger.mock.calls) {
        expect(channel).toBe('evidence-reels')
        expect(event).toBe('evidence-updated')
        expect(payload.document._id).toBe('demo-reel-001')
        expect(payload.document.endorsements).toBe(10)
        expect(payload.document).not.toHaveProperty('privateField')
      }

      expect(
        trigger.mock.calls.map(call => call[2].operationType)
      ).toEqual(['insert', 'update'])
    } finally {
      await controller.stop()
    }
  })

  it('recovers without leaking the previous stream', async () => {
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

    expect(streams[1].close).toHaveBeenCalledTimes(1)
  })
})
