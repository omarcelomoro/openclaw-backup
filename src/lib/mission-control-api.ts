import { NextRequest, NextResponse } from "next/server";
import {
  MISSION_CONTROL_TABLES,
  MissionControlRoute,
  resolveMissionControlResource,
} from "./mission-control-resources";
import {
  createSupabaseRow,
  deleteSupabaseRow,
  listSupabaseRows,
  updateSupabaseRow,
} from "./supabase-rest";

type Row = Record<string, unknown>;

function parseFilters(request: NextRequest): Record<string, string> {
  const filters: Record<string, string> = {};
  const { searchParams } = new URL(request.url);

  for (const [key, value] of searchParams.entries()) {
    if (key === "resource") continue;
    filters[key] = value;
  }

  return filters;
}

function resolveTable(request: NextRequest, route: MissionControlRoute) {
  const { searchParams } = new URL(request.url);
  const resource = resolveMissionControlResource(route, searchParams.get("resource"));
  if (!resource) return null;

  return { resource, table: MISSION_CONTROL_TABLES[resource] };
}

function supabaseError(result: { error: string; status: number; details?: unknown }) {
  return NextResponse.json(
    { error: result.error, details: result.details },
    { status: result.status }
  );
}

export function createMissionControlHandlers(route: MissionControlRoute) {
  return {
    async GET(request: NextRequest) {
      const resolved = resolveTable(request, route);
      if (!resolved) {
        return NextResponse.json({ error: "Invalid Mission Control resource" }, { status: 400 });
      }

      const result = await listSupabaseRows<Row>(resolved.table, parseFilters(request));
      if (!result.ok) return supabaseError(result);

      return NextResponse.json({ resource: resolved.resource, items: result.data });
    },

    async POST(request: NextRequest) {
      const resolved = resolveTable(request, route);
      if (!resolved) {
        return NextResponse.json({ error: "Invalid Mission Control resource" }, { status: 400 });
      }

      const body = await request.json();
      const result = await createSupabaseRow<Row>(resolved.table, body);
      if (!result.ok) return supabaseError(result);

      return NextResponse.json({ resource: resolved.resource, item: result.data[0] }, { status: 201 });
    },

    async PATCH(request: NextRequest) {
      const resolved = resolveTable(request, route);
      if (!resolved) {
        return NextResponse.json({ error: "Invalid Mission Control resource" }, { status: 400 });
      }

      const body = await request.json();
      if (!body.id || typeof body.id !== "string") {
        return NextResponse.json({ error: "Missing required string field: id" }, { status: 400 });
      }

      const { id, ...updates } = body;
      const result = await updateSupabaseRow<Row>(resolved.table, id, updates);
      if (!result.ok) return supabaseError(result);

      return NextResponse.json({ resource: resolved.resource, item: result.data[0] });
    },

    async DELETE(request: NextRequest) {
      const resolved = resolveTable(request, route);
      if (!resolved) {
        return NextResponse.json({ error: "Invalid Mission Control resource" }, { status: 400 });
      }

      const id = new URL(request.url).searchParams.get("id");
      if (!id) {
        return NextResponse.json({ error: "Missing required query param: id" }, { status: 400 });
      }

      const result = await deleteSupabaseRow<Row>(resolved.table, id);
      if (!result.ok) return supabaseError(result);

      return NextResponse.json({ resource: resolved.resource, deleted: result.data });
    },
  };
}
