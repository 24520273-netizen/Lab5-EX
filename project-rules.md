# Lab 5 - Project Rules

## Engineering Philosophy

HTML is the foundation. CSS enhances presentation.
JavaScript enhances behavior. AI enhances the developer.

Generate with AI. Verify with Engineering.

## Architecture

- Use React 19, Vite, JavaScript and JSX.
- Maintain one Git repository for Lab 5.
- Keep each exercise and sprint in a separate folder.
- Maintain shared governance documents at the repository root.
- Maintain individual task decomposition documents for each exercise.
- Implement only the current exercise requirements.

## Pure Reducer

- Use appReducer(state, action).
- Reducers must be pure and deterministic.
- Never mutate existing state.
- Unknown actions must return the original state.
- Never perform DOM manipulation, API requests, storage access or other side effects inside reducers.

## Split Context

- Separate AppStateContext and AppDispatchContext.
- State context exposes application state only.
- Dispatch context exposes dispatch only.
- Preserve stable dispatch identity.
- Verify dispatch-only render isolation.
- Avoid unnecessary provider remounts.

## Effects and Derived State

- Calculate derived state during rendering.
- Avoid redundant useEffect calls.
- Use effects for external synchronization only.
- Synchronize dataset.theme using an effect dependent only on state.theme.
- React state is the theme source of truth.

## Accessibility

- Use semantic HTML and modern CSS.
- Use className instead of class in JSX.
- Provide accessible names and keyboard support.
- Ensure visible focus and sufficient contrast.

## Security

- Never commit API secrets or private credentials.
- Keep sensitive credentials in server-side environment variables.
- VITE_* variables may contain public configuration only.
- Maintain safe environment templates.

## Testing Workflow

Contract -> Fail Test -> Implement -> Pass Test -> Refactor.

- Use Vitest and React Testing Library.
- Verify expected test failures before implementation.
- Run lint, tests and production build.
- Verify render behavior using React DevTools Profiler.
- Never claim PASS without actual verification.

## Git Workflow

- Use atomic commits and English commit messages.
- Target 7-8 commits for Exercise 0.1.
- Do not exceed 15 commits per exercise unless mandatory slide requirements take priority.
- Sprint 1 requires at least two separate atomic commits.
- Do not commit generated artifacts or credentials.
- Do not push without explicit instruction.

## AI Failure Audit

- Maintain AI_FAILURE_AUDIT.md throughout development.
- Immediately document actual AI-generated failures.
- Include failure prompt, root cause and corrected diff.
- Never fabricate failures or verification evidence.
- Label intentional negative tests as Controlled Reproduction.

## Future Real-Time Contracts

- Use stable database _id values as React keys.
- Maintain exactly one active WebSocket connection across 20+ messages.
- Prevent message-dependent subscription reconnections.
- Clean up channel bindings, subscriptions and connections.
- Use Firebase v10+ Modular SDK.
- Use Mongoose 8 with native async error handling.

## Future WebMCP Contracts

- Separate read-only and mutating tools.
- Await client.requestUserInteraction({ reason }) before every mutation.
- Never execute mutations without explicit human consent.

Future contracts are not implemented in Exercise 0.1.
