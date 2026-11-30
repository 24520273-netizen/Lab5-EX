import { reels } from '../data/reels'
import { ReelCard } from './ReelCard'

export function ReelsFeed({ items = reels }) {
  return (
    <section
      className="reels-feed"
      aria-label="Vertical reels feed"
      tabIndex={0}
    >
      {items.map(reel => (
        <ReelCard
          key={reel._id}
          reel={reel}
        />
      ))}
    </section>
  )
}
