import { describe, expect, it } from 'vitest'
import { evidenceClips } from '../data/evidenceClips'
import {
  filterEvidence,
  paginateEvidence,
} from './pagination'

describe('Evidence filtering contract', () => {
  it('returns all items without a filter', () => {
    expect(filterEvidence(evidenceClips, '')).toHaveLength(20)
  })

  it.each(['Himass', 'TanVuu'])(
    'filters evidence for %s',
    tag => {
      const result = filterEvidence(evidenceClips, tag)

      expect(result).toHaveLength(10)
      expect(result.every(item => item.tag === tag)).toBe(true)
    }
  )

  it('returns an empty array for an unmatched filter', () => {
    expect(filterEvidence(evidenceClips, 'Unknown')).toEqual([])
  })

  it('does not mutate the original dataset', () => {
    const source = Object.freeze([...evidenceClips])

    filterEvidence(source, 'Himass')

    expect(source).toEqual(evidenceClips)
  })

  it('filters before calculating pagination', () => {
    const filtered = filterEvidence(evidenceClips, 'Himass')
    const result = paginateEvidence(filtered, 2, 6)

    expect(result.totalItems).toBe(10)
    expect(result.totalPages).toBe(2)
    expect(result.visibleItems).toHaveLength(4)

    expect(
      result.visibleItems.every(item => item.tag === 'Himass')
    ).toBe(true)
  })
})

describe('Derived pagination contract', () => {
  it('returns one logical page for an empty dataset', () => {
    const result = paginateEvidence([], 1, 6)

    expect(result.totalPages).toBe(1)
    expect(result.currentPage).toBe(1)
    expect(result.visibleItems).toEqual([])
    expect(result.hasPreviousPage).toBe(false)
    expect(result.hasNextPage).toBe(false)
  })

  it.each([3, 6])(
    'handles a dataset of %i items',
    count => {
      const result = paginateEvidence(
        evidenceClips.slice(0, count),
        1,
        6
      )

      expect(result.totalPages).toBe(1)
      expect(result.visibleItems).toHaveLength(count)
    }
  )

  it('calculates the correct number of pages', () => {
    expect(
      paginateEvidence(evidenceClips, 1, 6).totalPages
    ).toBe(4)
  })

  it('uses six items as the default page size', () => {
    expect(
      paginateEvidence(evidenceClips).visibleItems
    ).toHaveLength(6)
  })

  it('returns the first page correctly', () => {
    const result = paginateEvidence(evidenceClips, 1, 6)

    expect(result.visibleItems).toEqual(evidenceClips.slice(0, 6))
    expect(result.startIndex).toBe(0)
    expect(result.endIndex).toBe(6)
    expect(result.hasPreviousPage).toBe(false)
    expect(result.hasNextPage).toBe(true)
  })

  it('returns the middle page correctly', () => {
    const result = paginateEvidence(evidenceClips, 2, 6)

    expect(result.visibleItems).toEqual(evidenceClips.slice(6, 12))
    expect(result.startIndex).toBe(6)
    expect(result.endIndex).toBe(12)
    expect(result.hasPreviousPage).toBe(true)
    expect(result.hasNextPage).toBe(true)
  })

  it('handles a partial last page', () => {
    const result = paginateEvidence(evidenceClips, 4, 6)

    expect(result.visibleItems).toEqual(evidenceClips.slice(18))
    expect(result.visibleItems).toHaveLength(2)
    expect(result.hasPreviousPage).toBe(true)
    expect(result.hasNextPage).toBe(false)
  })

  it('does not duplicate or omit items between pages', () => {
    const items = [1, 2, 3, 4].flatMap(page =>
      paginateEvidence(evidenceClips, page, 6).visibleItems
    )

    expect(items).toEqual(evidenceClips)
    expect(new Set(items.map(item => item._id)).size).toBe(20)
  })

  it.each([0, -2])(
    'clamps invalid lower page %i to page one',
    page => {
      expect(
        paginateEvidence(evidenceClips, page, 6).currentPage
      ).toBe(1)
    }
  )

  it('clamps pages above the maximum', () => {
    expect(
      paginateEvidence(evidenceClips, 99, 6).currentPage
    ).toBe(4)
  })

  it.each([0, -1, 2.5, NaN, Infinity])(
    'uses the default for invalid page size %s',
    pageSize => {
      const result = paginateEvidence(
        evidenceClips,
        1,
        pageSize
      )

      expect(result.totalPages).toBe(4)
      expect(result.visibleItems).toHaveLength(6)
    }
  )

  it('supports a valid custom page size', () => {
    const result = paginateEvidence(evidenceClips, 1, 4)

    expect(result.totalPages).toBe(5)
    expect(result.visibleItems).toHaveLength(4)
  })
})
