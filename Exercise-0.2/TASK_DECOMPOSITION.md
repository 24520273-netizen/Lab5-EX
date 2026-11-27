# Exercise 0.2 - Task Decomposition

Zero-Effect Pagination & Container Queries.

## Git Baseline

- Branch: main
- Baseline HEAD: c14343b
- Baseline commits: 7
- Exercise 0.1 baseline tests: 26 passed
- Baseline lint: PASS
- Baseline production build: PASS

## Tasks

| Task ID | Objective | Requirements | Acceptance Criteria | Status | Verification Evidence |
|---|---|---|---|---|---|
| EX02-T01 | Existing project inspection | Preserve Exercise 0.1 and governance | Baseline and inherited workspace checks pass | PASS | Original baseline: 26 tests passed; inherited workspace lint, tests and build passed |
| EX02-T02 | Evidence data contract | Synthetic array with unique stable IDs | Valid dataset and stable identifiers | PASS | Four dataset tests passed |
| EX02-T03 | Derived state tests | Filtering, pagination and boundaries | Expected TDD failures verified | PASS | TDD RED: 37 passed and 28 expected failures; inherited tests passed |
| EX02-T04 | Derived state and reducer | Pure actions and immutable updates | All state and pagination tests pass | PASS | Derived pagination, filtering, reducer and inherited regression tests passed |
| EX02-T05 | Evidence components | EvidenceGrid, EvidenceCard, filters and pagination controls | Correct rendering and interaction | PASS | Component tests passed; filtering, pagination, empty state and theme regression verified |
| EX02-T06 | Responsive layout | 100dvh, container-type, @container and cqi | Responsive grid without overflow | PASS | Desktop and mobile verified; no overflow at 375px; container widths 338, 638 and 898px produced 1, 2 and 3 columns at a fixed 1280px viewport |
| EX02-T07 | Accessibility and isolation | 44x44px targets, keyboard support and stable dispatch | Accessible controls and verified render isolation | PASS | Lighthouse Accessibility 100; nine touch targets passed; keyboard tests passed; ThemeToggle did not render in three Profiler commits |
| EX02-T08 | Final verification | Regression tests, browser checks and audit | All acceptance criteria verified | TODO | Pending |

## Application State Contract

Preserve existing fields:

- theme
- activeTab

Extend the application state with:

- activeRoom: telemetry
- evidenceList: []
- filterTag: empty string
- currentPage: 1
- pageSize: 6

Preserve existing actions:

- TOGGLE_THEME
- SET_ACTIVE_TAB

Introduce:

- SET_EVIDENCE_LIST
- SET_FILTER_TAG
- SET_CURRENT_PAGE
- SET_PAGE_SIZE

Reducers must remain pure and deterministic.

AppStateContext is the single source of truth.
AppDispatchContext exposes only stable dispatch.

## Evidence Data Contract

- Use 18-24 synthetic evidence items.
- Each item has a unique stable _id.
- Each item contains title, tag and description.
- Supported player tags: Himass and TanVuu.
- All data must be clearly labeled as synthetic.
- Never fabricate actual player telemetry.

## Derived State Contract

- Filter before pagination.
- Calculate totalPages from filtered items.
- Use one-based page numbering.
- Default page size is six.
- Empty results have one logical page.
- Reset currentPage to one when the filter changes.
- Clamp invalid pages within the valid range.
- Maintain a valid page after dataset or page size changes.
- Compute derived arrays during render or useMemo.
- Never store derived arrays in secondary state.
- Never synchronize pagination through useEffect.

## Component Architecture

- Context-aware evidence container reads application state.
- EvidenceGrid receives clips, page and pageSize.
- EvidenceCard renders individual evidence items.
- EvidenceFilters dispatches filter changes.
- PaginationControls dispatches page changes.
- Use a shared pure pagination calculation.
- Avoid duplicate pagination state and logic.
- Use stable clip._id React keys.

## Responsive Contract

- Use min-height: 100dvh.
- Avoid rigid 800px widths.
- Declare container-type: inline-size.
- Use CSS @container queries.
- Use container-relative units such as cqi.
- Maintain at least 44x44px interactive targets.
- Prevent horizontal overflow.
- Preserve both dark and light themes.

## Testing Contract

Contract -> Fail Test -> Implement -> Pass Test -> Refactor.

- Preserve the 26 inherited tests.
- Add reducer, filtering and pagination tests.
- Test first, middle, last and empty pages.
- Test invalid pages and page sizes.
- Test accessible controls and disabled boundaries.
- Verify stable keys and absence of React key warnings.
- Verify dispatch-only render isolation.
- Inspect ThemeToggle with React DevTools Profiler.
- Verify container queries using Chrome DevTools.
- Never fabricate verification evidence.

## AI Failure Audit

Continue maintaining the root AI_FAILURE_AUDIT.md.
Preserve all existing failure categories and historical entries.

Monitor exercise-specific anti-patterns:

- Incorrect array initialization.
- Effect-driven filtering or pagination.
- Duplicate derived state.
- Unstable array index keys.
- Invalid pagination after filtering.
- Incorrect slice boundaries.
- Rigid container widths.
- Missing container-type declarations.
- Undersized touch targets.
- Unnecessary ThemeToggle renders.

Record actual AI-generated failures immediately.
Include failure prompt, root cause and corrected diff.

## Commit Plan

1. docs: define exercise 0.2 contracts
2. test: define filtering and pagination behavior
3. feat: implement derived evidence state
4. feat: add evidence grid and pagination controls
5. feat: implement responsive container queries
6. test: verify accessibility and render isolation
7. docs: finalize exercise 0.2 verification

## Scope

Exercise 0.2 only.

Sprint 1 and later exercises are not included.
Maximum of 15 new commits.
