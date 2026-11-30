# Exercise 2.2 - Test Evidence

## Automated Verification

| Verification | Result |
|---|---|
| Backend tests | 31 passed |
| Frontend tests | PASS |
| Frontend ESLint | PASS |
| Backend ESLint | PASS |
| Production build | PASS |

## Real Integration Verification

| Verification | Result |
|---|---|
| MongoDB Replica Set PRIMARY | PASS |
| Real MongoDB Change Stream | PASS |
| Google authentication | PASS |
| Missing Firebase token | HTTP 401 |
| Invalid Firebase token | HTTP 401 |
| Valid Firebase token | HTTP 201 |
| Sender identity spoofing protection | PASS |
| Role escalation protection | PASS |
| Two-client realtime broadcasting | PASS |
| Stress test received messages | 20 |
| Unique messages | 20 |
| Duplicate messages | 0 |
| Persisted messages | 20 |
| Room isolation | PASS |
| Active WebSocket per client | 1 |
| Connection cleanup | PASS |

Manual browser results were confirmed by the operator.

## Screenshot Checklist

Capture actual runtime evidence separately:

1. MongoDB Replica Set PRIMARY and Change Stream verification.
2. Frontend and backend automated test results.
3. Two browser clients receiving the same realtime messages.
4. Stress test showing 20 unique messages and zero duplicates.
5. MongoDB persistence verification.
6. Firebase identity spoofing protection results.

Do not expose Firebase ID tokens, service account credentials,
Pusher secrets or other private configuration.

Screenshot files are not included until captured from
the actual running application.
