import { useEffect, useState } from 'react'
import { fetchReels } from '../api/reelsApi.js'
import { ReelCard } from './ReelCard.jsx'

export function ReelsFeed() {
  const [reels, setReels] = useState([])
  const [status, setStatus] = useState('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const data = await fetchReels(controller.signal)

        if (controller.signal.aborted) return

        setReels(data)
        setStatus('ready')
      } catch {
        if (controller.signal.aborted) return

        setStatus('error')
      }
    }

    load()

    return () => {
      controller.abort()
    }
  }, [attempt])

  function retry() {
    setStatus('loading')
    setAttempt(value => value + 1)
  }

  function handleEndorsed(updated) {
    setReels(current =>
      current.map(reel =>
        reel._id === updated._id
          ? {
              ...reel,
              endorsements: updated.endorsements,
            }
          : reel
      )
    )
  }

  return (
    <section
      className="reels-feed"
      aria-label="Vertical reels feed"
      tabIndex={0}
    >
      {status === 'loading' && (
        <div className="reels-status" role="status">
          Loading reels...
        </div>
      )}

      {status === 'error' && (
        <div className="reels-status" role="alert">
          <p>Unable to load reels.</p>
          <button type="button" onClick={retry}>
            Retry
          </button>
        </div>
      )}

      {status === 'ready' && reels.length === 0 && (
        <div className="reels-status" role="status">
          No reels available.
        </div>
      )}

      {status === 'ready' && reels.map(reel => (
        <ReelCard
          key={reel._id}
          reel={reel}
          onEndorsed={handleEndorsed}
        />
      ))}
    </section>
  )
}
