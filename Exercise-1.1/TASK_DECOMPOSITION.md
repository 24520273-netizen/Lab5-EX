# Exercise 1.1 - 60fps Vertical Reels & IntersectionObserver

## Objective

Extend the Sprint 1 evidence dashboard with a native
vertical short-video feed and a safe media playback lifecycle.

## Baseline

- Repository: Lab5-EX.
- Baseline HEAD: 22de058.
- Existing repository commits: 18.
- Exercise 0.1 tests: 26/26 PASS.
- Exercise 0.2 tests: 76/76 PASS.
- Sprint 1 tests: 80/80 PASS.
- Baseline lint and production builds passed.
- Previous exercise and sprint folders must remain unchanged.

## Scope

- Vertical reels feed.
- Local synthetic video assets.
- Native CSS scroll snapping.
- IntersectionObserver autoplay and offscreen pause.
- Playback lifecycle and race condition handling.
- Accessible playback controls.
- Native CSS marquee.
- Reduced-motion support.
- Responsive and performance verification.

Backend services, MongoDB, Firebase, Pusher,
authentication and subsequent exercises are excluded.

## Data Contract

Each reel contains:

- Stable unique _id.
- title.
- playerTag.
- videoUrl.
- description.
- fps.
- verticalRecoilDeg.
- endorsements.

All reel data and telemetry are synthetic demonstrations.

Source video frame rate must be verified independently
of browser rendering and animation performance.

## Viewport Contract

- 100dvh viewport architecture.
- scroll-snap-type: y mandatory.
- scroll-snap-align: start.
- Native vertical scrolling.
- object-fit: cover.
- Stable video dimensions.
- No horizontal overflow.

## Playback Contract

- Use video and container references.
- Observe each reel container using IntersectionObserver.
- Set threshold to 0.75.
- Play only when isIntersecting is true and
  intersectionRatio is at least 0.75.
- Pause below the visibility threshold.
- Handle rejected play promises.
- Prevent stale playback after rapid scrolling.
- Use muted and playsInline for autoplay compatibility.
- Preserve manual pause while visibility remains sufficient.
- Disconnect the observer and pause video on cleanup.
- Clean up correctly under React StrictMode.
- Pause and clean up when leaving the Reels tab.
- Avoid observer recreation on unrelated state changes.

## Accessible Controls

- Native semantic buttons.
- Accessible playback name.
- aria-pressed reflects actual playback state.
- Minimum 44x44px touch targets.
- Visible keyboard focus.
- Sufficient text and control contrast.

## Marquee Contract

- Native CSS keyframes named marquee.
- Animate using translate3d().
- No JavaScript animation timers.
- No deprecated UI libraries.
- Support prefers-reduced-motion.
- Provide accessible animation pause behavior.
- Avoid duplicated screen-reader content.

## Architecture Preservation

- Keep the pure appReducer.
- Preserve Split Context and stable dispatch.
- Preserve the Sprint 1 evidence dashboard.
- Preserve filtering, pagination and theme.
- Reuse the existing activeTab navigation.
- Use effects only for external media synchronization.

## Task Decomposition

| ID | Objective | Requirements | Acceptance Criteria | Status | Verification Evidence |
|---|---|---|---|---|---|
| EX11-T01 | Project inspection | Inspect Sprint 1 and baseline | Existing architecture and regression checks verified | PASS | Baseline tests passed; AppProvider, reducer, navigation and StrictMode inspected |
| EX11-T02 | Playback contract | Define data and media lifecycle | Contracts documented before implementation | PASS | Exercise contract documented |
| EX11-T03 | Video assets | Local synthetic demo videos | Valid playable assets and verified source frame rate | PASS | Three local H.264 MP4 files; 360x640; 60fps source metadata; SHA256 verified; browser playback confirmed by developer |
| EX11-T04 | Vertical reels layout | Native scroll snap, 100dvh and cover | Responsive feed and stable video dimensions | PASS | Desktop and mobile layouts verified at four viewport widths; native scroll snap and cover confirmed |
| EX11-T05 | Playback lifecycle | Observer threshold, rejection handling and cleanup | Autoplay and offscreen pause verified | PASS | Lifecycle tests passed; autoplay, offscreen pause, rapid scrolling and cleanup verified |
| EX11-T06 | Accessible controls | Playback button, marquee and reduced motion | Accessible controls and motion behavior verified | PASS | Accessible controls, touch targets, native marquee and reduced motion verified; Lighthouse Snapshot 20/20 |
| EX11-T07 | Performance verification | Playback, scrolling, responsive layout and CLS | Actual browser measurements documented | PASS | Observed UI FPS 92.2; CLS 0.00; 3 dropped frames out of 3368; measurement limitations documented |
| EX11-T08 | Final verification | Regression, documentation and audit | Acceptance criteria verified and repository clean | PASS | Final regression tests, lint, builds, documentation and preservation checks completed |

## Performance Targets

- Target UI rendering performance: 60fps.
- Target CLS: 0.
- Verify at 375px, 430px, 768px and 1440px.
- Inspect browser frame rendering and layout shifts.
- Do not claim measured results before verification.

## Testing Strategy

Contract -> Fail Test -> Implement -> Pass Test -> Refactor.

Mock browser media APIs and IntersectionObserver only
inside automated tests.

Browser verification remains mandatory.

Preserve all previous exercise tests.

## AI Failure Audit

Preserve AF-01 through AF-05 in the root audit.

AF-04 is directly relevant to this exercise.

Do not install react-ticker, react-virtualized-legacy
or Material-UI v4.

Record actual failures, their prompts, root causes,
corrected diffs and verification results.

Intentional TDD failures are controlled reproductions.

## Git Commit Plan

1. docs: define exercise 1.1 reels contracts
2. feat: prepare reel dataset and video assets
3. feat: implement vertical scroll-snap reels feed
4. test: define reel playback lifecycle
5. feat: implement intersection observer playback
6. feat: add accessible controls and native CSS marquee
7. docs: finalize reels verification and audit evidence

Target: seven new commits.
Maximum: fifteen new commits.

Generate with AI. Verify with Engineering.
