import { afterEach, describe, expect, test, vi } from "vitest";
import { getMissionControlHealth } from "./mission-control-health";

const ORIGINAL_ENV = process.env;

afterEach(() => {
  process.env = { ...ORIGINAL_ENV };
  vi.restoreAllMocks();
});

describe("getMissionControlHealth", () => {
  test("returns degraded when Supabase is not configured", async () => {
    delete process.env.SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    delete process.env.SUPABASE_ANON_KEY;

    const health = await getMissionControlHealth();

    expect(health.status).toBe("degraded");
    expect(health.configured).toBe(false);
    expect(health.connected).toBe(false);
    expect(health.recommendedAction).toContain("Create/reactivate Supabase");
  });

  test("returns up when URL, service role key, and REST are reachable", async () => {
    process.env.SUPABASE_URL = "https://example.supabase.co";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "test-key";
    delete process.env.SUPABASE_ANON_KEY;
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify([]), { status: 200 })
    );

    const health = await getMissionControlHealth();

    expect(health.status).toBe("up");
    expect(health.configured).toBe(true);
    expect(health.connected).toBe(true);
    expect(health.recommendedAction).toBeUndefined();
  });

  test("returns degraded when configured Supabase is unreachable", async () => {
    process.env.SUPABASE_URL = "https://example.supabase.co";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "test-key";
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("fetch failed"));

    const health = await getMissionControlHealth();

    expect(health.status).toBe("degraded");
    expect(health.configured).toBe(true);
    expect(health.connected).toBe(false);
    expect(health.recommendedAction).toContain("Verify SUPABASE_URL");
  });
});
