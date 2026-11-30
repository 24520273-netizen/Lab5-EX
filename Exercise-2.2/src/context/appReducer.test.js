import { describe, expect, it } from 'vitest'
import { appReducer, initialState } from './appReducer'

describe('Application reducer contract', () => {
  it('uses dark as the initial theme', () => {
    expect(initialState.theme).toBe('dark')
  })

  it('uses reels as the initial active tab', () => {
    expect(initialState.activeTab).toBe('reels')
  })

  it('toggles dark theme to light', () => {
    const result = appReducer(initialState, {
      type: 'TOGGLE_THEME',
    })

    expect(result.theme).toBe('light')
  })

  it('toggles light theme to dark', () => {
    const state = {
      ...initialState,
      theme: 'light',
    }

    const result = appReducer(state, {
      type: 'TOGGLE_THEME',
    })

    expect(result.theme).toBe('dark')
  })

  it('updates the active tab', () => {
    const result = appReducer(initialState, {
      type: 'SET_ACTIVE_TAB',
      payload: 'evidence',
    })

    expect(result.activeTab).toBe('evidence')
  })

  it('returns the existing state for unknown actions', () => {
    const result = appReducer(initialState, {
      type: 'UNKNOWN_ACTION',
    })

    expect(result).toBe(initialState)
  })

  it('does not mutate the original state', () => {
    const state = Object.freeze({
      ...initialState,
    })

    const result = appReducer(state, {
      type: 'TOGGLE_THEME',
    })

    expect(state.theme).toBe('dark')
    expect(result).not.toBe(state)
    expect(result.theme).toBe('light')
  })

  it('preserves unrelated state fields', () => {
    const evidenceList = Object.freeze([])

    const state = Object.freeze({
      ...initialState,
      evidenceList,
      currentPage: 3,
    })

    const toggled = appReducer(state, {
      type: 'TOGGLE_THEME',
    })

    const switched = appReducer(state, {
      type: 'SET_ACTIVE_TAB',
      payload: 'evidence',
    })

    expect(toggled.activeTab).toBe(state.activeTab)
    expect(toggled.evidenceList).toBe(evidenceList)
    expect(toggled.currentPage).toBe(3)

    expect(switched.theme).toBe(state.theme)
    expect(switched.evidenceList).toBe(evidenceList)
    expect(switched.currentPage).toBe(3)
  })

  it('does not perform DOM side effects', () => {
    const root = document.documentElement
    const previousTheme = root.dataset.theme

    try {
      root.dataset.theme = 'sentinel'

      appReducer(initialState, {
        type: 'TOGGLE_THEME',
      })

      appReducer(initialState, {
        type: 'SET_ACTIVE_TAB',
        payload: 'evidence',
      })

      expect(root.dataset.theme).toBe('sentinel')
    } finally {
      if (previousTheme === undefined) {
        delete root.dataset.theme
      } else {
        root.dataset.theme = previousTheme
      }
    }
  })

  it('produces deterministic results', () => {
    const state = Object.freeze({
      ...initialState,
    })

    const action = Object.freeze({
      type: 'TOGGLE_THEME',
    })

    expect(appReducer(state, action)).toEqual(
      appReducer(state, action)
    )
  })
})
