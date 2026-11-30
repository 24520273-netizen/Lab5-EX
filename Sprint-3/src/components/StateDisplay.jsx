import { useAppState } from '../context/useAppContext'

export default function StateDisplay() {
  const { theme, activeTab } = useAppState()

  return (
    <section className="panel">
      <p className="eyebrow">Application state</p>

      <div className="state-grid">
        <article>
          <span>Current theme</span>
          <output aria-label="Current theme">{theme}</output>
        </article>

        <article>
          <span>Active tab</span>
          <output aria-label="Active tab">{activeTab}</output>
        </article>
      </div>

      <pre>{JSON.stringify({ theme, activeTab }, null, 2)}</pre>
    </section>
  )
}
