# Sprint 3 - Real-Time Agentic Web Chat Workspace

## Overview

An integrated React workspace combining an evidence
dashboard, vertical reels, authenticated realtime chat,
MongoDB Change Streams and human-controlled WebMCP tools.

## Technology Stack

- React 19 and Vite.
- Split Context and pure useReducer.
- Express 5 and Mongoose 8.
- MongoDB replica set.
- Firebase modular authentication.
- Pusher Channels.
- Native Chrome WebMCP.
- Vitest and ESLint.

## Environment Setup

Node.js 24 and npm are recommended.

Configure the frontend and backend environment files
using their respective .env.example templates.

Keep all actual credentials outside Git.

Required services:

- MongoDB replica set: localhost:27018.
- Express backend: localhost:3002.
- Vite frontend: localhost:5178.

## Installation

From the Sprint-3 directory:

    npm ci
    cd server
    npm ci

## Run Backend

From Sprint-3/server:

    npm run dev

## Run Frontend

From Sprint-3:

    npm run dev -- --port 5178 --strictPort

## Production Preview

    npm run build
    npm run preview -- --port 4178 --strictPort

## Architecture

React UI
    -> Firebase authentication
    -> Token-verified Express API
    -> MongoDB persistence
    -> MongoDB Change Streams
    -> Pusher Channels
    -> React reducer with message deduplication

## WebMCP Tools

### searchEvidenceClips

- Read-only tool.
- Queries synthetic evidence.
- Does not modify application state.

### sendSupportMessage

- Mutating tool.
- Requires authenticated identity.
- Requires explicit human approval.
- Rejects canceled requests.
- Validates room and message content.
- Prevents concurrent duplicate execution.

## Supplementary Evidence Stream

The EvidenceReel model does not contain a roomId.

Evidence updates therefore use the dedicated
evidence-reels channel and evidence-updated event.

Insert and update operations are monitored using
MongoDB Change Streams and updateLookup.

Only allowlisted synthetic document fields are published.

## Verification Results

| Verification | Result |
|---|---|
| Frontend tests | 177/177 |
| Backend tests | 34/34 |
| Total automated tests | 211/211 |
| ESLint | PASS |
| Production build | PASS |
| Native WebMCP | PASS |
| Consent cancellation and approval | PASS |
| Authenticated stress messages | 20/20 |
| Unique message IDs | 20 |
| Duplicate messages | 0 |
| Two-client realtime delivery | PASS |
| Active Pusher WebSocket per client | 1 |
| Room switching and cleanup | PASS |
| MongoDB persistence | PASS |
| Desktop Lighthouse accessibility | 100/100 |
| Mobile Lighthouse accessibility | 100/100 |
| Manual accessibility | PASS - manually verified |
| Pattern-based secret scan | PASS - 50 baseline commits |

## Evidence

- TEST_EVIDENCE.md
- TASK_DECOMPOSITION.md
- LIVE_DEFENSE.md
- evidence/lighthouse-desktop.json
- evidence/lighthouse-mobile.json
- evidence/SECRET_SCAN_RESULTS.md
- ../AI_FAILURE_AUDIT.md

## Security and Reliability Boundaries

- Firebase ID tokens are verified by the backend.
- Client-supplied author roles are not trusted.
- Agent mutations require explicit human consent.
- Public Pusher channels are demonstration channels,
  not private or confidential messaging channels.
- Public chat messages may expose sender display names.
- No production-grade rate limiting is claimed.
- Change Stream recovery does not guarantee delivery
  of every event after a transport publication failure.
- Native requestUserInteraction was unavailable in
  the tested Chrome environment. Application-level
  confirmation implements the required consent flow.
- Supplementary evidence publishing was verified
  using real MongoDB and mocked Pusher transport.
- Live evidence-event Pusher delivery was not
  independently verified.
- Lighthouse results apply to the default dashboard.
- Lighthouse alone does not establish full WCAG compliance.
- Pattern-based secret scanning is not exhaustive.

## Final Status

PASS - documented verification scope

Academic demonstration only. Evidence records are synthetic.
