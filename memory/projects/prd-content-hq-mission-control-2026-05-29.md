# PRD - Content HQ Mission Control

**Data:** 2026-05-29  
**Status:** salvo como referencia de continuidade  
**Documento operacional:** `/root/.openclaw/workspace/tenacitOS/docs/PRD-MISSION-CONTROL-CONTENT-HQ.md`

Marcelo pediu um PRD por sessao para deixar o Kanban/Content HQ do Mission Control 100% funcional, usando a direcao visual das referencias enviadas: filtros por redes sociais, criacao de conteudo, metricas, publicacao, calendario, lista e podcast.

## Decisao

O Content HQ deve ser tratado como produto operacional de conteudo da Leevre, nao apenas como aba visual dentro do Mission Control.

Sessoes definidas:

- Kanban de Conteudo;
- Criacao de Conteudo;
- Editor de Conteudo;
- Publicacao e Agendamento;
- Calendario Editorial;
- Lista Operacional;
- Metricas e Tracking;
- Podcast.

## Escopo MVP

- filtros por rede, status, responsavel, formato, periodo e performance;
- editor completo com briefing, roteiro, legenda, criativos, publicacao, metricas e historico;
- calendario mensal/semanal/diario;
- lista operacional em tabela;
- tracking manual primeiro, APIs depois;
- podcast com episodio pai e conteudos derivados;
- score de performance e classificacao forte/ok/fraco/sem dados;
- publicacao interna clara, sem fingir publicacao externa quando nao houver token real.

## Proxima implementacao recomendada

Comecar pela Fase 1:

1. ampliar tipos e metadata do Content HQ;
2. criar filtros globais;
3. criar abas Kanban, Calendario, Lista, Podcast e Metricas;
4. expandir editor;
5. adicionar score e pendencias;
6. validar TypeScript, ESLint, build, PM2 e dominio publico.
