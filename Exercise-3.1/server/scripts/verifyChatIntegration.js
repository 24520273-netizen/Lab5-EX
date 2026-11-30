import mongoose from 'mongoose'
import assert from 'node:assert/strict'
import request from 'supertest'
import express from 'express'

import { Message } from '../models/Message.js'

import {
  createChatRouter,
} from '../routes/chat.js'

import {
  createVerifyFirebaseToken,
} from '../middleware/verifyFirebaseToken.js'

import {
  createMessageStream,
} from '../changeStream.js'

let controller
let createdId

const events = []

try {
  await mongoose.connect(process.env.MONGODB_TEST_URI)

  assert.equal(
    mongoose.connection.name,
    'lab5_ex22_test'
  )

  await Message.init()

  const checkpoint = await mongoose.connection.db
    .command({ ping: 1 })

  controller = createMessageStream({
    MessageModel: Message,
    startAtOperationTime: checkpoint.operationTime,
    pusher: {
      async trigger(channel, name, payload) {
        events.push({ channel, name, payload })
      },
    },
  })

  await controller.start()

  const verifyToken = createVerifyFirebaseToken({
    verifyIdToken: async token => {
      if (token !== 'synthetic-valid-token') {
        throw new Error('Invalid token')
      }

      return {
        uid: 'verified-integration-user',
        name: 'Integration Demo',
      }
    },
  })

  const app = express()

  app.use(express.json())

  app.use('/api/chat', createChatRouter({
    MessageModel: Message,
    verifyToken,
  }))

  await request(app)
    .post('/api/chat')
    .send({
      roomId: 'telemetry',
      text: 'Unauthorized message',
    })
    .expect(401)

  console.log('Missing token: PASS')

  await request(app)
    .post('/api/chat')
    .set('Authorization', 'Bearer invalid-token')
    .send({
      roomId: 'telemetry',
      text: 'Invalid token message',
    })
    .expect(401)

  console.log('Invalid token: PASS')

  const response = await request(app)
    .post('/api/chat')
    .set('Authorization', 'Bearer synthetic-valid-token')
    .send({
      roomId: 'telemetry',
      text: 'Real database integration test',
      senderUid: 'forged-admin',
      role: 'admin',
    })
    .expect(201)

  createdId = response.body._id

  const stored = await Message.findById(createdId)

  assert.ok(stored)
  assert.equal(stored.senderUid, 'verified-integration-user')
  assert.equal(stored.senderName, 'Integration Demo')
  assert.equal(stored.role, 'member')
  assert.equal(stored.roomId, 'telemetry')
  assert.equal(stored.text, 'Real database integration test')
  assert.ok(stored.createdAt)
  assert.ok(stored.updatedAt)

  console.log('Real MongoDB persistence: PASS')
  console.log('Sender identity protection: PASS')
  console.log('Role escalation protection: PASS')
  console.log('Message timestamps: PASS')

  let received

  for (let attempt = 0; attempt < 100; attempt++) {
    received = events.find(
      item => item.payload._id === createdId
    )

    if (received) break

    await new Promise(resolve => setTimeout(resolve, 100))
  }

  assert.ok(received, 'Change Stream event not received')
  assert.equal(received.channel, 'room-telemetry')
  assert.equal(received.name, 'chat-message')
  assert.equal(received.payload._id, createdId)
  assert.equal(received.payload.text, stored.text)

  assert.equal(
    events.filter(item => item.payload._id === createdId).length,
    1
  )

  console.log('Real Message.watch() insert event: PASS')
  console.log('Correct channel and stable message ID: PASS')
  console.log('BACKEND DATABASE INTEGRATION: PASS')
} catch (error) {
  console.error('Integration failed:', error.message)
  process.exitCode = 1
} finally {
  await controller?.stop()

  if (createdId) {
    await Message.deleteOne({ _id: createdId })
  }

  await mongoose.disconnect()
}
