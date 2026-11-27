# Exercise 0.1 - Task Decomposition

Pure useReducer & Split Context.

| Task ID | Objective | Requirements | Acceptance Criteria | Status | Verification Evidence |
|---|---|---|---|---|---|
| EX01-T01 | Workspace initialization | React 19, Vite, Git, Vitest, RTL | Lint, baseline test and build pass | PASS | Required documents, lint, baseline test and build verified |
| EX01-T02 | Governance | Project rules, roadmap, AI audit, README | Required documents and five audit categories exist | PASS | Required documents, lint, baseline test and build verified |
| EX01-T03 | Reducer contract | Initial state, theme and tab actions | Expected failure verified | PASS | TDD RED: 7 passed, 4 expected failures; lint and build passed |
| EX01-T04 | Pure reducer | Immutable and deterministic updates | Reducer tests pass; no side effects | PASS | TDD GREEN: reducer and workspace tests passed; lint and build passed |
| EX01-T05 | Split Context | AppProvider, state context, dispatch context, hooks | Stable dispatch and provider guards | PASS | Context tests verified stable dispatch identity and provider guards |
| EX01-T06 | Theme synchronization | Effect dependent only on state.theme | Correct dark/light transitions | PASS | Theme state and DOM synchronization tests passed |
| EX01-T07 | Demonstration UI | ThemeToggle, navigation, state display | Accessible controls work correctly | PASS | UI and accessibility tests passed |
| EX01-T08 | Automated testing | Reducer, context, UI, render isolation | All contract tests pass | PASS | All automated tests including render isolation passed |
| EX01-T09 | Manual verification | Chrome DevTools and React Profiler | No unexpected renders or console errors | PASS | Theme and navigation verified; ThemeToggle did not re-render across three Profiler commits |
| EX01-T10 | Final audit | Documentation, lint, tests, build and Git | All acceptance criteria verified | PASS | Final automated checks passed; audit and documentation completed |

## Commit Plan

1. chore: initialize lab5 react workspace
2. docs: establish project rules and audit contracts
3. test: define pure reducer behavior
4. feat: implement immutable application reducer
5. feat: implement split context and theme synchronization
6. feat: add demonstration UI and verify context isolation
7. docs: finalize exercise 0.1 verification

## Completion Rules

- Never mark a task PASS without verification.
- Record actual AI failures immediately.
- Keep the exercise within 15 commits.
- Do not implement Exercise 0.2 or Sprint 1.
