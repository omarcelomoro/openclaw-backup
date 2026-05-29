import { getSupabaseConfigStatus } from "./supabase-rest";
import { listSupabaseRows } from "./supabase-rest";

export type MissionControlHealth = {
  status: "up" | "degraded";
  configured: boolean;
  connected: boolean;
  checks: Array<{
    name: string;
    status: "up" | "degraded";
    details: string;
  }>;
  recommendedAction?: string;
};

export async function getMissionControlHealth(): Promise<MissionControlHealth> {
  const supabase = getSupabaseConfigStatus();
  const checks: MissionControlHealth["checks"] = [
    {
      name: "Supabase URL",
      status: supabase.hasUrl ? "up" : "degraded",
      details: supabase.hasUrl ? "configured" : "missing SUPABASE_URL or NEXT_PUBLIC_SUPABASE_URL",
    },
    {
      name: "Supabase API key",
      status: supabase.hasServiceRoleKey || supabase.hasAnonKey ? "up" : "degraded",
      details: supabase.hasServiceRoleKey
        ? "service role key configured"
        : supabase.hasAnonKey
          ? "anon key configured"
          : "missing SUPABASE_SERVICE_ROLE_KEY or SUPABASE_ANON_KEY",
    },
  ];

  if (!supabase.configured) {
    return {
      status: "degraded",
      configured: false,
      connected: false,
      checks,
      recommendedAction:
        "Create/reactivate Supabase, apply docs/supabase/mission-control-schema.sql, then set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
    };
  }

  const connection = await listSupabaseRows("mc_kanban_boards");
  checks.push({
    name: "Supabase REST",
    status: connection.ok ? "up" : "degraded",
    details: connection.ok
      ? "mc_kanban_boards reachable"
      : `${connection.status}: ${connection.error}`,
  });

  return {
    status: connection.ok ? "up" : "degraded",
    configured: true,
    connected: connection.ok,
    checks,
    recommendedAction: connection.ok
      ? undefined
      : "Verify SUPABASE_URL, project status, service role key, and that docs/supabase/mission-control-schema.sql was applied.",
  };
}
