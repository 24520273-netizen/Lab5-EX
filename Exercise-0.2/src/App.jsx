import { EvidenceGrid } from './components/EvidenceGrid'
import ThemeToggle from './components/ThemeToggle'
import Navigation from './components/Navigation'
import StateDisplay from './components/StateDisplay'

export default function App() {
  return (
    <div className="app-shell">
      <header>
        <div>
          <p className="eyebrow">UIT-S3T / Exercise 0.2</p>
          <h1>Evidence Archive</h1>
          <p>Pure Reducer and Split Context Architecture</p>
        </div>
        <ThemeToggle />
      </header>

      <main>
        <Navigation />
        <StateDisplay />
        <EvidenceGrid />

        <section className="panel">
          <p className="eyebrow">Engineering architecture</p>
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
      </main>

      <footer>
        Lab 5 - Exercise 0.2 | Synthetic demonstration
      </footer>
    </div>
  )
}
