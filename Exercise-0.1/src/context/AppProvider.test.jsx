import { afterEach, describe, expect, it } from 'vitest'
import { act, renderHook } from '@testing-library/react'
import { AppProvider } from './AppProvider'
import {
  useAppState,
  useAppDispatch,
} from './useAppContext'

afterEach(() => {
  delete document.documentElement.dataset.theme
})

function useApplication() {
  return {
    state: useAppState(),
    dispatch: useAppDispatch(),
  }
}

describe('Split Context contract', () => {
  it('provides the initial application state', () => {
    const { result } = renderHook(useApplication, {
      wrapper: AppProvider,
    })

    expect(result.current.state.theme).toBe('dark')
    expect(result.current.state.activeTab).toBe('reels')
  })

  it('provides a dispatch function', () => {
    const { result } = renderHook(useAppDispatch, {
      wrapper: AppProvider,
    })

    expect(typeof result.current).toBe('function')
  })

  it('updates application state through dispatch', () => {
    const { result } = renderHook(useApplication, {
      wrapper: AppProvider,
    })

    act(() => {
      result.current.dispatch({
        type: 'SET_ACTIVE_TAB',
        payload: 'evidence',
      })
    })

    expect(result.current.state.activeTab).toBe('evidence')
  })

  it('preserves dispatch identity after state updates', () => {
    const { result } = renderHook(useApplication, {
      wrapper: AppProvider,
    })

    const originalDispatch = result.current.dispatch

    act(() => {
      originalDispatch({
        type: 'TOGGLE_THEME',
      })
    })

    expect(result.current.state.theme).toBe('light')
    expect(result.current.dispatch).toBe(originalDispatch)
  })

  it('rejects state access outside AppProvider', () => {
    expect(() => {
      renderHook(useAppState)
    }).toThrow('useAppState must be used within AppProvider')
  })

  it('rejects dispatch access outside AppProvider', () => {
    expect(() => {
      renderHook(useAppDispatch)
    }).toThrow('useAppDispatch must be used within AppProvider')
  })
})

describe('Theme synchronization contract', () => {
  it('synchronizes the initial dark theme to the DOM', () => {
    renderHook(useApplication, {
      wrapper: AppProvider,
    })

    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('synchronizes dark and light theme transitions', () => {
    const { result } = renderHook(useApplication, {
      wrapper: AppProvider,
    })

    act(() => {
      result.current.dispatch({
        type: 'TOGGLE_THEME',
      })
    })

    expect(result.current.state.theme).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')

    act(() => {
      result.current.dispatch({
        type: 'TOGGLE_THEME',
      })
    })

    expect(result.current.state.theme).toBe('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('preserves theme during unrelated state updates', () => {
    const { result } = renderHook(useApplication, {
      wrapper: AppProvider,
    })

    act(() => {
      result.current.dispatch({
        type: 'TOGGLE_THEME',
      })
    })

    act(() => {
      result.current.dispatch({
        type: 'SET_ACTIVE_TAB',
        payload: 'evidence',
      })
    })

    expect(result.current.state.activeTab).toBe('evidence')
    expect(result.current.state.theme).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})
