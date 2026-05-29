"use client";

import { useEffect, useState } from "react";
import { Activity, AlertTriangle, CheckCircle, Clock, TrendingUp, Server, Bot, type LucideIcon } from "lucide-react";

interface HealthCheck {
  name: string;
  status: "up" | "down" | "degraded" | "unknown";
  latency?: number;
  critical?: boolean;
}

interface HealthData {
  status: "healthy" | "degraded" | "critical";
  checks: HealthCheck[];
  uptime: number;
}

interface AgentData {
  id: string;
  name: string;
  emoji: string;
  status: "online" | "offline";
  model: string;
}

interface CostsData {
  today: number;
  thisMonth: number;
  budget: number;
  message?: string;
}

interface ActivityStats {
  total: number;
  today: number;
  byStatus: Record<string, number>;
  byType: Record<string, number>;
}

function MetricCard({ icon: Icon, label, value, sub, color }: {
  icon: LucideIcon; label: string; value: string | number; sub?: string; color?: string;
}) {
  return (
    <div className="p-4 rounded-xl" style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{label}</span>
        <div className="p-1.5 rounded-lg" style={{ backgroundColor: (color || "var(--amora-purple)") + "22" }}>
          <Icon className="w-4 h-4" style={{ color: color || "var(--amora-purple)" }} />
        </div>
      </div>
      <p className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)", fontFamily: "var(--font-heading)" }}>{value}</p>
      {sub && <p className="text-xs" style={{ color: "var(--text-muted)" }}>{sub}</p>}
    </div>
  );
}

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = { up: "#10B981", down: "#EF4444", degraded: "#F59E0B", unknown: "#6B7280" };
  return <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: colors[status] || "#6B7280" }} />;
}

function formatUptime(s: number) {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return h > 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : `${h}h ${m}m`;
}

export default function MetricsPage() {
  const [health, setHealth] = useState<HealthData | null>(null);
  const [agents, setAgents] = useState<AgentData[]>([]);
  const [costs, setCosts] = useState<CostsData | null>(null);
  const [stats, setStats] = useState<ActivityStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const fetchAll = async () => {
    try {
      const [h, a, c, s] = await Promise.all([
        fetch("/api/health").then((r) => r.json()),
        fetch("/api/agents").then((r) => r.json()),
        fetch("/api/costs").then((r) => r.json()),
        fetch("/api/activities/stats").then((r) => r.json()),
      ]);
      setHealth(h); setAgents(a.agents || []); setCosts(c); setStats(s);
      setLastRefresh(new Date());
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchAll(); const t = setInterval(fetchAll, 30000); return () => clearInterval(t); }, []);

  const onlineAgents = agents.filter((a) => a.status === "online").length;
  const successRate = stats ? Math.round(((stats.byStatus?.success || 0) / Math.max(stats.total, 1)) * 100) : 0;
  const allUp = health?.checks.every((c) => c.status === "up");

  if (loading) return (
    <div className="p-8 flex items-center justify-center min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: "var(--amora-purple)", borderTopColor: "transparent" }} />
        <p style={{ color: "var(--amora-lavender)", fontFamily: "var(--font-mono)", fontSize: 13 }}>Carregando métricas...</p>
      </div>
    </div>
  );

  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--amora-lavender)", fontFamily: "var(--font-heading)" }}>Métricas</h1>
          <p className="text-sm mt-0.5" style={{ color: "var(--text-muted)" }}>
            {lastRefresh.toLocaleTimeString("pt-BR")} · auto-refresh 30s
          </p>
        </div>
        <button onClick={fetchAll} className="px-3 py-1.5 rounded-lg text-sm font-medium" style={{ backgroundColor: "var(--amora-soft)", color: "var(--amora-lavender)", border: "1px solid var(--amora-purple)" }}>
          ↻ Atualizar
        </button>
      </div>

      <div className="p-3 rounded-xl mb-6 flex items-center gap-3" style={{ backgroundColor: allUp ? "#10B98122" : "#EF444422", border: `1px solid ${allUp ? "#10B98144" : "#EF444444"}` }}>
        {allUp ? <CheckCircle className="w-5 h-5" style={{ color: "#10B981" }} /> : <AlertTriangle className="w-5 h-5" style={{ color: "#EF4444" }} />}
        <span className="text-sm font-medium" style={{ color: allUp ? "#10B981" : "#EF4444" }}>
          Sistema {health?.status === "healthy" ? "saudável" : health?.status === "degraded" ? "degradado" : "crítico"}
        </span>
        {health && <span className="text-xs ml-auto" style={{ color: "var(--text-muted)" }}>Uptime: {formatUptime(health.uptime)}</span>}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <MetricCard icon={Bot} label="Agentes Online" value={`${onlineAgents}/${agents.length}`} sub="neste momento" />
        <MetricCard icon={Activity} label="Atividades Hoje" value={stats?.today || 0} sub={`${stats?.total || 0} total`} color="#8B5CF6" />
        <MetricCard icon={CheckCircle} label="Taxa de Sucesso" value={`${successRate}%`} sub="últimas atividades" color="#10B981" />
        <MetricCard icon={TrendingUp} label="Custo Mensal" value={costs?.thisMonth ? `$${costs.thisMonth.toFixed(2)}` : "–"} sub={`orçamento: $${costs?.budget || 100}`} color="#F59E0B" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="p-4 rounded-xl" style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
            <Server className="w-4 h-4" style={{ color: "var(--amora-purple)" }} /> Health Checks
          </h2>
          {health?.checks.map((check) => (
            <div key={check.name} className="flex items-center justify-between py-2 border-b" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center gap-2">
                <StatusDot status={check.status} />
                <span className="text-sm" style={{ color: "var(--text-primary)" }}>{check.name}</span>
                {check.critical && <span className="text-xs px-1 rounded" style={{ backgroundColor: "#EF444422", color: "#EF4444" }}>crítico</span>}
              </div>
              <div className="flex items-center gap-2">
                {check.latency && <span className="text-xs" style={{ color: "var(--text-muted)" }}>{check.latency}ms</span>}
                <span className="text-xs font-medium" style={{ color: check.status === "up" ? "#10B981" : "#EF4444" }}>{check.status.toUpperCase()}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl" style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
            <Bot className="w-4 h-4" style={{ color: "var(--amora-purple)" }} /> Agentes
          </h2>
          {agents.map((agent) => (
            <div key={agent.id} className="flex items-center justify-between py-2 border-b" style={{ borderColor: "var(--border)" }}>
              <div className="flex items-center gap-2">
                <span>{agent.emoji}</span>
                <span className="text-sm" style={{ color: "var(--text-primary)" }}>{agent.name || agent.id}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{agent.model}</span>
                <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: agent.status === "online" ? "#10B98122" : "#6B728022", color: agent.status === "online" ? "#10B981" : "#6B7280" }}>
                  {agent.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {stats && Object.keys(stats.byType || {}).length > 0 && (
        <div className="p-4 rounded-xl mb-4" style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}>
          <h2 className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
            <Activity className="w-4 h-4" style={{ color: "var(--amora-purple)" }} /> Atividades por Tipo
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {Object.entries(stats.byType).map(([type, count]) => (
              <div key={type} className="text-center p-2 rounded-lg" style={{ backgroundColor: "var(--surface-elevated)" }}>
                <p className="text-lg font-bold" style={{ color: "var(--amora-lavender)" }}>{count as number}</p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{type}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {costs?.message && (
        <div className="p-3 rounded-lg" style={{ backgroundColor: "var(--surface-elevated)", border: "1px solid var(--border)" }}>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" style={{ color: "var(--text-muted)" }} />
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>{costs.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}
