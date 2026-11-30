import { app } from './app.js'
import {
  connectDatabase,
  disconnectDatabase,
} from './config/database.js'
import { EvidenceReel } from './models/EvidenceReel.js'

const port = Number(process.env.PORT ?? 3001)

async function startServer() {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('Invalid HTTP port')
  }

  await connectDatabase()
  await EvidenceReel.init()

  const server = await new Promise((resolve, reject) => {
    const instance = app.listen(port, '127.0.0.1')

    instance.once('listening', () => resolve(instance))
    instance.once('error', reject)
  })

  console.log(`Express API running at http://localhost:${port}`)

  let shuttingDown = false

  async function shutdown(signal) {
    if (shuttingDown) return

    shuttingDown = true

    console.log(`Received ${signal}. Shutting down.`)

    try {
      await new Promise((resolve, reject) => {
        server.close(error => {
          if (error) reject(error)
          else resolve()
        })
      })
    } catch {
      process.exitCode = 1
    } finally {
      await disconnectDatabase()
    }

    console.log('Server and MongoDB connection closed')
  }

  process.once('SIGINT', () => {
    shutdown('SIGINT').catch(() => {
      process.exitCode = 1
    })
  })

  process.once('SIGTERM', () => {
    shutdown('SIGTERM').catch(() => {
      process.exitCode = 1
    })
  })
}

startServer().catch(async error => {
  console.error('Server startup failed:', error.name)
  await disconnectDatabase()
  process.exitCode = 1
})
