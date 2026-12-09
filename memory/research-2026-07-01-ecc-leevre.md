# ECC para Leevre — auditoria e adaptação

Data: 2026-07-01

## Veredito

Não instalar o ECC inteiro no ambiente da Livri/OpenClaw neste momento. Usar como biblioteca de padrões e adaptar módulos selecionados para skills próprias da Leevre.

## Por que importa

O ECC é um sistema de operação para agentes: skills, subagentes, regras, hooks, MCPs, memória, pesquisa, auditoria e otimização de contexto. O valor para a Leevre está menos em código e mais em desenho operacional.

## Blocos úteis para adaptar

### Leevre OS / operação do agente
- `agentic-os`: arquitetura de agente persistente com kernel, agentes especialistas, comandos, scripts e estado.
- `knowledge-ops`: gestão de memória e conhecimento entre arquivos, bases, repositórios e contexto durável.
- `automation-audit-ops`: inventário de automações vivas, quebradas, duplicadas ou sem dono.
- `workspace-surface-audit`: mapa de conectores, MCPs, hooks, apps, lacunas e próximos workflows.
- `continuous-learning-v2`: transformar padrões recorrentes em instintos/skills com confiança.
- `strategic-compact`: reduzir contexto sem perder decisões e estado operacional.

### Comercial e triagem
- `chief-of-staff`: triagem multicanal com classificação skip/info/meeting/action.
- `email-ops`: Gmail com evidência, rascunho antes de envio, confirmação em enviados e follow-up seguro.
- `messages-ops`: adaptar para WhatsApp/Telegram, sempre com aprovação antes de envio externo.
- `lead-intelligence`: scoring de leads, sinais, caminho quente e abordagem por canal.
- `connections-optimizer`: leitura de rede social e contatos para priorizar relacionamento comercial.

### Conteúdo e autoridade
- `brand-voice`: perfil durável de voz a partir de materiais reais.
- `content-engine`: transformar fontes em posts nativos por plataforma.
- `article-writing`: textos longos com ponto de vista e estrutura.
- `crosspost`: adaptação por plataforma sem copiar/colar o mesmo conteúdo.
- `marketing-agent`: campanhas, copies, roteiros, calendários e revisão comercial.

### Gestão financeira / comissão
- `finance-billing-ops`: separar fato financeiro, impacto no cliente, verdade operacional e recomendação.
- `customer-billing-ops`: adaptar para atendimento/pendências de pagamento e conciliação.

### Segurança e governança
- `security-scan` / AgentShield: inspiração para auditoria de skills, hooks, MCPs, permissões e segredos.
- `configure-ecc`: útil como exemplo de instalação seletiva, mas não deve ser seguido literalmente porque contém clone/instalação.
- `harness-optimizer`: auditoria de custo, confiabilidade, contexto e ferramentas ativas.

## Riscos

- Instalação full cria muita superfície: hooks, scripts, MCPs, agentes, comandos e regras.
- Vários fluxos assumem Claude Code, `~/.claude`, npm/npx, Bash, Node e ferramentas externas.
- Hooks podem alterar comportamento do agente em tempo de execução.
- MCPs demais consomem contexto e aumentam risco operacional.
- Alguns módulos são excelentes como referência, mas precisam de tradução para OpenClaw, Telegram, HubSpot, Gmail e WhatsApp da Leevre.

## Plano recomendado

1. Criar skill `leevre-os-comercial-triagem`: HubSpot + Gmail + WhatsApp + memória + aprovação.
2. Criar skill `leevre-os-memoria-conhecimento`: roteamento de memória, decisões, pendências e projetos.
3. Criar skill `leevre-growth-content-engine`: voz do Marcelo + conteúdos comerciais + cortes + follow-up.
4. Criar skill `leevre-automation-audit`: inventário de crons, conectores, erros, redundâncias e risco.
5. Só depois avaliar instalação seletiva de componentes, se algum for realmente necessário.

## Propostas criadas no Skill Workshop

Status: pendentes, não aplicadas.

- `leevre-os-comercial-triagem-20260701-ce526330e5`
- `leevre-os-memoria-conhecimento-20260701-b5561d4db3`
- `leevre-growth-content-engine-20260701-25bef16ca1`
- `leevre-automation-audit-20260701-13ef36dfe3`

## Aplicação prática

Aplicar em 3 fases:

1. Aprovar primeiro `leevre-automation-audit` para inventariar crons, conectores, skills, Gmail, WhatsApp, HubSpot e OpenClaw sem mexer em nada.
2. Aprovar `leevre-os-comercial-triagem` para tornar a revisão diária de leads, follow-ups e entradas Gmail/WhatsApp um protocolo operacional fixo.
3. Aprovar `leevre-os-memoria-conhecimento` e `leevre-growth-content-engine` para transformar aprendizados e conteúdo em sistema recorrente.

Não instalar ECC inteiro. Usar ECC como benchmark e biblioteca de padrões.

## Execução iniciada em 2026-07-01

Marcelo autorizou seguir. A aplicação da primeira proposta (`leevre-automation-audit-20260701-13ef36dfe3`) via Skill Workshop tentou rodar 2 vezes, mas a ferramenta estourou timeout de 90s e a proposta continuou pendente.

Decisão operacional: seguir com a auditoria read-only usando o protocolo aprovado como procedimento manual, sem aplicar skill, sem alterar crons, sem instalar nada e sem enviar mensagens externas.

### Inventário inicial

- Scheduler ativo.
- Storage de cron em SQLite: `/root/.openclaw/state/openclaw.sqlite`.
- Total de crons: 9.
- Todos os 9 aparecem habilitados e com último status `ok`.

Crons ativos encontrados:

- `Experimental — revisão comercial`
- `Experimental — revisão de conteúdo e marketing`
- `Experimental — revisão de comissão e conciliação`
- `Revisão diária de pendências e follow-up — Leevre`
- `backup-openclaw-nightly`
- `backup-openclaw-retention-nightly`
- `Leevre OS — revisão diária comercial/triagem`
- `Revisão semanal completa — Leevre`
- `Leevre OS — relatório semanal executivo`

### Achados iniciais

- Há sobreposição provável entre `Experimental — revisão comercial` e `Leevre OS — revisão diária comercial/triagem`.
- Há sobreposição provável entre `Experimental — revisão de conteúdo e marketing` e uma futura rotina `Leevre Growth/Content Engine`.
- Há sobreposição provável entre `Experimental — revisão de comissão e conciliação` e as skills já existentes de conciliação/comissão.
- A base de skills já é rica: comercial, HubSpot, conteúdo, tracking, comissão, notas fiscais, Gmail, Telegram e memória. O ganho não está em adicionar muito mais; está em consolidar camadas e governança.
- As quatro propostas Leevre OS continuam pendentes no Skill Workshop.

### Próxima aplicação recomendada

1. Confirmar detalhes dos 9 crons com `get` antes de qualquer mudança.
2. Classificar cada cron como manter, fundir, renomear, pausar depois de aprovação ou transformar em rotina Leevre OS.
3. Consolidar skills antigas sob os 4 eixos: Comercial/Triagem, Memória, Growth/Conteúdo, Auditoria/Automação.
4. Só depois tentar aplicar novamente as propostas pelo Skill Workshop ou pedir correção do timeout.

### Detalhe dos crons auditados

#### Manter, mas revisar verificação

- `backup-openclaw-nightly`
  - Agenda: diário 03:15 UTC.
  - Estado: habilitado, último status `ok`.
  - Risco: duração do último run foi 14ms, o que sugere que o cron pode ter apenas injetado o evento, não necessariamente executado e verificado backup completo.
  - Recomendação: auditar histórico/artefato de backup antes de confiar no `ok`.

- `backup-openclaw-retention-nightly`
  - Agenda: diário 03:30 UTC.
  - Estado: habilitado, último status `ok`.
  - Risco: duração do último run foi 24ms, também com possível falso positivo.
  - Recomendação: verificar se a retenção realmente rodou e se preservou `latest`.

#### Candidatos a consolidação

- `Experimental — revisão comercial`
  - Agenda: dias úteis 00:30 UTC.
  - Payload genérico, `systemEvent`, sem entrega direta.
  - Sobrepõe `Leevre OS — revisão diária comercial/triagem`.
  - Recomendação: fundir no Leevre OS comercial ou pausar após aprovação.

- `Experimental — revisão de conteúdo e marketing`
  - Agenda: dias úteis 01:00 UTC.
  - Payload genérico.
  - Sobrepõe futura skill `leevre-growth-content-engine`.
  - Recomendação: transformar em rotina Growth/Content depois de aprovar a skill.

- `Experimental — revisão de comissão e conciliação`
  - Agenda: dias úteis 01:30 UTC.
  - Payload genérico.
  - Sobrepõe skills de conciliação/comissão já existentes.
  - Recomendação: consolidar com `conciliacao-comissao-leevre` e relatório PDF.

- `Revisão diária de pendências e follow-up — Leevre`
  - Agenda: dias úteis 02:00 UTC.
  - Payload útil, mas lê `memory/context/pending.md`, que precisa ser confirmado porque o arquivo canônico atual é `memory/pending.md`.
  - Recomendação: ajustar referência de memória após aprovação.

#### Manter como Leevre OS

- `Leevre OS — revisão diária comercial/triagem`
  - Agenda: dias úteis 09:00 UTC.
  - Tipo: `agentTurn`, entrega Telegram.
  - Estado: entregue.
  - Achado: último diagnóstico avisou falha ao ler `memory/2026-07-01.md`, arquivo ainda inexistente.
  - Recomendação: melhorar payload para tolerar ausência de diário do dia.

- `Revisão semanal completa — Leevre`
  - Agenda: sexta 03:00 UTC.
  - Payload útil, mas genérico e sem entrega direta.
  - Recomendação: fundir ou diferenciar do relatório executivo semanal.

- `Leevre OS — relatório semanal executivo`
  - Agenda: sexta 18:00 UTC.
  - Tipo: `agentTurn`, entrega Telegram.
  - Estado: entregue.
  - Recomendação: manter como relatório semanal principal.

## Aplicação de crons concluída em 2026-07-01

Marcelo aprovou seguir a recomendação. Mudanças aplicadas:

### Pausados

- `Experimental — revisão comercial`
  - Motivo: consolidado na rotina `Leevre OS — revisão diária comercial/triagem`.
- `Experimental — revisão de conteúdo e marketing`
  - Motivo: substituído por rotina semanal oficial de conteúdo/growth.
- `Experimental — revisão de comissão e conciliação`
  - Motivo: consolidar com skills/rotinas de comissão e conciliação.
- `Revisão semanal completa — Leevre`
  - Motivo: consolidado no `Leevre OS — relatório semanal executivo`, que já entrega no Telegram.

### Ajustados

- `Leevre OS — revisão diária comercial/triagem`
  - Payload atualizado para usar fontes canônicas e tolerar ausência de diário do dia.
- `Revisão diária de pendências e follow-up — Leevre`
  - Payload atualizado para remover referência a `memory/context/pending.md` e usar `memory/pending.md` como fonte canônica.

### Criados

- `Leevre Growth — revisão semanal de conteúdo`
  - ID: `8d9127f7-db79-4822-8bb2-77308bf8875c`
  - Agenda: segunda-feira, 10:00 UTC.
  - Entrega: Telegram.
  - Regra: não publicar nem enviar nada externo sem aprovação.

- `Leevre OS — auditoria mensal de automações`
  - ID: `00e04ab6-c58b-400e-bd06-880deeb249b3`
  - Agenda: dia 1 de cada mês, 11:00 UTC.
  - Entrega: Telegram.
  - Regra: auditar, classificar e recomendar; não alterar automações sem aprovação.

### Estado final

- Crons totais: 11.
- Ativos: 7.
- Pausados: 4.
- Pendente relevante: validar artefatos reais dos backups, porque os status `ok` anteriores tiveram duração curta demais para provar execução completa.

## Correção dos backups em 2026-07-01

### Problema encontrado

- O cron `backup-openclaw-nightly` estava com `lastRunStatus: ok`, mas duração de milissegundos, sem prova de execução real.
- O `latest-openclaw-backup.tar.gz` ainda apontava para 2026-06-18.
- O arquivo `.latest-verify.json` ainda apontava para 2026-04-25.

### Ação aplicada

- `backup-openclaw-nightly` foi ajustado de `systemEvent` para `agentTurn` isolado, com timeout de 1800s.
- `backup-openclaw-retention-nightly` foi ajustado de `systemEvent` para `agentTurn` isolado, com timeout de 900s.
- Foi disparado manualmente o backup, sem rodar retenção manual.

### Resultado

- Novo backup criado:
  - `/home/marcelo/backups/openclaw/2026-07-01T17-06-43.474+00-00-openclaw-backup.tar.gz`
  - tamanho aproximado: 1.7G
- `latest-openclaw-backup.tar.gz` atualizado para o backup de 2026-07-01.
- Verificação manual:
  - `ok: true`
  - `archiveRoot: 2026-07-01T17-06-43.474+00-00-openclaw-backup`
  - `runtimeVersion: 2026.6.11-beta.1`
  - `assetCount: 1`
  - `entryCount: 111616`
- O cron passou a registrar duração real: 273288ms.

### Próximo cuidado

- A próxima execução automática da retenção precisa ser observada, porque agora ela também rodará como `agentTurn` isolado e pode remover backups antigos conforme política.
- O payload do backup foi ajustado para salvar a saída da verificação em `.latest-verify.json` nos próximos runs.

## Fontes consultadas

- https://github.com/affaan-m/ECC
- README e árvore do repositório
- Skills: `email-ops`, `google-workspace-ops`, `finance-billing-ops`, `agentic-os`, `automation-audit-ops`, `workspace-surface-audit`, `knowledge-ops`, `brand-voice`, `content-engine`, `lead-intelligence`
- Agent: `chief-of-staff`
- Docs: `SKILL-DEVELOPMENT-GUIDE`, release notes e seção de segurança/AgentShield
