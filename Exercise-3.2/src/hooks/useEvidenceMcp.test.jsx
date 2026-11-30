import { StrictMode } from 'react'

import {
  cleanup,
  renderHook,
  waitFor,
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
  useEvidenceMcp,
} from './useEvidenceMcp.js'

const name = 'searchEvidenceClips'

const evidence = Object.freeze([
  Object.freeze({
    _id: 'demo-001',
    tag: 'Himass',
    title: 'Synthetic demo',
    synthetic: true,
  }),
])

let activeTools
let registerTool
let fetchMock

beforeEach(() => {
  activeTools = new Map()

  registerTool = vi.fn(async (tool, options) => {
    const signal = options?.signal

    if (!signal) {
      throw new Error('Registration requires AbortSignal')
    }

    if (signal.aborted) return

    if (activeTools.has(tool.name)) {
      throw new Error('Duplicate tool registration')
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

  fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  cleanup()
  Reflect.deleteProperty(document, 'modelContext')
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Native WebMCP interface contract with mock browser', () => {
  it('registers the correct read-only tool and schema', async () => {
    renderHook(() => useEvidenceMcp(evidence))

    await waitFor(() => {
      expect(registerTool).toHaveBeenCalledTimes(1)
    })

    const tool = activeTools.get(name)

    expect(tool.name).toBe(name)

    expect(tool.description).toBe(
      'Query FPS telemetry and handcam clips by player'
    )

    expect(tool.inputSchema).toMatchObject({
      type: 'object',
      properties: {
        player: { type: 'string' },
      },
      required: ['player'],
    })

    expect(tool.annotations.readOnlyHint).toBe(true)
  })

  it('executes a read-only query without network requests', async () => {
    renderHook(() => useEvidenceMcp(evidence))

    const tool = activeTools.get(name)
    const before = JSON.stringify(evidence)

    const result = await tool.execute(
      { player: 'Himass' },
      { signal: new AbortController().signal }
    )

    expect(result.totalResults).toBe(1)
    expect(result.clips[0]._id).toBe('demo-001')
    expect(JSON.stringify(evidence)).toBe(before)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('reads updated evidence without duplicate registration', async () => {
    const { rerender } = renderHook(
      ({ items }) => useEvidenceMcp(items),
      { initialProps: { items: evidence } }
    )

    rerender({
      items: [
        {
          _id: 'demo-003',
          tag: 'TanVuu',
          title: 'Updated synthetic evidence',
        },
      ],
    })

    const tool = activeTools.get(name)

    const result = await tool.execute(
      { player: 'TanVuu' },
      { signal: new AbortController().signal }
    )

    expect(result.clips.map(clip => clip._id))
      .toEqual(['demo-003'])

    expect(registerTool).toHaveBeenCalledTimes(1)
  })

  it('unregisters its tool on unmount', () => {
    const { unmount } = renderHook(
      () => useEvidenceMcp(evidence)
    )

    expect(activeTools.size).toBe(1)

    unmount()

    expect(activeTools.size).toBe(0)

    expect(registerTool.mock.calls[0][1].signal.aborted)
      .toBe(true)
  })

  it('preserves a single active tool under StrictMode', () => {
    const { unmount } = renderHook(
      () => useEvidenceMcp(evidence),
      { wrapper: StrictMode }
    )

    expect(activeTools.size).toBe(1)

    unmount()

    expect(activeTools.size).toBe(0)
  })

  it('does not crash on unsupported browsers', () => {
    Reflect.deleteProperty(document, 'modelContext')

    expect(() => {
      renderHook(() => useEvidenceMcp(evidence))
    }).not.toThrow()

    expect(registerTool).not.toHaveBeenCalled()
  })

  it('handles rejected asynchronous registration', async () => {
    const warning = vi.spyOn(console, 'warn')
      .mockImplementation(() => {})

    registerTool.mockRejectedValueOnce(
      new Error('Synthetic registration failure')
    )

    expect(() => {
      renderHook(() => useEvidenceMcp(evidence))
    }).not.toThrow()

    await waitFor(() => {
      expect(warning).toHaveBeenCalled()
    })

    expect(activeTools.size).toBe(0)
  })
})
