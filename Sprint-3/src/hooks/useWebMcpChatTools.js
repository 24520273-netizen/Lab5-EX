import { useEffect } from 'react'
import { auth } from '../lib/firebase.js'
import { sendChatMessage } from '../api/chatApi.js'

import {
  executeSupportMessage,
} from '../tools/sendSupportMessage.js'

import {
  requestSupportConsent,
} from '../tools/requestSupportConsent.js'

export function useWebMcpChatTools() {
  useEffect(() => {
    const context = document.modelContext

    if (
      !context ||
      typeof context.registerTool !== 'function'
    ) {
      return
    }

    const controller = new AbortController()

    let pending = false

    const tool = {
      name: 'sendSupportMessage',

      description:
        'Post verified telemetry appeal message',

      inputSchema: {
        type: 'object',
        properties: {
          roomId: {
            type: 'string',
            enum: ['telemetry', 'general'],
          },
          messageContent: {
            type: 'string',
            minLength: 1,
            maxLength: 1000,
          },
          authorTag: {
            type: 'string',
            description:
              'Optional untrusted metadata. Does not define identity or role.',
          },
        },
        required: ['roomId', 'messageContent'],
        additionalProperties: false,
      },

      annotations: {
        readOnlyHint: false,
      },

      execute: async (input, client = {}) => {
        if (pending) {
          return {
            ok: false,
            error: 'Another message confirmation is pending.',
          }
        }

        const signal = client.signal
          ? AbortSignal.any([
              controller.signal,
              client.signal,
            ])
          : controller.signal

        if (signal.aborted) {
          return {
            ok: false,
            error: 'Action canceled.',
          }
        }

        pending = true

        try {
          return await executeSupportMessage(input, {
            getUser: () => auth?.currentUser ?? null,
            requestConsent: requestSupportConsent,
            sendMessage: sendChatMessage,
            signal,
          })
        } finally {
          pending = false
        }
      },
    }

    function registrationFailed() {
      if (controller.signal.aborted) return

      controller.abort()

      console.warn(
        'WebMCP support tool registration failed.'
      )
    }

    try {
      Promise.resolve(
        context.registerTool(tool, {
          signal: controller.signal,
        })
      ).catch(registrationFailed)
    } catch {
      registrationFailed()
    }

    return () => controller.abort()
  }, [])
}
