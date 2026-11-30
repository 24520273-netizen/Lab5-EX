# Sprint 2 - Handcam POV 60fps Reels & Atomic Petition Counter

## Objective

Integrate the Exercise 1.1 vertical Reels frontend
with the Exercise 1.2 atomic endorsement API.

Preserve the existing media playback architecture
while using MongoDB as the authoritative counter source.

## Architecture

- React 19 and Vite.
- Existing AppProvider and split contexts.
- ReelsFeed and ReelCard.
- EndorsementControl component.
- Fetch API and AbortController.
- Vite development and preview proxy.
- Express 5.3.0.
- Mongoose 8.24.11.
- Local MongoDB.

The existing backend is reused from Exercise-1.2/server.

Previous exercise workspaces remain unchanged.

## Run Locally

Ensure MongoDB is running.

Backend terminal:

    cd Exercise-1.2/server
    npm.cmd ci
    npm.cmd run seed
    npm.cmd run dev

Frontend terminal, starting from the repository root:

    cd Sprint-2
    npm.cmd ci
    npm.cmd run dev

Configure the backend .env using .env.example
if an environment file does not already exist.

Open the Vite URL and select the Reels tab.

## API Integration

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | HTTP liveness |
| GET | /api/v2/reels | Load server reels |
| PATCH | /api/v2/reels/:id/endorse | Increment counter |

The Vite proxy forwards API requests to
http://127.0.0.1:3001.

MongoDB ObjectIds are used as stable React keys.

The frontend displays the server-confirmed counter.

Failed requests do not create optimistic increments.

Pending requests are serialized per mounted reel.

## Atomic Counter Contract

    await EvidenceReel.findByIdAndUpdate(
      id,
      { $inc: { endorsements: 1 } },
      { new: true, runValidators: true }
    )

The existing atomic backend contract is preserved.

No read-modify-write implementation is used.

## Playback Contract

- Native vertical scroll snap.
- 100dvh viewport architecture.
- IntersectionObserver threshold of 0.75.
- Guarded autoplay.
- Offscreen auto-pause.
- Observer cleanup.
- Stable video identity.
- Native CSS marquee.
- Reduced-motion support.
- Accessible playback and endorsement controls.

Endorsement updates do not change React keys or
video URLs and do not require observer recreation.

## Browser Verification

Verification date: 2026-11-30.

### Endorsement API

Four endorsement requests returned HTTP 200.

Observed request durations: 5-19 ms.

These requests are not used as concurrency evidence.

### Rapid Scrolling

| Feed position | First card | Second card | Third card |
|---|---|---|---|
| Bottom | 0% paused | 0.1% paused | 100% playing |
| Top | 100% playing | 0.1% paused | 0% paused |

Card positions follow the backend dataset order.

Only one video was playing in each observed snapshot.

### Playback Preservation

| Metric | Observed Result |
|---|---|
| Endorsements before | 5 |
| Endorsements after | 6 |
| Same video element | true |
| Video connected | true |
| Video still playing | true |
| Current time before | 2.8841 seconds |
| Current time after | 3.3859 seconds |
| Request completed | true |

Manual pause preservation and tab cleanup were
confirmed during browser verification.

## Atomic Concurrency

The existing real MongoDB integration test was
rerun as part of Sprint 2 verification.

Database: lab5_ex_test.

| Metric | Result |
|---|---:|
| Initial endorsements | 0 |
| Concurrent requests | 50 |
| Successful requests | 50 |
| Final endorsements | 50 |
| Lost updates | 0 |

Integration test results were developer confirmed.

The invariant is:

    Final counter = Initial counter + Successful requests

## Automated Verification

| Workspace | Tests |
|---|---:|
| Exercise 0.1 | 26/26 PASS |
| Exercise 0.2 | 76/76 PASS |
| Sprint 1 | 80/80 PASS |
| Exercise 1.1 | 102/102 PASS |
| Exercise 1.2 | 14/14 PASS |
| Sprint 2 | 109/109 PASS |
| Total | 407/407 PASS |

Final regression, ESLint and frontend production
builds were developer confirmed.

## AI Failure Audit

- S2-CR-01: Controlled integration TDD.
- S2-AF-01: Static-to-async test fixture regression.
- S2-AF-02: Unused test import.
- S2-AF-03: Generated whitespace failure.

See the repository AI_FAILURE_AUDIT.md.

## Evidence Checklist

- Integrated Reels feed.
- MongoDB ObjectIds.
- Endorsement button and counter.
- PATCH request and response.
- Counter before and after endorsement.
- Rapid scrolling console results.
- Video identity preservation.
- Atomic concurrency test output.
- Final automated test results.

## Limitations

All reel videos and telemetry values are synthetic.

Source video FPS is 60. Sprint 2 does not claim
a new sustained rendering FPS or CLS measurement.

Concurrency results apply to the tested workload.

This sprint does not implement cross-client live
counter synchronization or idempotent signatures.

Authentication, Firebase, Pusher, Change Streams,
WebMCP and production deployment are excluded.

## Git Workflow

Three atomic commits for Sprint 2.

Baseline repository commits: 30.

Exercise 2.1 and subsequent milestones remain pending.

Generate with AI. Verify with Engineering.
