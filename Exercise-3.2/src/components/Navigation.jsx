import {
  useAppState,
  useAppDispatch,
} from '../context/useAppContext'

const tabs = [
  { id: 'reels', label: 'Reels' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'chat', label: 'Chat' },
  { id: 'telemetry', label: 'Telemetry' },
]

export default function Navigation() {
  const { activeTab } = useAppState()
  const dispatch = useAppDispatch()

  return (
    <nav className="navigation" aria-label="Archive sections">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={activeTab === tab.id}
          onClick={() => dispatch({
            type: 'SET_ACTIVE_TAB',
            payload: tab.id,
          })}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
