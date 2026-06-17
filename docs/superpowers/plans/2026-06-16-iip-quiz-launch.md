# IIP Quiz Launch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the IIP quiz and its deployment guide on the Leevre site with a shareable public route, an internal guide route, and production-safe defaults for EmailJS and WhatsApp.

**Architecture:** Serve the supplied production HTML assets through Next.js routes so the public quiz remains self-contained and the guide stays accessible from the same site. Keep the current design and scoring logic intact, but route external configuration through environment variables so deployment stays reversible and operational.

**Tech Stack:** Next.js App Router, static HTML assets, route handlers, EmailJS browser SDK, localStorage, Web Share API, WhatsApp deep links.

---

### Task 1: Publish the quiz HTML on the site

**Files:**
- Create: `public/iip/quiz-iip-v2-producao.html`
- Create: `src/app/iip/route.ts`

- [ ] **Step 1: Copy the supplied production quiz HTML into `public/iip/quiz-iip-v2-producao.html`**
- [ ] **Step 2: Add a route handler that serves that HTML at `/iip` with `text/html` content type**
- [ ] **Step 3: Verify the route returns the quiz HTML in a browser or via `curl`**

### Task 2: Publish the deployment guide on the same site

**Files:**
- Create: `public/iip/HORIZONS-PROMPT-IIP-DEPLOY.html`
- Create: `src/app/iip/guia/route.ts`

- [ ] **Step 1: Copy the supplied 5-tab guide HTML into `public/iip/HORIZONS-PROMPT-IIP-DEPLOY.html`**
- [ ] **Step 2: Add a route handler that serves that HTML at `/iip/guia`**
- [ ] **Step 3: Verify the guide renders and tab interactions still work**

### Task 3: Validate launch readiness

**Files:**
- Modify: `memory/2026-06-16.md`
- Modify: `docs/operacao/comercial/README.md` if needed for discoverability

- [ ] **Step 1: Document the public quiz URL, guide URL, and external config items still to fill**
- [ ] **Step 2: Run the project build and spot-check the public routes**
- [ ] **Step 3: Capture any remaining launch blockers in memory**
