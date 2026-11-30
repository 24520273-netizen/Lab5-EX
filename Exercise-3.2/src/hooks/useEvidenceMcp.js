import {
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react'

import {
  searchEvidenceClips,
} from '../utils/searchEvidenceClips.js'

const TOOL_NAME = 'searchEvidenceClips'

export function useEvidenceMcp(evidenceList) {
  const evidenceRef = useRef(evidenceList)

  useLayoutEffect(() => {
    evidenceRef.current = evidenceList
  }, [evidenceList])

  useEffect(() => {
    const modelContext = document.modelContext

    if (
      !modelContext ||
      typeof modelContext.registerTool !== 'function'
    ) {
      return
    }

    const controller = new AbortController()

    const tool = {
      name: TOOL_NAME,

      description:
        'Query FPS telemetry and handcam clips by player',

      inputSchema: {
        type: 'object',
        properties: {
          player: {
            type: 'string',
            description: 'Player name, such as Himass or TanVuu',
            minLength: 1,
            maxLength: 100,
          },
        },
        required: ['player'],
        additionalProperties: false,
      },

      annotations: {
        readOnlyHint: true,
      },

      execute: async (input, options = {}) => {
        if (
          controller.signal.aborted ||
          options.signal?.aborted
        ) {
          return {
            error: 'Tool execution cancelled.',
          }
        }

        try {
          return searchEvidenceClips(
            evidenceRef.current,
            input?.player
          )
        } catch {
          return {
            error: 'A valid player string is required.',
          }
        }
      },
    }

    function handleRegistrationFailure() {
      if (controller.signal.aborted) return

      controller.abort()

      console.warn(
        'WebMCP evidence tool registration failed.'
      )
    }

    try {
      Promise.resolve(
        modelContext.registerTool(tool, {
          signal: controller.signal,
        })
      ).catch(handleRegistrationFailure)
    } catch {
      handleRegistrationFailure()
    }

    return () => {
      controller.abort()
    }
  }, [])
}
