'use client';

import { useEffect, useRef, useState } from 'react';
import type { AgentStatus } from './types';

interface Office2DProps {
  agents: Record<string, AgentStatus>;
  onAgentClick: (agentId: string) => void;
}

const AGENT_COLORS: Record<string, number> = {
  working: 0x7C3AED,
  idle: 0x4B5563,
  thinking: 0x8B5CF6,
  error: 0xEF4444,
  offline: 0x1F2937,
}

const DESK_POSITIONS = [
  { id: 'main', x: 150, y: 200, label: 'Main' },
  { id: 'academic', x: 350, y: 200, label: 'Academic' },
  { id: 'studio', x: 550, y: 200, label: 'Studio' },
  { id: 'linkedin', x: 150, y: 380, label: 'LinkedIn' },
  { id: 'social', x: 350, y: 380, label: 'Social' },
  { id: 'infra', x: 550, y: 380, label: 'Infra' },
]

export default function Office2D({ agents, onAgentClick }: Office2DProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<unknown>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || gameRef.current) return;

    let Phaser: typeof import('phaser');

    async function init() {
      Phaser = (await import('phaser')).default;

      class OfficeScene extends Phaser.Scene {
        private deskObjects: Map<string, Phaser.GameObjects.Container> = new Map();
        private agentData: Record<string, AgentStatus> = agents;

        constructor() {
          super({ key: 'OfficeScene' });
        }

        preload() {}

        create() {
          const { width, height } = this.scale;

          this.add.rectangle(0, 0, width, height, 0x0C0C0C).setOrigin(0, 0);

          for (let x = 0; x < width; x += 40) {
            for (let y = 0; y < height; y += 40) {
              const color = (Math.floor(x / 40) + Math.floor(y / 40)) % 2 === 0 ? 0x141414 : 0x111111;
              this.add.rectangle(x + 20, y + 20, 38, 38, color).setAlpha(0.8);
            }
          }

          this.add.rectangle(width / 2, 30, width, 60, 0x1A1A2E).setOrigin(0.5, 0.5);
          this.add.text(20, 15, 'Mission Control - Livri Agent Fleet', {
            fontSize: '14px',
            color: '#C4B5FD',
            fontFamily: 'monospace',
          });

          DESK_POSITIONS.forEach(({ id, x, y, label }) => {
            this.createDesk(id, x, y, label);
          });

          const legendY = height - 60;
          this.add.text(20, legendY, 'Status:', { fontSize: '11px', color: '#525252', fontFamily: 'monospace' });
          const statuses = [
            { label: 'working', color: '#7C3AED' },
            { label: 'thinking', color: '#8B5CF6' },
            { label: 'idle', color: '#4B5563' },
            { label: 'error', color: '#EF4444' },
          ];
          statuses.forEach(({ label, color }, i) => {
            this.add.text(80 + i * 100, legendY, label, { fontSize: '11px', color, fontFamily: 'monospace' });
          });

          setIsLoaded(true);
        }

        createDesk(agentId: string, x: number, y: number, label: string) {
          const status = this.agentData[agentId]?.status || 'offline';
          const color = AGENT_COLORS[status] || AGENT_COLORS.offline;

          const container = this.add.container(x, y);

          const desk = this.add.rectangle(0, 0, 120, 80, 0x1A1A1A).setStrokeStyle(2, color);
          const dot = this.add.circle(45, -30, 6, color);

          const labelText = this.add.text(-50, -45, label, {
            fontSize: '12px',
            color: '#C4B5FD',
            fontFamily: 'monospace',
            fontStyle: 'bold',
          });

          const statusText = this.add.text(-50, 10, status.toUpperCase(), {
            fontSize: '9px',
            color: status === 'working' ? '#C4B5FD' : '#525252',
            fontFamily: 'monospace',
          });

          const task = this.agentData[agentId]?.currentTask;
          if (task) {
            const taskText = this.add.text(-50, 22, task.substring(0, 14) + (task.length > 14 ? '...' : ''), {
              fontSize: '8px',
              color: '#525252',
              fontFamily: 'monospace',
            });
            container.add(taskText);
          }

          this.add.rectangle(x, y - 15, 40, 28, 0x0C0C0C).setStrokeStyle(1, color);
          this.add.rectangle(x, y - 15, 34, 22, color).setAlpha(0.15);

          const hitZone = this.add.rectangle(0, 0, 130, 90, 0x000000, 0)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => onAgentClick(agentId))
            .on('pointerover', () => desk.setFillStyle(0x242424))
            .on('pointerout', () => desk.setFillStyle(0x1A1A1A));

          container.add([desk, dot, labelText, statusText, hitZone]);
          this.deskObjects.set(agentId, container);

          if (status === 'working' || status === 'thinking') {
            this.tweens.add({
              targets: dot,
              alpha: 0.2,
              duration: 800 + Math.random() * 400,
              yoyo: true,
              repeat: -1,
              ease: 'Sine.easeInOut',
            });
          }
        }

        update() {}
      }

      const config: import('phaser').Types.Core.GameConfig = {
        type: Phaser.AUTO,
        width: 720,
        height: 520,
        backgroundColor: '#0C0C0C',
        parent: canvasRef.current!,
        scene: [OfficeScene],
        scale: {
          mode: Phaser.Scale.FIT,
          autoCenter: Phaser.Scale.CENTER_BOTH,
        },
        render: {
          antialias: false,
          pixelArt: true,
        },
      };

      gameRef.current = new Phaser.Game(config);
    }

    init();

    return () => {
      if (gameRef.current) {
        (gameRef.current as { destroy: (b: boolean) => void }).destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div className='relative w-full' style={{ minHeight: 520 }}>
      <div ref={canvasRef} className='w-full' />
      {!isLoaded && (
        <div className='absolute inset-0 flex items-center justify-center' style={{ background: '#0C0C0C' }}>
          <p style={{ color: '#C4B5FD', fontFamily: 'monospace', fontSize: 14 }}>
            Carregando escritorio...
          </p>
        </div>
      )}
    </div>
  );
}
