# Exercise 2.1 - Killing the WebSocket Leak & Firebase v10+

## Overview

A realtime chat demonstration built with React 19,
Pusher Channels and Firebase Modular Authentication.

The exercise eliminates message-driven WebSocket
reconnections through stable effect dependencies
and explicit subscription cleanup.

## Technology Stack

- React 19
- Vite
- Pusher JS 8.6.0
- Firebase Modular SDK 12.19.0
- Vitest
- React Testing Library

## Features

- Realtime Pusher Channels subscription.
- Stable WebSocket lifecycle.
- Immutable APPEND_MESSAGE reducer.
- Message ID deduplication.
- Telemetry and General room isolation.
- Google popup authentication.
- Authentication state listener.
- Google sign-out.
- Accessible and responsive chat interface.
- Existing Reels and Evidence features preserved.

## Architecture

    Pusher Channels
          |
          v
    useRealtimeRoom
          |
          v
    APPEND_MESSAGE
          |
          v
    Pure Reducer
          |
          v
    AppStateContext
          |
          v
    ChatRoom

The realtime effect depends only on roomId and
stable dispatch.

Incoming messages update application state without
recreating the WebSocket connection.

## WebSocket Cleanup

- channel.unbind_all()
- pusher.unsubscribe(channelName)
- pusher.disconnect()

Connection state listeners are also removed.

React StrictMode is retained.

## Installation

    npm ci

Copy .env.example to .env and configure the public
Pusher and Firebase application values.

Enable Google Authentication in Firebase Console
and authorize localhost for local development.

Never place Pusher secrets or Firebase Admin
credentials in frontend environment variables.

## Development

    npm run dev

The existing Exercise-1.2 backend is required for
the Reels API inherited from Sprint 2.

The realtime chat demonstration does not require
a persisted chat backend.

## Verification

    npm run lint
    npm run test
    npm run build

## Results

- Automated tests: 134/134 passed.
- Real realtime messages received: 20/20.
- Unique messages: 20.
- Missing messages: 0.
- Duplicate message rejection: PASS.
- Room isolation: PASS.
- Google sign-in and sign-out: PASS.

See TEST_EVIDENCE.md for the WebSocket lifecycle
evidence and verification limitations.

## Engineering Audit

Actual integration and configuration failures
are recorded in the repository AI_FAILURE_AUDIT.md.

## Scope

No MongoDB Change Streams, persisted chat backend,
Firebase Admin SDK or WebMCP implementation.

Public channels are used for synthetic educational
messages only.

Generate with AI. Verify with Engineering.
