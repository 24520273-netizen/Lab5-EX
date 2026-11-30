import { Message } from './models/Message.js'
import { getPusher } from './config/pusher.js'

const insertPipeline = [
  {
    $match: {
      operationType: 'insert',
    },
  },
]

function projectMessageEvent(change) {
  if (change.operationType !== 'insert') return null

  const doc = change.fullDocument

  if (!doc?._id || !doc.roomId) return null

  return {
    channel: `room-${doc.roomId}`,
    event: 'chat-message',
    payload: {
      _id: doc._id.toString(),
      roomId: doc.roomId,
      text: doc.text,
      senderName: doc.senderName,
      createdAt: doc.createdAt,
    },
  }
}

export function createMessageStream({
  MessageModel = Message,
  pipeline = insertPipeline,
  watchOptions = {},
  projectEvent = projectMessageEvent,
  pusher = getPusher(),
  maxRetries = 5,
  retryDelayMs = 1000,
  startAtOperationTime,
} = {}) {
  let stream = null
  let timer = null
  let running = false
  let retryCount = 0
  let resumeToken
  let recovery = null
  let pending = Promise.resolve()

  async function closeStream(target) {
    if (!target) return

    target.removeAllListeners('change')
    target.removeAllListeners('close')
    target.removeAllListeners('error')

    target.on('error', () => {})

    await target.close()
  }

  function scheduleReconnect() {
    if (!running || timer || recovery) return

    if (retryCount >= maxRetries) {
      console.error('Change Stream retry limit reached')

      running = false
      return
    }

    retryCount += 1

    const delay = Math.min(
      retryDelayMs * 2 ** (retryCount - 1),
      30000
    )

    timer = setTimeout(() => {
      timer = null

      if (running) openStream()
    }, delay)
  }

  function recover(target) {
    if (
      !running ||
      recovery ||
      target !== stream
    ) {
      return
    }

    stream = null

    recovery = (async () => {
      let closed = false

      try {
        await closeStream(target)

        closed = true
      } catch {
        console.error('Change Stream cleanup failed')
      }

      await pending

      recovery = null

      if (!closed) {
        stream = target
        running = false
        return
      }

      scheduleReconnect()
    })()
  }

  function openStream() {
    if (!running || stream || recovery) return

    try {
      const options = resumeToken
        ? { resumeAfter: resumeToken }
        : startAtOperationTime
          ? { startAtOperationTime }
          : {}

      const current = MessageModel.watch(
        pipeline,
        { ...watchOptions, ...options }
      )

      stream = current

      current.on('change', change => {
        if (!running || stream !== current) return

        const outgoing = projectEvent(change)

        if (!outgoing) return

        pending = pending.then(async () => {
          try {
            await pusher.trigger(
              outgoing.channel,
              outgoing.event,
              outgoing.payload
            )

            retryCount = 0

            console.log(
              `Stream broadcast: ${outgoing.event}`
            )
          } catch {
            console.error('Pusher broadcast failed')
          } finally {
            if (change._id) {
              resumeToken = change._id
            }
          }
        })
      })

      current.on('error', () => {
        console.error('Change Stream error')

        recover(current)
      })

      current.on('close', () => {
        recover(current)
      })

      console.log('Message Change Stream started')
    } catch {
      console.error('Change Stream initialization failed')

      scheduleReconnect()
    }
  }

  return {
    async start() {
      if (running || stream || recovery) return

      running = true
      retryCount = 0

      openStream()
    },

    async stop() {
      running = false

      if (timer) {
        clearTimeout(timer)
        timer = null
      }

      if (recovery) {
        await recovery
      }

      const current = stream

      stream = null

      await closeStream(current)
      await pending
    },
  }
}
