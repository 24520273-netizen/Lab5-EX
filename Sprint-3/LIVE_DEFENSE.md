# Sprint 3 - Live Defense

## Three-Minute Demonstration

### 0:00-0:30 - Architecture

Explain Split Context, pure useReducer and stable
dispatch references.

Explain the REST API, MongoDB Change Streams and
Pusher realtime delivery pipeline.

### 0:30-1:15 - Realtime Workspace

Open two clients in the Telemetry room.

Send a message through the authenticated composer.

Demonstrate delivery without refreshing either client.

Inspect Network WebSocket connections.

Explain why there must be one active Pusher
connection per client.

Switch rooms and leave Chat to demonstrate cleanup.

### 1:15-2:00 - Native WebMCP

List registered tools using document.modelContext.

Execute searchEvidenceClips for Himass.

Explain readOnlyHint and synthetic evidence filtering.

Execute sendSupportMessage and cancel.

Repeat and explicitly approve.

Explain why authentication does not replace consent.

### 2:00-2:30 - Accessibility and Engineering

Show Lighthouse accessibility reports:

- Desktop: 100/100.
- Mobile: 100/100.

Show keyboard navigation and focus indicators.

Show automated test results: 211/211.

### 2:30-3:00 - Governance

Show AI_FAILURE_AUDIT.md.

Explain an actual AI failure and its correction.

Show secret scanning evidence and Git history.

## Ninety-Second Live Patch Preparation

Practice on a temporary local branch or working copy.

Suggested exercises:

1. Explain and preserve the WebSocket effect dependencies.
2. Modify a pagination constant without introducing an effect.
3. Adjust a message validation boundary and its tests.
4. Demonstrate that cancellation prevents API submission.

Run focused tests after the patch.

Do not commit unrelated rehearsal changes.

## Additional Defense Rehearsal

- Use React DevTools Profiler to inspect Split Context.
- Explain derived pagination and stable document IDs.
- Demonstrate reducer-level message deduplication.
- Prepare a controlled mocked 50-message burst test.
- Distinguish mocked transport from live Pusher evidence.
- Explain Change Stream resume tokens and retry limits.

These are rehearsal tasks, not claims of additional
completed runtime benchmarks.

## Expected Questions

### Why use Split Context?

To separate state consumption from dispatch consumption
and reduce unnecessary context-driven renders.

### Why avoid state-dependent WebSocket effects?

Message updates must not recreate network subscriptions.

### Why use MongoDB Change Streams?

To observe persisted changes and publish server-originated
realtime events.

### Why require human consent?

A mutating agent tool must not perform external actions
without explicit user approval.

### Why use stable message IDs?

To support deterministic deduplication and stable rendering.

### Does Lighthouse 100 prove WCAG compliance?

No. Manual accessibility verification is also required.

### Are all Pusher channels private?

No. This academic demonstration uses public channels.
Private messaging would require channel authorization.

### How are API secrets protected?

Environment files are ignored and credentials are kept
outside the repository. Git history was scanned using
credential-related patterns.
