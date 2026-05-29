import { createMissionControlHandlers } from "@/lib/mission-control-api";

const handlers = createMissionControlHandlers("research");

export const GET = handlers.GET;
export const POST = handlers.POST;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
