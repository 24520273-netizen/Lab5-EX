import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import {
  sendChatMessage,
} from './chatApi.js'

const message = {
  _id: 'persisted-message-001',
  roomId: 'telemetry',
  text: 'Hello',
  senderName: 'Demo User',
  createdAt: '2026-11-30T12:00:00.000Z',
}

let fetchMock
let user

beforeEach(() => {
  user = {
    getIdToken: vi.fn().mockResolvedValue(
      'synthetic-test-token'
    ),
  }

  fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    status: 201,
    json: async () => message,
  })

  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('Authenticated chat API', () => {
  it('sends a Firebase Bearer token and normalized payload', async () => {
    const result = await sendChatMessage({
      user,
      roomId: 'telemetry',
      text: ' Hello ',
    })

    expect(user.getIdToken).toHaveBeenCalledTimes(1)

    expect(fetchMock).toHaveBeenCalledWith('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer synthetic-test-token',
      },
      body: JSON.stringify({
        roomId: 'telemetry',
        text: 'Hello',
      }),
    })

    expect(result).toEqual(message)
  })

  it('rejects unauthenticated requests', async () => {
    await expect(sendChatMessage({
      user: null,
      roomId: 'telemetry',
      text: 'Hello',
    })).rejects.toThrow('Sign in')

    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects invalid room and empty text', async () => {
    for (const payload of [
      { roomId: 'unknown', text: 'Hello' },
      { roomId: 'telemetry', text: ' ' },
    ]) {
      await expect(sendChatMessage({
        user,
        ...payload,
      })).rejects.toThrow('Invalid message')
    }

    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('handles unauthorized and failed API responses', async () => {
    fetchMock
      .mockResolvedValueOnce({ ok: false, status: 401 })
      .mockResolvedValueOnce({ ok: false, status: 500 })

    const payload = {
      user,
      roomId: 'telemetry',
      text: 'Hello',
    }

    await expect(
      sendChatMessage(payload)
    ).rejects.toThrow('Authentication expired')

    await expect(
      sendChatMessage(payload)
    ).rejects.toThrow('Unable to send message')
  })

  it('rejects an invalid persisted response', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: true,
      status: 201,
      json: async () => ({ roomId: 'telemetry' }),
    })

    await expect(sendChatMessage({
      user,
      roomId: 'telemetry',
      text: 'Hello',
    })).rejects.toThrow('Invalid server response')
  })
})
