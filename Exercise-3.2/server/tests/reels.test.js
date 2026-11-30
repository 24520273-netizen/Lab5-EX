import mongoose from 'mongoose'
import request from 'supertest'
import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'
import { app } from '../app.js'
import { EvidenceReel } from '../models/EvidenceReel.js'

const id = new mongoose.Types.ObjectId().toString()

const validReel = {
  title: 'Synthetic Reel',
  videoUrl: '/videos/reel-01.mp4',
  fps: 60,
  verticalRecoilDeg: 12.5,
}

afterEach(() => {
  vi.restoreAllMocks()
})

describe('EvidenceReel schema contract', () => {
  it('uses numeric endorsements with default zero and minimum zero', () => {
    const field = EvidenceReel.schema.path('endorsements')
    const reel = new EvidenceReel(validReel)

    expect(field?.instance).toBe('Number')
    expect(field.options.min).toBe(0)
    expect(reel.endorsements).toBe(0)
    expect(EvidenceReel.schema.path('likes')).toBeUndefined()
  })

  it('validates required fields and rejects negative endorsements', () => {
    const negative = new EvidenceReel({
      ...validReel,
      endorsements: -1,
    }).validateSync()

    expect(negative?.errors).toHaveProperty('endorsements')

    const missing = new EvidenceReel({}).validateSync()

    expect(missing?.errors).toHaveProperty('title')
    expect(missing?.errors).toHaveProperty('videoUrl')
    expect(missing?.errors).toHaveProperty('verticalRecoilDeg')

    expect(
      EvidenceReel.schema.path('fps')?.options.required
    ).toBe(true)
  })

  it('enables timestamps and declares the required compound index', () => {
    expect(EvidenceReel.schema.options.timestamps).toBe(true)

    const indexes = EvidenceReel.schema.indexes()

    expect(indexes).toEqual(
      expect.arrayContaining([
        [
          { createdAt: -1, endorsements: -1 },
          expect.any(Object),
        ],
      ])
    )
  })
})

describe('Reels REST API contract', () => {
  it('returns API health', async () => {
    const response = await request(app).get('/api/health')

    expect(response.status).toBe(200)
    expect(response.body.status).toBe('ok')
  })

  it('returns reels through the supporting GET endpoint', async () => {
    const reel = {
      ...validReel,
      _id: id,
      endorsements: 0,
    }

    vi.spyOn(EvidenceReel, 'find').mockReturnValue({
      sort: vi.fn().mockResolvedValue([reel]),
    })

    const response = await request(app).get('/api/v2/reels')

    expect(response.status).toBe(200)
    expect(response.body).toEqual([reel])
  })

  it('atomically increments by one and returns the updated reel', async () => {
    const updated = {
      ...validReel,
      _id: id,
      endorsements: 1,
    }

    const update = vi.spyOn(
      EvidenceReel,
      'findByIdAndUpdate'
    ).mockResolvedValue(updated)

    const response = await request(app)
      .patch(`/api/v2/reels/${id}/endorse`)
      .send({ increment: -100 })

    expect(response.status).toBe(200)
    expect(response.body).toEqual(updated)

    expect(update).toHaveBeenCalledExactlyOnceWith(
      id,
      { $inc: { endorsements: 1 } },
      { new: true, runValidators: true }
    )
  })

  it('returns 404 when the reel does not exist', async () => {
    vi.spyOn(
      EvidenceReel,
      'findByIdAndUpdate'
    ).mockResolvedValue(null)

    const response = await request(app)
      .patch(`/api/v2/reels/${id}/endorse`)

    expect(response.status).toBe(404)
    expect(response.body.error).toBe('Reel not found')
  })

  it('returns 400 for invalid ObjectIds before querying MongoDB', async () => {
    const update = vi.spyOn(
      EvidenceReel,
      'findByIdAndUpdate'
    ).mockResolvedValue(null)

    const response = await request(app)
      .patch('/api/v2/reels/invalid-id/endorse')

    expect(response.status).toBe(400)
    expect(update).not.toHaveBeenCalled()
  })

  it('handles rejected database promises without exposing internal details', async () => {
    vi.spyOn(
      EvidenceReel,
      'findByIdAndUpdate'
    ).mockRejectedValue(
      new Error('Private database connection detail')
    )

    const response = await request(app)
      .patch(`/api/v2/reels/${id}/endorse`)

    expect(response.status).toBe(500)

    expect(response.body).toEqual({
      error: 'Internal server error',
    })

    expect(response.text).not.toContain(
      'Private database connection detail'
    )
  })
})
