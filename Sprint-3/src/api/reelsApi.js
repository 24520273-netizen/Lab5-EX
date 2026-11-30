async function requestJson(path, options = {}) {
  const response = await fetch(path, options)

  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`)
  }

  return await response.json()
}

export async function fetchReels(signal) {
  const reels = await requestJson('/api/v2/reels', {
    signal,
  })

  if (!Array.isArray(reels)) {
    throw new Error('Invalid reels response')
  }

  const ids = new Set()

  for (const reel of reels) {
    if (
      !reel ||
      typeof reel._id !== 'string' ||
      !/^[a-f0-9]{24}$/i.test(reel._id) ||
      typeof reel.videoUrl !== 'string' ||
      !Number.isSafeInteger(reel.endorsements) ||
      reel.endorsements < 0 ||
      ids.has(reel._id)
    ) {
      throw new Error('Invalid reel data')
    }

    ids.add(reel._id)
  }

  return reels
}

export async function endorseReel(id) {
  if (!/^[a-f0-9]{24}$/i.test(id)) {
    throw new Error('Invalid reel ID')
  }

  const updated = await requestJson(
    `/api/v2/reels/${id}/endorse`,
    { method: 'PATCH' }
  )

  if (
    updated?._id !== id ||
    !Number.isSafeInteger(updated.endorsements) ||
    updated.endorsements < 0
  ) {
    throw new Error('Invalid endorsement response')
  }

  return updated
}
