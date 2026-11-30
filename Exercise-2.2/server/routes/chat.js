import { Router } from 'express'

export function createChatRouter() {
  const router = Router()

  router.post('/', (req, res) => {
    res.status(501).json({
      error: 'Not implemented',
    })
  })

  return router
}
