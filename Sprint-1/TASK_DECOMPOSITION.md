# Sprint 1 - #JusticeForHimassTanVuu Evidence Dashboard Shell

## Objective

Integrate Exercise 0.1 and Exercise 0.2 into a responsive
technical evidence dashboard while preserving their
existing architecture and behavior.

## Baseline

- Repository: Lab5-EX.
- Baseline commit: ad589e5.
- Existing repository commits: 14.
- Exercise 0.1 and Exercise 0.2 remain unchanged.
- Baseline lint, tests and production builds passed.

## Scope

- Responsive evidence dashboard shell.
- Website title and consistent dashboard branding.
- Dark and light themes.
- Synthetic evidence archive.
- Filtering and pagination.
- Split Context and render isolation.
- Accessibility and responsive verification.

## Out of Scope

- Exercise 1.1 and Exercise 1.2.
- Sprint 2 and subsequent sprints.
- Backend, authentication and databases.
- Video playback and real-time messaging.
- Homework.

## Technical Contracts

- Preserve the existing AppProvider.
- Preserve pure and immutable appReducer updates.
- Keep AppStateContext and AppDispatchContext separated.
- Keep dispatch identity stable.
- ThemeToggle remains a dispatch-only consumer.
- Theme synchronization depends only on state.theme.
- Derive filtering and pagination with useMemo.
- Filter before applying pagination.
- Default page size remains six.
- Use stable evidence item IDs as React keys.
- No redundant derived state or secondary effects.
- Preserve CSS container queries and 100dvh.
- Minimum touch target dimensions: 44x44px.
- Normal text contrast: at least 4.5:1.
- No horizontal overflow.
- Lighthouse Accessibility target: at least 95.
- Synthetic evidence must remain clearly labeled.

## Task Decomposition

| ID | Task | Acceptance Criteria | Status |
|---|---|---|---|
| S1-T01 | Project inspection | Baseline repository and regression checks verified | PASS |
| S1-T02 | Sprint contract | Scope, architecture and acceptance criteria documented | PASS |
| S1-T03 | Dashboard integration | Existing provider and evidence components integrated | TODO |
| S1-T04 | Dashboard branding | Browser title and main heading match the storyline | TODO |
| S1-T05 | Visual polish | Responsive esports dashboard with dark and light themes | TODO |
| S1-T06 | Integration testing | Filtering, pagination, theme and dispatch contracts pass | TODO |
| S1-T07 | Render isolation | ThemeToggle never renders on page shift in Profiler | TODO |
| S1-T08 | Accessibility | Keyboard, focus, contrast, touch targets and Lighthouse verified | TODO |
| S1-T09 | Responsive verification | No overflow at 375px, 768px and 1440px | TODO |
| S1-T10 | Final verification | Lint, tests, build and browser console verified | TODO |
| S1-T11 | Governance audit | README, task decomposition and AI failure audit updated | TODO |
| S1-T12 | Git verification | At least two atomic commits and clean working tree | TODO |

## Mandatory Profiler Checkpoint

Record Next and Previous page actions using React DevTools
Profiler in the integrated Sprint 1 dashboard.

Expected results:

- EvidenceGrid updates.
- PaginationControls updates.
- ThemeToggle does not render or remount.
- AppProvider does not remount.
- Theme remains unchanged.
- Dispatch identity remains stable.

Previous exercise Profiler results cannot substitute
for Sprint 1 verification.

## Git Commit Plan

1. docs: define sprint 1 integration contract
2. feat: integrate justice evidence dashboard
3. test: verify dashboard integration and render isolation
4. docs: finalize sprint 1 verification

Minimum: two new atomic commits.
Target: four new commits.
Maximum: fifteen new commits.

## AI Failure Audit

Preserve the mandatory AF-01 through AF-05 categories.

Record actual failures with the failure prompt,
broken snippet, root cause, corrected diff and
verification evidence.

Do not fabricate failures or verification results.

## Evidence Collection

- Desktop dashboard.
- Mobile dashboard.
- Dark theme.
- Light theme.
- Himass and TanVuu filtering.
- Pagination.
- React DevTools Profiler.
- Lighthouse Accessibility.
- Automated test results.

Profiler verification must be performed during Sprint 1.
Other screenshots may be collected after completing Lab 5.
