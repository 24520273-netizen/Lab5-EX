# Lab 5 - UIT-S3T

Pure Reducer Architecture, Short-Video Reels, Real-Time & Agentic Web.

## Overview

Web Development laboratory exercises at the University
of Information Technology.

## Progress

| Exercise | Status |
|---|---|
| Exercise 0.1 - Pure useReducer & Split Context | PASS |
| Sprint 1 - Justice Evidence Dashboard Shell | PASS |
| Remaining exercises and sprints | TODO |

## Completed Features

- Pure reducer architecture.
- Split Context architecture.
- Immutable application state updates.
- Stable dispatch identity.
- Dark and light theme synchronization.
- Accessible demonstration interface.
- Automated render isolation verification.
- React DevTools Profiler verification.

## Technology Stack

React 19, Vite, JavaScript, JSX, CSS, ESLint,
Vitest and React Testing Library.

## Development

    cd Exercise-0.1
    npm.cmd install
    npm.cmd run dev

## Verification

    cd Exercise-0.1
    npm.cmd run lint
    npm.cmd run test
    npm.cmd run build

## Engineering Documentation

- project-rules.md
- TASK_DECOMPOSITION.md
- AI_FAILURE_AUDIT.md
- Exercise-0.1/TASK_DECOMPOSITION.md
- Exercise-0.1/README.md

## Current Scope

Exercise 0.1 is complete.

Exercise 0.2, Sprint 1 and subsequent milestones
have not been implemented.

No homework is included.

## Sprint 1 - Justice Evidence Dashboard

#JusticeForHimassTanVuu - Technical Evidence Archive.

- Integrated Exercise 0.1 and Exercise 0.2.
- Responsive dark and light dashboard themes.
- Zero-effect filtering and pagination.
- Stable dispatch and render isolation.
- 80 automated tests passed.
- Lighthouse Accessibility: 100/100.
- React DevTools Profiler verification completed.

Development:

    cd Sprint-1
    npm.cmd ci
    npm.cmd run dev

Exercise 1.1 is completed. Exercise 1.2 is completed. Subsequent milestones remain pending.

## Exercise 1.1 - Vertical Reels

Status: PASS.

Workspace: Exercise-1.1.

- Native vertical scroll snapping.
- IntersectionObserver autoplay and offscreen pause.
- Accessible playback controls.
- CSS marquee and reduced-motion support.
- 102/102 automated tests passed.
- Total regression tests: 284/284 passed.
- Observed UI frame rate: 92.2 fps.
- Recorded CLS: 0.00.
- Lighthouse Accessibility Snapshot: 20/20.
- Overall dropped frame rate: 0.089%.

Performance results are session-specific observations.

See Exercise-1.1/README.md for detailed evidence.

Exercise 1.2 is completed. Sprint 2 is completed. Exercise 2.1 remains pending.

## Exercise 1.2 - Atomic Endorsement API

Status: PASS.

Workspace: Exercise-1.2/server.

- Express 5.3.0 and Mongoose 8.24.11.
- Numeric endorsements and atomic $inc.
- 14/14 backend tests passed.
- Real MongoDB integration verified.
- 50 concurrent requests succeeded.
- Final endorsements: 50.
- Lost updates: 0.
- Previous workspaces preserved.

See Exercise-1.2/README.md for verification details.

Sprint 2 is completed. Exercise 2.1 remains pending.

## Sprint 2 - Full-Stack Reels

Status: PASS.

Workspace: Sprint-2.

Backend: Exercise-1.2/server.

- Server-backed reel loading.
- Stable MongoDB ObjectIds.
- Atomic endorsement API integration.
- Server-confirmed counter updates.
- Rapid scrolling and offscreen pause verified.
- Video playback preserved after endorsement.
- 109/109 Sprint 2 frontend tests passed.
- 50 concurrent requests and zero lost updates.
- Final regression: 407/407 tests passed.

See Sprint-2/README.md for integration details
and verification evidence.

Exercise 2.1 remains pending.

## Exercise 2.1 - Killing the WebSocket Leak & Firebase v10+

- Status: Completed.
- Workspace: Exercise-2.1.
- Automated tests: 134/134 passed.
- Full Lab5 regression: 541/541 passed.
- Real Pusher messages: 20/20 received.
- Unique messages: 20.
- Missing messages: 0.
- Duplicate message rejection: PASS.
- Room isolation and state preservation: PASS.
- WebSocket cleanup: user verified.
- Real Firebase Google sign-in and sign-out: PASS.
- Exercise commits: 5.

See Exercise-2.1/README.md and TEST_EVIDENCE.md
for implementation details and verification evidence.

## Exercise 2.2 - MongoDB Change Streams and Token-Verified API

Completed authenticated realtime chat with Firebase ID token
verification, MongoDB persistence, Change Streams and Pusher.

- Isolated MongoDB replica set.
- Server-controlled sender identity and role.
- Two-client realtime verification.
- 20 unique stress test messages with zero duplicates.
- Backend and frontend verification passed.

See [Exercise 2.2](Exercise-2.2/README.md) and
[verification evidence](Exercise-2.2/TEST_EVIDENCE.md).

## Exercise 3.1 - Read-Only WebMCP Tools

Completed browser-native evidence search through WebMCP.

- Native Chrome 158 registration and execution.
- Read-only searchEvidenceClips tool.
- Current React evidence state.
- Structured schema and read-only annotation.
- StrictMode-compatible lifecycle.
- Twenty consistent native queries.
- Native AbortSignal cleanup verified.

See [Exercise 3.1](Exercise-3.1/README.md)
and [test evidence](Exercise-3.1/TEST_EVIDENCE.md).

## Exercise 3.2 - Human-in-the-Loop Consent

Implemented consent-gated WebMCP messaging.

- Native read-only and mutating WebMCP tools.
- Explicit human confirmation.
- Protected Firebase-authenticated Chat API.
- Cancellation: zero persisted messages.
- Approval: one persisted message.
- CSS Modules consent dialog.
- Static llms.txt agent discovery.
- 208 automated tests passed.

Verification status: DONE.

See [Exercise 3.2](Exercise-3.2/README.md)
and [test evidence](Exercise-3.2/TEST_EVIDENCE.md).

## Lab 5 - Final Verification

The repository contains eight exercises and three
integration sprints.

Final integrated workspace: [Sprint 3](Sprint-3/README.md).

- Final integrated automated tests: 211/211.
- Frontend and backend lint: PASS.
- Production build: PASS.
- Desktop Lighthouse accessibility: 100/100.
- Mobile Lighthouse accessibility: 100/100.
- Native WebMCP tools: verified.
- Human consent: verified.
- Realtime stress verification: 20 unique messages.
- Active Pusher WebSocket: one per client.
- MongoDB persistence: verified.
- Manual accessibility: PASS - manually verified.
- Baseline Git history secret scan: PASS.

See the Sprint 3 README for documented verification
scope and remaining security or reliability limitations.

Final status: PASS - documented verification scope
