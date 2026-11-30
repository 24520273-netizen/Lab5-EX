# Exercise 1.2 - Express 5 & Mongoose 8 Atomic $inc

## Objective

Modernize the legacy Mongoose REST API and prevent lost
updates through MongoDB single-document atomic operations.

## Technology Stack

- Express 5.3.0.
- Mongoose 8.24.11.
- Node.js.
- Local MongoDB.
- Vitest and Supertest.
- ESLint.

## Setup

Open Exercise-1.2/server.

    npm.cmd ci

Create .env from .env.example if it does not exist.

Ensure the local MongoDB service is running.

## Environment

    PORT=3001
    MONGODB_URI=mongodb://127.0.0.1:27017/lab5_ex
    MONGODB_TEST_URI=mongodb://127.0.0.1:27017/lab5_ex_test

Environment files containing credentials must not be committed.

## Commands

    npm.cmd run seed
    npm.cmd run dev
    npm.cmd start
    npm.cmd run lint
    npm.cmd run test

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | HTTP liveness |
| GET | /api/v2/reels | List reels |
| PATCH | /api/v2/reels/:id/endorse | Increment endorsements |

## Schema Contract

- title: String, required, trim.
- videoUrl: String, required.
- fps: Number, required, default 60.
- verticalRecoilDeg: Number, required.
- endorsements: Number, default 0, min 0.
- timestamps: true.
- Compound index: createdAt -1, endorsements -1.

## Atomic Update

    await EvidenceReel.findByIdAndUpdate(
      id,
      { $inc: { endorsements: 1 } },
      { new: true, runValidators: true }
    )

The increment is fixed to positive one.

Client-controlled increments and read-modify-write
operations are prohibited.

Mongoose update validators do not enforce every schema
validator for the $inc operator.

## HTTP Contract

- 200: Updated document.
- 400: Invalid ObjectId.
- 404: Reel not found.
- 500: Sanitized internal server error.

Express 5 native async error handling is used.

Legacy Mongoose callbacks and obsolete connection
flags are not used.

## Seed Data

Three synthetic reels:

- Handcam POV Demo.
- Vertical Movement Demo.
- Technical Playback Demo.

The existing Exercise 1.1 video URLs are preserved.

Repeated sequential seeding preserves existing
documents, endorsements and MongoDB ObjectIds.

The metadata is synthetic and does not represent
actual player telemetry.

## Verification Results

| Verification | Result |
|---|---|
| Schema and REST contract tests | 9/9 PASS |
| Real MongoDB integration tests | 5/5 PASS |
| Backend tests | 14/14 PASS |
| Frontend regression | PASS |
| ESLint | PASS |
| Frontend production builds | PASS |
| Backend syntax checks | PASS |
| Seed idempotency | PASS |
| Manual REST verification | PASS |
| Atomic contract checks | PASS |
| Forbidden pattern checks | PASS |
| Environment file checks | PASS |

## Atomic Concurrency Evidence

Verification date: 2026-11-30.

| Metric | Result |
|---|---:|
| Initial endorsements | 0 |
| Concurrent requests | 50 |
| Successful requests | 50 |
| Final endorsements | 50 |
| Lost updates | 0 |

Database: lab5_ex_test.

Real MongoDB integration tests verified that the final
counter equals the initial counter plus all successful
requests.

Test cleanup only removes records created by the tests.

## AI Failure Audit

- EX12-CR-01: Controlled TDD RED and GREEN verification.
- EX12-AF-01: PowerShell JSON verification script failure.

See the repository AI_FAILURE_AUDIT.md.

## Limitations

- Concurrency verification is limited to the tested workload.
- Static security checks are not a comprehensive security audit.
- Frontend API integration belongs to Sprint 2.
- Authentication and per-user endorsement limits are excluded.
- Change Streams and WebMCP are excluded.

## Git Workflow

Five atomic commits for Exercise 1.2.

Previous workspaces are preserved.

Sprint 2 remains pending.

Generate with AI. Verify with Engineering.
