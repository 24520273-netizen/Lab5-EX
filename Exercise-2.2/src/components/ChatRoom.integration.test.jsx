import {
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react'

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import App from '../App'
import { ChatRoom } from './ChatRoom'
import { AppProvider } from '../context/AppProvider'
import { initialState } from '../context/appReducer'

const mocks = vi.hoisted(() => ({
  realtime: vi.fn(),
  login: vi.fn(),
  logout: vi.fn(),
  auth: {
    user: null,
    loading: false,
    error: '',
  },
}))

vi.mock('../hooks/useRealtimeRoom.js', () => ({
  useRealtimeRoom: mocks.realtime,
}))

vi.mock('../hooks/useFirebaseAuth.js', () => ({
  useFirebaseAuth: () => ({
    ...mocks.auth,
    login: mocks.login,
    logout: mocks.logout,
  }),
}))

const telemetryMessage = {
  _id: 'telemetry-001',
  roomId: 'telemetry',
  text: 'Telemetry test message',
  senderName: 'Demo User',
  createdAt: '2026-01-01T00:00:00.000Z',
}

const generalMessage = {
  _id: 'general-001',
  roomId: 'general',
  text: 'General test message',
  senderName: 'Demo User',
  createdAt: '2026-01-01T00:00:00.000Z',
}

const messagesByRoom = {
  telemetry: [telemetryMessage],
  general: [generalMessage],
}

function renderChat(props = {}) {
  return render(
    <ChatRoom
      dispatch={vi.fn()}
      messagesByRoom={messagesByRoom}
      {...props}
    />
  )
}

beforeEach(() => {
  vi.clearAllMocks()

  mocks.realtime.mockReturnValue('connected')

  mocks.auth.user = null
  mocks.auth.loading = false
  mocks.auth.error = ''
})

afterEach(() => {
  cleanup()
})

describe('Exercise 2.1 chat integration', () => {
  it('renders the Chat tab through application navigation', () => {
    render(
      <AppProvider
        initialAppState={{
          ...initialState,
          activeTab: 'chat',
          messagesByRoom,
        }}
      >
        <App />
      </AppProvider>
    )

    expect(
      screen.getByRole('button', { name: 'Chat' })
        .getAttribute('aria-pressed')
    ).toBe('true')

    expect(
      screen.getByRole('heading', {
        name: 'Realtime Community Chat',
      })
    ).toBeTruthy()
  })

  it('displays the current connection status', () => {
    renderChat()

    expect(
      screen.getByText('Connection: connected')
    ).toBeTruthy()
  })

  it('shows only messages from the selected room', () => {
    renderChat()

    expect(
      screen.getByText('Telemetry test message')
    ).toBeTruthy()

    expect(
      screen.queryByText('General test message')
    ).toBeNull()
  })

  it('changes the subscription room and isolates messages', () => {
    renderChat()

    fireEvent.change(
      screen.getByLabelText('Chat room'),
      {
        target: { value: 'general' },
      }
    )

    expect(mocks.realtime).toHaveBeenLastCalledWith(
      'general',
      expect.any(Function)
    )

    expect(
      screen.getByText('General test message')
    ).toBeTruthy()

    expect(
      screen.queryByText('Telemetry test message')
    ).toBeNull()
  })

  it('invokes Google sign-in from the authentication button', () => {
    renderChat()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Sign in with Google',
      })
    )

    expect(mocks.login).toHaveBeenCalledTimes(1)
  })

  it('displays authenticated user and supports sign-out', () => {
    mocks.auth.user = {
      uid: 'demo-user',
      displayName: 'Authenticated Demo',
    }

    renderChat()

    expect(
      screen.getByText('Authenticated Demo')
    ).toBeTruthy()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Sign out',
      })
    )

    expect(mocks.logout).toHaveBeenCalledTimes(1)
  })

  it('displays authentication errors accessibly', () => {
    mocks.auth.error = 'Sign-in popup was closed.'

    renderChat()

    expect(
      screen.getByRole('alert').textContent
    ).toBe('Sign-in popup was closed.')
  })

  it('disables authentication controls while loading', () => {
    mocks.auth.loading = true

    renderChat()

    expect(
      screen.getByRole('button', {
        name: 'Please wait...',
      }).disabled
    ).toBe(true)
  })
})
