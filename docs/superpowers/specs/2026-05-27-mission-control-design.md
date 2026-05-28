# Mission Control Hardening Design

**Date:** 2026-05-27  
**Source PRD:** `/root/.openclaw/workspace/memory/projects/prd-mission-control-2026-05-27.md`  
**Scope:** Security, health, activity logging, billing alerts, and runbook for the Livri/OpenClaw Mission Control.

## Summary

Mission Control is already online at `https://livri.leevrecorretora.com.br`. The next product step is not adding more visual features. The next step is making the panel safe and trustworthy as an internal cockpit.

The design focuses on five units:
1. file access policy;
2. health diagnostics;
3. activity/security event logging;
4. provider billing alerting;
5. operational runbook.

## Current Architecture

Production path:

```text
livri.leevrecorretora.com.br
  -> DNS A 187.77.247.207
  -> Traefik on ports 80/443
  -> Docker/Nginx proxy at /opt/livri-mission-control-proxy
  -> 127.0.0.1:3001
  -> PM2 process livri-mission-control
  -> Next.js app in /root/.openclaw/workspace/tenacitOS
```

The app reads OpenClaw state from `/root/.openclaw`, including workspace files, sessions, cron data, logs, and local data files.

## Design Goals

- Block sensitive files from browser/API access.
- Make `/api/health` explain the failing dependency and operational impact.
- Log meaningful operational events in a consistent schema.
- Surface provider/API billing failure as a dashboard alert and notification.
- Document deploy, restart, rollback, DNS, certificate, and credential-rotation procedures.

## Non-Goals

- No public SaaS mode.
- No CRM replacement.
- No multi-user RBAC in this phase.
- No 3D office work in this phase.
- No external sensitive actions without explicit confirmation.

## Component Design

### 1. File Access Policy

Create a shared policy module for all file-read/write endpoints.

Suggested file:

```text
src/lib/file-access-policy.ts
```

Responsibilities:
- normalize requested paths;
- enforce workspace boundary;
- allow only approved roots for browsing;
- block sensitive names/extensions;
- return structured denial reasons;
- expose helpers for tests and APIs.

Endpoints to apply policy to:
- `src/app/api/browse/route.ts`
- `src/app/api/files/route.ts`
- `src/app/api/files/write/route.ts`
- `src/app/api/files/download/route.ts`
- `src/app/api/files/upload/route.ts`
- `src/app/api/media/[...path]/route.ts`

Sensitive patterns:
- `.env`, `.env.*`
- `*secret*`, `*token*`, `*key*`, `*credential*`, `*password*`
- `*.pem`, `*.key`, `*.p12`, `*.sqlite`, `*.db`
- directories named `credentials`, `.ssh`, `.gnupg`, `node_modules`, `.git`

Policy result:

```ts
type FileAccessDecision =
  | { allowed: true; fullPath: string; relativePath: string }
  | { allowed: false; status: 400 | 403; reason: string };
```

### 2. Health Diagnostics

Expand `src/app/api/health/route.ts` from basic status to diagnostic output.

Each check should include:
- `name`;
- `status`;
- `latency`;
- `details`;
- `impact`;
- `recommendedAction`;
- `checkedAt`.

Checks:
- PM2 process `livri-mission-control`;
- local HTTP `http://127.0.0.1:3001/login`;
- Traefik container;
- local domain proxy container;
- public HTTPS `https://livri.leevrecorretora.com.br/login`;
- disk usage;
- memory usage;
- Anthropic API reachability.

Overall status:
- `healthy`: no down checks and no critical warnings;
- `degraded`: one non-critical dependency down or warning threshold crossed;
- `critical`: app, proxy, Traefik, disk critical, or public HTTPS down.

### 3. Activity And Security Events

Unify logging around a single activity schema. Existing activity routes and database helpers should be reused where possible.

Required event classes:
- `system`;
- `security`;
- `file`;
- `command`;
- `cron`;
- `provider`;
- `memory`.

Required statuses:
- `success`;
- `warning`;
- `error`;
- `blocked`;
- `running`.

Security events must never include secret values or full credential contents. They can include safe metadata like endpoint, relative path, reason, and timestamp.

### 4. Billing Alert

Add provider billing detection as a small parser/helper instead of scattering string checks in UI code.

Suggested file:

```text
src/lib/provider-alerts.ts
```

It should detect known billing/credit failures from provider error text, normalize them into:

```ts
type ProviderAlert = {
  provider: string;
  type: "billing" | "auth" | "rate_limit" | "unknown";
  severity: "warning" | "error";
  title: string;
  message: string;
  recommendedAction: string;
};
```

When detected:
- create a notification;
- log an activity event;
- expose latest alert to the dashboard.

### 5. Runbook

Create:

```text
docs/RUNBOOK-LIVRI.md
```

Sections:
- production architecture;
- DNS and certificate;
- PM2 commands;
- Traefik/proxy commands;
- healthcheck validation;
- common incidents;
- rollback;
- cPanel password rotation after exposed screenshot.

## Testing Strategy

Tests should focus on policies and helpers first:
- file access policy blocks secrets and traversal;
- health status aggregation produces expected overall status;
- provider alert parser catches billing error wording;
- activity event schema accepts `blocked` and `warning`;
- APIs return `403` for sensitive files.

Manual verification:
- `npm run lint`;
- `npm run build`;
- `curl -s https://livri.leevrecorretora.com.br/api/health`;
- blocked `.env` access attempt returns `403`.

## Brainstorming Review

Approaches considered:

1. **Feature expansion first:** add more dashboards and 3D/analytics. Rejected because the panel is now public behind HTTPS and file/security risk is more urgent.
2. **Security-only patch:** lock down file access and stop. Rejected because Marcelo needs operational clarity, not just fewer risks.
3. **Operational hardening MVP:** secure file access, improve health, log events, expose billing alerts, document runbook. Recommended because it reduces real operational risk and creates a base for future features.

Decision: proceed with operational hardening MVP.

## Spec Self-Review

- No placeholders remain.
- Scope is focused on one implementation phase.
- Security requirements are explicit enough to test.
- The plan must avoid unrelated refactors and Office 3D work.
