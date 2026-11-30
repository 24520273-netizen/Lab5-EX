import {
  describe,
  expect,
  it,
} from 'vitest'
import { appReducer } from './appReducer.js'

const initialState = {
  theme: 'dark',
  activeTab: 'chat',
  messagesByRoom: {},
}

const message = {
  _id: 'message-001',
  roomId: 'telemetry',
  text: 'Synthetic realtime test message',
  senderName: 'Demo User',
  createdAt: '2026-01-01T00:00:00.000Z',
}

function append(state, payload = message) {
  return appReducer(state, {
    type: 'APPEND_MESSAGE',
    payload,
  })
}

describe('Realtime message reducer contract', () => {
  it('appends incoming messages to the correct room', () => {
    const next = append(initialState)

    expect(next.messagesByRoom.telemetry).toEqual([
      message,
    ])
  })

  it('preserves immutable state and unrelated fields', () => {
    const next = append(initialState)

    expect(next).not.toBe(initialState)
    expect(next.messagesByRoom).not.toBe(
      initialState.messagesByRoom
    )

    expect(initialState.messagesByRoom).toEqual({})
    expect(next.theme).toBe('dark')
    expect(next.activeTab).toBe('chat')
  })

  it('ignores duplicate message IDs within the same room', () => {
    const first = append(initialState)
    const second = append(first)

    expect(second.messagesByRoom.telemetry).toHaveLength(1)
    expect(second).toBe(first)
  })

  it('isolates messages belonging to different rooms', () => {
    const first = append(initialState)

    const generalMessage = {
      ...message,
      _id: 'message-002',
      roomId: 'general',
    }

    const second = append(first, generalMessage)

    expect(second.messagesByRoom.telemetry).toEqual([
      message,
    ])

    expect(second.messagesByRoom.general).toEqual([
      generalMessage,
    ])
  })
})
