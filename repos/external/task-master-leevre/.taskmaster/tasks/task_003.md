# Task ID: 3

**Title:** Ship the Kanban-style daily management board

**Status:** pending

**Dependencies:** 1, 2

**Priority:** high

**Description:** Build the Trello-style task board with drag-and-drop and task metadata.

**Details:**

Create the columns Backlog, Doing, Blocked, Review, and Done with cards that support checklist items, comments, labels, assignee, and real task state. Keep the UI minimal and operational, not decorative, and make sure moving a card updates the persisted record immediately.

**Test Strategy:**

Move a card across every column, refresh the page, and confirm the state persists. Validate that blocked and review states remain distinct and that cards render all required metadata.
