# Pendências

> Regra operacional aprovada em 24/04/2026: esta lista deve funcionar como memória viva de tarefas abertas e esquecimentos evitáveis. Quando Marcelo pedir, a assistente deve resgatar daqui o que está pendente, parado ou sem conclusão.

## Prioridade agora
- [ ] Tratar o caso Yelum e fechar o risco operacional correspondente
- [ ] Triar a fila antiga de abril e decidir a ordem real de ataque
- [ ] Limpar deals ativos sem próxima ação e pausar só com motivo + data de retomada

## Aguardando Marcelo
- [ ] Confirmar outputs de hardening atual na VPS (UFW, Fail2ban, SSH, exec security)
- [ ] Validar se `IDENTITY.md`, `USER.md`, `AGENTS.md` e `MEMORY.md` existem ou existiram no backup GitHub

## Aguardando sistema / investigação
- [ ] Confirmar se `tools.exec.security` ainda está em `full`
- [ ] Confirmar se já existiu `MEMORY.md` funcional antes ou se essa camada nunca ficou pronta

## Fila de execução — Mission Control (ordem)
- [x] **1. HTTPS com Traefik** — `livri.leevrecorretora.com.br` aponta para a VPS `187.77.247.207`; Traefik publica HTTPS e repassa para Mission Control na porta 3001 via proxy local
- [x] **2. Montar PRD completo** do Mission Control com fixes e plano de deploy para nossa estrutura — ver `memory/projects/prd-mission-control-2026-05-27.md`
- [x] **3. Instalar superpowers** do repo `https://github.com/omarcelomoro/superpowers`
- [x] **4. Usar brainstorm & writing-plans do superpowers** para revisar o PRD do Mission Control e trazer resultados — ver `memory/projects/revisao-superpowers-prd-mission-control-2026-05-27.md`
- [x] **5. Revisar PRD com nova direcao do Controle de Missao** — em 2026-05-29, Marcelo pediu para colocar acima: Supabase, Kanban, Content HQ, pesquisa de mercado, metricas, Notion integration, feedback loop, bosses/delegacao e crons Telegram vs dashboard
- [ ] **6. Fase 1 do Controle de Missao** — parcial: schema novo, API routes, healthcheck Supabase e runbook criados em branch `mission-control-phase1-supabase`; schema aplicado e envs locais configuradas, mas a `SUPABASE_URL` informada ainda nao resolve DNS a partir da VPS (`ENOTFOUND`), entao falta confirmar Project URL/provisionamento e validar persistencia real
- [ ] **7. Fase 2 do Controle de Missao** — Kanban Trello-style minimalista com Backlog, Doing, Blocked, Review, Done, cards, checklist, comments, labels, assignee e drag-and-drop
- [ ] **8. Fase 3 do Controle de Missao** — Content HQ com calendario, colunas por rede, drafts/ideas e pesquisa de mercado com cron de intel
- [ ] **9. Fase 4 do Controle de Missao** — dashboard de metricas sociais, SaaS/negocio, crescimento e milestone
- [ ] **10. Fase 5 do Controle de Missao** — Notion sync, crons via FLG/MGM, feedback loop e regra Telegram vs dashboard-only
- [ ] **11. Social connectors** — conectar Instagram, TikTok, YouTube e WhatsApp ao Mission Control com ingestão real de métricas e snapshots por canal

## Depois / estrutural
- [ ] Consolidar mapas das ferramentas principais da operação
- [x] Criar rotina leve de revisão de pendências e itens parados — ver `rotinas/rotina-operacional-revisao-pendencias-followup-leevre.md`
