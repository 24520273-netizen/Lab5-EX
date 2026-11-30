# Sprint 2 - Handcam POV 60fps Reels & Atomic Petition Counter

## Baseline

- Baseline commit: 053b5ad.
- Baseline repository commits: 30.
- Frontend source: Exercise-1.1.
- Backend source: Exercise-1.2/server.
- Previous workspaces must remain unchanged.

## Integration Contract

- GET /api/v2/reels loads the server dataset.
- MongoDB ObjectIds are used as stable React keys.
- PATCH /api/v2/reels/:id/endorse increments the counter.
- The server response determines the displayed counter.
- Failed requests must not create fake increments.
- Requests are serialized per reel while pending.
- GET requests support AbortController cleanup.
- Loading, empty and error states are handled.

## Playback Contract

- Native vertical scroll snap.
- IntersectionObserver threshold: 0.75.
- Offscreen videos remain paused.
- Endorsement updates must not recreate observers.
- Endorsement updates must not remount video elements.
- Manual playback pause must be preserved.
- Native CSS marquee and reduced motion are preserved.
- Accessible controls use minimum 44x44px touch targets.

## Database Contract

Reuse the existing Exercise 1.2 backend.

    { $inc: { endorsements: 1 } }

No read-modify-write operations.

Real MongoDB concurrency verification is mandatory.

## Task Decomposition

| ID | Objective | Status | Verification |
|---|---|---|---|
| S2-T01 | Workspace and API baseline | PASS | API baseline and 102 existing frontend tests verified |
| S2-T02 | Integration contract tests | PASS | RED and GREEN verified; 7/7 integration tests passed |
| S2-T03 | Fetch reels and stable MongoDB IDs | PASS | Backend fetching and ObjectId contracts verified |
| S2-T04 | Server-confirmed endorsement counter | IN PROGRESS | Automated PATCH, error recovery and pending protection passed; browser verification pending |
| S2-T05 | Playback lifecycle preservation | IN PROGRESS | Observer and video identity tests passed; rapid scrolling verification pending |
| S2-T06 | Real MongoDB atomic concurrency | TODO | 50 concurrent PATCH requests |
| S2-T07 | Final regression and documentation | TODO | Lint, tests, build and audit |

## Git Commit Plan

1. test: define sprint 2 integration contracts
2. feat: integrate reels with atomic endorsement api
3. test: verify sprint 2 integration and atomic concurrency

## Scope

No Homework, Firebase, Pusher, Change Streams,
WebMCP or production deployment.

Generate with AI. Verify with Engineering.
