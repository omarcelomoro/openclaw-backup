# Task ID: 1

**Title:** Establish Supabase-backed Mission Control foundation

**Status:** pending

**Dependencies:** None

**Priority:** high

**Description:** Set up the portable data foundation for Mission Control with Supabase, schema migration, and API routes.

**Details:**

Create or reactivate the Supabase project, define the initial schema for tasks, content, metrics, feedback loop, and logs, then wire Next.js API routes to read/write through a thin data layer. Keep the existing local-first posture, but make Supabase the source of truth for V1 data persistence.

**Test Strategy:**

Verify the app can read and write a minimal record through the new data layer, schema migrations apply cleanly, and a fresh environment can be brought up from documented steps without manual edits.
