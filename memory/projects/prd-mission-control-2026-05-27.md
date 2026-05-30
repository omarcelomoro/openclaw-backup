# PRD - Mission Control Livri/OpenClaw

**Data:** 2026-05-27  
**Produto:** Mission Control / TenacitOS da Livri  
**URL atual:** https://livri.leevrecorretora.com.br  
**Status:** cockpit interno em evolucao, nao produto final

## 0. Prioridade Revisada - 2026-05-29

Marcelo pediu para revisar o Controle de Missao e colocar no topo a nova direcao capturada nas imagens enviadas em 2026-05-29. A leitura correta e: o Mission Control deve deixar de ser apenas painel tecnico da Livri/OpenClaw e virar o **sistema operacional local-first de gestao, conteudo, inteligencia e metricas**.

### 0.1 O Que Entra Acima

1. **Kanban Trello-style**
   - UI minimalista dentro do Mission Control novo.
   - Colunas: `Backlog -> Doing -> Blocked -> Review -> Done`.
   - Cards com tarefas, checklist, comentarios, labels e responsavel.
   - Drag-and-drop.

2. **Content HQ**
   - Calendario de conteudo.
   - Colunas por rede: LinkedIn, Twitter/X, Instagram, YouTube e Podcast.
   - Area de drafts e ideias.
   - Pesquisa de mercado/intel com cron mapeando players.

3. **Metricas Dashboard**
   - Metricas sociais via Apify: seguidores, engajamento e crescimento.
   - Metricas SaaS/negocio: MRR, churn, CAC, LTV, Metricas e MGM.
   - Grafico de crescimento e projecao de milestone, incluindo meta de 100k seguidores.
   - Dashboard consolidado.

4. **Supabase**
   - Reativar Supabase ou criar novo projeto.
   - Decisao registrada: preferencia por Supabase em vez de SQLite pela portabilidade.
   - Rodar schema do Mission Control antigo e adicionar novas tabelas.
   - Criar API routes no Mission Control novo para falar com Supabase.

5. **Notion Integration**
   - Puxar dados do Second Brain e da gestao de projetos.
   - Migracao gradual: no medio prazo, Second Brain sai do Notion e vem para o Mission Control.

6. **Feedback Loop**
   - Cruzar agenda, reunioes e entregas do dia.
   - Mostrar o que foi planejado, o que foi feito, o que ficou bloqueado e o que deve voltar para follow-up.

7. **Delegacao via Bosses**
   - FLG roda crons de conteudo e passa via Shared.
   - MGM puxa dados SaaS.
   - Mission Control consolida o resultado e mostra decisao/acao.

8. **Crons**
   - Ajustar claramente o que vai para Telegram e o que fica apenas no dashboard.
   - Telegram deve receber alertas e resumo acionavel, nao tudo.

### 0.2 Plano de Fases Atualizado

**Fase 1 - Infraestrutura (1-2 dias)**
- Reativar Supabase ou criar novo projeto.
- Rodar schema do Mission Control antigo e criar novas tabelas.
- Criar API routes no Mission Control novo usando Next.js para falar com Supabase.

**Fase 2 - Kanban Board (2-3 dias)**
- Implementar UI Trello-style minimalista.
- Criar colunas `Backlog`, `Doing`, `Blocked`, `Review`, `Done`.
- Criar cards com tasks, checklist, comments, labels e assignee.
- Implementar drag-and-drop.

**Fase 3 - Content HQ (3-4 dias)**
- Calendario de conteudo.
- Colunas por rede: LinkedIn, Twitter/X, Instagram, YouTube e Podcast.
- Secao de Drafts & Ideas.
- Secao Pesquisa de Mercado com cron de inteligencia.

**Fase 4 - Metricas Dashboard (3-4 dias)**
- Metricas sociais via Apify.
- Metricas SaaS: MRR, churn, CAC, LTV, Metricas e MGM.
- Graficos de crescimento e projecao de milestone.
- Dashboard consolidado.

**Fase 5 - Integracoes (2-3 dias)**
- Notion sync puxando Second Brain.
- Crons via FLG e MGM para Shared e depois Mission Control.
- Feedback loop com agenda, tarefas e entregas do dia.
- Separar crons Telegram vs dashboard-only.

### 0.3 Ajuste de Prioridade

O hardening operacional continua obrigatorio, mas deixa de ser o unico eixo do V1. A ordem correta agora e:

1. **Base segura e portavel:** Supabase + policies minimas de arquivo/secret + login.
2. **Gestao diaria:** Kanban com tarefas reais.
3. **Conteudo e inteligencia:** Content HQ + pesquisa de mercado.
4. **Metricas:** social, SaaS/negocio e projecoes.
5. **Integracoes:** Notion, crons, feedback loop e delegacao por agentes.

Critica de produto: nao transformar isso em painel bonito sem dado real. Cada modulo precisa nascer com um uso operacional claro e um estado honesto quando a integracao ainda nao estiver pronta.

## 1. Contexto

O Mission Control e o painel interno para dar visibilidade operacional da Livri/OpenClaw. Ele roda no repo `tenacitOS`, com Next.js, React, Tailwind, PM2 e Traefik.

Estado real atual:
- DNS `livri.leevrecorretora.com.br` aponta para `187.77.247.207`.
- HTTPS esta ativo com certificado Let's Encrypt via Traefik.
- App roda no PM2 como `livri-mission-control`, porta local `3001`.
- Proxy local Docker/Nginx em `/opt/livri-mission-control-proxy` encaminha para `127.0.0.1:3001`.
- `/api/health` foi ajustado para checar PM2, HTTP local, Traefik, proxy do dominio e Anthropic API.

## 2. Problema

A operacao da Livri/OpenClaw ainda depende demais de verificacoes manuais, mensagens soltas e memoria espalhada. Quando algo falha, Marcelo precisa perguntar status ou investigar por fora.

O problema central nao e falta de tela. E falta de confiabilidade operacional:
- saber rapidamente se o agente, VPS, PM2, Traefik, DNS e APIs estao saudaveis;
- identificar erro de saldo/API sem interpretar logs crus;
- proteger secrets e arquivos sensiveis;
- transformar memoria, sessoes e cron em acompanhamento claro;
- ter runbook para deploy, restart e rollback.

## 3. Objetivo

Transformar o Mission Control em cockpit interno confiavel para operar a Livri/OpenClaw com menos cegueira, menos retrabalho e mais previsibilidade.

O produto deve responder, em ate 30 segundos:
1. O sistema esta saudavel?
2. O que falhou?
3. Quem/qual processo foi afetado?
4. Qual acao segura posso tomar agora?
5. Onde esta o historico do que aconteceu?

## 4. Nao Objetivos

Nesta fase, nao vamos tratar o Mission Control como SaaS publico, CRM, BI completo, substituto do HubSpot ou ferramenta para clientes finais.

Tambem nao entra no MVP:
- OAuth completo;
- multi-tenant;
- app mobile;
- automacoes externas sensiveis sem confirmacao;
- Office 3D como prioridade operacional.

## 5. Usuarios

**Primario:** Marcelo, como operador/dono da Leevre.  
**Secundario:** Livri, para consultar estado, memoria e logs antes de agir.  
**Futuro:** equipe interna ou operadores autorizados.

## 6. Principios de Produto

1. **Seguranca antes de conveniencia:** qualquer acao sensivel precisa ser limitada, auditada e reversivel quando possivel.
2. **Status real, nao decorativo:** healthcheck precisa refletir dependencias reais.
3. **Operacao antes de estetica:** priorizar diagnostico, logs, runbook e memoria util.
4. **Menos abas, mais decisao:** cada tela deve ajudar Marcelo a entender ou agir.
5. **Sem secrets no browser:** o painel nao deve expor `.env`, chaves, senhas, tokens ou credenciais.

## 7. V1 Recomendado

### 7.0 Escopo V1

**V1 funcional, com backend + front real:**
- Escritorio 2D em pixel art;
- agent status;
- crons;
- system monitor;
- file browser com seguranca;
- terminal com allowlist restrito;
- usage/costs tracking;
- memory search;
- login.

**V1 vitrine, com front pronto e backend mock/basico:**
- sessions viewer;
- reports viewer;
- notifications;
- git dashboard;
- analytics heatmap.

Decisao de produto: `usage/costs tracking` e `memory search` fazem parte da V1 funcional. Os demais modulos podem aparecer como vitrine desde que renderizem com dados de exemplo, sem crashar e sem prometer automacao real que ainda nao existe.

### 7.1 Health & Infra

Consolidar uma tela de saude com:
- PM2 `livri-mission-control`;
- HTTP local `127.0.0.1:3001`;
- Traefik;
- proxy `livri-mission-control-proxy`;
- HTTPS publico;
- APIs relevantes;
- disco, memoria e CPU;
- status de DNS e certificado.

Critério de aceite:
- `/api/health` retorna `healthy`, `degraded` ou `critical` com causa explicita.
- A UI mostra causa, impacto e acao recomendada.

### 7.2 Segurança de Arquivos

Endurecer file/memory browser:
- bloquear `.env`, `.env.*`, `credentials`, `key`, `token`, `secret`, `*.pem`, `*.key`, `*.db` sensivel;
- impedir leitura bruta de arquivos fora dos diretorios autorizados;
- registrar tentativa bloqueada em activity log;
- permitir apenas paths explicitamente seguros.

Critério de aceite:
- tentar acessar `.env` via API retorna `403`.
- tentativa aparece como evento de seguranca.

### 7.3 Activity Log Real

Transformar atividades em log operacional confiavel:
- registrar quick actions;
- registrar erros de API/provider;
- registrar eventos de cron;
- registrar alteracoes em memoria/arquivos permitidos;
- separar `success`, `warning`, `error`, `blocked`.

Critério de aceite:
- cada acao relevante tem timestamp, tipo, status, duracao, agente e metadata segura.

### 7.4 Provider/API Billing Alert

Criar alerta claro para erro de saldo/credito de provider:
- detectar mensagens conhecidas de billing;
- mostrar banner no dashboard;
- criar notification;
- registrar no activity log;
- sugerir acao: trocar provider/key ou recarregar creditos.

Critério de aceite:
- erro de billing nao fica enterrado em log tecnico.

### 7.5 Runbook Operacional

Documentar:
- arquitetura atual DNS -> Traefik -> proxy local -> PM2 -> Next.js;
- comandos de status;
- restart seguro;
- rollback basico;
- renovacao/verificacao de certificado;
- rotacao de senha do cPanel exposta em imagem.

Critério de aceite:
- qualquer agente consegue diagnosticar o Mission Control sem depender da memoria da conversa.

### 7.6 Usage/Costs Tracking

Mostrar custo e uso real de agentes/modelos/providers:
- custo total do dia e tendencia recente;
- breakdown por agente;
- breakdown por modelo/provider;
- tokens de entrada/saida quando disponiveis;
- alerta de gasto anormal ou ausencia de dados.

Critério de aceite:
- dashboard mostra custo real quando houver dados e estado explicito quando nao houver.
- API de custos nao quebra o painel se a fonte estiver vazia ou indisponivel.

### 7.7 Memory Search

Permitir busca operacional na memoria autorizada:
- busca em arquivos de memoria e projetos permitidos;
- filtros simples por termo, data e tipo de arquivo;
- resultado com caminho, trecho curto e data;
- sem expor secrets, credenciais ou arquivos fora da allowlist.

Critério de aceite:
- Marcelo/Livri conseguem localizar contexto relevante sem abrir arquivo por arquivo.
- busca respeita a mesma policy de seguranca do file browser.

### 7.8 Branding Visual

Tema aprovado: **Opcao B - Amora branded**.

Direcao visual:
- cores roxo/uva como identidade principal;
- gradientes com parcimonia;
- logo/assinatura customizada;
- escritorio pixel art como primeiro sinal visual;
- manter legibilidade e densidade operacional, sem virar painel decorativo.

## 8. Versao 2

Depois do MVP:
- cron manager mais completo;
- painel de sessoes com filtros melhores;
- browser de memoria com edicao segura avancada;
- busca global com highlights;
- terminal somente leitura mais forte;
- quick actions com confirmacao, escopo e auditoria;
- export de relatorios.

## 9. Riscos

| Risco | Impacto | Mitigacao |
|---|---:|---|
| Exposicao de secrets pelo file browser | Alto | denylist + allowlist + testes |
| Quick actions destrutivas | Alto | allowlist, confirmacao e logs |
| Healthcheck falso positivo | Medio | checar dependencias reais e causa |
| PRD virar lista grande demais | Medio | MVP em blocos pequenos |
| Misturar cockpit com CRM | Medio | manter HubSpot separado |

## 10. Metricas

- Tempo para diagnosticar falha critica: alvo < 30s.
- Falhas com causa visivel na UI: alvo > 90%.
- Tentativas de acesso a arquivo sensivel bloqueadas: 100%.
- Eventos operacionais relevantes registrados: > 95%.
- Runbook atualizado apos mudancas de infra: 100%.

## 11. Prioridade de Implementacao

1. Segurança do file browser.
2. Healthcheck expandido com causa/impacto.
3. Activity log real e eventos de seguranca.
4. Billing/provider alert.
5. Runbook de operacao.
6. Melhorias de UI para decisao.

## 12. Decisao

O Mission Control e util e deve continuar, mas com posicionamento correto: cockpit interno operacional. A prioridade agora e confiabilidade, seguranca e diagnostico. Recursos visuais e automacoes avancadas so entram depois que o painel for seguro e operacionalmente confiavel.
