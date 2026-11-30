import { StrictMode } from 'react'

import {
  cleanup,
  renderHook,
} from '@testing-library/react'

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import {
  useWebMcpChatTools,
} from './useWebMcpChatTools.js'

import {
  useEvidenceMcp,
} from './useEvidenceMcp.js'

const name = 'sendSupportMessage'

let activeTools
let registerTool

beforeEach(() => {
  activeTools = new Map()

  registerTool = vi.fn(async (tool, options) => {
    const signal = options.signal

    if (signal.aborted) return

    if (activeTools.has(tool.name)) {
      throw new Error('Duplicate registration')
    }

    activeTools.set(tool.name, tool)

    signal.addEventListener('abort', () => {
      if (activeTools.get(tool.name) === tool) {
        activeTools.delete(tool.name)
      }
    }, { once: true })
  })

  Object.defineProperty(document, 'modelContext', {
    configurable: true,
    value: { registerTool },
  })
})

afterEach(() => {
  cleanup()

  Reflect.deleteProperty(document, 'modelContext')

  vi.restoreAllMocks()
})

describe('Mutating WebMCP registration', () => {
  it('registers the correct tool schema and metadata', () => {
    renderHook(() => useWebMcpChatTools())

    const tool = activeTools.get(name)

    expect(tool.name).toBe(name)

    expect(tool.description).toBe(
      'Post verified telemetry appeal message'
    )

    expect(tool.annotations.readOnlyHint).toBe(false)

    expect(tool.inputSchema).toMatchObject({
      type: 'object',
      required: ['roomId', 'messageContent'],
      properties: {
        roomId: {
          type: 'string',
          enum: ['telemetry', 'general'],
        },
        messageContent: {
          type: 'string',
          maxLength: 1000,
        },
      },
    })
  })

  it('does not register again on ordinary rerenders', () => {
    const { rerender } = renderHook(
      () => useWebMcpChatTools()
    )

    rerender()
    rerender()

    expect(registerTool).toHaveBeenCalledTimes(1)
    expect(activeTools.size).toBe(1)
  })

  it('removes only its own tool during cleanup', () => {
    renderHook(() => useEvidenceMcp([]))

    const { unmount } = renderHook(
      () => useWebMcpChatTools()
    )

    expect(activeTools.size).toBe(2)

    unmount()

    expect(activeTools.has(name)).toBe(false)

    expect(
      activeTools.has('searchEvidenceClips')
    ).toBe(true)
  })

  it('keeps only one active registration in StrictMode', () => {
    const { unmount } = renderHook(
      () => useWebMcpChatTools(),
      { wrapper: StrictMode }
    )

    expect(activeTools.size).toBe(1)

    unmount()

    expect(activeTools.size).toBe(0)
  })

  it('does not crash without native WebMCP', () => {
    Reflect.deleteProperty(document, 'modelContext')

    expect(() => {
      renderHook(() => useWebMcpChatTools())
    }).not.toThrow()

    expect(registerTool).not.toHaveBeenCalled()
  })
})
