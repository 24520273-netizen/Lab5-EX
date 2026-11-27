export function ReelCard({ reel }) {
  return (
    <article
      className="reel-card"
      aria-labelledby={`title-${reel._id}`}
    >
      <video
        className="reel-video"
        src={reel.videoUrl}
        muted
        playsInline
        loop
        controls
        preload="metadata"
        aria-label={`Synthetic video: ${reel.title}`}
      />

      <div className="reel-overlay">
        <div className="reel-badges">
          <span className="reel-player">
            {reel.playerTag}
          </span>

          <span className="reel-demo">
            SYNTHETIC DEMO
          </span>
        </div>

        <div className="reel-information">
          <h2 id={`title-${reel._id}`}>
            {reel.title}
          </h2>

          <p>{reel.description}</p>

          <small>
            Source video: {reel.fps} fps
          </small>

          <small>
            Reel ID: {reel._id}
          </small>
        </div>
      </div>
    </article>
  )
}
