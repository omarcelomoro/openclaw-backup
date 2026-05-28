type HealthInput = { status: "up" | "down" | "degraded" | "unknown"; critical?: boolean };

export function aggregateHealthStatus(checks: HealthInput[]): "healthy" | "degraded" | "critical" {
  if (checks.some((c) => c.critical && c.status === "down")) return "critical";
  if (checks.some((c) => c.status === "down" || c.status === "degraded" || c.status === "unknown")) return "degraded";
  return "healthy";
}
