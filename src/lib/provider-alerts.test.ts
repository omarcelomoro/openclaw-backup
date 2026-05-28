import { describe, test, expect } from "vitest";
import { detectProviderAlert } from "./provider-alerts";

describe("detectProviderAlert", () => {
  test("detects billing error", () => {
    const alert = detectProviderAlert("API returned: insufficient balance");
    expect(alert?.type).toBe("billing");
    expect(alert?.severity).toBe("error");
  });

  test("detects auth error", () => {
    const alert = detectProviderAlert("Unauthorized: invalid api key");
    expect(alert?.type).toBe("auth");
  });

  test("detects rate limit", () => {
    const alert = detectProviderAlert("Error: rate limit exceeded");
    expect(alert?.type).toBe("rate_limit");
    expect(alert?.severity).toBe("warning");
  });

  test("returns null for normal text", () => {
    expect(detectProviderAlert("Task completed successfully")).toBeNull();
  });
});
