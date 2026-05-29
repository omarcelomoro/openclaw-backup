import { describe, expect, test } from "vitest";
import { resolveMissionControlResource } from "./mission-control-resources";

describe("resolveMissionControlResource", () => {
  test("returns the default resource for each route", () => {
    expect(resolveMissionControlResource("kanban")).toBe("kanban_cards");
    expect(resolveMissionControlResource("content")).toBe("content_items");
    expect(resolveMissionControlResource("research")).toBe("research_items");
    expect(resolveMissionControlResource("metrics")).toBe("metric_snapshots");
    expect(resolveMissionControlResource("feedback")).toBe("feedback_events");
  });

  test("allows explicit resources for shared route handlers", () => {
    expect(resolveMissionControlResource("kanban", "kanban_boards")).toBe("kanban_boards");
    expect(resolveMissionControlResource("kanban", "kanban_columns")).toBe("kanban_columns");
    expect(resolveMissionControlResource("kanban", "kanban_comments")).toBe("kanban_comments");
  });

  test("rejects unknown resources", () => {
    expect(resolveMissionControlResource("kanban", "users")).toBeNull();
  });
});
