import mongoose from 'mongoose'
import assert from 'node:assert/strict'
import { EvidenceReel } from '../models/EvidenceReel.js'
import { createEvidenceStream } from '../evidenceStream.js'

let controller
let createdId

const events = []

async function waitForEvent(operationType) {
  for (let i = 0; i < 100; i++) {
    const event = events.find(item =>
      item.payload.operationType === operationType &&
      item.payload.document._id === createdId
    )

    if (event) return event

    await new Promise(resolve => setTimeout(resolve, 100))
  }

  throw new Error(`Missing ${operationType} event`)
}

try {
  await mongoose.connect(process.env.MONGODB_TEST_URI)

  assert.equal(
    mongoose.connection.name,
    'lab5_ex22_test'
  )

  await EvidenceReel.init()

  const checkpoint = await mongoose.connection.db
    .command({ ping: 1 })

  controller = createEvidenceStream({
    EvidenceModel: EvidenceReel,
    startAtOperationTime: checkpoint.operationTime,
    pusher: {
      async trigger(channel, event, payload) {
        events.push({ channel, event, payload })
      },
    },
  })

  await controller.start()

  const reel = await EvidenceReel.create({
    title: `Sprint3 integration ${Date.now()}`,
    videoUrl: '/videos/reel-01.mp4',
    fps: 60,
    verticalRecoilDeg: 1.5,
    endorsements: 0,
    playerTag: 'Himass',
    synthetic: true,
  })

  createdId = reel._id.toString()

  const inserted = await waitForEvent('insert')

  assert.equal(inserted.channel, 'evidence-reels')
  assert.equal(inserted.event, 'evidence-updated')
  assert.equal(inserted.payload.document.endorsements, 0)

  await EvidenceReel.findByIdAndUpdate(
    createdId,
    { $inc: { endorsements: 1 } }
  )

  const updated = await waitForEvent('update')

  assert.equal(updated.channel, 'evidence-reels')
  assert.equal(updated.event, 'evidence-updated')
  assert.equal(updated.payload.document.endorsements, 1)

  console.table({
    realMongoDBInsert: true,
    realMongoDBUpdate: true,
    fullDocumentLookup: true,
    scopedChannel: true,
    atomicIncrement: true,
  })

  console.log('EVIDENCE STREAM DATABASE INTEGRATION: PASS')
} catch (error) {
  console.error('Integration failed:', error.message)
  process.exitCode = 1
} finally {
  await controller?.stop()

  if (createdId) {
    await EvidenceReel.deleteOne({ _id: createdId })
  }

  await mongoose.disconnect()
}
