import { describe, expect, test } from "vitest";
import { decideFileAccess } from "./file-access-policy";

const basePath = "/root/.openclaw/workspace";

describe("decideFileAccess", () => {
  test("allows a safe memory markdown file", () => {
    const decision = decideFileAccess(basePath, "memory/2026-05-27.md");

    expect(decision.allowed).toBe(true);
    if (decision.allowed) {
      expect(decision.relativePath).toBe("memory/2026-05-27.md");
      expect(decision.fullPath).toBe("/root/.openclaw/workspace/memory/2026-05-27.md");
    }
  });

  test("allows browsing the workspace root", () => {
    const decision = decideFileAccess(basePath, "");

    expect(decision.allowed).toBe(true);
    if (decision.allowed) {
      expect(decision.fullPath).toBe("/root/.openclaw/workspace");
    }
  });

  test("blocks env files", () => {
    const decision = decideFileAccess(basePath, ".env");

    expect(decision.allowed).toBe(false);
    if (!decision.allowed) expect(decision.status).toBe(403);
  });

  test("blocks path traversal", () => {
    const decision = decideFileAccess(basePath, "../.env");

    expect(decision.allowed).toBe(false);
    if (!decision.allowed) expect(decision.status).toBe(400);
  });

  test("blocks credential-like files", () => {
    const decision = decideFileAccess(basePath, "memory/integrations/api-token.md");

    expect(decision.allowed).toBe(false);
    if (!decision.allowed) expect(decision.status).toBe(403);
  });
});
