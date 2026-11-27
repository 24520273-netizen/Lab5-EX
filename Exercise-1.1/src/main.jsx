import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppProvider } from './context/AppProvider'
import { initialState } from './context/appReducer'
import { evidenceClips } from './data/evidenceClips'
import './index.css'
import './styles/EvidenceGrid.css'
import './styles/Dashboard.css'
import './styles/Reels.css'
import App from './App.jsx'

const demoInitialState = {
  ...initialState,
  activeTab: 'evidence',
  evidenceList: evidenceClips,
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider initialAppState={demoInitialState}>
      <App />
    </AppProvider>
  </StrictMode>,
)
