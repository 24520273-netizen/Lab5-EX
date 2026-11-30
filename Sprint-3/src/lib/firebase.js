import {
  getApps,
  initializeApp,
} from 'firebase/app'

import {
  getAuth,
  GoogleAuthProvider,
} from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const configured = Object.values(firebaseConfig).every(
  value => typeof value === 'string' && value.trim()
)

const existingApp = getApps().find(
  app => app.name === '[DEFAULT]'
)

const app = configured
  ? existingApp ?? initializeApp(firebaseConfig)
  : null

export const auth = app ? getAuth(app) : null

export const googleProvider = new GoogleAuthProvider()
