# Exercise 1.2 - Express 5 & Mongoose 8 Atomic $inc

## Baseline

- Repository: Lab5-EX.
- Baseline HEAD: fd038e2.
- Baseline commits: 25.
- Previous workspaces must remain unchanged.

## Backend Contract

- Express 5.x.
- Mongoose 8.x.
- Native async error handling.
- No deprecated connection options or callbacks.
- HTTP startup requires a successful MongoDB connection.
- Environment-based configuration.
- Separate development and test databases.

## Schema Contract

EvidenceReel:

- title: String, required, trim.
- videoUrl: String, required.
- fps: Number, required, default 60.
- verticalRecoilDeg: Number, required.
- endorsements: Number, default 0, min 0.
- timestamps: true.
- Compound index: createdAt descending, endorsements descending.

Legacy likes: String is forbidden.

## API Contract

- GET /api/health.
- GET /api/v2/reels.
- PATCH /api/v2/reels/:id/endorse.
- HTTP 200: updated document.
- HTTP 400: invalid ObjectId.
- HTTP 404: reel not found.
- HTTP 500: sanitized internal server error.

The endorsement endpoint must use findByIdAndUpdate:

    { $inc: { endorsements: 1 } }

Options:

    { new: true, runValidators: true }

Client-controlled increments and read-modify-write
operations are forbidden.

## Database Safety

- Development database: lab5_ex.
- Test database: lab5_ex_test.
- Never modify Lab 4 databases.
- No committed credentials.
- Seed data must be synthetic and idempotent.
- Use MongoDB-generated ObjectIds.

## Task Decomposition

| ID | Objective | Status | Verification |
|---|---|---|---|
| EX12-T01 | Backend setup | PASS | Express 5, Mongoose 8, MongoDB ping and ESLint verified |
| EX12-T02 | Schema and REST contract tests | PASS | TDD RED and GREEN verified; 9/9 contract tests passed |
| EX12-T03 | Database connection and schema | PASS | Real MongoDB persistence, timestamps, numeric endorsements and compound index verified |
| EX12-T04 | Atomic endorsement endpoint | PASS | HTTP contracts and real database updates verified |
| EX12-T05 | Seed and manual API verification | PASS | Three synthetic reels, repeated seed and manual REST requests verified |
| EX12-T06 | Atomic concurrency verification | PASS | 50 concurrent requests, final counter 50, zero lost updates |
| EX12-T07 | Final regression and documentation | PASS | Regression tests, lint, builds, syntax and environment checks passed |

## AI Failure Audit

Preserve AF-01 through AF-05.

AF-03 is directly relevant to this exercise.

Log actual failures immediately with failure prompt,
root cause, corrected diff and verification evidence.

Intentional RED tests are controlled reproductions.

## Git Commit Plan

1. chore: initialize express and mongoose backend
2. test: define atomic endorsement contracts
3. feat: implement atomic reel endorsement api
4. test: verify mongodb atomic concurrency
5. docs: finalize exercise 1.2 verification

Sprint 2 and Homework are excluded.

Generate with AI. Verify with Engineering.
