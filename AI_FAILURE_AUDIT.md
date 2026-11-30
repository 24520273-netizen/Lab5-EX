# AI Failure Audit

## Reference

SLIDE 29 - TOP 5 AI HALLUCINATIONS IN LAB 5 FULL-STACK CODE.

Assessment weight: 15%.

## Audit Protocol

Any occurrence of these patterns must be immediately logged into AI_FAILURE_AUDIT.md with root cause, failure prompt, and corrected diff.

Record actual AI-generated failures only.
Intentional negative tests must be labeled Controlled Reproduction.

## AF-01 - The Reactive Loop WebSocket

Status: NOT OBSERVED

Broken pattern:

```jsx
useEffect(..., [..., messages])
```

Root cause:
Message-dependent subscriptions reconnect whenever messages change.

Approved S3T Standard:

```jsx
useEffect(..., [roomId, dispatch])
```

Required cleanup:

- channel.unbind_all()
- pusher.unsubscribe()
- pusher.disconnect()

## AF-02 - Deprecated Firebase v8 Namespaces

Status: NOT OBSERVED

Broken patterns:

```js
firebase.initializeApp()
firebase.auth().currentUser
```

Approved S3T Standard:

Firebase v10+ Modular SDK.

```js
initializeApp()
getAuth(app)
```

## AF-03 - Obsolete Mongoose Callbacks

Status: NOT OBSERVED

Broken pattern:

```js
Reel.findById(id, (err, res) => ...)
```

Deprecated connection options:

- useNewUrlParser: true
- useUnifiedTopology: true

Approved S3T Standard:

```js
await Reel.findById(id)
```

Use Mongoose 8 and native async error handling.

## AF-04 - Dead UI Dependencies

Status: NOT OBSERVED

Prohibited dependencies:

- react-ticker
- react-virtualized-legacy
- Material-UI v4
- @material-ui/core

Approved S3T Standard:

- Modern CSS
- HTML5
- CSS @keyframes marquee
- Hardware-accelerated animations

## AF-05 - Unguarded Autonomous Agent Execution

Status: NOT OBSERVED

Broken pattern:

A navigator.modelContext tool handler executes a mutating database request without human consent.

Approved S3T Standard:

```js
await client.requestUserInteraction({ reason })
```

Never execute a mutation when consent is absent or denied.

## Failure Entry Template

- Failure ID:
- Exercise:
- Date:
- Failure prompt:
- AI-generated broken code:
- Observed error:
- Root cause:
- Approved S3T code contract:
- Corrected diff:
- Verification command:
- Verification result:
- Status:

Corrected diff format:

```diff
- broken implementation
+ corrected implementation
```

## Observed Failure Log

No actual AI-generated failure has been reported at initialization.

## Additional Rules

Record actual React, JSX, reducer, context, effect, lint and testing failures.

Do not fabricate errors for technologies that have not been implemented.

Exercise 0.1 does not use WebSocket, Firebase, Mongoose or WebMCP.

## Exercise 0.1 - Final Audit

- All five mandatory AI failure categories reviewed.
- No actual AI-generated source-code failure was reported.
- Mandatory categories remain NOT OBSERVED.
- No failure entries were fabricated.

### Controlled Reproduction - TDD RED

- Exercise: 0.1
- Purpose: Verify reducer behavior before implementation.
- Initial result: 7 passed, 4 expected failures.
- Root cause: Intentional reducer placeholder returned unchanged state.
- Correction: Implemented immutable theme and tab transitions.
- Verification: Reducer tests passed after implementation.
- Classification: Controlled Reproduction, not an AI failure.

### Final Engineering Verification

- Reducer, context, theme and UI tests passed.
- Dispatch-only render isolation test passed.
- Three React DevTools Profiler commits inspected.
- ThemeToggle did not re-render in all three commits.
- ESLint and production build passed.
- Environment ignore rules and tracked credential filenames checked.

Status: COMPLETED.

## EX02-AF-02 - Duplicate Banner Landmark Regression

- Exercise: 0.2
- Date: 2026-11-27
- Failure prompt: Implement EvidenceGrid and integrate it into the existing application without breaking inherited tests.
- AI-generated broken snippet: <header className="evidence-toolbar">
- Observed failure: TestingLibraryElementError - Found multiple elements with the role "banner".
- Initial test result: 64 passed, 1 failed.
- Root cause: React Testing Library matched both the application header and the evidence toolbar as banner elements.
- Corrected code contract: Preserve the application banner and use a non-landmark container for the evidence toolbar.
- Verification command: npm.cmd run test
- Verification result: All 65 regression tests passed after correction.
- Classification: AI-generated accessibility regression.
- Status: RESOLVED.

### Corrected Diff

```diff
- <header className="evidence-toolbar">
+ <div className="evidence-toolbar">

- </header>
+ </div>
```

## EX02-AF-01 - Documentation Script Whitespace Failure

- Exercise: 0.2
- Date: 2026-11-27
- Failure prompt: Implement derived evidence state and update task verification.
- Observed failure: git diff --check returned a non-zero exit code.
- Root cause: Likely an extra trailing blank line introduced by Set-Content. Exact whitespace diagnostics were not supplied.
- Corrected contract: Normalize trailing whitespace before writing Markdown.
- Verification command: git diff --check
- Verification result: Correction confirmed by user and commit d7b39b9.
- Classification: AI-generated documentation script failure.
- Status: RESOLVED.

### Corrected Diff

```diff
- Set-Content -Encoding utf8 'TASK_DECOMPOSITION.md' $tasks
+ Set-Content -Encoding utf8 'TASK_DECOMPOSITION.md' ($tasks.TrimEnd())
```

## EX02-AF-03 - Missing Favicon Resource

- Exercise: 0.2
- Date: 2026-11-27
- Failure prompt: Implement and verify the responsive evidence interface.
- Observed failure: Browser requested favicon.ico and received HTTP 404.
- Root cause: The application had no available default favicon resource or explicit valid favicon link.
- Corrected contract: Provide a local SVG favicon and reference it from index.html.
- Verification: Production build passed and browser console was checked after a hard reload.
- Correction commit: ac13da5
- Status: RESOLVED.

### Corrected Diff

```diff
+ <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
```

Added public/favicon.svg as the referenced local resource.

## Exercise 0.2 - Final Audit

### Controlled Reproduction - TDD RED

- Initial result: 37 passed, 28 expected failures.
- Cause: Intentional placeholders for filtering, pagination
  and evidence reducer actions.
- Correction: Implemented pure derived calculations
  and immutable reducer actions.
- TDD GREEN result: 65/65 tests passed.
- Classification: Controlled Reproduction, not AI hallucination.

### Engineering Verification

- Final Exercise 0.2 tests: 76/76 passed.
- Original Exercise 0.1 regression: 26/26 passed.
- ESLint and production builds passed.
- Stable evidence identifiers verified.
- Zero-effect derived filtering and pagination verified.
- Container queries produced one, two and three columns
  without changing viewport width.
- Nine touch targets satisfied the 44x44px contract.
- Lighthouse Accessibility: 100/100, user reported.
- ThemeToggle did not render in three inspected Profiler commits.

### Mandatory Hallucination Categories

AF-01 through AF-05 remain NOT OBSERVED for Exercise 0.2.

Actual exercise-specific failures are recorded separately.
No failures or verification evidence were fabricated.

Status: COMPLETED.

## Sprint 1 - Final Audit

### Mandatory Hallucination Categories

| Category | Sprint 1 Status |
|---|---|
| AF-01 Reactive Loop WebSocket | NOT OBSERVED |
| AF-02 Deprecated Firebase Namespaces | NOT OBSERVED |
| AF-03 Obsolete Mongoose Callbacks | NOT OBSERVED |
| AF-04 Dead UI Dependencies | NOT OBSERVED |
| AF-05 Unguarded Autonomous Agent Execution | NOT OBSERVED |

### Architecture Verification

- Split Context architecture preserved.
- Pure reducer and immutable updates preserved.
- Stable dispatch identity verified by integration tests.
- Zero secondary effects for derived evidence data.
- Stable evidence IDs preserved.
- Previous exercise source code preserved.

### Engineering Evidence

- Sprint 1 automated tests: 80/80 PASS.
- Exercise 0.1 regression: 26/26 PASS.
- Exercise 0.2 regression: 76/76 PASS.
- ESLint and production builds: PASS.
- Lighthouse Accessibility: 100/100, developer reported.
- Responsive and keyboard verification: developer confirmed.
- Profiler verification: four recorded commits inspected.
- ThemeToggle isolation: developer confirmed.
- Screenshot limitation: ThemeToggle label is too small
  to independently identify in the supplied captures.

### Failure Classification

No new AI-generated implementation failure was
reported during Sprint 1.

Existing failure records from earlier exercises
remain unchanged.

No artificial failures were introduced.

Generate with AI. Verify with Engineering.

## EX11-AF-01 - Stale Global Roadmap Status

- Discovered during: Exercise 1.1 project inspection.
- Origin: Earlier exercise documentation finalization.
- Failure prompt: Update the global task decomposition after completing Exercise 0.2.
- Observed failure: Exercise 0.2 remained IN PROGRESS despite completion.
- Root cause: The documentation update did not enforce a postcondition confirming that the intended roadmap row had changed. The exact reason the earlier replacement failed was not established.
- Corrected contract: Validate the target roadmap row before replacement and verify its final status afterward.
- Verification command: Select-String -Path TASK_DECOMPOSITION.md -Pattern "Exercise 0.2:"
- Verification result: Corrected PASS row verified before writing this entry.
- Classification: Documentation automation defect, outside AF-01 through AF-05.
- Status: RESOLVED.

### Corrected Diff

```diff
-| Exercise 0.2: Zero-Effect Pagination & Container Queries | IN PROGRESS |
+| Exercise 0.2: Zero-Effect Pagination & Container Queries | PASS |
```

## EX11-AF-02 - Evidence Navigation Regression Test

- Exercise: 1.1.
- Failure prompt: Integrate vertical reels while preserving existing evidence dashboard regression tests.
- Observed failure: 86 tests passed and one failed.
- Root cause: The inherited EvidenceGrid integration test assumed that evidence pagination remained visible while activeTab was reels.
- Corrected contract: Navigate to the Evidence tab before interacting with evidence pagination.
- Verification command: npm.cmd run test
- Verification result: Target regression and full test suite passed.
- Classification: Integration test regression.
- Status: RESOLVED.

### Broken Snippet

```jsx
await user.click(screen.getByRole('button', { name: 'Next' }))
```

### Corrected Diff

```diff
+ await user.click(screen.getByRole('button', { name: 'Evidence' }))
  await user.click(screen.getByRole('button', { name: 'Next' }))
```

Existing assertions and production reducer behavior were preserved.

## EX11-CR-01 - Playback Lifecycle TDD RED Phase

- Exercise: 1.1.
- Classification: Controlled Reproduction.
- Objective: Define playback lifecycle requirements before implementation.
- Target: src/components/ReelCard.test.jsx.
- Verification command: npm.cmd run test -- src/components/ReelCard.test.jsx
- Expected result: 10 failed tests.
- Observed result: 10 failed tests.
- Failure reason: IntersectionObserver has not been implemented.
- Full regression suite: 87 passed, 10 expected failures.
- ESLint: PASS.
- RED phase: VERIFIED.
- GREEN phase: VERIFIED.

These intentional failures are not AI hallucinations.

## Exercise 1.1 - Final Audit

### Mandatory Hallucination Categories

| Category | Status |
|---|---|
| AF-01 Reactive Loop WebSocket | NOT OBSERVED |
| AF-02 Deprecated Firebase Namespaces | NOT OBSERVED |
| AF-03 Obsolete Mongoose Callbacks | NOT OBSERVED |
| AF-04 Dead UI Dependencies | NOT OBSERVED |
| AF-05 Unguarded Autonomous Agent Execution | NOT OBSERVED |

### Actual Failure Records

- EX11-AF-01: Stale global roadmap status.
- EX11-AF-02: Evidence navigation regression test.
- Both previously recorded failures were resolved.

### Controlled Reproduction

- EX11-CR-01: Playback lifecycle TDD.
- RED: 87 passed and 10 expected failures.
- GREEN: 97/97 passed.
- Final expanded suite: 102/102 passed.

Intentional RED failures are not AI hallucinations.

### Architecture Verification

- No deprecated UI libraries introduced.
- Pure reducer and Split Context preserved.
- IntersectionObserver cleanup implemented.
- Playback promise rejection handled.
- Visibility threshold checked explicitly.
- Stale playback protection implemented.
- Accessible controls use native semantic buttons.
- CSS marquee supports reduced motion.
- Previous workspaces remain unchanged.

### Engineering Evidence

- Total regression tests: 284/284 PASS.
- ESLint and production builds: PASS.
- Observed UI rendering: 92.2 fps.
- Recorded CLS: 0.00.
- Dropped frames: 3 out of 3368.
- Lighthouse Accessibility Snapshot: 20/20.
- Responsive and reduced-motion checks: developer confirmed.

### Browser Observation

An initial all-paused playback state was observed.
The cause was not conclusively established.

After remounting the Reels tab, the first reel played
automatically and offscreen reels remained paused.
Subsequent scrolling checks were confirmed by the developer.

No unsupported root cause or corrected diff is claimed
for this observation.

### Measurement Integrity

Source video frame rate, UI rendering frame rate and
video playback quality are separate measurements.

The observed 92.2 fps is not a sustained performance guarantee.

No fabricated failures or verification results were introduced.

Status: COMPLETED.

Generate with AI. Verify with Engineering.

## EX12-CR-01 - Atomic Endorsement TDD RED Phase

- Exercise: 1.2.
- Classification: Controlled Reproduction.
- Objective: Define schema and REST API contracts before implementation.
- Target: Exercise-1.2/server/tests/reels.test.js.
- Verification command: npm.cmd run test.
- Expected result: 9 failed tests.
- Observed result: 9 failed tests.
- Schema contract: 3 expected failures.
- REST API contract: 6 expected failures.
- Root cause: Schema fields, validation, indexes and API routes have not been implemented.
- RED phase: VERIFIED.
- GREEN phase: VERIFIED. All 9 contract tests passed.
- Real MongoDB concurrency verification: VERIFIED. 50 successful requests, final endorsements 50, zero lost updates.

Mock-based API contract tests do not establish
atomic concurrency correctness.

These intentional RED failures are not AI hallucinations.

## EX12-AF-01 - PowerShell JSON Array Verification Failure

- Exercise: 1.2.
- Classification: Actual AI-generated verification script failure.
- Failure prompt: Provide a PowerShell script to verify the seeded reels and atomic endorsement REST endpoint.

### Broken Snippets

    $reels = @(Invoke-RestMethod -Uri "$baseUrl/api/v2/reels" -Method Get)

The first attempted correction also failed:

    $reels = @((curl.exe -fsS "$baseUrl/api/v2/reels") | ConvertFrom-Json)

### Observed Failure

Both scripts reported Unexpected synthetic reel count.

Independent raw HTTP verification returned HTTP 200
with three valid reel documents.

A direct MongoDB query confirmed three persisted records.

### Root Cause

The verification script did not reliably handle JSON
array enumeration in Windows PowerShell.

The precise runtime enumeration mechanism was not
independently isolated.

The backend and seed data were verified independently.

### Corrected Code Contract

Use native Node.js fetch(), response.json(),
Array.isArray(), Array.filter() and strict assertions.

Do not modify a working backend to compensate for
an unreliable verification script.

### Corrected Diff

    - $reels = @(Invoke-RestMethod -Uri "$baseUrl/api/v2/reels" -Method Get)
    - $demoReels = @($reels | Where-Object { ... })
    + const response = await fetch(`${baseUrl}/api/v2/reels`)
    + assert.equal(response.status, 200)
    + const reels = await response.json()
    + assert.ok(Array.isArray(reels))
    + const demoReels = reels.filter(reel =>
    +   reel.synthetic === true &&
    +   /^\/videos\/reel-0[1-3]\.mp4$/.test(reel.videoUrl)
    + )
    + assert.equal(demoReels.length, 3)

### Verification

- Raw HTTP response: HTTP 200, three reel documents.
- Direct MongoDB query: three documents.
- Repeated seed: zero inserted, three preserved.
- Corrected Node.js REST verification: developer-confirmed PASS.
- Real MongoDB integration suite: PASS.

Status: RESOLVED.

No backend source correction was required.

## Exercise 1.2 - Final Audit

| Category | Status |
|---|---|
| AF-01 Reactive Loop WebSocket | NOT OBSERVED |
| AF-02 Deprecated Firebase Namespaces | NOT OBSERVED |
| AF-03 Obsolete Mongoose Callbacks | NOT OBSERVED |
| AF-04 Dead UI Dependencies | NOT OBSERVED |
| AF-05 Unguarded Autonomous Agent Execution | NOT OBSERVED |

These statuses apply only to Exercise 1.2.

### Actual AI Failure

EX12-AF-01: PowerShell JSON verification failure.

Corrected using Node.js fetch and strict assertions.

Status: RESOLVED.

### Controlled Reproduction

EX12-CR-01:

- RED: 9 expected failures.
- GREEN: 9/9 contract tests passed.
- Real MongoDB integration: 5/5 passed.
- Total backend tests: 14/14 passed.

Intentional RED failures are not AI hallucinations.

### Final Engineering Evidence

- Express 5.3.0.
- Mongoose 8.24.11.
- Atomic $inc contract verified.
- Real MongoDB test database isolated.
- Concurrent requests: 50.
- Successful requests: 50.
- Final endorsements: 50.
- Lost updates: 0.
- ESLint and regression verification passed.
- Environment and forbidden pattern checks passed.
- Previous workspaces preserved.

Static checks do not constitute a comprehensive
security audit.

Status: COMPLETED.

Generate with AI. Verify with Engineering.

## S2-CR-01 - Full-Stack Reels Integration TDD

- Sprint: 2.
- Classification: Controlled Reproduction.
- Objective: Define server integration contracts before implementation.
- Baseline frontend: Exercise 1.1.
- Backend: Exercise 1.2.
- Existing frontend regression: 102 tests passed.
- New integration tests: 7 expected failures.

### RED Phase

The frontend has not yet implemented backend reel loading
or server-confirmed endorsement updates.

The new tests define:

- Backend reel fetching.
- Real MongoDB ObjectId routing.
- Atomic endorsement PATCH requests.
- Server-confirmed counter updates.
- Failed request recovery.
- Stable video and IntersectionObserver lifecycle.
- AbortController cleanup.
- Per-reel pending request protection.

### Verification

- RED phase: VERIFIED.
- GREEN phase: VERIFIED. Seven integration tests and 109 total frontend tests passed.
- Browser rapid scrolling verification: VERIFIED.
- Real MongoDB concurrency verification: VERIFIED.

Intentional RED failures are controlled TDD failures,
not AI hallucinations.

## S2-AF-01 - Static-to-Async Test Fixture Regression

- Sprint: 2.
- Classification: Actual AI-generated regression.
- Failure prompt: Integrate the existing Reels frontend with the backend while preserving all regression tests.

### Observed Failure

- Seven new integration tests passed.
- Two existing regression tests failed.
- Total result: 107 passed, 2 failed.

Affected files:

- ReelCard.test.jsx.
- ReelsFeed.test.jsx.

### Root Cause

Existing regression tests assumed synchronous rendering
from a static dataset.

Backend integration introduced asynchronous reel loading.

The tests attempted to inspect cards and observers
before the API data became available.

### Corrected Diff

    - const cards = within(feed).getAllByRole('article')
    + const cards = await within(feed).findAllByRole('article')

    - expect(observers).toHaveLength(reels.length)
    + await waitFor(() => {
    +   expect(observers).toHaveLength(reels.length)
    + })

Mock GET responses now contain valid MongoDB ObjectIds.

The original behavioral assertions are preserved.

### Verification

- Seven integration tests passed.
- All 109 frontend tests passed after correction.
- Existing playback implementation preserved.

Status: RESOLVED.

## S2-AF-02 - Unused Test Import

- Sprint: 2.
- Classification: Actual AI-generated lint failure.
- Failure prompt: Correct the asynchronous regression test fixtures.

### Observed Failure

ESLint reported an unused waitFor import
in ReelsFeed.test.jsx.

### Root Cause

The correction script added waitFor to both test files,
although ReelsFeed.test.jsx used findAllByRole instead.

### Corrected Diff

    - import { waitFor, ... }
    + import { ... }

Only the unused import was removed.

ReelCard.test.jsx retains waitFor.

### Verification

ESLint and frontend regression tests passed.

Status: RESOLVED.

## S2-AF-03 - Generated Whitespace Failure

- Sprint: 2.
- Classification: Actual AI-generated formatting failure.
- Failure prompt: Apply integration and regression test changes through PowerShell.

### Observed Failure

git diff --check reported:

- ReelCard.test.jsx: trailing whitespace.
- Reels.css: additional blank line at EOF.

### Root Cause

Automated import insertion and CSS appending introduced
unnecessary whitespace.

### Corrected Diff

    - import {waitFor, [trailing space]
    + import {waitFor,

The additional blank line at the end of Reels.css
was removed.

### Verification

- git diff --check passed.
- ESLint passed.
- 109 frontend tests passed.
- Production build passed.

Status: RESOLVED.

### Workspace Observation

Three unexpected untracked root-level artifacts were
observed during Git verification.

Their precise origin was not established.

They were moved to a temporary backup location.

No previous exercise assets or new implementation
files were deleted.

## Sprint 2 - Final Audit

### Mandatory Hallucination Categories

| Category | Sprint 2 Status |
|---|---|
| AF-01 Reactive Loop WebSocket | NOT OBSERVED |
| AF-02 Deprecated Firebase Namespaces | NOT OBSERVED |
| AF-03 Obsolete Mongoose Callbacks | NOT OBSERVED |
| AF-04 Dead UI Dependencies | NOT OBSERVED |
| AF-05 Unguarded Autonomous Agent Execution | NOT OBSERVED |

Previous audit records are preserved.

### Actual AI Failures

- S2-AF-01: Asynchronous regression test fixtures.
- S2-AF-02: Unused waitFor import.
- S2-AF-03: Trailing whitespace and blank line at EOF.

All three recorded failures were resolved.

### Controlled Reproduction

S2-CR-01:

- Seven integration contract tests.
- RED and GREEN phases verified.
- Final Sprint 2 test suite: 109/109 PASS.

Intentional TDD failures are not AI hallucinations.

### Browser Evidence

- Four observed endorsement requests returned HTTP 200.
- Rapid scrolling snapshots showed only one playing video.
- Offscreen videos remained paused.
- Endorsement counter increased from 5 to 6.
- Video identity remained unchanged.
- Video currentTime advanced from 2.8841 to 3.3859 seconds.
- Manual pause and tab cleanup were developer confirmed.

### Database Evidence

- Real MongoDB test database: lab5_ex_test.
- Concurrent requests: 50.
- Successful requests: 50.
- Final endorsements: 50.
- Lost updates: 0.

### Final Verification

- Sprint 2 frontend tests: 109/109 PASS.
- Total regression tests: 407/407 PASS.
- ESLint and production builds: PASS.
- Previous workspaces preserved.
- No backend atomic contract changes.
- Environment file safety checks completed.

Final regression and concurrency results were
developer confirmed.

No new sustained FPS or CLS claim is made.

Status: COMPLETED.

Generate with AI. Verify with Engineering.

## EX21-CR-01 - Realtime and Authentication TDD

- Exercise: 2.1.
- Classification: Controlled Reproduction.
- Objective: Define realtime lifecycle, pure reducer and authentication contracts before implementation.

### RED Phase

| Test Suite | Result |
|---|---|
| Existing Sprint 2 regression | 109 passed |
| WebSocket lifecycle | 7 expected failures |
| Realtime reducer | 4 expected failures |
| Firebase authentication | 6 expected failures |
| Total | 109 passed, 17 failed |

### Root Cause

The realtime hook and Firebase authentication
modules are intentional skeleton implementations.

The APPEND_MESSAGE reducer action has not yet
been implemented.

### Required Code Contracts

- Stable WebSocket dependencies: [roomId, dispatch].
- No messages in the dependency array.
- Subscribe to room-${roomId}.
- Bind the chat-message event.
- Dispatch APPEND_MESSAGE.
- Immutable and deduplicated message state.
- channel.unbind_all() cleanup.
- pusher.unsubscribe() cleanup.
- pusher.disconnect() cleanup.
- Firebase Modular SDK.
- Google signInWithPopup().
- Auth listener cleanup.

### Verification

- Command: npm.cmd run test.
- RED phase: VERIFIED.
- GREEN phase: VERIFIED (134/134 automated tests passed).
- Real Pusher connection verification: PASS.
- Real 20-message WebSocket verification: PASS (20 received, 20 unique, 0 missing).
- Real Firebase Google Login: PASS.

Mock-based tests do not establish real service connectivity.

Intentional RED failures are controlled TDD failures,
not AI hallucinations.

## EX21-AF-01 - Stale Navigation Button Count

- Exercise: 2.1.
- Classification: Actual AI Integration Failure.
- Phase: Step 2 - Chat Integration.
- Affected file: Exercise-2.1/src/App.test.jsx.
- Observed result: 125 passed, 1 failed.

### Failure Prompt

Integrate the Chat tab while preserving the existing
application and regression test suite.

### Root Cause

The AI-generated navigation integration added a Chat
button without updating the existing exact button-count
assertion in App.test.jsx.

The test expected three navigation buttons, but
the updated navigation contained four.

### Corrected Diff

    - ).toHaveLength(3)
    + ).toHaveLength(4)

### Correction

Update the exact navigation button count to match
the expanded navigation contract.

Preserve the existing accessibility assertions.

No tests were removed, skipped or weakened.

### Verification

- Existing and new logic tests: 126/126 passed.
- Lint: PASS.
- Production build: PASS.

### Prevention

Inspect existing UI assertions before modifying
navigation structures or adding new controls.

## EX21-OBS-01 - Browser WebSocket Cleanup Observation

- Exercise: 2.1.
- Phase: Step 2 - Browser integration.
- Classification: Observed runtime warning; root cause unconfirmed.

### Observation

Chrome DevTools reported a WebSocket closing before
connection establishment and subsequent CLOSING or
CLOSED state errors.

The user reported that the errors disappeared after
the browser recheck.

### Assessment

React StrictMode or connection cleanup may explain
the transient errors, but the root cause has not
been conclusively established.

No implementation changes were made solely to hide
these warnings.

### Verification

- React StrictMode retained.
- Automated tests: 134/134 passed.
- ESLint: PASS.
- Production build: PASS.
- Real WebSocket lifecycle verification: PENDING.
- Real Firebase Google authentication: PASS.

## EX21-AF-02 - Invalid Firebase API Key

- Exercise: 2.1.
- Classification: Actual AI Configuration Failure.
- Phase: Step 3 - Real Service Verification.

### Failure Prompt

Configure Firebase environment variables using
the Firebase Console configuration screenshot.

### Observed Error

    auth/api-key-not-valid.-please-pass-a-valid-api-key.

### Root Cause

The Firebase API key transcribed from the screenshot
was invalid.

The environment presence check passed because
it verified configuration presence, not validity.

### Corrected Diff

    - VITE_FIREBASE_API_KEY=[incorrect transcription]
    + VITE_FIREBASE_API_KEY=[verified console value]

The authentication error handler was also updated
to display the Firebase error code.

### Correction

- Copy the API key directly from Firebase Console.
- Update the ignored local .env file.
- Restart the Vite development server.
- Retry real Google authentication.

### Verification

- Real Google sign-in: PASS (user confirmed).
- No Firebase project recreation required.
- No credentials committed to Git.

### Prevention

Copy configuration values directly from the provider
instead of transcribing screenshots.

Validate real service connectivity in addition
to environment variable presence.

## Exercise 2.1 - Final AI Failure Review

### Mandatory Failure Categories

| Category | Review |
|---|---|
| AF-01 Reactive WebSocket loop | Stable dependencies and cleanup implemented; lifecycle tests passed |
| AF-02 Deprecated Firebase namespaces | Modular Firebase SDK used; real authentication passed |
| AF-03 Obsolete Mongoose callbacks | No new Mongoose implementation in this exercise |
| AF-04 Dead UI dependencies | Existing navigation assertion corrected in EX21-AF-01 |
| AF-05 Unguarded WebMCP mutations | WebMCP is outside the scope of this exercise |

### Actual Failures

- EX21-AF-01: Stale navigation button count.
- EX21-AF-02: Invalid Firebase API key transcription.

### Controlled Reproduction

- EX21-CR-01: 17 intentional RED failures.
- GREEN verification: 134/134 tests passed.

### Runtime Observation

- EX21-OBS-01: Transient WebSocket closing warnings.
- Final cleanup recheck: user confirmed.
- Exact cause of transient warnings remains unconfirmed.

### Final Regression

- Full Lab5 regression: 541/541 passed.
- No actual failures fabricated.
- Out-of-scope categories are not claimed as tested.

Generate with AI. Verify with Engineering.

## EX22-CR-01 - Authenticated Chat TDD

- Classification: Controlled Reproduction.
- Exercise: 2.2.
- RED phase: 13 expected failures.
- Root cause: intentional skeleton implementations.
- Real MongoDB Change Stream probe: PASS.
- Replica Set PRIMARY: verified.
- Firebase Admin initialization: PASS.
- Real Firebase token verification: PENDING.
- Real Pusher broadcasting: PENDING.
- GREEN phase: PENDING.

Intentional RED failures are not actual AI failures.

## EX22-AF-01 - Incorrect Backend Test Discovery

- Classification: Actual AI Configuration Failure.
- Failure prompt: Run backend contract and resilience tests.
- Observed failure: No test files found.
- Root cause: Backend Vitest inherited the frontend configuration.
- Incorrect include pattern: src/**/*.{test,spec}.{js,jsx}.

### Corrected Diff

    + server/vitest.config.js
    + environment: 'node'
    + include: ['tests/**/*.test.js']
    + --config vitest.config.js

### Verification

Run npm.cmd run test inside Exercise-2.2/server.

The original RED phase requires independent re-verification
because an exit code alone does not prove assertion failures.

## EX22-AF-02 - Incorrect Integration Script Imports

- Classification: Actual AI Implementation Failure.
- Failure prompt: Verify MongoDB persistence and Change Streams.
- Observed failure: ERR_MODULE_NOT_FOUND.
- Root cause: Relative imports were written for the server root,
  but the script was saved inside the scripts directory.

### Corrected Diff

    - './models/Message.js'
    + '../models/Message.js'

    - './routes/chat.js'
    + '../routes/chat.js'

    - './middleware/verifyFirebaseToken.js'
    + '../middleware/verifyFirebaseToken.js'

    - './changeStream.js'
    + '../changeStream.js'

### Verification

Run node --env-file=.env scripts/verifyChatIntegration.js.

## EX22-AF-03 - Database Migration Guard Failure

- Classification: Actual AI Integration Failure.
- Failure prompt: Reuse the previous backend with an isolated replica set.
- Observed failures: Unsafe integration test database configuration.
- Additional observed failure: Database is not allowed.
- Root cause: Both the copied integration tests and database connection
  whitelist retained the previous exercise database names.

### Corrected Diff

    - lab5_ex
    + lab5_ex22

    - lab5_ex_test
    + lab5_ex22_test

    - 27017
    + 27018

    - 127.0.0.1
    + localhost

Affected files:

- server/tests/reels.integration.test.js
- server/config/database.js

Database safety guards remain enabled.

### Verification

- Backend regression: PASS.
- Previous exercise databases remain unchanged.

## Exercise 2.2 - Backend Verification Update

- Backend automated tests: 31/31 passed.
- ESLint: PASS.
- Real MongoDB persistence: PASS.
- Real Message.watch() insert event: PASS.
- Sender identity and role protection: PASS with mocked verified identity.
- Change Stream recovery and shutdown: automated tests passed.
- Missing and invalid token requests: HTTP 401 on running backend.
- Real valid Firebase token verification: pending frontend integration.
- Real Pusher broadcasting: pending frontend integration.
- Original RED phase: incomplete due to incorrect test discovery.
- No exactly-once delivery guarantee.
- Failed Pusher broadcasts are logged without a durable retry queue.

## EX22-AF-04 - Frontend ESLint Scope Leakage

- Classification: Actual AI Integration Failure.
- Failure prompt: Integrate frontend and backend in one workspace.
- Observed failure: 17 no-undef errors involving process.
- Root cause: Frontend ESLint scanned Node.js backend files.

### Corrected Diff

    + { ignores: ['server/**'] },

### Verification

- Frontend ESLint: PASS.
- Backend ESLint: PASS.
- Both test suites executed independently.
- No lint rules disabled.

## Exercise 2.2 - Real End-to-End Verification

- Frontend lint, tests and production build: PASS.
- Backend lint and regression tests: PASS.
- Google authentication: PASS.
- Real Firebase ID token verification: PASS.
- Authenticated POST /api/chat: HTTP 201.
- Forged sender identity rejected: PASS.
- Role escalation blocked: PASS.
- Real MongoDB message persistence: PASS.
- Real MongoDB Change Stream broadcasting: PASS.
- Real Pusher delivery between two clients: PASS.
- Stress test: 20 messages received, 20 unique, zero duplicates.
- MongoDB persistence: 20/20 messages.
- Room isolation: PASS.
- One active Pusher WebSocket per client: PASS.
- Connection cleanup: PASS.

Manual browser verification results confirmed by the operator.

## Security and Reliability Boundaries

- Firebase tokens are verified by the backend.
- Sender identity is derived from verified token claims.
- Role is controlled by the server.
- Credentials are excluded from Git.
- Public Pusher channels are not private authenticated channels.
- Only synthetic demonstration messages should be used.
- No durable broadcast retry queue or exactly-once guarantee.

## EX31-CR-01 - Read-Only WebMCP Contracts

- Classification: Controlled Reproduction.
- Exercise: 3.1.
- RED phase: 12 expected failures and 1 passing guard test.
- Root cause: intentional query and registration skeletons.
- GREEN phase: PENDING.
- Chrome 158 native capability: verified by the operator.
- Native tool registration and execution: PENDING.

## Exercise 3.1 - WebMCP API Compatibility

The original slide uses an earlier WebMCP interface.

The selected implementation targets Chrome 158:

- document.modelContext.
- inputSchema.
- annotations.readOnlyHint.
- asynchronous registerTool.
- AbortSignal-based unregistration.

These documented API changes are compatibility adjustments,
not observed AI hallucinations.

Actual WebMCP implementation failures: NOT OBSERVED at this stage.

## Exercise 3.1 - Implementation Verification

- Read-only evidence query: PASS.
- WebMCP registration contract: PASS with mock browser.
- Structured player input schema: PASS.
- Read-only annotation: PASS.
- Original evidence immutability: PASS.
- Private field exclusion: PASS.
- Current evidence reference: PASS.
- Duplicate registration prevention: PASS.
- StrictMode lifecycle: PASS.
- Unmount cleanup: PASS with mock browser.
- Unsupported browser fallback: PASS with mock browser.
- Asynchronous registration rejection handling: PASS.
- Frontend regression, lint and build: PASS.
- Backend regression and lint: PASS.
- Native Chrome tool registration and execution: PENDING.

The tool has no access to application dispatch,
authentication credentials or network mutation APIs.

Read-only metadata is descriptive; the implementation
enforces read-only behavior through a pure query function.

## Exercise 3.1 - Final Native WebMCP Verification

- Native browser: Chrome 158.
- Native registration: PASS.
- Native execution: PASS.
- Himass: 10 clips.
- TanVuu: 10 clips.
- Unknown player: 0 clips.
- Repeated queries: 20/20.
- Consistent results and unchanged visible UI: PASS.
- Single registration: PASS.
- Native AbortSignal cleanup probe: PASS.
- Original registered tool preserved: PASS.
- React unmount and StrictMode: mocked lifecycle tests PASS.
- Native Network-panel mutation inspection: not independently confirmed.
- Read-only query handler and mocked network isolation: PASS.

The implementation uses the documented current WebMCP API
rather than outdated syntax from the original slide.

AF-05 unguarded autonomous mutation: NOT OBSERVED.

The exercise exposes only a pure read-only tool.
Human consent for mutating tools is deferred to Exercise 3.2.

No additional actual AI implementation failures were reported
during Exercise 3.1.

Final status: implementation and native tool verification complete.

## EX32-CR-01 - Human Consent Contract

- Classification: Controlled Reproduction.
- Exercise: 3.2.
- RED phase: 14 expected assertion failures.
- Root cause: intentional fail-closed skeleton.
- No unguarded network mutation was introduced.
- GREEN phase: PENDING.

## Exercise 3.2 - Native Consent Compatibility

The operator verified Chrome 158 WebMCP capabilities.

- Execution client available.
- AbortSignal available.
- client.requestUserInteraction: undefined.
- document.modelContext.requestUserInteraction: undefined.

The original slide consent method is unavailable in
the tested browser environment.

An accessible application confirmation dialog will
preserve explicit human approval semantics.

Native tool execution does not imply native consent API support.

Deprecated UI dependencies: NOT OBSERVED.
AF-05 unguarded autonomous execution: NOT OBSERVED.

## EX32-AF-01 - Unsupported Dialog API in jsdom

- Classification: Actual AI Test Configuration Failure.
- Exercise: 3.2.
- Failure prompt: Test accessible human consent dialog.
- Observed failure: showModal is not defined on the object.
- Observed result: 174 passed, 3 failed.
- Root cause: vi.spyOn assumed that jsdom implemented
  HTMLDialogElement.showModal and close.

### Corrected Diff

    - vi.spyOn(HTMLDialogElement.prototype, 'showModal')
    + Object.defineProperty(dialogPrototype, 'showModal', ...)

    - vi.spyOn(HTMLDialogElement.prototype, 'close')
    + Object.defineProperty(dialogPrototype, 'close', ...)

Original property descriptors are restored after each test.

### Verification

- Consent dialog tests: 3/3 passed.
- Frontend regression: 177/177 passed.
- Frontend lint and build: PASS.
- Backend regression: PASS.
- Production consent implementation unchanged.
- Native browser dialog verification remains pending.

Status: RESOLVED.

## Exercise 3.2 - Consent-Gated Implementation

- Explicit human approval contract: PASS with mocked consent.
- Pending consent causes zero mutation: PASS.
- Cancellation and undefined decisions: PASS.
- Consent failure: fail closed.
- Invalid input and missing authentication: PASS.
- Account change and aborted execution protection: PASS.
- Approved payload snapshot: PASS.
- Privileged identity spoofing protection: PASS.
- Prompt injection treated as untrusted text: PASS.
- API failure without automatic retry: PASS.
- Synthetic dialog approval rejected: PASS.
- Registration and cleanup: PASS with mocked WebMCP.
- Existing read-only tool preserved.
- CSS Modules used for consent dialog.
- Deprecated UI packages not required.
- public/llms.txt implemented.
- Frontend and backend regression, lint and build: PASS.

Native requestUserInteraction is unavailable in the
tested Chrome environment.

The application uses an explicit accessible confirmation
dialog rather than assuming an unsupported API works.

Native WebMCP approval and cancellation execution,
HTTP request inspection, database verification,
and llms.txt HTTP accessibility remain pending.

AF-05 unguarded autonomous execution: NOT OBSERVED.

## Exercise 3.2 - Final Human Consent Verification

- Native browser: Chrome 158.
- Native sendSupportMessage execution: PASS.
- Application-level human confirmation: PASS.
- Native requestUserInteraction: unavailable.
- Cancellation execution: PASS.
- Approval execution: PASS.
- Canceled database documents: 0.
- Approved database documents: 1.
- Verified Firebase identity: PASS.
- Server-controlled role: PASS.
- Message timestamps: PASS.
- Network inspection: PASS.
- Two-client realtime delivery: PASS.
- llms.txt accessibility and required sections: PASS.
- Frontend tests: 177/177 PASS.
- Backend tests: 31/31 PASS.
- Total automated tests: 208/208 PASS.

EX32-AF-01 remains resolved.

AF-05 unguarded autonomous execution: NOT OBSERVED
in the tested implementation and execution paths.

Final status: DONE.

Sprint 3 remains outside this exercise.

## Sprint 3 - Integration Baseline Inspection

- Baseline commit count: 48.
- Previous frontend tests: 177/177 PASS.
- Previous backend tests: 31/31 PASS.
- Previous total: 208/208 PASS.
- Exercise 3.2 native approval and cancellation: PASS.
- Exercise 3.2 MongoDB persistence: PASS.
- Exercise 3.2 Network inspection: PASS.
- Exercise 3.2 two-client realtime delivery: PASS.
- Existing Message Change Stream supports insert events.
- Resume token, reconnect and cleanup implementation present.
- Existing reducer deduplicates messages by stable ID.
- Chat aria-live polite present.
- CSS Modules confirmation dialog present.
- Deprecated dependency scan: no matches.
- Tracked sensitive filename scan: no matches.

## Supplementary Contract Gap

The inherited Message Change Stream monitors message inserts.

The supplementary Sprint evidence insert/update stream
has not yet been implemented.

This is a newly assessed integration requirement,
not an observed AI implementation failure.

Sprint-specific regression, supplementary stream verification,
20-message native WebSocket verification, Lighthouse,
manual accessibility and full history secret scanning
remain pending.

No existing verified production implementation was rewritten.

## SP3-AF-01 - Invalid Browser Console Verification Script

- Classification: Actual AI verification-script failure.
- Failure prompt: Verify live Pusher evidence broadcasting.
- Broken code: import.meta.env inside Chrome DevTools Console.
- Observed error: Cannot use import.meta outside a module.
- Root cause: Vite module environment syntax was used
  in a classic browser console execution context.

### Corrected Diff

    - import.meta.env.VITE_PUSHER_KEY
    - import.meta.env.VITE_PUSHER_CLUSTER
    + Remove the invalid console verification script.
    + Retain real MongoDB and mocked Pusher stream tests.

The invalid snippet was never added to production source.

Verification status: Invalid script withdrawn.
Live evidence-event Pusher delivery remains unverified.

## Sprint 3 - Integrated Verification

- Frontend tests: 177/177 PASS.
- Backend tests: 34/34 PASS.
- Total: 211/211 PASS.
- Lint and production build: PASS.
- Native read-only WebMCP: PASS.
- Native consent cancellation and approval: PASS.
- Authenticated stress publishing: 20/20 PASS.
- Unique message IDs: 20.
- Two-client delivery: PASS.
- Active WebSocket count: PASS.
- WebSocket lifecycle cleanup: PASS.
- Database verification: PASS.
- Supplementary evidence Change Stream:
  real MongoDB and mocked Pusher PASS.

An earlier database verification found no completed
stress run. A subsequent authenticated publisher
successfully submitted all 20 messages.

A WebSocket early-close warning was observed.
Its exact cause was not independently established.
The warning alone does not establish a socket leak.

Final Lighthouse, secret scanning and governance
verification remain pending.

## Sprint 3 - Final Engineering Audit

### Mandatory Failure Categories

- AF-01: Reactive Loop WebSocket.
- AF-02: Deprecated Firebase v8 Namespaces.
- AF-03: Obsolete Mongoose Callbacks.
- AF-04: Dead UI Dependencies.
- AF-05: Unguarded Autonomous Agent Execution.

The five mandatory categories remain documented.
Historical observed failures and controlled TDD
reproductions retain their original classifications.

### Final Engineering Evidence

- Automated tests: 211/211 PASS.
- Frontend and backend lint: PASS.
- Production build: PASS.
- Desktop accessibility: 100/100.
- Mobile accessibility: 100/100.
- Failed binary accessibility audits: 0.
- Manual accessibility: PASS - manually verified.
- Native read-only WebMCP execution: PASS.
- Human consent cancellation and approval: PASS.
- Authenticated stress publishing: 20/20.
- Two-client realtime delivery: PASS.
- WebSocket lifecycle verification: PASS.
- MongoDB persistence verification: PASS.

### Security Verification

- Baseline Git history: 50 commits scanned.
- Suspicious tracked filenames: 0.
- Suspicious historical filenames: 0.
- Potential secret-pattern matches: 0.

Pattern-based scanning is not exhaustive.

### Measurement Integrity

Lighthouse results cover the default dashboard.

Real MongoDB supplementary evidence-stream verification
used mocked Pusher transport. Independent live evidence
event delivery was not verified.

No full WCAG compliance or production-grade private
messaging claim is made.

### Final Status

PASS - documented verification scope
