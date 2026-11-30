import mongoose from 'mongoose'
import { app } from './app.js'

import {
  connectDatabase,
  disconnectDatabase,
} from './config/database.js'

import { EvidenceReel } from './models/EvidenceReel.js'
import { Message } from './models/Message.js'
import { getAdminAuth } from './config/firebaseAdmin.js'
import { getPusher } from './config/pusher.js'
import { createMessageStream } from './changeStream.js'
import { createEvidenceStream } from './evidenceStream.js'

const port = Number(process.env.PORT ?? 3002)

let server
let messageStream
let evidenceStream
let shuttingDown = false

async function shutdown() {
  if (shuttingDown) return

  shuttingDown = true

  try {
    if (server?.listening) {
      await new Promise((resolve, reject) => {
        server.close(error => {
          if (error) reject(error)
          else resolve()
        })
      })
    }
  } catch {
    process.exitCode = 1
  } finally {
    try {
      const results = await Promise.allSettled([
        messageStream?.stop(),
        evidenceStream?.stop(),
      ])

      if (results.some(result => result.status === 'rejected')) {
        process.exitCode = 1
      }
    } finally {
      await disconnectDatabase()
    }
  }

  console.log('Server and MongoDB connection closed')
}

async function startServer() {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('Invalid HTTP port')
  }

  await connectDatabase()

  const hello = await mongoose.connection.db
    .admin()
    .command({ hello: 1 })

  if (!hello.setName || !hello.isWritablePrimary) {
    throw new Error('MongoDB Replica Set PRIMARY required')
  }

  await EvidenceReel.init()
  await Message.init()

  getAdminAuth()

  const checkpoint = await mongoose.connection.db
    .command({ ping: 1 })

  messageStream = createMessageStream({
    MessageModel: Message,
    pusher: getPusher(),
    startAtOperationTime: checkpoint.operationTime,
  })

  evidenceStream = createEvidenceStream({
    EvidenceModel: EvidenceReel,
    pusher: getPusher(),
    startAtOperationTime: checkpoint.operationTime,
  })

  await messageStream.start()
  await evidenceStream.start()

  console.log('Evidence Change Stream started')

  server = await new Promise((resolve, reject) => {
    const instance = app.listen(port, '127.0.0.1')

    instance.once('listening', () => resolve(instance))
    instance.once('error', reject)
  })

  console.log(`Express API running at http://localhost:${port}`)
  console.log('Authenticated chat endpoint: POST /api/chat')
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => {
    shutdown().catch(() => {
      process.exitCode = 1
    })
  })
}

startServer().catch(async error => {
  console.error('Server startup failed:', error.name)

  process.exitCode = 1

  await shutdown()
})
