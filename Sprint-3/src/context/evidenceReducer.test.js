import { describe, expect, it } from 'vitest'
import {
  appReducer,
  initialState,
} from './appReducer'
import { evidenceClips } from '../data/evidenceClips'

function createState(overrides = {}) {
  return {
    ...initialState,
    activeRoom: 'telemetry',
    evidenceList: evidenceClips,
    filterTag: '',
    currentPage: 1,
    pageSize: 6,
    ...overrides,
  }
}

describe('Evidence reducer contract', () => {
  it('initializes evidenceList as an empty array', () => {
    expect(initialState.evidenceList).toEqual([])
  })

  it('provides the required pagination defaults', () => {
    expect(initialState.activeRoom).toBe('telemetry')
    expect(initialState.filterTag).toBe('')
    expect(initialState.currentPage).toBe(1)
    expect(initialState.pageSize).toBe(6)
  })

  it('updates the evidence list immutably', () => {
    const state = Object.freeze(createState({
      evidenceList: Object.freeze([]),
    }))

    const result = appReducer(state, {
      type: 'SET_EVIDENCE_LIST',
      payload: evidenceClips,
    })

    expect(result).not.toBe(state)
    expect(result.evidenceList).toEqual(evidenceClips)
    expect(state.evidenceList).toEqual([])
  })

  it('resets the current page when changing the filter', () => {
    const state = createState({ currentPage: 4 })

    const result = appReducer(state, {
      type: 'SET_FILTER_TAG',
      payload: 'Himass',
    })

    expect(result.filterTag).toBe('Himass')
    expect(result.currentPage).toBe(1)
  })

  it('changes the current page', () => {
    const result = appReducer(createState(), {
      type: 'SET_CURRENT_PAGE',
      payload: 2,
    })

    expect(result.currentPage).toBe(2)
  })

  it('clamps pages to the filtered result range', () => {
    const state = createState({ filterTag: 'Himass' })

    const result = appReducer(state, {
      type: 'SET_CURRENT_PAGE',
      payload: 99,
    })

    expect(result.currentPage).toBe(2)
  })

  it('prevents page zero', () => {
    const result = appReducer(createState(), {
      type: 'SET_CURRENT_PAGE',
      payload: 0,
    })

    expect(result.currentPage).toBe(1)
  })

  it('preserves a valid page after changing page size', () => {
    const state = createState({ currentPage: 4 })

    const result = appReducer(state, {
      type: 'SET_PAGE_SIZE',
      payload: 10,
    })

    expect(result.pageSize).toBe(10)
    expect(result.currentPage).toBe(2)
  })

  it('rejects an invalid page size', () => {
    const result = appReducer(createState(), {
      type: 'SET_PAGE_SIZE',
      payload: 0,
    })

    expect(result.pageSize).toBe(6)
  })

  it('maintains a valid page after evidence removal', () => {
    const state = createState({ currentPage: 4 })

    const result = appReducer(state, {
      type: 'SET_EVIDENCE_LIST',
      payload: evidenceClips.slice(0, 3),
    })

    expect(result.currentPage).toBe(1)
    expect(result.evidenceList).toHaveLength(3)
  })

  it('preserves unrelated fields during pagination', () => {
    const state = Object.freeze(createState({
      theme: 'light',
      activeTab: 'telemetry',
    }))

    const result = appReducer(state, {
      type: 'SET_CURRENT_PAGE',
      payload: 2,
    })

    expect(result.currentPage).toBe(2)
    expect(result.theme).toBe('light')
    expect(result.activeTab).toBe('telemetry')
    expect(result.evidenceList).toBe(state.evidenceList)
    expect(state.currentPage).toBe(1)
  })
})
