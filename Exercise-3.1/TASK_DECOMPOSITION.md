# Exercise 3.1 - Read-Only WebMCP Tools

## Objective

Expose current React evidence data through a browser-native
WebMCP tool without allowing application mutations.

## Tool Contract

- Name: searchEvidenceClips.
- Description: Query FPS telemetry and handcam clips by player.
- Input: object containing a required player string.
- Matching: case-insensitive, whitespace-normalized clip.tag.
- Output: player, totalResults and clips.
- Unknown player: empty clips array.
- Invalid player input: controlled validation error.
- Data source: current AppStateContext evidenceList.
- Output fields: explicitly allowlisted public evidence fields.
- All evidence is synthetic educational demonstration data.

## Security

- annotations.readOnlyHint: true.
- No mutation of evidence arrays or records.
- No dispatch of application actions.
- No network mutation requests.
- No database writes.
- No credentials or authentication tokens in output.

## Registration Lifecycle

- Register through the application-level useEvidenceMcp hook.
- Detect WebMCP capability before registration.
- Register once per mounted lifecycle.
- Use current committed evidence state.
- Do not register again on pagination or evidence updates.
- Abort registration on cleanup.
- Support React StrictMode.
- Handle asynchronous registration failures.
- Unsupported browsers must remain functional.

## Browser Compatibility

Chrome 158 capability was verified by the operator:

- Secure context: true.
- document.modelContext: available.
- registerTool: function.
- getTools: function.
- executeTool: function.
- navigator.modelContext: unavailable.

The browser testing flag was enabled.

Compared with the original slide:

- document.modelContext replaces navigator.modelContext.
- inputSchema replaces parameters.
- annotations.readOnlyHint replaces top-level readOnlyHint.
- AbortSignal replaces unregisterTool.
- registerTool returns a Promise.

Native registration and execution verification remain pending.

Official reference:
https://developer.chrome.com/docs/ai/webmcp/updates
https://developer.chrome.com/docs/ai/webmcp/imperative-api

## Task Decomposition

| ID | Task | Status |
|---|---|---|
| EX31-T01 | Workspace and browser capability | PASS |
| EX31-T02 | Read-only contracts and RED tests | RED VERIFIED - 12 failed, 1 passed |
| EX31-T03 | Pure evidence query | PASS |
| EX31-T04 | WebMCP registration and lifecycle | PASS - mocked contract tests |
| EX31-T05 | Application integration | PASS - automated verification |
| EX31-T06 | Native browser verification | PASS - Chrome 158 |
| EX31-T07 | Regression and final audit | PASS |

## Commit Plan

1. test: define read-only webmcp tool contracts
2. feat: expose read-only evidence tools via webmcp
3. docs: finalize exercise 3.1 webmcp verification

## Scope

No mutating tools, human consent workflow, new database,
backend MCP server or external AI API.

Generate with AI. Verify with Engineering.
