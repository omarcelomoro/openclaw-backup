# Revisao Superpowers - PRD Mission Control

**Data:** 2026-05-27  
**Base:** `memory/projects/prd-mission-control-2026-05-27.md`  
**Spec:** `tenacitOS/docs/superpowers/specs/2026-05-27-mission-control-design.md`  
**Plano:** `tenacitOS/docs/superpowers/plans/2026-05-27-mission-control-hardening.md`

## Resultado do Brainstorming

Status: aprovado com direcao clara.

O caminho recomendado e **Operational Hardening MVP**:
1. proteger arquivos e secrets;
2. melhorar healthcheck com causa, impacto e acao recomendada;
3. registrar eventos reais de operacao/seguranca;
4. alertar erro de billing/provider;
5. documentar runbook.

Alternativas avaliadas:
- **Expandir features primeiro:** rejeitado porque aumenta superficie antes de endurecer seguranca.
- **Fazer apenas seguranca:** insuficiente, pois Marcelo precisa tambem de diagnostico operacional.
- **Hardening operacional:** escolhido por reduzir risco real e criar base para evolucao.

## Resultado do Writing-Plans

Status: plano criado e pronto para virar execucao.

Plano dividido em 8 blocos:
1. setup de testes com Vitest;
2. policy central de acesso a arquivos;
3. aplicacao da policy nas APIs de arquivos/midia;
4. statuses novos no activity log;
5. parser de alertas de provider/billing;
6. health diagnostics mais ricos;
7. runbook operacional;
8. verificacao final com lint, build, PM2 e health endpoint.

## Ajustes Feitos Durante a Revisao

- O Superpowers estava baixado, mas nao visivel como skill do OpenClaw.
- Foram criados symlinks das skills em `skills/superpowers/skills/*` para `skills/*`.
- `openclaw skills check` passou a mostrar `brainstorming`, `writing-plans` e demais skills do Superpowers como visiveis.
- O plano foi ajustado porque o repo `tenacitOS` nao tinha script de teste; foi adicionada a Task 0 para instalar/configurar Vitest antes das tarefas TDD.

## Parecer Final

O PRD esta util e bem direcionado. Ele evita o erro de transformar o Mission Control em painel bonito sem confiabilidade. A prioridade correta e seguranca + diagnostico + runbook.

## Decisao Posterior - 2026-05-28

Marcelo aprovou a **Opcao B - Amora branded** para o branding visual do Mission Control.

Escopo confirmado:
- `usage/costs tracking` entra na V1 funcional.
- `memory search` entra na V1 funcional.
- sessions viewer, reports viewer, notifications, git dashboard e analytics heatmap ficam como vitrine com front pronto e backend mock/basico.
- recursos mais completos dessas areas ficam como nice to have/backlog.

Proxima execucao recomendada:
1. implementar Task 0 e Task 1;
2. validar bloqueio de `.env` via API;
3. so depois expandir healthcheck e alertas.
