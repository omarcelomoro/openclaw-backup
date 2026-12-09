# Task ID: 8

**Title:** Route cron delegation and Telegram alert policy

**Status:** pending

**Dependencies:** 4, 5, 7

**Priority:** medium

**Description:** Split dashboard-only updates from alert-worthy Telegram messages and boss delegation.

**Details:**

Define how FLG and MGM-style jobs publish results into Shared, how Mission Control consolidates them, and what gets escalated to Telegram versus kept in the dashboard. Add a clear policy so alerts are concise and actionable instead of noisy.

**Test Strategy:**

Simulate one content cron and one metrics cron, confirm one stays dashboard-only while the other emits a concise alert, and verify the routing rules match the documented policy.
