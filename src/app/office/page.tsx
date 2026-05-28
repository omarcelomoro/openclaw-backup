"use client";

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import type { AgentStatus } from '@/components/Office2D/types';

const Office2D = dynamic(() => import('@/components/Office2D/Office2D'), { ssr: false });

export default function OfficePage() {
  const [agents, setAgents] = useState<Record<string, AgentStatus>>({});
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await fetch('/api/agents');
        if (!res.ok) return;
        const data = await res.json();
        const agentMap: Record<string, AgentStatus> = {};
        for (const agent of (data.agents || data || [])) {
          agentMap[agent.id] = {
            id: agent.id,
            status: agent.status === 'online' ? 'working' : 'offline',
            currentTask: agent.lastActivity,
            model: agent.model,
          };
        }
        setAgents(agentMap);
      } catch {
        // silently fail
      }
    };

    fetchAgents();
    const interval = setInterval(fetchAgents, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleAgentClick = (agentId: string) => {
    setSelectedAgent(selectedAgent === agentId ? null : agentId);
  };

  return (
    <div className="p-6">
      <div className="mb-4">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--amora-lavender)' }}>
          Escritorio de Agentes
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Visualizacao em tempo real dos agentes em operacao
        </p>
      </div>
      <Office2D agents={agents} onAgentClick={handleAgentClick} />
      {selectedAgent && agents[selectedAgent] && (
        <div className="mt-4 p-4 rounded-lg" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <h2 className="font-bold mb-2" style={{ color: 'var(--amora-lavender)' }}>
            Agente: {selectedAgent}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>
            Status: {agents[selectedAgent].status}
          </p>
          {agents[selectedAgent].currentTask && (
            <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>
              Tarefa: {agents[selectedAgent].currentTask}
            </p>
          )}
          {agents[selectedAgent].model && (
            <p style={{ color: 'var(--text-muted)', fontSize: 12 }}>
              Modelo: {agents[selectedAgent].model}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
