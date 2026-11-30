import {
  applicationDefault,
  getApps,
  initializeApp,
} from 'firebase-admin/app'

import { getAuth } from 'firebase-admin/auth'

export function getAdminAuth() {
  const projectId = process.env.FIREBASE_PROJECT_ID

  if (!projectId) {
    throw new Error('Missing Firebase project configuration')
  }

  const existingApp = getApps().find(
    app => app.name === 'lab5-ex22'
  )

  const app = existingApp ?? initializeApp({
    credential: applicationDefault(),
    projectId,
  }, 'lab5-ex22')

  return getAuth(app)
}
