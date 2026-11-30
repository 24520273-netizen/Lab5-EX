# Exercise 1.1 - 60fps Vertical Reels & IntersectionObserver

## Overview

This exercise extends the Sprint 1 Evidence Dashboard
with a vertical short-video feed, native scroll snapping,
visibility-based playback and accessible media controls.

All video assets and telemetry values are synthetic
educational demonstrations.

## Run Locally

npm.cmd ci
npm.cmd run dev

Select the Reels tab to open the vertical video feed.

## Implemented Features

- Three local synthetic H.264 MP4 videos.
- Stable reel identifiers.
- 100dvh viewport architecture.
- Native vertical CSS scroll snapping.
- Object-fit cover and stable video dimensions.
- IntersectionObserver threshold of 0.75.
- Automatic playback and offscreen pause.
- Playback promise rejection handling.
- Playback ownership coordination.
- Rapid scrolling and stale playback protection.
- Observer cleanup and StrictMode compatibility.
- Accessible semantic playback buttons.
- Native CSS marquee using translate3d().
- Manual ticker pause and reduced-motion support.
- Minimum 44x44px playback control targets.
- Responsive desktop, tablet and mobile layouts.

## Architecture

- Pure useReducer architecture preserved.
- Split State and Dispatch Context preserved.
- Evidence filtering and pagination preserved.
- Existing activeTab navigation reused.
- Media side effects remain outside the reducer.
- No deprecated UI libraries introduced.

## Automated Verification

| Workspace | Tests |
|---|---:|
| Exercise 0.1 | 26/26 PASS |
| Exercise 0.2 | 76/76 PASS |
| Sprint 1 | 80/80 PASS |
| Exercise 1.1 | 102/102 PASS |
| Total | 284/284 PASS |

ESLint and production builds passed.

## Performance Evidence

Browser verification date: 2026-11-30.

| Metric | Observed Result |
|---|---|
| Source video frame rate | 60 fps |
| UI frame rate observation | 92.2 fps |
| Cumulative Layout Shift | 0.00 |
| Performance recording | 9.01 seconds |
| Scripting | 95 ms |
| Rendering | 42 ms |
| Painting | 18 ms |
| GPU memory observation | 6.8 MB |
| Passed Performance Insights | 17 |
| Lighthouse Accessibility Snapshot | 20/20 |

The observed UI frame rate is a point-in-time measurement,
not a guarantee of sustained frame rate on every device.

The Lighthouse Snapshot result represents automated
checks, not a Navigation score or full WCAG certification.

## Video Playback Quality

| Video | Total Frames | Dropped Frames | Dropped Rate |
|---|---:|---:|---:|
| Reel 01 | 2735 | 2 | 0.07% |
| Reel 02 | 348 | 0 | 0.00% |
| Reel 03 | 285 | 1 | 0.35% |
| Total | 3368 | 3 | 0.089% |

## Manual Verification

Developer-confirmed checks:

- Autoplay and offscreen pause.
- Rapid scrolling between reels.
- Manual playback controls.
- Navigation cleanup.
- Responsive widths: 375, 430, 768 and 1440 pixels.
- Minimum playback control touch targets.
- Reduced-motion behavior.
- Evidence filtering, pagination and theme preservation.

## Video Assets

The videos are locally stored synthetic FFmpeg test patterns.

- Resolution: 360x640.
- Duration: 5 seconds per video.
- Source frame rate: 60 fps.
- No audio tracks.
- Asset metadata and checksums: public/videos/manifest.json.

The demonstration recoil metadata does not represent
actual measurements or real player behavior.

## Evidence Capture Checklist

- Desktop vertical reels.
- Mobile vertical reels.
- Accessible playback controls.
- CSS marquee and reduced-motion mode.
- Autoplay and offscreen pause console results.
- Automated lifecycle test results.
- Performance recording and CLS.
- Frame rendering statistics.
- Video playback quality.
- Lighthouse Accessibility Snapshot.

Static screenshots alone do not prove playback lifecycle
or sustained rendering performance.

## Known Measurement Limitations

- Rendering measurements are device and session specific.
- Lighthouse includes additional manual accessibility checks.
- An initial all-paused browser state was observed.
  Its cause was not established. Playback worked after
  remounting the Reels tab and repeating scrolling checks.
- Backend functionality is outside this exercise.

## Git Workflow

Baseline: 22de058.
Baseline repository commits: 18.
Exercise target: seven atomic commits.

Exercise 1.2 and subsequent milestones are not implemented.

Generate with AI. Verify with Engineering.
