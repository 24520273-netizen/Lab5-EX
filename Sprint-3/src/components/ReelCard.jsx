import { EndorsementControl } from './EndorsementControl.jsx'
import { useEffect, useRef, useState } from 'react'

const VISIBILITY_THRESHOLD = 0.75
const activePlaybackByRoot = new WeakMap()

export function ReelCard({ reel, onEndorsed }) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const lifecycleRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [tickerPaused, setTickerPaused] = useState(false)

  const telemetryText = [
    'DEMO TELEMETRY',
    reel.playerTag,
    `${reel.fps} fps source`,
    `${reel.verticalRecoilDeg} deg demo recoil`,
  ].join(' | ')

  useEffect(() => {
    const container = containerRef.current
    const video = videoRef.current

    if (
      !container ||
      !video ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return
    }

    const root = container.closest('.reels-feed')

    let disposed = false
    let sufficientlyVisible = false
    let requestId = 0

    function releaseOwnership() {
      if (
        root &&
        activePlaybackByRoot.get(root) === controller
      ) {
        activePlaybackByRoot.delete(root)
      }
    }

    const controller = {
      desired: false,

      toggle() {
        if (controller.desired || !video.paused) {
          controller.stop()
        } else {
          requestPlayback()
        }
      },

      stop() {
        requestId += 1
        controller.desired = false
        releaseOwnership()
        video.pause()
      },
    }

    lifecycleRef.current = controller

    function claimOwnership() {
      if (!root) return

      const previous = activePlaybackByRoot.get(root)

      if (previous && previous !== controller) {
        previous.stop()
      }

      activePlaybackByRoot.set(root, controller)
    }

    function requestPlayback() {
      if (disposed || !sufficientlyVisible) {
        return
      }

      claimOwnership()

      controller.desired = true

      const currentRequest = ++requestId

      video.play()
        .then(() => {
          if (!lifecycleRef.current?.desired) {
            video.pause()
          }
        })
        .catch(() => {
          if (
            disposed ||
            currentRequest !== requestId
          ) {
            return
          }

          controller.desired = false
          releaseOwnership()
        })
    }

    function handleNativePlay() {
      if (video.paused) return

      if (disposed || !sufficientlyVisible) {
        controller.stop()
        return
      }

      claimOwnership()
      controller.desired = true
    }

    function handleNativePause() {
      if (!video.paused) return

      requestId += 1
      controller.desired = false
      releaseOwnership()
    }

    const observer = new IntersectionObserver(
      entries => {
        if (disposed) return

        for (const entry of entries) {
          if (entry.target !== container) {
            continue
          }

          const nextVisibility =
            entry.isIntersecting &&
            entry.intersectionRatio >= VISIBILITY_THRESHOLD

          const wasVisible = sufficientlyVisible

          sufficientlyVisible = nextVisibility

          if (!sufficientlyVisible) {
            controller.stop()
          } else if (!wasVisible) {
            requestPlayback()
          }
        }
      },
      {
        root,
        threshold: VISIBILITY_THRESHOLD,
      }
    )

    video.addEventListener('play', handleNativePlay)
    video.addEventListener('pause', handleNativePause)

    observer.observe(container)

    return () => {
      disposed = true
      sufficientlyVisible = false

      observer.disconnect()

      video.removeEventListener('play', handleNativePlay)
      video.removeEventListener('pause', handleNativePause)

      controller.stop()

      if (lifecycleRef.current === controller) {
        lifecycleRef.current = null
      }
    }
  }, [reel.videoUrl])

  return (
    <article
      ref={containerRef}
      className="reel-card"
      aria-labelledby={`title-${reel._id}`}
    >
      <video
        ref={videoRef}
        className="reel-video"
        src={reel.videoUrl}
        muted
        playsInline
        loop
        onPlay={event => {
          setIsPlaying(!event.currentTarget.paused)
        }}
        onPause={event => {
          setIsPlaying(!event.currentTarget.paused)
        }}
        onEnded={() => setIsPlaying(false)}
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

        <div className="reel-bottom">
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

          <div
            className="reel-ticker"
            data-paused={tickerPaused}
          >
            <div className="ticker-track">
              <span className="ticker-group">
                {telemetryText}
              </span>

              <span
                className="ticker-group ticker-duplicate"
                aria-hidden="true"
              >
                {telemetryText}
              </span>
            </div>
          </div>

          {onEndorsed && (
          <EndorsementControl
            reel={reel}
            onEndorsed={onEndorsed}
          />
        )}
        <div className="reel-actions">
            <button
              type="button"
              className="reel-playback-button"
              aria-label="Toggle reel playback"
              aria-pressed={isPlaying}
              onClick={() => lifecycleRef.current?.toggle()}
            >
              {isPlaying ? 'Pause' : 'Play'}
            </button>

            <button
              type="button"
              className="reel-ticker-button"
              aria-label="Toggle telemetry animation"
              aria-pressed={tickerPaused}
              onClick={() => setTickerPaused(value => !value)}
            >
              {tickerPaused ? 'Resume ticker' : 'Pause ticker'}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
