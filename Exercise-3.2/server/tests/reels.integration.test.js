import mongoose from 'mongoose'
import request from 'supertest'
import { randomUUID } from 'node:crypto'
import {
  afterAll,
  beforeAll,
  describe,
  expect,
  it,
} from 'vitest'
import { app } from '../app.js'
import {
  connectDatabase,
  disconnectDatabase,
} from '../config/database.js'
import { EvidenceReel } from '../models/EvidenceReel.js'

const runId = randomUUID()
const createdIds = []

async function createTestReel(overrides = {}) {
  const reel = new EvidenceReel({
    title: `Integration Test ${runId}`,
    videoUrl: '/videos/reel-01.mp4',
    fps: 60,
    verticalRecoilDeg: 12.5,
    synthetic: true,
    ...overrides,
  })

  createdIds.push(reel._id)

  return await reel.save()
}

beforeAll(async () => {
  if (!process.env.MONGODB_TEST_URI) {
    process.loadEnvFile('.env')
  }

  const uri = process.env.MONGODB_TEST_URI

  if (!uri) {
    throw new Error('MONGODB_TEST_URI is required')
  }

  const parsed = new URL(uri)

  if (
    parsed.protocol !== 'mongodb:' ||
    parsed.hostname !== 'localhost' ||
    parsed.port !== '27018' ||
    parsed.pathname !== '/lab5_ex22_test'
  ) {
    throw new Error('Unsafe integration test database configuration')
  }

  await connectDatabase(uri, 'lab5_ex22_test')

  if (mongoose.connection.name !== 'lab5_ex22_test') {
    throw new Error('Unexpected connected database')
  }

  await EvidenceReel.init()
}, 15000)

afterAll(async () => {
  try {
    if (
      mongoose.connection.readyState === 1 &&
      mongoose.connection.name === 'lab5_ex22_test' &&
      createdIds.length > 0
    ) {
      await EvidenceReel.deleteMany({
        _id: { $in: createdIds },
      })
    }
  } finally {
    await disconnectDatabase()
  }
}, 15000)

describe('Real MongoDB integration', () => {
  it('persists numeric endorsements, timestamps and compound index', async () => {
    const reel = await createTestReel({
      title: '  Synthetic Integration Reel  ',
    })

    const persisted = await EvidenceReel
      .findById(reel._id)
      .lean()

    expect(persisted.title).toBe('Synthetic Integration Reel')
    expect(persisted.endorsements).toBe(0)
    expect(typeof persisted.endorsements).toBe('number')
    expect(persisted.createdAt).toBeInstanceOf(Date)
    expect(persisted.updatedAt).toBeInstanceOf(Date)

    const indexes = await EvidenceReel.collection.indexes()

    expect(
      indexes.some(index =>
        index.key.createdAt === -1 &&
        index.key.endorsements === -1
      )
    ).toBe(true)
  })

  it('lists persisted reels and atomically increments by one', async () => {
    const reel = await createTestReel({
      endorsements: 5,
    })

    const listing = await request(app)
      .get('/api/v2/reels')

    expect(listing.status).toBe(200)

    expect(listing.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          _id: reel.id,
          endorsements: 5,
        }),
      ])
    )

    const response = await request(app)
      .patch(`/api/v2/reels/${reel.id}/endorse`)
      .send({ increment: -100 })

    expect(response.status).toBe(200)
    expect(response.body._id).toBe(reel.id)
    expect(response.body.endorsements).toBe(6)

    const persisted = await EvidenceReel.findById(reel._id)

    expect(persisted.endorsements).toBe(6)
  })

  it('handles invalid and nonexistent MongoDB IDs', async () => {
    const invalid = await request(app)
      .patch('/api/v2/reels/invalid-id/endorse')

    expect(invalid.status).toBe(400)

    const missingId = new mongoose.Types.ObjectId()

    const missing = await request(app)
      .patch(`/api/v2/reels/${missingId}/endorse`)

    expect(missing.status).toBe(404)
    expect(missing.body.error).toBe('Reel not found')
  })

  it('rejects negative endorsements during document validation', async () => {
    await expect(
      createTestReel({ endorsements: -1 })
    ).rejects.toThrow(/endorsements/)
  })

  it('preserves every increment across 50 concurrent PATCH requests', async () => {
    const reel = await createTestReel({
      endorsements: 0,
    })

    const initial = reel.endorsements
    const requestCount = 50

    const responses = await Promise.all(
      Array.from(
        { length: requestCount },
        () => request(app)
          .patch(`/api/v2/reels/${reel.id}/endorse`)
      )
    )

    const successful = responses.filter(
      response => response.status === 200
    )

    const persisted = await EvidenceReel.findById(reel._id)

    console.log('========== ATOMIC CONCURRENCY RESULT ==========')
    console.log(`Database: ${mongoose.connection.name}`)
    console.log(`Initial endorsements: ${initial}`)
    console.log(`Concurrent requests: ${requestCount}`)
    console.log(`Successful requests: ${successful.length}`)
    console.log(`Final endorsements: ${persisted.endorsements}`)
    console.log(
      `Lost updates: ${initial + successful.length - persisted.endorsements}`
    )

    expect(successful).toHaveLength(requestCount)

    expect(persisted.endorsements).toBe(
      initial + successful.length
    )

    const returnedCounters = successful
      .map(response => response.body.endorsements)
      .sort((a, b) => a - b)

    expect(returnedCounters).toEqual(
      Array.from(
        { length: requestCount },
        (_, index) => initial + index + 1
      )
    )
  }, 20000)
})
