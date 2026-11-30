import { EvidenceReel } from './models/EvidenceReel.js'
import { createMessageStream } from './changeStream.js'

const evidencePipeline = [{
  $match: {
    operationType: {
      $in: ['insert', 'update'],
    },
  },
}]

function projectEvidenceEvent(change) {
  if (!['insert', 'update'].includes(change.operationType)) {
    return null
  }

  const doc = change.fullDocument

  if (!doc?._id || doc.synthetic !== true) {
    return null
  }

  return {
    channel: 'evidence-reels',
    event: 'evidence-updated',
    payload: {
      operationType: change.operationType,
      document: {
        _id: doc._id.toString(),
        title: doc.title,
        playerTag: doc.playerTag,
        fps: doc.fps,
        verticalRecoilDeg: doc.verticalRecoilDeg,
        endorsements: doc.endorsements,
        synthetic: true,
      },
    },
  }
}

export function createEvidenceStream({
  EvidenceModel = EvidenceReel,
  ...options
} = {}) {
  return createMessageStream({
    ...options,
    MessageModel: EvidenceModel,
    pipeline: evidencePipeline,
    watchOptions: {
      fullDocument: 'updateLookup',
    },
    projectEvent: projectEvidenceEvent,
  })
}
