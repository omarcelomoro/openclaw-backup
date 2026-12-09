# Pendências

> Regra operacional aprovada em 24/04/2026: esta lista deve funcionar como memória viva de tarefas abertas e esquecimentos evitáveis. Quando Marcelo pedir, a assistente deve resgatar daqui o que está pendente, parado ou sem conclusão.

## Prioridade agora
- [ ] Tratar o caso Yelum e fechar o risco operacional correspondente
- [ ] Triar a fila antiga de abril e decidir a ordem real de ataque
- [ ] Limpar deals ativos sem próxima ação e pausar só com motivo + data de retomada
- [ ] Aplicar propostas Leevre OS inspiradas no ECC: Marcelo autorizou seguir, mas `skill_workshop apply` para `leevre-automation-audit-20260701-13ef36dfe3` estourou timeout 2x e a proposta continuou pendente
- [ ] Testar a regra de token forwarder sob demanda com gatilho real ou simulado curto, aceitando pedido de qualquer pessoa do grupo e sem responder assuntos laterais
- [ ] Validar a rota correta de envio WhatsApp para o grupo `Leevre Corretora`: nesta sessão o `message` tool está bound ao Telegram e recusou envio cross-context para WhatsApp, então falta um lane/account WhatsApp-bound para o teste real

## Aguardando Marcelo
- [ ] Informar ID/tópico atual do grupo Leevre no Telegram: tentativa de envio para `telegram:-1003706469372` tópico `284` falhou com `chat not found`; treinamento já foi aplicado nos arquivos dos agentes
- [ ] Confirmar outputs de hardening atual na VPS (UFW, Fail2ban, SSH, exec security)
- [ ] Validar se `IDENTITY.md`, `USER.md`, `AGENTS.md` e `MEMORY.md` existem ou existiram no backup GitHub

## Aguardando sistema / investigação
- [ ] Confirmar se `tools.exec.security` ainda está em `full`
- [ ] Confirmar se já existiu `MEMORY.md` funcional antes ou se essa camada nunca ficou pronta
- [ ] Criar tópico interno do SDR no grupo Leevre: tentativa via `openclaw.message` com `topic-create` falhou com `Bad Request: the chat is not a forum`; precisa de grupo forum-enabled ou conversão do grupo atual antes da criação

## Fila de execução — Mission Control (ordem)
- [ ] **6. Fase 1 do Controle de Missao** — parcial: schema novo, API routes, healthcheck Supabase e runbook criados em branch `mission-control-phase1-supabase`; schema aplicado e envs locais configuradas, mas a `SUPABASE_URL` informada ainda nao resolve DNS a partir da VPS (`ENOTFOUND`), entao falta confirmar Project URL/provisionamento e validar persistencia real
- [ ] **7. Fase 2 do Controle de Missao** — Kanban Trello-style minimalista com Backlog, Doing, Blocked, Review, Done, cards, checklist, comments, labels, assignee e drag-and-drop
- [ ] **8. Fase 3 do Controle de Missao** — Content HQ com calendario, colunas por rede, drafts/ideas e pesquisa de mercado com cron de intel
- [ ] **9. Fase 4 do Controle de Missao** — dashboard de metricas sociais, SaaS/negocio, crescimento e milestone
- [ ] **10. Fase 5 do Controle de Missao** — Notion sync, crons via FLG/MGM, feedback loop e regra Telegram vs dashboard-only
- [ ] **11. Social connectors** — conectar Instagram, TikTok, YouTube e WhatsApp ao Mission Control com ingestão real de métricas e snapshots por canal

## Depois / estrutural
- [ ] Consolidar mapas das ferramentas principais da operação
