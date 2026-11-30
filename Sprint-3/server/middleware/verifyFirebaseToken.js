import { getAdminAuth } from '../config/firebaseAdmin.js'

export function createVerifyFirebaseToken({
  verifyIdToken = token => getAdminAuth().verifyIdToken(token),
} = {}) {
  return async function verifyFirebaseToken(req, res, next) {
    const authorization = req.get('Authorization') ?? ''

    const match = authorization.match(
      /^Bearer\s+(\S+)$/i
    )

    if (!match) {
      return res.status(401).json({
        error: 'Unauthorized',
      })
    }

    try {
      const identity = await verifyIdToken(match[1])

      if (!identity?.uid) {
        return res.status(401).json({
          error: 'Invalid authentication token',
        })
      }

      req.user = identity
    } catch {
      return res.status(401).json({
        error: 'Invalid authentication token',
      })
    }

    next()
  }
}

export const verifyFirebaseToken =
  createVerifyFirebaseToken()
