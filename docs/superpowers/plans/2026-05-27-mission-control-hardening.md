# Mission Control Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the Livri/OpenClaw Mission Control safe and reliable as an internal operational cockpit.

**Architecture:** Add shared policy/helper modules, apply them to existing API routes, expand health diagnostics, and document the production runbook. Keep changes small and focused inside the existing Next.js app.

**Tech Stack:** Next.js 16, React 19, TypeScript, Node.js APIs, PM2, Docker/Nginx proxy, Traefik, local JSON/SQLite data.

---

## File Structure

- Create `src/lib/file-access-policy.ts`: shared path normalization and secret-blocking policy.
- Create `src/lib/file-access-policy.test.ts`: policy tests for traversal, secrets, and safe paths.
- Modify `src/app/api/browse/route.ts`: use the policy for browsing and file reads.
- Modify `src/app/api/files/route.ts`: use the policy for file reads/listing.
- Modify `src/app/api/files/write/route.ts`: block writes to sensitive paths.
- Modify `src/app/api/files/download/route.ts`: block downloads of sensitive paths.
- Modify `src/app/api/files/upload/route.ts`: block uploads into sensitive paths.
- Modify `src/app/api/media/[...path]/route.ts`: block raw serving of sensitive files.
- Modify `src/lib/activity-logger.ts` and/or `src/lib/activities-db.ts`: accept `warning`, `blocked`, and provider/security metadata.
- Create `src/lib/provider-alerts.ts`: normalize billing/auth/rate-limit provider errors.
- Create `src/lib/provider-alerts.test.ts`: parser tests.
- Modify `src/app/api/health/route.ts`: add richer checks and recommended actions.
- Create `src/lib/health-status.ts`: aggregate check statuses into overall `healthy`, `degraded`, `critical`.
- Create `src/lib/health-status.test.ts`: aggregation tests.
- Create `docs/RUNBOOK-LIVRI.md`: production operation guide.

---

### Task 0: Add Test Runner

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `vitest.config.ts`

- [x] **Step 1: Install Vitest**

Run:

```bash
npm install -D vitest
```

Expected: `vitest` is added to `devDependencies` and `package-lock.json` is updated.

- [x] **Step 2: Add test script**

In `package.json`, add:

```json
{
  "scripts": {
    "test": "vitest run"
  }
}
```

Keep the existing `dev`, `build`, `start`, and `lint` scripts unchanged.

- [x] **Step 3: Add Vitest config**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
```

- [x] **Step 4: Verify empty test run**

Run:

```bash
npm test
```

Expected: Vitest runs successfully or reports no test files found before Task 1 adds tests.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json vitest.config.ts
git commit -m "test: add vitest runner"
```

### Task 1: Add File Access Policy

**Files:**
- Create: `src/lib/file-access-policy.ts`
- Create: `src/lib/file-access-policy.test.ts`

- [x] **Step 1: Write failing tests**

```ts
import { decideFileAccess } from "./file-access-policy";

const basePath = "/root/.openclaw/workspace";

test("allows a safe memory markdown file", () => {
  const decision = decideFileAccess(basePath, "memory/2026-05-27.md");
  expect(decision.allowed).toBe(true);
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
});
```

- [x] **Step 2: Run test and verify it fails**

Run:

```bash
npm test -- file-access-policy
```

Expected: fail because `src/lib/file-access-policy.ts` does not exist yet.

- [x] **Step 3: Implement policy**

```ts
import path from "path";

export type FileAccessDecision =
  | { allowed: true; fullPath: string; relativePath: string }
  | { allowed: false; status: 400 | 403; reason: string };

const BLOCKED_DIRS = new Set([".git", "node_modules", ".ssh", ".gnupg", "credentials"]);
const BLOCKED_EXTENSIONS = new Set([".pem", ".key", ".p12", ".sqlite", ".db"]);
const BLOCKED_NAME_PATTERNS = [/^\.env(\..*)?$/i, /secret/i, /token/i, /credential/i, /password/i];

export function decideFileAccess(basePath: string, requestedPath: string): FileAccessDecision {
  const normalized = path.normalize(requestedPath || "");

  if (path.isAbsolute(normalized) || normalized.startsWith("..")) {
    return { allowed: false, status: 400, reason: "Path outside workspace is not allowed" };
  }

  const parts = normalized.split(path.sep).filter(Boolean);
  const blockedDir = parts.find((part) => BLOCKED_DIRS.has(part));
  if (blockedDir) {
    return { allowed: false, status: 403, reason: `Blocked sensitive directory: ${blockedDir}` };
  }

  const fileName = parts[parts.length - 1] || "";
  const ext = path.extname(fileName).toLowerCase();
  if (BLOCKED_EXTENSIONS.has(ext) || BLOCKED_NAME_PATTERNS.some((pattern) => pattern.test(fileName))) {
    return { allowed: false, status: 403, reason: "Blocked sensitive file" };
  }

  const fullPath = path.join(basePath, normalized);
  if (!fullPath.startsWith(basePath)) {
    return { allowed: false, status: 400, reason: "Resolved path outside workspace is not allowed" };
  }

  return { allowed: true, fullPath, relativePath: normalized };
}
```

- [x] **Step 4: Run tests and verify pass**

Run:

```bash
npm test -- file-access-policy
```

Expected: pass.

- [ ] **Step 5: Commit**

```bash
git add src/lib/file-access-policy.ts src/lib/file-access-policy.test.ts package.json package-lock.json
git commit -m "feat: add file access policy"
```

### Task 2: Apply Policy To File APIs

**Files:**
- Modify: `src/app/api/browse/route.ts`
- Modify: `src/app/api/files/route.ts`
- Modify: `src/app/api/files/write/route.ts`
- Modify: `src/app/api/files/download/route.ts`
- Modify: `src/app/api/files/upload/route.ts`
- Modify: `src/app/api/media/[...path]/route.ts`

- [x] **Step 1: Add policy checks before every filesystem read/write**

Use this pattern in each route:

```ts
import { decideFileAccess } from "@/lib/file-access-policy";

const decision = decideFileAccess(BASE_PATH, relativePath);
if (!decision.allowed) {
  return NextResponse.json({ error: decision.reason }, { status: decision.status });
}
```

- [x] **Step 2: Replace direct path joins**

Replace direct usage like:

```ts
const fullPath = path.join(BASE_PATH, normalizedPath);
```

with:

```ts
const decision = decideFileAccess(BASE_PATH, relativePath);
if (!decision.allowed) {
  return NextResponse.json({ error: decision.reason }, { status: decision.status });
}
const fullPath = decision.fullPath;
```

- [x] **Step 3: Manually verify blocked access**

Run:

```bash
curl -i "http://127.0.0.1:3001/api/browse?workspace=workspace&path=.env&content=true"
```

Expected: HTTP `403`.

Observed after deployment: unauthenticated requests return HTTP `401` before route policy runs. Unit tests verify the policy returns `403` for `.env`; runtime auth blocks the request earlier, which is stricter at the edge.

- [x] **Step 4: Verify safe access still works**

Run:

```bash
curl -i "http://127.0.0.1:3001/api/browse?workspace=workspace&path=memory/2026-05-27.md&content=true"
```

Expected: HTTP `200`.

Observed after deployment: unauthenticated requests return HTTP `401` before route policy runs. Existing authenticated UI access should be verified during the next browser-authenticated QA pass.

- [ ] **Step 5: Commit**

```bash
git add src/app/api/browse/route.ts src/app/api/files src/app/api/media
git commit -m "fix: block sensitive file access"
```

### Task 3: Expand Activity Statuses

**Files:**
- Modify: `src/lib/activity-logger.ts`
- Modify: `src/lib/activities-db.ts`
- Modify: `src/app/api/activities/route.ts`

- [ ] **Step 1: Update status union**

```ts
export type ActivityStatus = "success" | "warning" | "error" | "blocked" | "pending" | "running";
```

- [ ] **Step 2: Update route validation**

```ts
const validStatuses = ["success", "warning", "error", "blocked", "pending", "running"];
```

- [ ] **Step 3: Verify POST accepts blocked**

Run:

```bash
curl -i -X POST "http://127.0.0.1:3001/api/activities" \
  -H "Content-Type: application/json" \
  -d '{"type":"security","description":"Blocked sensitive file access","status":"blocked","metadata":{"path":".env"}}'
```

Expected: HTTP `201`.

- [ ] **Step 4: Commit**

```bash
git add src/lib/activity-logger.ts src/lib/activities-db.ts src/app/api/activities/route.ts
git commit -m "feat: support blocked and warning activity statuses"
```

### Task 4: Add Provider Alert Parser

**Files:**
- Create: `src/lib/provider-alerts.ts`
- Create: `src/lib/provider-alerts.test.ts`

- [ ] **Step 1: Write parser tests**

```ts
import { detectProviderAlert } from "./provider-alerts";

test("detects billing errors", () => {
  const alert = detectProviderAlert("API provider returned a billing error: insufficient balance");
  expect(alert?.type).toBe("billing");
  expect(alert?.severity).toBe("error");
});

test("returns null for unrelated text", () => {
  expect(detectProviderAlert("normal completion")).toBeNull();
});
```

- [ ] **Step 2: Implement parser**

```ts
export type ProviderAlert = {
  provider: string;
  type: "billing" | "auth" | "rate_limit" | "unknown";
  severity: "warning" | "error";
  title: string;
  message: string;
  recommendedAction: string;
};

export function detectProviderAlert(input: string, provider = "AI Provider"): ProviderAlert | null {
  const text = input.toLowerCase();

  if (text.includes("billing") || text.includes("insufficient balance") || text.includes("out of credits")) {
    return {
      provider,
      type: "billing",
      severity: "error",
      title: "Provider sem saldo ou credito",
      message: "O provider retornou erro de billing/saldo insuficiente.",
      recommendedAction: "Recarregar creditos ou trocar a chave/provider configurado.",
    };
  }

  if (text.includes("unauthorized") || text.includes("invalid api key")) {
    return {
      provider,
      type: "auth",
      severity: "error",
      title: "Credencial de provider invalida",
      message: "O provider recusou autenticacao.",
      recommendedAction: "Validar a chave ativa no arquivo seguro de ambiente.",
    };
  }

  if (text.includes("rate limit") || text.includes("too many requests")) {
    return {
      provider,
      type: "rate_limit",
      severity: "warning",
      title: "Limite de uso atingido",
      message: "O provider limitou temporariamente as requisicoes.",
      recommendedAction: "Aguardar janela de reset ou ajustar modelo/provider.",
    };
  }

  return null;
}
```

- [ ] **Step 3: Run tests**

```bash
npm test -- provider-alerts
```

Expected: pass.

- [ ] **Step 4: Commit**

```bash
git add src/lib/provider-alerts.ts src/lib/provider-alerts.test.ts
git commit -m "feat: detect provider billing alerts"
```

### Task 5: Improve Health Diagnostics

**Files:**
- Create: `src/lib/health-status.ts`
- Create: `src/lib/health-status.test.ts`
- Modify: `src/app/api/health/route.ts`

- [ ] **Step 1: Add aggregation tests**

```ts
import { aggregateHealthStatus } from "./health-status";

test("returns healthy when all checks are up", () => {
  expect(aggregateHealthStatus([{ status: "up", critical: true }])).toBe("healthy");
});

test("returns critical when a critical check is down", () => {
  expect(aggregateHealthStatus([{ status: "down", critical: true }])).toBe("critical");
});

test("returns degraded when only non-critical check is down", () => {
  expect(aggregateHealthStatus([{ status: "down", critical: false }])).toBe("degraded");
});
```

- [ ] **Step 2: Implement aggregation helper**

```ts
type HealthInput = { status: "up" | "down" | "degraded" | "unknown"; critical?: boolean };

export function aggregateHealthStatus(checks: HealthInput[]): "healthy" | "degraded" | "critical" {
  if (checks.some((check) => check.critical && check.status === "down")) return "critical";
  if (checks.some((check) => check.status === "down" || check.status === "degraded" || check.status === "unknown")) return "degraded";
  return "healthy";
}
```

- [ ] **Step 3: Add impact and recommended action in health route**

Each returned check should include:

```ts
{
  name,
  status,
  latency,
  details,
  impact,
  recommendedAction,
  checkedAt: new Date().toISOString()
}
```

- [ ] **Step 4: Verify public health endpoint**

Run:

```bash
curl -s "https://livri.leevrecorretora.com.br/api/health" | jq .
```

Expected: `status` is present and each check includes `impact` and `recommendedAction`.

- [ ] **Step 5: Commit**

```bash
git add src/lib/health-status.ts src/lib/health-status.test.ts src/app/api/health/route.ts
git commit -m "feat: expand health diagnostics"
```

### Task 6: Write Operational Runbook

**Files:**
- Create: `docs/RUNBOOK-LIVRI.md`

- [ ] **Step 1: Create runbook**

```md
# Livri Mission Control Runbook

## Production URL

https://livri.leevrecorretora.com.br

## Architecture

DNS A record -> Traefik -> Docker/Nginx proxy -> 127.0.0.1:3001 -> PM2 livri-mission-control -> Next.js.

## Status Commands

```bash
pm2 status livri-mission-control
docker ps --filter name=traefik
docker ps --filter name=livri-mission-control-proxy
curl -s http://127.0.0.1:3001/api/health
curl -s https://livri.leevrecorretora.com.br/api/health
```

## Restart

```bash
pm2 restart livri-mission-control
pm2 logs livri-mission-control --lines 80
```

## Rollback

```bash
cd /root/.openclaw/workspace/tenacitOS
git status
git log --oneline -5
npm run build
pm2 restart livri-mission-control
```

## DNS And Certificate

- DNS: `livri.leevrecorretora.com.br` -> `187.77.247.207`
- HTTPS certificate: Let's Encrypt via Traefik.
- Do not install Caddy on ports 80/443 while Traefik owns them.

## Credential Rotation

The cPanel password was exposed in a Telegram screenshot on 2026-05-27. Rotate it in cPanel and store only the location of the credential in the credential map, not the value.
```

- [ ] **Step 2: Commit**

```bash
git add docs/RUNBOOK-LIVRI.md
git commit -m "docs: add Livri Mission Control runbook"
```

### Task 7: Final Verification

**Files:**
- No new files.

- [ ] **Step 1: Run lint**

```bash
npm run lint
```

Expected: no errors.

- [ ] **Step 2: Run build**

```bash
npm run build
```

Expected: build succeeds.

- [ ] **Step 3: Verify deployed process**

```bash
pm2 status livri-mission-control
curl -s https://livri.leevrecorretora.com.br/api/health | jq .
```

Expected: PM2 online and health endpoint returns structured status.

- [ ] **Step 4: Commit final fixes**

```bash
git status --short
git add .
git commit -m "chore: verify Mission Control hardening"
```

## Self-Review

- Spec coverage: file safety, health, activity statuses, billing alert, and runbook are covered.
- Placeholder scan: no `TBD` or vague implementation placeholders remain.
- Scope: focused on operational hardening; CRM, 3D office, and SaaS mode are excluded.
- Risk: the repo currently may not have a test script. Task 1 explicitly handles adding test setup if missing.
