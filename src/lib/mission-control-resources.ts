export type MissionControlResource =
  | "kanban_boards"
  | "kanban_columns"
  | "kanban_cards"
  | "kanban_comments"
  | "content_items"
  | "research_items"
  | "metric_snapshots"
  | "feedback_events";

export const MISSION_CONTROL_TABLES: Record<MissionControlResource, string> = {
  kanban_boards: "mc_kanban_boards",
  kanban_columns: "mc_kanban_columns",
  kanban_cards: "mc_kanban_cards",
  kanban_comments: "mc_kanban_comments",
  content_items: "mc_content_items",
  research_items: "mc_research_items",
  metric_snapshots: "mc_metric_snapshots",
  feedback_events: "mc_feedback_events",
};

const ROUTE_DEFAULTS = {
  kanban: "kanban_cards",
  content: "content_items",
  research: "research_items",
  metrics: "metric_snapshots",
  feedback: "feedback_events",
} as const;

export type MissionControlRoute = keyof typeof ROUTE_DEFAULTS;

export function resolveMissionControlResource(
  route: MissionControlRoute,
  requested?: string | null
): MissionControlResource | null {
  const resource = requested || ROUTE_DEFAULTS[route];
  if (resource in MISSION_CONTROL_TABLES) return resource as MissionControlResource;
  return null;
}
