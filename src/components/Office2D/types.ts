export interface AgentStatus {
  id: string;
  status: 'working' | 'idle' | 'thinking' | 'error' | 'offline';
  currentTask?: string;
  model?: string;
  tokensPerHour?: number;
  tasksInQueue?: number;
  uptime?: number;
}
