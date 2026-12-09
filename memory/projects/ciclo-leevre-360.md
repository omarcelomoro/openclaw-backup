# Projeto — Ciclo Leevre 360

- **Status:** em estruturação
- **Objetivo:** transformar a carteira existente em motor de cross-sell, indicação e prova social
- **Narrativa-mãe:** Estruturação Patrimonial
- **Oferta central:** Revisão 360
- **Loops:** Círculo Leevre, Embaixadores, Conteúdo orgânico

## Regra de execução
- Primeiro censo
- Depois score
- Depois piloto manual
- Só então automação da Livia

## Plano de 90 dias

### Fase 1 — Fundação
- Janela: 2026-08-03 a 2026-08-14
- Exportar base HubSpot
- Cruzar com extratos de comissão
- Normalizar telefones para E.164
- Preencher produtos ativos, renovação, ticket, seguradora
- Calcular Score 360
- Importar de volta para o HubSpot

## Semana 1 — checklist diário

### Segunda, 03/08
- Exportar contatos e deals fechados-ganho do HubSpot
- Separar a base por cliente ativo e duplicado
- Validar colunas mínimas recebidas
- Definir arquivo-mãe da carteira

### Terça, 04/08
- Cruzar exportação com extratos de comissão
- Identificar clientes sem telefone válido
- Marcar registros com dados faltantes
- Montar fila de limpeza da base

### Quarta, 05/08
- Normalizar telefones para E.164
- Preencher produto ativo e seguradora
- Mapear datas de renovação conhecidas
- Revisar inconsistências de duplicidade

### Quinta, 06/08
- Preencher ticket anual e valor relevante por cliente
- Calcular Score 360 preliminar
- Separar fila de ouro por score baixo e ticket alto
- Revisar amostra de qualidade com Marcelo

### Sexta, 07/08
- Consolidar base limpa da semana
- Importar ou preparar importação para HubSpot
- Listar lacunas restantes da carteira
- Fechar decisão da próxima semana

## Semanas 2 a 13 — até o fim

### Semana 2 — fechamento do censo
- Janela: 2026-08-10 a 2026-08-14
- Fechar pendências da base
- Resolver duplicatas e faltantes críticos
- Validar amostra com comissão real
- Consolidar PPC baseline
- Preparar importação final
- Dono: Marcelo + Equipe
- Saída esperada: base limpa o suficiente para entrar no HubSpot sem lixo estrutural

### Semana 3 — arquitetura HubSpot
- Janela: 2026-08-17 a 2026-08-21
- Criar propriedades mínimas da carteira
- Ajustar pipeline Carteira 360
- Separar aquisição de carteira
- Definir estágios, owners e regras de movimentação
- Mapear visão de fila de ouro
- Dono: Livri + Marcelo
- Saída esperada: CRM pronto para operar carteira sem misturar com aquisição

### Semana 4 — fila de ouro e scripts
- Janela: 2026-08-24 a 2026-08-28
- Ordenar carteira por score e ticket
- Escolher top 20 para piloto
- Validar abertura da Livia Carteira
- Validar roteiro de Revisão 360
- Fechar regra de opt-out e SLA
- Dono: Marcelo + Livri
- Saída esperada: lista priorizada e script pronto para abordar

### Semana 5 — piloto manual 1
- Janela: 2026-08-31 a 2026-09-04
- Rodar primeiras Revisões 360
- Testar abordagem de diagnóstico
- Observar objeções recorrentes
- Ajustar roteiro com base no campo
- Registrar NPS e follow-up
- Dono: Marcelo
- Saída esperada: primeiras conversas reais e objeções mapeadas

### Semana 6 — piloto manual 2
- Janela: 2026-09-07 a 2026-09-11
- Rodar novas Revisões 360
- Validar handoff comercial
- Iniciar convite restrito ao Círculo Leevre
- Testar pedido de indicação
- Testar pedido de review Google
- Dono: Marcelo + Livri
- Saída esperada: piloto já produzindo indicação e prova social

### Semana 7 — piloto manual 3
- Janela: 2026-09-14 a 2026-09-18
- Completar parte relevante das 20 Revisões
- Revisar conversão por tipo de cliente
- Separar quem pede renovação de quem aceita revisão
- Ajustar timing da oferta
- Consolidar aprendizados do piloto
- Dono: Marcelo
- Saída esperada: leitura clara do que converte e do que trava

### Semana 8 — fechamento do piloto
- Janela: 2026-09-21 a 2026-09-25
- Fechar meta das 20 Revisões 360
- Medir PPC parcial
- Revisar NPS e qualidade do discurso
- Fechar decisão sobre Círculo Leevre
- Definir pontos de automação viáveis
- Dono: Livri
- Saída esperada: piloto encerrado com métrica e decisão de avanço

### Semana 9 — preparação da automação
- Janela: 2026-09-28 a 2026-10-02
- Especificar gatilhos G1–G4
- Desenhar fluxos da Livia Carteira
- Mapear campos e regras de segurança
- Preparar updates de indicação
- Revisar exceções e opt-out
- Dono: Livri
- Saída esperada: desenho técnico fechado e pronto para ligar

### Semana 10 — automação controlada 1
- Janela: 2026-10-05 a 2026-10-09
- Ligar primeiro gatilho automatizado
- Validar resposta e logging
- Testar fallback humano
- Acompanhar SLA de atendimento
- Corrigir o que quebrar
- Dono: Livri + Infra
- Saída esperada: 1 fluxo rodando sem quebrar o manual

### Semana 11 — automação controlada 2
- Janela: 2026-10-12 a 2026-10-16
- Ligar demais gatilhos G1–G4
- Automatizar update de indicação
- Inserir cases reais nos loops de conteúdo
- Monitorar opt-out
- Monitorar ruído operacional
- Dono: Livri + Marcelo
- Saída esperada: automação completa dos gatilhos prioritários

### Semana 12 — estabilização
- Janela: 2026-10-19 a 2026-10-23
- Revisar métricas da automação
- Confirmar que o manual segue funcionando
- Ajustar roteiros e campos
- Validar se a fila de ouro continua correta
- Fechar riscos abertos
- Dono: Marcelo + Livri
- Saída esperada: sistema estável e sem vazamento operacional

### Semana 13 — fechamento do ciclo
- Janela: 2026-10-26 a 2026-10-30
- Consolidar PPC, revisões, indicações e reviews
- Comparar baseline x resultado
- Decidir corte, ajuste ou escala
- Registrar lições do ciclo
- Definir ciclo 2
- Dono: Marcelo
- Saída esperada: decisão objetiva sobre escala, ajuste ou novo ciclo

## Leitura operacional rápida
- Se a base não estiver limpa, nada sobe.
- Se o piloto não validar conversa e conversão, nada automatiza.
- Se a automação quebrar o manual, volta um passo.
- Se o ciclo gerar PPC, indicação e review, a escala faz sentido.

### Fase 2 — Estrutura comercial
- Janela: 2026-08-17 a 2026-08-28
- Criar/ajustar pipeline "Carteira 360"
- Criar propriedades mínimas
- Separar carteira da aquisição
- Definir fila de ouro por ticket e score

### Fase 3 — Piloto manual
- Janela: 2026-08-31 a 2026-09-25
- Rodar 20 Revisões 360 nos top clientes
- Validar scripts de abertura, diagnóstico e fechamento
- Coletar NPS
- Iniciar convite restrito ao Círculo Leevre
- Testar pedido de indicação e review Google

### Fase 4 — Automação controlada
- Janela: 2026-09-28 a 2026-10-30
- Ativar Livia Carteira para G1–G4
- Automatizar updates de indicação
- Inserir loops de conteúdo com cases reais
- Monitorar opt-out e SLA de resposta

## Donos
- **Marcelo:** condução das Revisões 360 e decisão comercial
- **Livri:** orquestração, memoria, rotina, acompanhamento e relatórios
- **Equipe:** censo, limpeza de base e apoio operacional

## KPIs iniciais
- PPC baseline medido
- 100% da carteira com score
- 20 Revisões 360 no piloto
- SLA de contato de indicação abaixo de 4h
- 1 fluxo de automação rodando sem quebrar o manual

## Entrega da semana 1
- Base exportada
- Base cruzada com comissão
- Telefone limpo por E.164
- Carteira com score preliminar
- Fila de ouro definida

## Riscos
- Automação antes do processo estar validado
- Base suja sem telefone E.164
- Misturar carteira com aquisição
- Vender produto antes do diagnóstico
