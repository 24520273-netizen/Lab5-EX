import { useRef, useState } from 'react'
import { endorseReel } from '../api/reelsApi.js'

export function EndorsementControl({
  reel,
  onEndorsed,
}) {
  const pendingRef = useRef(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function handleEndorse() {
    if (pendingRef.current) return

    pendingRef.current = true
    setPending(true)
    setError('')

    try {
      const updated = await endorseReel(reel._id)

      onEndorsed(updated)
    } catch {
      setError('Unable to confirm endorsement. Please try again.')
    } finally {
      pendingRef.current = false
      setPending(false)
    }
  }

  return (
    <div className="reel-endorsement">
      <span
        className="endorsement-count"
        aria-live="polite"
        aria-atomic="true"
      >
        {reel.endorsements} endorsements
      </span>

      <button
        type="button"
        className="endorse-button"
        aria-label="Endorse reel"
        disabled={pending}
        aria-busy={pending}
        onClick={handleEndorse}
      >
        {pending ? 'Sending...' : 'Endorse'}
      </button>

      {error && (
        <p className="endorsement-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
