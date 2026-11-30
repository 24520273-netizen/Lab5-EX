import {
  describe,
  expect,
  it,
} from 'vitest'

import {
  searchEvidenceClips,
} from './searchEvidenceClips.js'

const fixture = Object.freeze([
  Object.freeze({
    _id: 'demo-001',
    title: 'Synthetic Himass clip',
    tag: 'Himass',
    fps: 60,
    synthetic: true,
    firebaseToken: 'synthetic-private-field',
    pusherSecret: 'synthetic-private-field',
  }),
  Object.freeze({
    _id: 'demo-002',
    title: 'Synthetic TanVuu clip',
    tag: 'TanVuu',
    fps: 60,
    synthetic: true,
  }),
])

describe('Read-only evidence query contract', () => {
  it.each([
    ['Himass', 'demo-001'],
    ['  tanvuu  ', 'demo-002'],
  ])('returns matching evidence for %s', (player, id) => {
    const result = searchEvidenceClips(fixture, player)

    expect(result.totalResults).toBe(1)
    expect(result.clips.map(clip => clip._id))
      .toEqual([id])
  })

  it('returns an empty result for unknown players', () => {
    expect(searchEvidenceClips(fixture, 'Unknown'))
      .toEqual({
        player: 'Unknown',
        totalResults: 0,
        clips: [],
      })
  })

  it('rejects invalid player input', () => {
    for (const player of [null, 42, '', '  ', {}]) {
      expect(() => {
        searchEvidenceClips(fixture, player)
      }).toThrow()
    }
  })

  it('preserves original evidence and returns detached records', () => {
    const before = JSON.stringify(fixture)

    const result = searchEvidenceClips(fixture, 'Himass')

    expect(result.clips).not.toBe(fixture)
    expect(result.clips[0]).not.toBe(fixture[0])
    expect(result.clips[0].synthetic).toBe(true)
    expect(JSON.stringify(fixture)).toBe(before)
  })

  it('excludes private and non-allowlisted fields', () => {
    const result = searchEvidenceClips(fixture, 'Himass')

    expect(result.clips[0]._id).toBe('demo-001')

    expect(result.clips[0])
      .not.toHaveProperty('firebaseToken')

    expect(result.clips[0])
      .not.toHaveProperty('pusherSecret')

    expect(JSON.stringify(result))
      .not.toContain('synthetic-private-field')
  })
})
