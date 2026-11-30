# Exercise 3.1 - Read-Only WebMCP Tools

## Objective

Expose current React evidence data to browser AI agents
using the native WebMCP API.

## Tool Contract

- Tool: searchEvidenceClips.
- Description: Query FPS telemetry and handcam clips by player.
- Input: required player string.
- Output: player, totalResults and clips.
- Case-insensitive matching with whitespace normalization.
- Unknown players return an empty result.
- Public evidence fields are explicitly allowlisted.
- All evidence is synthetic educational data.

## Architecture

Browser AI Agent
  -> document.modelContext
  -> searchEvidenceClips
  -> useEvidenceMcp
  -> Current AppStateContext evidenceList
  -> Pure read-only query

The tool does not dispatch actions, mutate application state
or issue network mutation requests.

## Browser Compatibility

Native WebMCP was verified on Chrome 158 with the
WebMCP testing flag enabled.

The implementation adapts the original slide contract:

| Original slide | Current Chrome API |
|---|---|
| navigator.modelContext | document.modelContext |
| parameters | inputSchema |
| readOnlyHint | annotations.readOnlyHint |
| unregisterTool | AbortController.abort |
| Synchronous registration | Promise-based registration |

Official references:

https://developer.chrome.com/docs/ai/webmcp/updates

https://developer.chrome.com/docs/ai/webmcp/imperative-api

## Lifecycle

- Application-level registration.
- Current committed evidence reference.
- No registration on pagination updates.
- AbortSignal-based cleanup.
- StrictMode compatibility.
- Asynchronous registration error handling.
- Graceful fallback on unsupported browsers.

## Native Verification Results

| Verification | Result |
|---|---|
| Chrome WebMCP capability | PASS |
| Tool registration | PASS |
| Read-only annotation | true |
| Himass query | 10 clips |
| TanVuu query | 10 clips |
| Normalized Himass query | 10 clips |
| Unknown player | 0 clips |
| Repeated native queries | 20/20 |
| Consistent results | PASS |
| Visible UI unchanged | PASS |
| Active evidence tools | 1 |
| Native AbortSignal cleanup | PASS |
| Original tool preserved | PASS |

Native cleanup was verified using a temporary probe tool.
React unmount and StrictMode cleanup were verified
separately using automated mock-based tests.

## Automated Verification

- Pure query contract: PASS.
- WebMCP registration and lifecycle contract: PASS.
- Unsupported browser fallback: PASS.
- Evidence immutability: PASS.
- Private field exclusion: PASS.
- Network-free query handler: PASS with mocked fetch.
- Frontend regression, ESLint and build: PASS.
- Backend regression and ESLint: PASS.

Native Network-panel mutation inspection was not
independently confirmed by the supplied screenshots.

## Run Locally

From the exercise root:

    npm.cmd ci
    npm.cmd run dev -- --port 5176 --strictPort

Reuse the existing backend on port 3002.

Do not start multiple backend Change Stream consumers
against the same demonstration database.

## Scope

No mutating WebMCP tools.
No human consent workflow.
No external AI API.
No additional database.

See the root AI_FAILURE_AUDIT.md for engineering governance.

Generate with AI. Verify with Engineering.
