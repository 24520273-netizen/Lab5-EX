# Exercise 2.2 - MongoDB Change Streams and Token-Verified API

## Overview

An authenticated realtime chat application integrating React,
Firebase Authentication, Express, MongoDB Change Streams
and Pusher Channels.

## Architecture

React Chat
  -> Firebase ID Token
  -> Express Authentication Middleware
  -> POST /api/chat
  -> MongoDB Message.create()
  -> MongoDB Change Stream
  -> Pusher Channels
  -> Connected React Clients

The REST API persists messages.
The Change Stream is the sole source of Pusher broadcasts.

## Technology Stack

| Technology | Version |
|---|---|
| React | 19 |
| Node.js | 24.21.0 |
| Express | 5.3.0 |
| MongoDB | 8.3.11 |
| Mongoose | 8.24.11 |
| Firebase Admin | 14.5.1 |
| Pusher Server SDK | 5.3.4 |
| Vitest | 4.1.12 |

## Environment

- Frontend: localhost:5175
- Backend: localhost:3002
- MongoDB Replica Set: rs0
- MongoDB port: 27018
- Application database: lab5_ex22
- Test database: lab5_ex22_test

The existing standalone MongoDB instance on port 27017
is preserved.

Copy the environment example files and configure valid
Firebase and Pusher credentials locally.

Service account credentials must remain outside the repository.

## Run Locally

Start the MongoDB replica set before running the backend.

Backend:

    cd server
    npm ci
    npm run dev

Frontend, from the exercise root:

    npm ci
    npm run dev -- --port 5175 --strictPort

## API Contract

POST /api/chat

Authorization: Bearer Firebase ID token

Request body:

    {
      "roomId": "telemetry",
      "text": "Synthetic demo message"
    }

Supported rooms:

- telemetry
- general

Response codes:

- 201: persisted message
- 400: invalid request
- 401: missing or invalid authentication
- 500: internal server error

Sender identity comes from verified Firebase claims.
Client-supplied sender identity and role cannot override
the server-controlled identity.

## Realtime Contract

- MongoDB operation: insert
- Event: chat-message
- Channel: room-${roomId}
- Stable identifier: MongoDB document _id
- Client-side deduplication by message ID
- Bounded stream recovery
- Stream cleanup during server shutdown
- WebSocket cleanup during room changes and unmounting

## Verification

- Backend automated tests: 31 passed.
- Frontend regression and authenticated chat tests: passed.
- Frontend and backend ESLint: passed.
- Production build: passed.
- Real Firebase authentication: passed.
- Real MongoDB persistence: passed.
- Real Pusher broadcasting: passed.
- Two-client stress test: 20 unique messages, zero duplicates.
- Room isolation and connection cleanup: passed.
- Identity spoofing and role escalation protection: passed.

Browser verification results are operator-confirmed.

The original RED phase was not independently verified
because of incorrect initial test discovery.

## Known Limitations

- Public Pusher channels are not private authenticated channels.
- Only synthetic demonstration data should be transmitted.
- Failed Pusher broadcasts are logged without durable retries.
- Exactly-once delivery is not guaranteed.
- The local single-node replica set is not highly available.
- Historical chat retrieval is outside this exercise scope.

## AI Failure Audit

See the root AI_FAILURE_AUDIT.md for observed failures,
root causes, corrected implementations and verification.

Generate with AI. Verify with Engineering.
