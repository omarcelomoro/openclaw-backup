"use client";

import { useState } from "react";
import { Plus, MoreHorizontal, User, Clock } from "lucide-react";

type Priority = "low" | "medium" | "high" | "critical";
type Status = "backlog" | "todo" | "in_progress" | "review" | "done";

interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  agent?: string;
  tags?: string[];
  createdAt: string;
}

interface Column {
  id: Status;
  label: string;
  color: string;
  cards: KanbanCard[];
}

const PRIORITY_COLORS: Record<Priority, string> = {
  low: "#4B5563",
  medium: "#F59E0B",
  high: "#F97316",
  critical: "#EF4444",
};

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Baixa",
  medium: "Média",
  high: "Alta",
  critical: "Crítica",
};

const INITIAL_COLUMNS: Column[] = [
  {
    id: "backlog",
    label: "Backlog",
    color: "#374151",
    cards: [
      { id: "1", title: "Memory search com filtros avançados", priority: "medium", agent: "main", tags: ["memoria"], createdAt: "2026-05-28" },
      { id: "2", title: "Sessions viewer com histórico completo", priority: "low", tags: ["sessoes"], createdAt: "2026-05-28" },
      { id: "3", title: "Export de relatórios PDF", priority: "low", tags: ["relatorios"], createdAt: "2026-05-28" },
    ],
  },
  {
    id: "todo",
    label: "A Fazer",
    color: "#6B7280",
    cards: [
      { id: "4", title: "Painel de notificações expandido", priority: "medium", tags: ["notificacoes"], createdAt: "2026-05-28" },
      { id: "5", title: "Git dashboard com diff inline", priority: "medium", agent: "infra", tags: ["git"], createdAt: "2026-05-28" },
    ],
  },
  {
    id: "in_progress",
    label: "Em Progresso",
    color: "#7C3AED",
    cards: [
      { id: "6", title: "Mission Control hardening v2", description: "Security + branding + pixel art", priority: "critical", agent: "main", tags: ["seguranca", "infra"], createdAt: "2026-05-27" },
      { id: "7", title: "Kanban + Metrics + QA completo", priority: "high", agent: "main", tags: ["ui"], createdAt: "2026-05-29" },
    ],
  },
  {
    id: "review",
    label: "Em Revisão",
    color: "#EC4899",
    cards: [
      { id: "8", title: "Amora branding completo", priority: "high", tags: ["design"], createdAt: "2026-05-28" },
      { id: "9", title: "Phaser.js 2D office", priority: "high", agent: "main", tags: ["ui", "office"], createdAt: "2026-05-28" },
    ],
  },
  {
    id: "done",
    label: "Concluído",
    color: "#10B981",
    cards: [
      { id: "10", title: "File access policy", priority: "critical", tags: ["seguranca"], createdAt: "2026-05-27" },
      { id: "11", title: "Auth bcrypt + rate limiting", priority: "critical", tags: ["seguranca"], createdAt: "2026-05-27" },
      { id: "12", title: "Terminal hardening allowlist", priority: "high", tags: ["seguranca"], createdAt: "2026-05-27" },
      { id: "13", title: "Health diagnostics expandido", priority: "high", tags: ["infra"], createdAt: "2026-05-27" },
      { id: "14", title: "Provider billing alerts", priority: "medium", tags: ["monitoramento"], createdAt: "2026-05-27" },
      { id: "15", title: "Services allowlist", priority: "high", tags: ["seguranca"], createdAt: "2026-05-29" },
      { id: "16", title: "Usage cron job", priority: "medium", tags: ["infra"], createdAt: "2026-05-29" },
      { id: "17", title: "Cron execFile hardening", priority: "high", tags: ["seguranca"], createdAt: "2026-05-29" },
      { id: "18", title: "Pixel art SVG assets", priority: "low", tags: ["design"], createdAt: "2026-05-29" },
    ],
  },
];

function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className="text-xs px-1.5 py-0.5 rounded font-medium"
      style={{
        backgroundColor: PRIORITY_COLORS[priority] + "22",
        color: PRIORITY_COLORS[priority],
        border: `1px solid ${PRIORITY_COLORS[priority]}44`,
      }}
    >
      {PRIORITY_LABELS[priority]}
    </span>
  );
}

function KanbanCardItem({ card }: { card: KanbanCard }) {
  return (
    <div
      className="p-3 rounded-lg mb-2 hover:scale-[1.01] transition-transform cursor-pointer"
      style={{ backgroundColor: "var(--surface-elevated)", border: "1px solid var(--border)" }}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium leading-snug" style={{ color: "var(--text-primary)" }}>
          {card.title}
        </p>
        <MoreHorizontal className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: "var(--text-muted)" }} />
      </div>
      {card.description && (
        <p className="text-xs mb-2 leading-relaxed" style={{ color: "var(--text-secondary)" }}>{card.description}</p>
      )}
      <div className="flex items-center gap-1.5 flex-wrap mb-2">
        {card.tags?.map((tag) => (
          <span key={tag} className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: "var(--amora-soft)", color: "var(--amora-lavender)" }}>
            #{tag}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <PriorityBadge priority={card.priority} />
        <div className="flex items-center gap-2">
          {card.agent && (
            <div className="flex items-center gap-1">
              <User className="w-3 h-3" style={{ color: "var(--text-muted)" }} />
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>{card.agent}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" style={{ color: "var(--text-muted)" }} />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>{card.createdAt.slice(5)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KanbanPage() {
  const [columns] = useState<Column[]>(INITIAL_COLUMNS);
  const totalCards = columns.reduce((sum, col) => sum + col.cards.length, 0);
  const doneCards = columns.find((c) => c.id === "done")?.cards.length || 0;
  const inProgressCards = columns.find((c) => c.id === "in_progress")?.cards.length || 0;

  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-2xl font-bold" style={{ color: "var(--amora-lavender)", fontFamily: "var(--font-heading)" }}>
            🍇 Kanban — Mission Control
          </h1>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium" style={{ backgroundColor: "var(--amora-purple)", color: "white" }}>
            <Plus className="w-4 h-4" /> Nova Task
          </button>
        </div>
        <div className="flex items-center gap-4 mt-2">
          <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {totalCards} tasks · {inProgressCards} em progresso · {doneCards} concluídas
          </span>
          <div className="flex-1 max-w-xs h-1.5 rounded-full" style={{ backgroundColor: "var(--border)" }}>
            <div className="h-1.5 rounded-full transition-all" style={{ width: `${Math.round((doneCards / totalCards) * 100)}%`, backgroundColor: "var(--amora-purple)" }} />
          </div>
          <span className="text-sm font-medium" style={{ color: "var(--amora-lavender)" }}>
            {Math.round((doneCards / totalCards) * 100)}% concluído
          </span>
        </div>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((column) => (
          <div key={column.id} className="flex-shrink-0 w-64">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: column.color }} />
                <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{column.label}</span>
                <span className="text-xs px-1.5 py-0.5 rounded-full font-medium" style={{ backgroundColor: column.color + "22", color: column.color }}>
                  {column.cards.length}
                </span>
              </div>
              <button style={{ color: "var(--text-muted)" }}><Plus className="w-3.5 h-3.5" /></button>
            </div>
            <div className="p-2 rounded-xl min-h-32" style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}>
              {column.cards.map((card) => <KanbanCardItem key={card.id} card={card} />)}
              {column.cards.length === 0 && (
                <div className="flex items-center justify-center h-20">
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Sem tasks</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
