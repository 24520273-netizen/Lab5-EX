import { Router } from 'express'
import { Message } from '../models/Message.js'

import {
  verifyFirebaseToken,
} from '../middleware/verifyFirebaseToken.js'

const allowedRooms = new Set([
  'telemetry',
  'general',
])

export function createChatRouter({
  MessageModel = Message,
  verifyToken = verifyFirebaseToken,
} = {}) {
  const router = Router()

  router.post('/', verifyToken, async (req, res) => {
    const { roomId, text } = req.body ?? {}

    if (
      !allowedRooms.has(roomId) ||
      typeof text !== 'string' ||
      text.trim().length === 0 ||
      text.trim().length > 1000
    ) {
      return res.status(400).json({
        error: 'Invalid room or message text',
      })
    }

    const verifiedName =
      typeof req.user.name === 'string'
        ? req.user.name.trim()
        : ''

    const message = await MessageModel.create({
      roomId,
      text: text.trim(),
      senderUid: req.user.uid,
      senderName: verifiedName.slice(0, 200) || 'Member',
      role: 'member',
    })

    return res.status(201).json(message)
  })

  return router
}

export const chatRouter = createChatRouter()
