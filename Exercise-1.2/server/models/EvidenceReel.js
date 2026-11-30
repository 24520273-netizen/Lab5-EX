import mongoose from 'mongoose'

const evidenceReelSchema = new mongoose.Schema({})

export const EvidenceReel = mongoose.model(
  'EvidenceReel',
  evidenceReelSchema
)
