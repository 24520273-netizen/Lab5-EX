# Exercise 2.1 - Test Evidence

## Environment

- React 19.
- Pusher JS 8.6.0.
- Firebase Modular SDK 12.19.0.
- Pusher cluster: ap1.
- Browser: Google Chrome.
- React StrictMode retained.
- Verification date: November 30, 2026.

## Automated Verification

| Test Suite | Passed |
|---|---|
| Sprint 2 regression | 109/109 |
| WebSocket lifecycle | 7/7 |
| Realtime reducer | 4/4 |
| Firebase authentication | 6/6 |
| Chat UI integration | 8/8 |
| Total | 134/134 |

## Real Service Verification

| ID | Test | Result |
|---|---|---|
| V01 | Pusher connection established | PASS |
| V02 | Channel subscription succeeded | PASS |
| V03 | Receive 20 unique realtime messages | PASS |
| V04 | No missing messages in controlled test | PASS |
| V05 | No additional socket requests during message delivery | PASS |
| V06 | Duplicate message ID rejection | PASS |
| V07 | General room message delivery | PASS |
| V08 | Room isolation and state preservation | PASS |
| V09 | Room switching and unmount cleanup | USER VERIFIED |
| V10 | Direct proof of previous socket closure | PARTIAL |
| V11 | Real Firebase Google sign-in | PASS |
| V12 | Real Firebase Google sign-out | PASS |

## Stress Test Results

- Expected unique messages: 20.
- Received messages: 20.
- Unique messages: 20.
- Missing messages: 0.
- Delivery success in controlled test: 100%.
- Pusher WebSocket requests recorded before test: 2.
- Pusher WebSocket requests recorded after test: 2.
- Additional connection requests during test: 0.

## WebSocket Lifecycle Assessment

The second recorded WebSocket received the first
and final realtime messages.

No additional WebSocket requests appeared during
the controlled message stress test.

Automated lifecycle tests verified that only one
mocked connection remained active.

Direct browser evidence of the first socket's
closure was not captured.

Historical request count must not be confused
with simultaneous active connection count.

## Duplicate Message Test

The message with ID message-020 was published again.

The duplicate event reached the browser, but the
rendered message count remained at 20.

## Room Isolation

- Telemetry: 20 messages.
- General: 1 independent message.
- Room switching preserved existing room state.
- Leaving Chat released its connection according
  to manual user verification.

## Authentication

Real Google sign-in initially failed because
the configured Firebase API key was invalid.

The correct configuration was copied directly
from Firebase Console into the ignored .env file.

Real Google sign-in and sign-out subsequently passed.

## Screenshot Evidence Index

| ID | Screenshot Description |
|---|---|
| E01 | Pusher connection and subscription events |
| E02 | First realtime message received |
| E03 | Console showing received 20, unique 20, missing 0 |
| E04 | WebSocket message-020 and UI message count |
| E05 | Duplicate event with unchanged message count |
| E06 | General room isolation |
| E07 | Successful Google authentication |
| E08 | Successful Google sign-out |

Screenshots are collected separately for the report.

## Known Limitations

- Messages are not persisted.
- Public Pusher channels carry synthetic data only.
- Firebase authentication is demonstrated independently.
- Transient WebSocket closing warnings were observed.
- Direct browser evidence of simultaneous active
  connection count remains incomplete.

Generate with AI. Verify with Engineering.

## Final Verification Update

- Full Lab5 regression: 541/541 passed (user confirmed).
- Final ESLint: PASS.
- Final production build: PASS.
- Previous workspaces preserved.
- Local environment configuration excluded from Git.
- Final browser socket lifecycle recheck completed
  according to user confirmation.

Direct screenshots proving the closure of every
historical WebSocket connection were not supplied.

The distinction between observed browser evidence
and user-confirmed verification is retained.
