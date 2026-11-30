import {
  act,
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
import { useFirebaseAuth } from './useFirebaseAuth.js'
import {
  auth,
  googleProvider,
} from '../lib/firebase.js'

const mocks = vi.hoisted(() => ({
  signIn: vi.fn(),
  signOut: vi.fn(),
  observe: vi.fn(),
  unsubscribe: vi.fn(),
  listener: null,
}))

vi.mock('../lib/firebase.js', () => ({
  auth: { name: 'mock-auth' },
  googleProvider: { providerId: 'google.com' },
}))

vi.mock('firebase/auth', () => ({
  signInWithPopup: mocks.signIn,
  signOut: mocks.signOut,
  onAuthStateChanged: mocks.observe,
}))

const demoUser = {
  uid: 'demo-user',
  displayName: 'Demo User',
  email: 'demo@example.com',
}

beforeEach(() => {
  vi.resetAllMocks()

  mocks.listener = null

  mocks.observe.mockImplementation((instance, listener) => {
    mocks.listener = listener

    listener(null)

    return mocks.unsubscribe
  })

  mocks.signIn.mockResolvedValue({
    user: demoUser,
  })

  mocks.signOut.mockImplementation(async () => {
    mocks.listener?.(null)
  })
})

afterEach(() => {
  cleanup()
})

describe('Firebase modular authentication contract', () => {
  it('registers an authentication state listener', () => {
    renderHook(() => useFirebaseAuth())

    expect(mocks.observe).toHaveBeenCalledWith(
      auth,
      expect.any(Function)
    )
  })

  it('uses modular Google popup sign-in', async () => {
    const { result } = renderHook(
      () => useFirebaseAuth()
    )

    await act(async () => {
      await result.current.login()
    })

    expect(mocks.signIn).toHaveBeenCalledWith(
      auth,
      googleProvider
    )
  })

  it('updates user state through the auth listener', () => {
    const { result } = renderHook(
      () => useFirebaseAuth()
    )

    expect(mocks.listener).toBeTypeOf('function')

    act(() => {
      mocks.listener(demoUser)
    })

    expect(result.current.user).toEqual(demoUser)
  })

  it('handles popup cancellation without uncaught errors', async () => {
    const error = Object.assign(
      new Error('Popup closed'),
      { code: 'auth/popup-closed-by-user' }
    )

    mocks.signIn.mockRejectedValueOnce(error)

    const { result } = renderHook(
      () => useFirebaseAuth()
    )

    await act(async () => {
      await result.current.login()
    })

    expect(result.current.error).not.toBe('')
    expect(result.current.loading).toBe(false)
  })

  it('supports sign-out and clears authenticated user state', async () => {
    const { result } = renderHook(
      () => useFirebaseAuth()
    )

    expect(mocks.listener).toBeTypeOf('function')

    act(() => {
      mocks.listener(demoUser)
    })

    await act(async () => {
      await result.current.logout()
    })

    expect(mocks.signOut).toHaveBeenCalledWith(auth)
    expect(result.current.user).toBeNull()
  })

  it('unsubscribes the auth listener on unmount', () => {
    const { unmount } = renderHook(
      () => useFirebaseAuth()
    )

    unmount()

    expect(mocks.unsubscribe).toHaveBeenCalledTimes(1)
  })
})
