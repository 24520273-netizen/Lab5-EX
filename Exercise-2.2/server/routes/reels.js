import { Router } from 'express'
import mongoose from 'mongoose'
import { EvidenceReel } from '../models/EvidenceReel.js'

export const reelsRouter = Router()

reelsRouter.get('/', async (req, res) => {
  const reels = await EvidenceReel.find().sort({
    createdAt: -1,
    endorsements: -1,
  })

  res.status(200).json(reels)
})

reelsRouter.patch('/:id/endorse', async (req, res) => {
  const { id } = req.params

  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({
      error: 'Invalid reel ID',
    })
  }

  const updated = await EvidenceReel.findByIdAndUpdate(
    id,
    { $inc: { endorsements: 1 } },
    { new: true, runValidators: true }
  )

  if (!updated) {
    return res.status(404).json({
      error: 'Reel not found',
    })
  }

  res.status(200).json(updated)
})
