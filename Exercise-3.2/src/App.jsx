import { EvidenceGrid } from './components/EvidenceGrid'
import { ReelsFeed } from './components/ReelsFeed'
import ThemeToggle from './components/ThemeToggle'
import Navigation from './components/Navigation'
import StateDisplay from './components/StateDisplay'
import { useAppState, useAppDispatch } from './context/useAppContext'
import { ChatRoom } from './components/ChatRoom'

function DashboardSummary() {
  const { evidenceList, pageSize } = useAppState()

  const playerCount = new Set(
    evidenceList.map(clip => clip.tag)
  ).size

  return (
    <section
      className="dashboard-summary"
      aria-label="Archive overview"
    >
      <dl className="summary-grid">
        <div className="summary-card">
          <dt>Total evidence</dt>
          <dd>{evidenceList.length}</dd>
        </div>

        <div className="summary-card">
          <dt>Player categories</dt>
          <dd>{playerCount}</dd>
        </div>

        <div className="summary-card">
          <dt>Items per page</dt>
          <dd>{pageSize}</dd>
        </div>
      </dl>
    </section>
  )
}

function DashboardContent() {
  const { activeTab, messagesByRoom } = useAppState()
  const dispatch = useAppDispatch()

  if (activeTab === 'chat') {
    return (
      <ChatRoom
        messagesByRoom={messagesByRoom}
        dispatch={dispatch}
      />
    )
  }

  if (activeTab === 'reels') {
    return <ReelsFeed />
  }

  return (
    <>
      <section
        className="dashboard-intro"
        aria-labelledby="dashboard-heading"
      >
        <p className="eyebrow dashboard-kicker">
          Evidence management workspace
        </p>

        <h2 id="dashboard-heading">
          Evidence Dashboard
        </h2>

        <p>
          Browse, filter and review synthetic evidence records
          in a responsive technical archive.
        </p>

        <span className="demo-notice">
          Educational demonstration - Synthetic data only
        </span>
      </section>

      <DashboardSummary />

      <EvidenceGrid />

      <section className="panel architecture-panel">
        <p className="eyebrow dashboard-kicker">
          Engineering architecture
        </p>

        <h2>Split Context</h2>

        <div className="state-grid">
          <article>
            <h3>AppStateContext</h3>
            <p>Application state subscription.</p>
          </article>

          <article>
            <h3>AppDispatchContext</h3>
            <p>Stable dispatch-only subscription.</p>
          </article>
        </div>

        <p>
          Pure reducer. Immutable updates.
          External theme synchronization.
        </p>
      </section>
    </>
  )
}

export default function App() {
  return (
    <div className="app-shell dashboard-shell">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <p className="eyebrow dashboard-kicker">
            UIT-S3T / Lab 5 / Exercise 3.2
          </p>

          <h1>#JusticeForHimassTanVuu</h1>

          <p className="dashboard-subtitle">
            Technical Evidence Archive
          </p>
        </div>

        <ThemeToggle />
      </header>

      <main>
        <Navigation />

        <DashboardContent />

        <div className="dashboard-state">
          <StateDisplay />
        </div>
      </main>

      <footer className="dashboard-footer">
        UIT-S3T | Lab 5 - Exercise 3.2 | Synthetic demonstration
      </footer>
    </div>
  )
}
