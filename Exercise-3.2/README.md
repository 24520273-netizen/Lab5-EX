# Exercise 3.2 - Human-in-the-Loop Consent

## Objective

Expose consent-gated WebMCP messaging while preserving
the existing read-only evidence query and authenticated chat.

## WebMCP Tools

| Tool | Classification |
|---|---|
| searchEvidenceClips | Read-only |
| sendSupportMessage | Mutating, human consent required |

## sendSupportMessage Contract

- roomId: telemetry or general.
- messageContent: non-empty string, maximum 1000 characters.
- authorTag: optional untrusted metadata.
- readOnlyHint: false.
- Current authenticated Firebase user required.

## Human Consent Workflow

1. Validate input.
2. Snapshot the exact destination and message.
3. Verify current Firebase identity.
4. Display the confirmation dialog.
5. Await explicit human approval.
6. Recheck identity and cancellation.
7. Send the protected Chat API request once.
8. Return the persisted message result.

Cancellation and consent errors fail closed.

No automatic approval or mutation retry.

## Browser Compatibility

Native WebMCP registration and execution were verified
on Chrome 158.

The tested execution client exposes AbortSignal but
does not expose requestUserInteraction.

An accessible HTML dialog provides application-level
human confirmation.

This is native WebMCP execution with application-level
consent, not native requestUserInteraction support.

## Security

- Agent input is untrusted.
- Chat content is rendered as plain text.
- Synthetic approval clicks are rejected.
- Client-supplied identities and roles are not forwarded.
- Authentication is rechecked before sending.
- Firebase ID tokens are not exposed.
- Server-side authentication and identity remain authoritative.

The application dialog is not a complete security boundary
against arbitrary malicious same-origin JavaScript.

## Modern UI

The existing application uses modern React 19 and native CSS.

Consent dialog styling uses CSS Modules.

No deprecated styled-components or phosphor-react packages
were present in the inherited project.

No unnecessary Tailwind or icon dependencies were added.

## Agent Discovery

The following static resource is available:

http://localhost:5177/llms.txt

It documents actual tool schemas, HTTP endpoints,
application limits and agent security policies.

Application-level rate limiting is not currently enforced.

## Verification Results

| Verification | Result |
|---|---|
| Frontend automated tests | 177/177 PASS |
| Backend automated tests | 31/31 PASS |
| Total automated tests | 208/208 PASS |
| Frontend and backend lint | PASS |
| Production build | PASS |
| Native WebMCP execution | PASS |
| Native Cancel execution | PASS |
| Native Approve execution | PASS |
| Canceled MongoDB documents | 0 |
| Approved MongoDB documents | 1 |
| Verified Firebase identity | PASS |
| Server-controlled role | PASS |
| Message timestamps | PASS |
| Network request inspection | PASS |
| Two-client realtime delivery | PASS |
| llms.txt HTTP accessibility | PASS |
| llms.txt security policy | PASS |

## Run Locally

    npm.cmd ci
    npm.cmd run dev -- --port 5177 --strictPort

Reuse the existing backend on port 3002.

## Scope

Exercise 3.2 only.

Sprint 3 integration remains a separate task.

Generate with AI. Verify with Engineering.
