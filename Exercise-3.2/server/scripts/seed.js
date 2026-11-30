import { reels } from '../../../Exercise-1.1/src/data/reels.js'
import {
  connectDatabase,
  disconnectDatabase,
} from '../config/database.js'
import { EvidenceReel } from '../models/EvidenceReel.js'

async function seed() {
  await connectDatabase()
  await EvidenceReel.init()

  let inserted = 0
  let existing = 0

  for (const reel of reels) {
    const now = new Date()

    const data = {
      title: reel.title,
      videoUrl: reel.videoUrl,
      fps: reel.fps,
      verticalRecoilDeg: reel.verticalRecoilDeg,
      playerTag: reel.playerTag,
      description: reel.description,
      endorsements: 0,
      synthetic: true,
      createdAt: now,
      updatedAt: now,
    }

    const result = await EvidenceReel.updateOne(
      {
        videoUrl: reel.videoUrl,
        synthetic: true,
      },
      {
        $setOnInsert: data,
      },
      {
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
        timestamps: false,
      }
    )

    inserted += result.upsertedCount
    existing += result.matchedCount
  }

  console.log(`Seed inserted: ${inserted}`)
  console.log(`Existing reels preserved: ${existing}`)
  console.log('Seed completed')
}

try {
  await seed()
} catch (error) {
  console.error('Seed failed:', error.name)
  process.exitCode = 1
} finally {
  await disconnectDatabase()
}
