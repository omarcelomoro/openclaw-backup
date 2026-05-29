/**
 * Health check endpoint
 * GET /api/health - Check health of all services and integrations
 */
import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';
import { aggregateHealthStatus } from '@/lib/health-status';
import { getMissionControlHealth } from '@/lib/mission-control-health';

const execAsync = promisify(exec);

interface ServiceCheck {
  name: string;
  status: 'up' | 'down' | 'degraded' | 'unknown';
  latency?: number;
  details?: string;
  url?: string;
  impact?: string;
  recommendedAction?: string;
  critical?: boolean;
}

async function checkUrl(url: string, timeoutMs = 5000): Promise<{ status: 'up' | 'down'; latency: number; httpCode?: number }> {
  const start = Date.now();
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    const latency = Date.now() - start;
    return { status: res.ok || res.status < 500 ? 'up' : 'down', latency, httpCode: res.status };
  } catch {
    return { status: 'down', latency: Date.now() - start };
  }
}

async function checkPm2Service(name: string): Promise<ServiceCheck> {
  try {
    const { stdout } = await execAsync('pm2 jlist 2>/dev/null');
    const list = JSON.parse(stdout);
    const proc = list.find((p: { name: string }) => p.name === name);
    if (!proc) return { name, status: 'unknown', details: 'not found in pm2', impact: 'Dashboard inacessivel', recommendedAction: 'Verificar pm2 start', critical: true };
    const status = proc.pm2_env?.status === 'online' ? 'up' : 'down';
    return {
      name,
      status,
      details: proc.pm2_env?.status + ' · restarts: ' + proc.pm2_env?.restart_time,
      impact: status === 'down' ? 'Aplicacao offline' : undefined,
      recommendedAction: status === 'down' ? 'pm2 restart livri-mission-control' : undefined,
      critical: true,
    };
  } catch {
    return { name, status: 'unknown', details: 'pm2 not available', impact: 'Nao foi possivel verificar PM2', recommendedAction: 'Verificar instalacao do PM2', critical: true };
  }
}

async function checkDockerContainer(name: string): Promise<ServiceCheck> {
  try {
    const { stdout } = await execAsync('docker inspect -f {{.State.Status}} ' + name + ' 2>/dev/null');
    const status = stdout.trim();
    return {
      name,
      status: status === 'running' ? 'up' : 'down',
      details: status || 'unknown',
      impact: status !== 'running' ? 'Roteamento HTTPS pode estar comprometido' : undefined,
      recommendedAction: status !== 'running' ? 'docker compose up -d' : undefined,
      critical: false,
    };
  } catch {
    return { name, status: 'down', details: 'container not found', impact: 'Container nao encontrado', recommendedAction: 'Verificar docker compose', critical: false };
  }
}

export async function GET() {
  const checks: ServiceCheck[] = [];

  // Core Mission Control path
  const [missionControl, localHttp, traefik, proxy] = await Promise.all([
    checkPm2Service('livri-mission-control'),
    checkUrl('http://127.0.0.1:3001/login', 3000),
    checkDockerContainer('traefik-traefik-1'),
    checkDockerContainer('livri-mission-control-proxy-mission-control-proxy-1'),
  ]);

  checks.push({ ...missionControl, name: 'Mission Control PM2' });
  checks.push({
    name: 'Mission Control HTTP',
    status: localHttp.status,
    latency: localHttp.latency,
    url: 'http://127.0.0.1:3001/login',
    impact: localHttp.status === 'down' ? 'App nao responde na porta 3001' : undefined,
    recommendedAction: localHttp.status === 'down' ? 'pm2 logs livri-mission-control' : undefined,
    critical: true,
  });
  checks.push({ ...traefik, name: 'Traefik HTTPS Proxy' });
  checks.push({ ...proxy, name: 'Livri Domain Proxy' });

  const missionControlHealth = await getMissionControlHealth();
  if (missionControlHealth.configured || missionControlHealth.connected) {
    checks.push({
      name: "Mission Control Supabase",
      status: missionControlHealth.status,
      details: missionControlHealth.connected ? "connected" : "configurado mas inalcancavel",
      impact: missionControlHealth.connected ? undefined : "Metricas sem armazenamento Supabase",
      recommendedAction: missionControlHealth.recommendedAction,
      critical: false,
    });
  } else {
    checks.push({
      name: "Mission Control Supabase",
      status: "up",
      details: "nao configurado (integracao opcional)",
      critical: false,
    });
  }

  // External URLs
  const urlChecks = await Promise.all([
    checkUrl('https://api.anthropic.com', 3000),
  ]);

  const anthropicUp = urlChecks[0].status === 'up' || (urlChecks[0] as { httpCode?: number }).httpCode === 401;
  checks.push({
    name: 'Anthropic API',
    status: anthropicUp ? 'up' : urlChecks[0].status,
    latency: urlChecks[0].latency,
    url: 'https://api.anthropic.com',
    details: anthropicUp ? 'reachable' : 'unreachable',
    impact: !anthropicUp ? 'Agents nao conseguem usar Claude' : undefined,
    recommendedAction: !anthropicUp ? 'Verificar conectividade ou status.anthropic.com' : undefined,
    critical: false,
  });

  // Use aggregateHealthStatus for overall status
  const overallStatus = aggregateHealthStatus(
    checks.map((c) => ({ status: c.status, critical: c.critical }))
  );

  return NextResponse.json({
    status: overallStatus,
    checks,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
}
