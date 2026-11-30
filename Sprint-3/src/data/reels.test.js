import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { reels } from './reels'

describe('Reel dataset contract', () => {
  it('provides three to five synthetic reels', () => {
    expect(reels.length).toBeGreaterThanOrEqual(3)
    expect(reels.length).toBeLessThanOrEqual(5)

    expect(
      reels.every(reel => reel.synthetic === true)
    ).toBe(true)
  })

  it('uses unique and stable reel identifiers', () => {
    const ids = reels.map(reel => reel._id)

    expect(new Set(ids).size).toBe(reels.length)

    for (const id of ids) {
      expect(id).toMatch(/^reel-\d{3}$/)
    }
  })

  it('provides valid reel metadata', () => {
    for (const reel of reels) {
      expect(reel.title.length).toBeGreaterThan(0)
      expect(reel.description.length).toBeGreaterThan(0)
      expect(['Himass', 'TanVuu']).toContain(reel.playerTag)
      expect(reel.fps).toBe(60)
      expect(Number.isFinite(reel.verticalRecoilDeg)).toBe(true)
      expect(reel.endorsements).toBe(0)
    }
  })

  it('references existing local MP4 assets', () => {
    for (const reel of reels) {
      expect(reel.videoUrl).toMatch(
        /^\/videos\/reel-\d{2}\.mp4$/
      )

      const path = resolve(
        'public',
        reel.videoUrl.slice(1)
      )

      expect(existsSync(path)).toBe(true)

      const bytes = readFileSync(path)

      expect(bytes.length).toBeGreaterThan(1024)
      expect(bytes.subarray(4, 8).toString('ascii')).toBe('ftyp')
    }
  })
})
