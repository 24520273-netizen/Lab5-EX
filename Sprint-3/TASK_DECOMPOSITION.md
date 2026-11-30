# Sprint 3 - Real-Time Agentic Web Chat Workspace

## Objective

Integrate and verify the complete Lab 5 exercise workspace
without rewriting previously verified functionality.

## Baseline

- Parent workspace: Exercise-3.2.
- Baseline repository commits: 48.
- Frontend automated tests: 177 passed.
- Backend automated tests: 31 passed.
- Previous total: 208 passed.
- Existing MongoDB, Firebase and Pusher configuration reused.

Baseline results refer to previously verified exercises.
Sprint 3 regression verification remains pending.

## Integrated Architecture

Human-operated message:

ChatComposer
  -> Firebase ID token
  -> Protected Express Chat API
  -> MongoDB Message insert
  -> Change Stream
  -> Pusher chat-message
  -> APPEND_MESSAGE
  -> Realtime Chat UI

Agent-operated message:

sendSupportMessage
  -> Input validation
  -> Current authenticated identity
  -> Explicit human consent
  -> Protected Chat API
  -> MongoDB persistence
  -> Realtime broadcast

Read-only agent query:

searchEvidenceClips
  -> Current committed evidenceList
  -> Allowlisted structured output

## WebSocket Contract

- Stable room subscription.
- Stable dispatch dependency.
- No reconnect caused by message updates.
- No duplicate event listeners.
- Cleanup on room changes and unmount.
- Exactly one active Pusher socket per client.
- Minimum 20 messages in a continuous browser session.
- Two-client delivery without refresh.
- Duplicate messages prevented using stable IDs.

## Authentication Contract

- Firebase Modular SDK.
- Valid Firebase ID token required for chat mutations.
- Server-controlled sender identity and role.
- Invalid or missing tokens rejected.
- No private credentials exposed.

## Change Stream Contract

Existing verified implementation:

- Message.watch insert pipeline.
- Room-scoped chat-message events.
- String message IDs.
- Resume token support.
- Bounded exponential reconnect.
- Stream cleanup.
- No polling.
- No duplicate broadcast in the POST route.

Supplementary Sprint contract:

- Evidence insert/update monitoring.
- fullDocument: updateLookup.
- Scoped evidence-updated event.
- Error recovery and cleanup.
- Separate verification of supplementary stream behavior.

The supplementary evidence stream is not implemented
in the inherited workspace and requires Sprint 3 work.

## Human Consent Contract

- Validate and snapshot agent inputs.
- Require authenticated user.
- Show exact destination and message.
- Await explicit approval.
- Zero mutation during pending consent or cancellation.
- Recheck identity before network mutation.
- No automatic mutation retries.

Chrome 158 supports native WebMCP execution but does not
expose requestUserInteraction in the verified environment.

The application uses a human-operated confirmation dialog.

Native execution and application-level consent must be
reported separately from native consent API support.

## Accessibility Contract

- Semantic controls.
- Accessible labels.
- Keyboard navigation.
- Visible focus.
- Minimum 44px interactive targets according to Lab rubric.
- Responsive layout.
- Normal text contrast of at least 4.5:1.
- aria-live polite chat announcements.
- Accessible agent consent dialog.
- Lighthouse accessibility >= 95 on desktop and mobile.
- Manual checks required in addition to Lighthouse.

## Agent Discovery

Preserve public/llms.txt.

Document actual schemas, authentication requirements,
consent policies, limits and agent security boundaries.

Do not invent rate limits or unsupported API endpoints.

## Verification Tasks

| ID | Task | Status |
|---|---|---|
| SP3-T01 | Integration baseline and workspace | PASS |
| SP3-T02 | WebSocket lifecycle contract | Automated PASS; native cleanup: PASS |
| SP3-T03 | Firebase and protected Chat API | PASS |
| SP3-T04 | Message Change Stream | Automated PASS; realtime delivery: PASS |
| SP3-T05 | Supplementary evidence stream | PASS - real MongoDB and mocked Pusher |
| SP3-T06 | Read-only WebMCP integration | PASS - native Chrome |
| SP3-T07 | Consent-gated WebMCP integration | PASS - native execution and application consent |
| SP3-T08 | Native 20-message realtime verification | Publish PASS; delivery: PASS; socket: PASS; database: PASS |
| SP3-T09 | Dual accessibility verification | PASS - manually verified |
| SP3-T10 | Lighthouse desktop and mobile | PASS - 100/100 both |
| SP3-T11 | Final regression, lint and build | PASS - 211 tests |
| SP3-T12 | Secret scanning and governance audit | PASS - baseline 50 commits |
| SP3-T13 | Live Defense preparation | DONE - rehearsal checklist prepared |
| SP3-T14 | Final Lab documentation | DONE |

## Commit Plan

1. docs: define sprint 3 integration contracts
2. feat: integrate realtime agentic chat workspace
3. docs: finalize lab 5 exercise verification

## Scope

Sprint 3 and final Lab 5 Exercise verification only.

No Homework implementation.
No new Firebase project.
No new Pusher application.
No new database service.
No external AI API.
No production deployment.

Generate with AI. Verify with Engineering.
