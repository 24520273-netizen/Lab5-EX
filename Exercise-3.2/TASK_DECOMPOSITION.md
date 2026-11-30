# Exercise 3.2 - Human-in-the-Loop Consent

## Objective

Expose consent-gated WebMCP messaging while preserving
the existing read-only evidence tool and authenticated chat.

## Tool Contract

- Name: sendSupportMessage.
- Description: Post verified telemetry appeal message.
- roomId: telemetry or general.
- messageContent: non-empty string, maximum 1000 characters.
- authorTag: optional untrusted metadata, never an identity.
- readOnlyHint: false.
- Authentication: current Firebase user required.
- Explicit approval required before POST /api/chat.

## Consent Contract

1. Validate and snapshot the requested room and message.
2. Verify that an authenticated user exists.
3. Request explicit confirmation.
4. Display the exact normalized room and message.
5. Await the human decision.
6. Require explicit approval.
7. Recheck authentication and cancellation.
8. Execute the protected Chat API once.

Cancellation, consent errors, missing authentication,
account changes and aborted execution must fail closed.

No automatic retries or autonomous approval.

## Browser Compatibility

Chrome 158 supports document.modelContext.

Observed execution client capabilities:

- Execution client available: true.
- client.requestUserInteraction: undefined.
- client.signal available: true.
- document.modelContext.requestUserInteraction: undefined.

Use an accessible application consent dialog because
the native consent method is unavailable in this browser.

Native tool execution and application-level human
confirmation are separate verification checkpoints.

## Security

- Treat agent inputs and chat content as untrusted data.
- Never evaluate message content as executable instructions.
- No dangerouslySetInnerHTML.
- Never trust client-supplied roles or sender identities.
- Firebase authentication and backend authorization remain active.
- No token or credential disclosure.
- Consent is not a substitute for backend authorization.

## Agent Discovery

Expose public/llms.txt with actual tool schemas,
API endpoints, enforced limits and security policies.

Application-level rate limiting is not currently enforced.

## Modern UI

Retain existing native CSS and use CSS Modules for the
accessible confirmation dialog.

No deprecated styling or icon packages were detected.
No unnecessary UI dependencies will be installed.

## Tasks

| ID | Task | Status |
|---|---|---|
| EX32-T01 | Workspace and browser capability | PASS |
| EX32-T02 | Consent contracts and RED tests | RED VERIFIED - 14 expected failures |
| EX32-T03 | Consent-gated message execution | PASS - automated contracts |
| EX32-T04 | Accessible confirmation dialog | PASS - automated tests; browser pending |
| EX32-T05 | WebMCP registration lifecycle | PASS - mocked browser |
| EX32-T06 | Agent discovery and llms.txt | PASS |
| EX32-T07 | Native approval and cancellation verification | PASS - database verified; network: PASS; realtime: PASS |
| EX32-T08 | Regression and final audit | PASS |

## Commit Plan

1. test: define webmcp human consent contracts
2. feat: implement consent-gated webmcp messaging
3. docs: finalize human consent and agent security verification

Generate with AI. Verify with Engineering.
