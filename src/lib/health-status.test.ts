import { describe, test, expect } from "vitest";
import { aggregateHealthStatus } from "./health-status";

describe("aggregateHealthStatus", () => {
  test("returns healthy when all checks are up", () => {
    expect(aggregateHealthStatus([{ status: "up", critical: true }])).toBe("healthy");
  });

  test("returns critical when critical check is down", () => {
    expect(aggregateHealthStatus([{ status: "down", critical: true }])).toBe("critical");
  });

  test("returns degraded when non-critical check is down", () => {
    expect(aggregateHealthStatus([{ status: "down", critical: false }])).toBe("degraded");
  });

  test("returns degraded for unknown status", () => {
    expect(aggregateHealthStatus([{ status: "unknown" }])).toBe("degraded");
  });
});
