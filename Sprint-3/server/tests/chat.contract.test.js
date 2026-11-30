import express from 'express'
import request from 'supertest'
import { EventEmitter } from 'node:events'

import {
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import { Message } from '../models/Message.js'

import {
  createVerifyFirebaseToken,
} from '../middleware/verifyFirebaseToken.js'

import {
  createChatRouter,
} from '../routes/chat.js'

import {
  createMessageStream,
} from '../changeStream.js'

const identity = {
  uid: 'verified-user-001',
  name: 'Demo User',
}

const validBody = {
  roomId: 'telemetry',
  text: 'Synthetic test message',
}

function setupAuth() {
  const verifyIdToken = vi.fn().mockResolvedValue(identity)

  const middleware = createVerifyFirebaseToken({
    verifyIdToken,
  })

  const app = express()

  app.get('/protected', middleware, (req, res) => {
    res.json(req.user)
  })

  return { app, verifyIdToken, middleware }
}

function setupChat() {
  const { middleware, verifyIdToken } = setupAuth()

  const create = vi.fn().mockImplementation(async data => ({
    ...data,
    _id: 'persisted-message-001',
    createdAt: new Date(),
    updatedAt: new Date(),
  }))

  const app = express()

  app.use(express.json())

  app.use('/api/chat', createChatRouter({
    MessageModel: { create },
    verifyToken: middleware,
  }))

  return { app, create, verifyIdToken }
}

function setupStream() {
  const stream = new EventEmitter()

  stream.close = vi.fn().mockResolvedValue(undefined)

  const watch = vi.fn().mockReturnValue(stream)
  const trigger = vi.fn().mockResolvedValue(undefined)

  const controller = createMessageStream({
    MessageModel: { watch },
    pusher: { trigger },
  })

  return { controller, stream, watch, trigger }
}

describe('Message schema contract', () => {
  it('requires normalized message fields', () => {
    const message = new Message()

    const error = message.validateSync()

    expect(error?.errors).toHaveProperty('roomId')
    expect(error?.errors).toHaveProperty('senderUid')
    expect(error?.errors).toHaveProperty('senderName')
    expect(error?.errors).toHaveProperty('text')
  })

  it('supports timestamps and server role defaults', () => {
    const message = new Message({
      ...validBody,
      senderUid: identity.uid,
      senderName: identity.name,
    })

    expect(Message.schema.options.timestamps).toBe(true)
    expect(message.role).toBe('member')
    expect(message._id.toString()).toMatch(/^[a-f0-9]{24}$/)
  })

  it('rejects unsupported rooms and blank messages', () => {
    const message = new Message({
      roomId: 'unknown-room',
      text: ' ',
      senderUid: identity.uid,
      senderName: identity.name,
    })

    const error = message.validateSync()

    expect(error?.errors).toHaveProperty('roomId')
    expect(error?.errors).toHaveProperty('text')
  })
})

describe('Firebase token middleware contract', () => {
  it('rejects missing Bearer tokens', async () => {
    const { app, verifyIdToken } = setupAuth()

    await request(app)
      .get('/protected')
      .expect(401)

    expect(verifyIdToken).not.toHaveBeenCalled()
  })

  it('rejects invalid or expired tokens', async () => {
    const { app, verifyIdToken } = setupAuth()

    for (const code of [
      'auth/argument-error',
      'auth/id-token-expired',
    ]) {
      verifyIdToken.mockRejectedValueOnce(
        Object.assign(new Error('Invalid token'), { code })
      )

      await request(app)
        .get('/protected')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401)
    }
  })

  it('exposes verified identity to protected handlers', async () => {
    const { app, verifyIdToken } = setupAuth()

    const response = await request(app)
      .get('/protected')
      .set('Authorization', 'Bearer valid-token')
      .expect(200)

    expect(verifyIdToken).toHaveBeenCalledWith('valid-token')
    expect(response.body.uid).toBe(identity.uid)
  })
})

describe('Authenticated chat API contract', () => {
  it('creates a persisted message with verified identity', async () => {
    const { app, create } = setupChat()

    const response = await request(app)
      .post('/api/chat')
      .set('Authorization', 'Bearer valid-token')
      .send(validBody)
      .expect(201)

    expect(create).toHaveBeenCalledWith({
      ...validBody,
      senderUid: identity.uid,
      senderName: identity.name,
      role: 'member',
    })

    expect(response.body._id).toBe('persisted-message-001')
  })

  it('rejects unauthorized chat requests', async () => {
    const { app, create } = setupChat()

    await request(app)
      .post('/api/chat')
      .send(validBody)
      .expect(401)

    expect(create).not.toHaveBeenCalled()
  })

  it('rejects invalid chat payloads', async () => {
    const { app, create } = setupChat()

    await request(app)
      .post('/api/chat')
      .set('Authorization', 'Bearer valid-token')
      .send({
        roomId: 'invalid',
        text: ' ',
      })
      .expect(400)

    expect(create).not.toHaveBeenCalled()
  })

  it('ignores forged sender identity and elevated role', async () => {
    const { app, create } = setupChat()

    await request(app)
      .post('/api/chat')
      .set('Authorization', 'Bearer valid-token')
      .send({
        ...validBody,
        senderUid: 'forged-user',
        senderName: 'Forged Admin',
        role: 'admin',
      })
      .expect(201)

    expect(create).toHaveBeenCalledWith({
      ...validBody,
      senderUid: identity.uid,
      senderName: identity.name,
      role: 'member',
    })
  })
})

describe('Change Stream lifecycle contract', () => {
  it('creates only one insert stream per controller', async () => {
    const { controller, watch } = setupStream()

    await controller.start()
    await controller.start()

    expect(watch).toHaveBeenCalledTimes(1)

    expect(watch.mock.calls[0][0]).toEqual([
      {
        $match: {
          operationType: 'insert',
        },
      },
    ])

    await controller.stop()
  })

  it('broadcasts full document with stable string ID', async () => {
    const { controller, stream, trigger } = setupStream()

    await controller.start()

    const createdAt = new Date()

    stream.emit('change', {
      operationType: 'insert',
      fullDocument: {
        _id: {
          toString: () => 'message-001',
        },
        ...validBody,
        senderName: 'Demo User',
        createdAt,
      },
    })

    await vi.waitFor(() => {
      expect(trigger).toHaveBeenCalledWith(
        'room-telemetry',
        'chat-message',
        {
          _id: 'message-001',
          ...validBody,
          senderName: 'Demo User',
          createdAt,
        }
      )
    })

    await controller.stop()
  })

  it('closes the active stream during shutdown', async () => {
    const { controller, stream } = setupStream()

    await controller.start()
    await controller.stop()

    expect(stream.close).toHaveBeenCalledTimes(1)
  })
})
