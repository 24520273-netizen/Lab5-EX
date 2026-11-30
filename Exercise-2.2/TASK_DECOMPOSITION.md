# Exercise 2.2 - MongoDB Change Streams

## Architecture

React Chat -> Firebase ID Token -> Express API
-> MongoDB insert -> Message.watch()
-> Pusher -> React clients.

## Contracts

- POST /api/chat.
- Authorization: Bearer Firebase ID token.
- Request body: roomId and text.
- Allowed rooms: telemetry and general.
- Message text: 1-1000 characters.
- Sender UID and name derived from verified token.
- Server-controlled role: member.
- Successful creation: HTTP 201.
- Missing, invalid or expired token: HTTP 401.
- Invalid payload: HTTP 400.
- Message schema includes timestamps.
- Broadcast only through Change Streams.
- Event: chat-message.
- Channel: room-${roomId}.
- Stable string _id in broadcast payload.
- One active stream per backend process.
- Controlled recovery with bounded retries.
- Stream and reconnect timer cleanup on shutdown.
- Public channels carry synthetic educational data only.

## Environment

- MongoDB 8.3.11.
- Isolated replica set rs0 on port 27018.
- Application database: lab5_ex22.
- Test database: lab5_ex22_test.
- Express port: 3002.
- Existing Firebase and Pusher applications reused.
- Credentials excluded from Git.

## Task Decomposition

| ID | Task | Status |
|---|---|---|
| EX22-T01 | Replica Set and real Change Stream probe | PASS |
| EX22-T02 | Dependencies and environment configuration | PASS |
| EX22-T03 | Backend contracts and RED tests | GREEN PASS; original RED verification incomplete |
| EX22-T04 | Message model and token verification | PASS - automated tests; valid real token pending |
| EX22-T05 | Chat REST API | PASS - backend contract and database integration |
| EX22-T06 | Resilient Change Stream broadcasting | PASS - real database and mocked Pusher; real broadcast pending |
| EX22-T07 | Authenticated frontend integration | TODO |
| EX22-T08 | Real end-to-end verification | TODO |
| EX22-T09 | Final regression and audit | TODO |

## Commit Plan

1. test: configure replica set and define authenticated chat contracts
2. feat: implement token-verified change stream chat api
3. feat: integrate authenticated realtime chat and verify streaming
4. docs: finalize exercise 2.2 verification

## Scope

No WebMCP, evidence update stream, Homework,
Redis or production deployment.

The supplementary evidence-updated stream contract
is deferred to Sprint 3 if required.

Generate with AI. Verify with Engineering.
