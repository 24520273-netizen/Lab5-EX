const publicStringFields = [
  '_id',
  'title',
  'tag',
  'description',
  'type',
  'category',
]

const publicNumericFields = [
  'fps',
  'verticalRecoilDeg',
  'duration',
  'durationMs',
  'endorsements',
]

function projectPublicClip(clip) {
  const result = {}

  for (const field of publicStringFields) {
    if (typeof clip[field] === 'string') {
      result[field] = clip[field]
    }
  }

  for (const field of publicNumericFields) {
    if (
      typeof clip[field] === 'number' &&
      Number.isFinite(clip[field])
    ) {
      result[field] = clip[field]
    }
  }

  return {
    ...result,
    synthetic: true,
  }
}

export function searchEvidenceClips(evidenceList, player) {
  if (
    typeof player !== 'string' ||
    !player.trim() ||
    player.trim().length > 100
  ) {
    throw new TypeError('A valid player string is required.')
  }

  const normalizedPlayer = player.trim()
  const target = normalizedPlayer.toLowerCase()

  const source = Array.isArray(evidenceList)
    ? evidenceList
    : []

  const clips = source
    .filter(clip =>
      clip &&
      typeof clip === 'object' &&
      typeof clip.tag === 'string' &&
      clip.tag.trim().toLowerCase() === target
    )
    .map(projectPublicClip)

  return {
    player: normalizedPlayer,
    totalResults: clips.length,
    clips,
  }
}
