import { describe, expect, it } from 'vitest'
import { evidenceClips } from './evidenceClips'

describe('Synthetic evidence dataset', () => {
  it('contains twenty evidence items', () => {
    expect(Array.isArray(evidenceClips)).toBe(true)
    expect(evidenceClips).toHaveLength(20)
  })

  it('provides unique stable string identifiers', () => {
    const ids = evidenceClips.map(item => item._id)

    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.every(id => typeof id === 'string')).toBe(true)
  })

  it('contains ten items for each player tag', () => {
    expect(
      evidenceClips.filter(item => item.tag === 'Himass')
    ).toHaveLength(10)

    expect(
      evidenceClips.filter(item => item.tag === 'TanVuu')
    ).toHaveLength(10)
  })

  it('explicitly identifies all items as synthetic', () => {
    expect(
      evidenceClips.every(item => item.synthetic === true)
    ).toBe(true)
  })
})
