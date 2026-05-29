"use client";

import { BRANDING } from "@/config/branding";

interface Workflow {
  id: string;
  emoji: string;
  name: string;
  description: string;
  schedule: string;
  steps: string[];
  status: "active" | "inactive";
  trigger: "cron" | "demand";
}

const WORKFLOWS: Workflow[] = [
  {
    id: "social-radar",
    emoji: "🔭",
    name: "Social Radar",
    description: "Monitora menções, oportunidades de colaboração e conversas relevantes nas redes sociais e fóruns.",
    schedule: "9:30h e 17:30h (todo dia)",
    trigger: "cron",
    status: "active",
    steps: [
      `Busca menções de ${BRANDING.twitterHandle} no Twitter/X, LinkedIn e Instagram`,
      "Revisa threads do Reddit em r/empreendedorismo, r/financas, r/brasil",
      `Detecta oportunidades de colaboração e parcerias (${BRANDING.ownerCollabEmail})`,
      "Monitora conversas relevantes sobre seguros e mercado financeiro",
      "Envia resumo por Telegram se houver algo relevante",
    ],
  },
  {
    id: "noticias-ia",
    emoji: "📰",
    name: "Notícias IA e Web",
    description: "Resume as notícias mais relevantes de IA e mercado financeiro do dia para começar informado.",
    schedule: "7:45h (todo dia)",
    trigger: "cron",
    status: "active",
    steps: [
      "Lê o timeline do Twitter/X com foco em IA e fintechs",
      "Filtra notícias de IA, seguros, regulação e mercado financeiro",
      "Seleciona 5-7 notícias mais relevantes para a Leevre",
      "Gera resumo estruturado com link e contexto",
      "Envia digest por Telegram",
    ],
  },
  {
    id: "trend-monitor",
    emoji: "🔥",
    name: "Monitor de Tendências",
    description: "Radar de tendências urgentes no nicho de seguros e finanças. Detecta temas virais antes de explodirem.",
    schedule: "7h, 10h, 15h e 20h (todo dia)",
    trigger: "cron",
    status: "active",
    steps: [
      "Monitora trending topics no Twitter/X relacionados com seguros e finanças",
      "Busca no Hacker News, InfoMoney e Valor Econômico",
      "Avalia se o trend é relevante para o canal da Leevre",
      "Se detectar algo urgente, notifica imediatamente com contexto",
      "Sugere ângulo de conteúdo se o trend tiver potencial",
    ],
  },
  {
    id: "daily-linkedin",
    emoji: "📊",
    name: "LinkedIn Diário",
    description: "Gera o post de LinkedIn do dia baseado nas notícias mais relevantes de seguros, finanças e IA.",
    schedule: "9h (todo dia)",
    trigger: "cron",
    status: "active",
    steps: [
      "Coleta top posts do dia sobre seguros e finanças",
      "Revisa trending no LinkedIn e artigos destacados",
      "Seleciona tema com maior potencial de engajamento para a audiência da Leevre",
      "Redige post de LinkedIn na voz de Marcelo (profissional, direto, sem hashtags excessivos)",
      "Envia rascunho por Telegram para revisão e publicação",
    ],
  },
  {
    id: "backup-diario",
    emoji: "💾",
    name: "Backup Diário",
    description: "Realiza backup automático do workspace OpenClaw e banco de dados de atividades.",
    schedule: "3h (todo dia)",
    trigger: "cron",
    status: "active",
    steps: [
      "Compacta workspace do OpenClaw",
      "Faz backup do banco de dados SQLite de atividades",
      "Salva em /root/backups com timestamp",
      "Remove backups com mais de 7 dias",
      "Registra evento no activity log",
    ],
  },
];

const STATUS_COLORS = {
  active: { bg: "rgba(124,58,237,0.1)", text: "#8B5CF6", label: "Ativo" },
  inactive: { bg: "rgba(107,114,128,0.1)", text: "#6B7280", label: "Inativo" },
};

const TRIGGER_LABELS = { cron: "Agendado", demand: "Sob Demanda" };

export default function WorkflowsPage() {
  return (
    <div className="p-6 min-h-screen" style={{ backgroundColor: "var(--background)" }}>
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ color: "var(--amora-lavender)", fontFamily: "var(--font-heading)" }}>
          Workflows
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>
          Automações agendadas da Livri — {WORKFLOWS.filter((w) => w.status === "active").length} workflows ativos
        </p>
      </div>

      <div className="grid gap-4">
        {WORKFLOWS.map((workflow) => {
          const statusStyle = STATUS_COLORS[workflow.status];
          return (
            <div
              key={workflow.id}
              className="p-5 rounded-xl"
              style={{ backgroundColor: "var(--surface)", border: "1px solid var(--border)" }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{workflow.emoji}</span>
                  <div>
                    <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>{workflow.name}</h2>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                      🕐 {workflow.schedule} · {TRIGGER_LABELS[workflow.trigger]}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs px-2 py-1 rounded-full font-medium"
                  style={{ backgroundColor: statusStyle.bg, color: statusStyle.text }}
                >
                  {statusStyle.label}
                </span>
              </div>
              <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{workflow.description}</p>
              <div className="space-y-1.5">
                {workflow.steps.map((step, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-xs font-mono mt-0.5" style={{ color: "var(--amora-purple)", minWidth: 16 }}>
                      {i + 1}.
                    </span>
                    <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
