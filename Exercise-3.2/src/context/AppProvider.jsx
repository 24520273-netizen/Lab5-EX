import { useEvidenceMcp } from '../hooks/useEvidenceMcp.js'
import { useEffect, useReducer } from 'react'
import { appReducer, initialState } from './appReducer'
import {
  AppStateContext,
  AppDispatchContext,
} from './AppContext'

export function AppProvider({ children, initialAppState = initialState }) {
  const [state, dispatch] = useReducer(
    appReducer,
    initialAppState
  )

  useEvidenceMcp(state.evidenceList)

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme
  }, [state.theme])

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>
        {children}
      </AppDispatchContext.Provider>
    </AppStateContext.Provider>
  )
}
