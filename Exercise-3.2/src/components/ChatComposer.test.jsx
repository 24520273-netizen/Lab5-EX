import {
  cleanup,
  fireEvent,
  render,
  screen,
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

import { ChatComposer } from './ChatComposer.jsx'
import { sendChatMessage } from '../api/chatApi.js'

vi.mock('../api/chatApi.js', () => ({
  sendChatMessage: vi.fn(),
}))

const user = {
  uid: 'demo-user',
}

const message = {
  _id: 'persisted-message-001',
  roomId: 'telemetry',
  text: 'Hello',
  senderName: 'Demo User',
}

beforeEach(() => {
  vi.resetAllMocks()
  sendChatMessage.mockResolvedValue(message)
})

afterEach(cleanup)

function setup(currentUser = user) {
  const dispatch = vi.fn()

  render(
    <ChatComposer
      user={currentUser}
      roomId="telemetry"
      dispatch={dispatch}
    />
  )

  return {
    dispatch,
    input: screen.getByRole('textbox', {
      name: 'Message',
    }),
    button: screen.getByRole('button', {
      name: 'Send',
    }),
  }
}

describe('Chat composer', () => {
  it('disables sending when signed out', () => {
    const { input, button } = setup(null)

    expect(input.disabled).toBe(true)
    expect(button.disabled).toBe(true)
  })

  it('dispatches only a persisted server message', async () => {
    const { input, button, dispatch } = setup()

    fireEvent.change(input, {
      target: { value: 'Hello' },
    })

    fireEvent.click(button)

    await waitFor(() => {
      expect(dispatch).toHaveBeenCalledExactlyOnceWith({
        type: 'APPEND_MESSAGE',
        payload: message,
      })
    })

    expect(sendChatMessage).toHaveBeenCalledWith({
      user,
      roomId: 'telemetry',
      text: 'Hello',
    })

    expect(input.value).toBe('')
  })

  it('preserves the draft and avoids fake messages on failure', async () => {
    sendChatMessage.mockRejectedValueOnce(
      new Error('Unable to send message')
    )

    const { input, button, dispatch } = setup()

    fireEvent.change(input, {
      target: { value: 'Hello' },
    })

    fireEvent.click(button)

    await waitFor(() => {
      expect(screen.getByRole('alert').textContent)
        .toBe('Unable to send message')
    })

    expect(dispatch).not.toHaveBeenCalled()
    expect(input.value).toBe('Hello')
    expect(button.disabled).toBe(false)
  })
})
