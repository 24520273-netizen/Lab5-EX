# Exercise 2.1 - Killing the WebSocket Leak & Firebase v10+

## Baseline

- Baseline commit: b13fbfc.
- Baseline repository commits: 33.
- Frontend source: Sprint-2.
- Existing backend: Exercise-1.2/server.
- Previous workspaces must remain unchanged.

## Dependencies

- React 19.
- Pusher JS 8.6.0.
- Firebase Modular SDK 12.19.0.
- Vitest and React Testing Library.

## Realtime Contract

Required hook: src/hooks/useRealtimeRoom.js.

- Subscribe to room-${roomId}.
- Event name: chat-message.
- Demo rooms: telemetry and general.
- Stable dispatch from AppDispatchContext.
- Effect dependencies: [roomId, dispatch].
- Never depend on messages.
- Dispatch APPEND_MESSAGE for valid incoming messages.
- No reconnection on message or unrelated state updates.

Mandatory cleanup:

    channel.unbind_all()
    pusher.unsubscribe(`room-${roomId}`)
    pusher.disconnect()

Room changes and component unmount must release
the previous connection and subscription.

## Message Contract

    {
      _id: 'message-001',
      roomId: 'telemetry',
      text: 'Synthetic realtime test message',
      senderName: 'Demo User',
      createdAt: '2026-01-01T00:00:00.000Z'
    }

Messages are stored by room.

The reducer must remain pure and immutable.

Duplicate message IDs within a room must be ignored.

Unrelated state fields must be preserved.

## Authentication Contract

Required module: src/lib/firebase.js.

Use Firebase Modular SDK:

- initializeApp.
- getAuth.
- GoogleAuthProvider.
- signInWithPopup.
- onAuthStateChanged.
- signOut.

Authentication listeners must unsubscribe on unmount.

Popup cancellation and authentication failures
must not create uncaught errors.

No Firebase compat namespaces.

## Environment Contract

Frontend public configuration:

- VITE_PUSHER_KEY.
- VITE_PUSHER_CLUSTER.
- VITE_FIREBASE_API_KEY.
- VITE_FIREBASE_AUTH_DOMAIN.
- VITE_FIREBASE_PROJECT_ID.
- VITE_FIREBASE_APP_ID.

Never expose Pusher secrets or Firebase Admin credentials.

The .env file must be ignored.

The .env.example file contains empty placeholders.

## Browser Verification

Exactly one active Pusher WebSocket connection
across at least 20 real test messages.

Verify room switching, listener cleanup,
unmount cleanup and message isolation.

Verify real Google sign-in and sign-out.

Mock tests are not substitutes for real service evidence.

## Task Decomposition

| ID | Objective | Status | Verification |
|---|---|---|---|
| EX21-T01 | Workspace and dependency setup | PASS | Baseline tests, lint and build passed |
| EX21-T02 | Service and environment configuration | PASS | Real Pusher and Firebase authentication verified |
| EX21-T03 | Lifecycle and authentication contracts | PASS | RED and GREEN phases verified |
| EX21-T04 | Pure message reducer | PASS | 4 reducer tests passed |
| EX21-T05 | Leak-free realtime hook | PASS | 7 mocked lifecycle tests passed |
| EX21-T06 | Firebase modular authentication and chat UI | PASS | 6 auth tests and 8 integration tests passed |
| EX21-T07 | Real service verification | PASS | 20/20 messages, deduplication, room isolation, Google authentication and user-verified socket cleanup |
| EX21-T08 | Final regression and documentation | PASS | 541 regression tests, lint, build, documentation and environment protection verified |

## Git Commit Plan

1. chore: configure realtime and firebase dependencies
2. test: define websocket lifecycle contracts
3. feat: implement leak-free realtime chat and firebase auth
4. test: verify realtime connections and authentication
5. docs: finalize exercise 2.1 verification

## Scope

No Change Streams, Firebase Admin SDK,
persisted chat API, WebMCP or Homework.

Generate with AI. Verify with Engineering.
