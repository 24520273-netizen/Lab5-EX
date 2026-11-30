import { useEffect, useRef, useState } from 'react'

import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth'

import {
  auth,
  googleProvider,
} from '../lib/firebase.js'

function describeAuthError(error) {
  switch (error?.code) {
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup was closed. Please try again.'

    case 'auth/popup-blocked':
      return 'The sign-in popup was blocked.'

    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for Firebase Authentication.'

    case 'auth/operation-not-allowed':
      return 'Google sign-in is not enabled.'

    default:
      return `Authentication failed (${error?.code ?? 'unknown'}). Please try again.`
  }
}

export function useFirebaseAuth() {
  const [user, setUser] = useState(null)

  const [error, setError] = useState(
    auth ? '' : 'Firebase configuration is missing.'
  )

  const [loading, setLoading] = useState(Boolean(auth))

  const pendingRef = useRef(false)

  useEffect(() => {
    if (!auth) return

    const unsubscribe = onAuthStateChanged(
      auth,
      currentUser => {
        setUser(currentUser)
        setLoading(false)
      }
    )

    return unsubscribe
  }, [])

  async function login() {
    if (!auth || pendingRef.current) return

    pendingRef.current = true

    setError('')
    setLoading(true)

    try {
      await signInWithPopup(auth, googleProvider)
    } catch (error) {
      setError(describeAuthError(error))
    } finally {
      pendingRef.current = false
      setLoading(false)
    }
  }

  async function logout() {
    if (!auth || pendingRef.current) return

    pendingRef.current = true

    setError('')
    setLoading(true)

    try {
      await signOut(auth)
    } catch (error) {
      setError(describeAuthError(error))
    } finally {
      pendingRef.current = false
      setLoading(false)
    }
  }

  return {
    user,
    error,
    loading,
    login,
    logout,
  }
}
