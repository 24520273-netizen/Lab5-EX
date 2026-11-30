import { chatRouter } from './routes/chat.js'
import express from 'express'
import { reelsRouter } from './routes/reels.js'

export const app = express()

app.disable('x-powered-by')
app.use(express.json({ limit: '16kb' }))

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
  })
})

app.use('/api/v2/reels', reelsRouter)
app.use('/api/chat', chatRouter)

app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
  })
})

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error)
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'Invalid JSON body',
    })
  }

  if (error.type === 'entity.too.large') {
    return res.status(413).json({
      error: 'Request body too large',
    })
  }

  console.error('API request failed:', error.name)

  res.status(500).json({
    error: 'Internal server error',
  })
})
