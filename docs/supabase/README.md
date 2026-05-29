# Mission Control Supabase

This folder contains the database setup for the Mission Control local-first OS modules.

## Required env vars

Set these in `tenacitOS/.env` or the deployment environment:

```bash
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<server-side-service-role-key>
```

`SUPABASE_ANON_KEY` can be used for read-only experiments, but server-side API routes should use the service role key.

## Apply schema

1. Create or reactivate the Supabase project.
2. Open Supabase SQL Editor.
3. Run `docs/supabase/mission-control-schema.sql`.
4. Restart Mission Control so the env vars are loaded.
5. Check the `Mission Control Supabase` item in `GET /api/health`.

`/api/mission-control/health` exists too, but it follows the app authentication middleware.
Use `/api/health` for unauthenticated infrastructure checks.

## API resources

Routes created in the Next.js app:

- `GET/POST/PATCH/DELETE /api/mission-control/kanban`
- `GET/POST/PATCH/DELETE /api/mission-control/content`
- `GET/POST/PATCH/DELETE /api/mission-control/research`
- `GET/POST/PATCH/DELETE /api/mission-control/metrics`
- `GET/POST/PATCH/DELETE /api/mission-control/feedback`

The Kanban route also accepts `?resource=kanban_boards`, `kanban_columns`, `kanban_cards`, or `kanban_comments`.
