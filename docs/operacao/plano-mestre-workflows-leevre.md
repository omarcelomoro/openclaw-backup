# Plano-Mestre de Workflows Leevre

> Documento operacional central para transformar a operação da Leevre em um sistema previsível, repetível e menos dependente da cabeça do Marcelo.

**Objetivo:** padronizar 8 workflows essenciais, com checklist de execução, modelo de auditoria e cronograma diário de operação.

**Base operacional:** HubSpot, WhatsApp, Gmail, n8n, planilhas, PDFs e documentação publicada.

---

## Os 8 Workflows

### 1. Triagem Comercial Diária
**Objetivo:** classificar entradas, priorizar o que é urgente e deixar a fila de trabalho clara.

**Checklist de execução**
- abrir Gmail, WhatsApp e HubSpot
- separar entrada nova de follow-up antigo
- identificar leads sem próxima ação
- marcar o que é urgente, importante ou aguardando
- definir a próxima ação de cada item tratado
- registrar o que ficou pendente para o próximo bloco

**Saída esperada**
- fila comercial limpa
- prioridades definidas
- pendências registradas

**Responsável sugerido:** Marcelo com apoio da Livri

---

### 2. Lead Novo WhatsApp -> HubSpot
**Objetivo:** transformar cada lead novo em registro útil no CRM sem perda de contexto.

**Checklist de execução**
- detectar a mensagem de entrada
- validar nome, telefone e origem
- criar ou atualizar contato no HubSpot
- criar deal com pipeline correto
- preencher origem, canal e responsável
- definir próxima ação e data do follow-up
- encaminhar para triagem comercial

**Saída esperada**
- lead registrado no CRM
- deal criado sem duplicidade
- próxima ação visível

**Responsável sugerido:** automação n8n + revisão humana

---

### 3. Alerta de Renovação 30/15/7
**Objetivo:** avisar clientes antes do vencimento e reduzir perda de renovação por esquecimento.

**Checklist de execução**
- identificar renovações em D-30, D-15 e D-7
- validar base e dados do cliente
- disparar aviso no canal definido
- registrar envio e horário
- criar tarefa de acompanhamento se houver silêncio
- escalonar para humano quando houver resposta

**Saída esperada**
- clientes avisados no prazo
- renovações visíveis na fila
- risco de atraso reduzido

**Responsável sugerido:** n8n + revisão comercial

---

### 4. Follow-up Comercial Crítico
**Objetivo:** atacar oportunidades vencidas e evitar que o CRM vire cemitério de leads.

**Checklist de execução**
- listar deals vencidos
- ordenar por temperatura, valor e idade do lead
- contactar primeiro os mais críticos
- atualizar resultado de cada tentativa
- redefinir próxima ação ou encerrar o deal
- marcar perda, pausa ou avanço

**Saída esperada**
- follow-ups com dono e prazo
- deal parado deixa de ficar invisível

**Responsável sugerido:** Marcelo

---

### 5. Rotina Semanal Comercial
**Objetivo:** fazer leitura executiva da carteira e dos gargalos da semana.

**Checklist de execução**
- revisar novos leads
- revisar follow-ups vencidos
- revisar perdas e motivos
- revisar negociações em aberto
- revisar oportunidades pausadas
- registrar padrões e aprendizados

**Saída esperada**
- leitura semanal da carteira
- decisões comerciais registradas
- prioridades da semana seguinte definidas

**Responsável sugerido:** Marcelo com apoio da Livri

---

### 6. Fechamento de Comissão e Conciliação
**Objetivo:** consolidar relatórios, conferir recebimentos e reduzir divergência financeira.

**Checklist de execução**
- receber relatórios das seguradoras
- extrair dados dos PDFs
- consolidar em planilha base
- conferir recebimentos bancários
- identificar divergências
- gerar resumo do mês

**Saída esperada**
- fechamento documentado
- divergências identificadas
- base pronta para decisão

**Responsável sugerido:** operação financeira / Marcelo

---

### 7. Conteúdo em Batch
**Objetivo:** produzir volume consistente de conteúdo sem perder padrão nem intenção comercial.

**Checklist de execução**
- pesquisar temas e tendências
- escolher temas prioritários da semana
- escrever variações por canal
- revisar CTA e clareza da mensagem
- gerar ou selecionar imagens
- agendar publicação e registrar o lote

**Saída esperada**
- lote de conteúdo pronto
- distribuição organizada por canal
- consistência semanal mantida

**Responsável sugerido:** Marcelo com apoio da Livri

---

### 8. Relatório Semanal Consolidado
**Objetivo:** fechar a semana com uma leitura única da operação.

**Checklist de execução**
- consolidar leads novos e perdidos
- resumir follow-ups críticos
- listar renovações em risco
- registrar pendências de Gmail e WhatsApp
- apontar bloqueios e decisões necessárias
- preparar o plano da próxima semana

**Saída esperada**
- visão executiva da semana
- pendências priorizadas
- decisões encaminhadas

**Responsável sugerido:** Livri para síntese + Marcelo para decisão

---

## Template de Auditoria

Use este bloco para auditar qualquer workflow:

**Identificação**
- Workflow:
- Data:
- Responsável:
- Gatilho:
- Status: `OK` / `ATENÇÃO` / `FALHOU`

**Execução**
- Entrada recebida:
- Passo inicial executado:
- Saída gerada:
- Registro feito em:
- Próxima ação:

**Qualidade**
- A entrada estava completa?
- A saída ficou útil?
- O workflow evitou duplicidade?
- O responsável ficou claro?
- O prazo ficou definido?

**Correção**
- Falha encontrada:
- Causa provável:
- Ação corretiva:
- Data da revisão:

---

## Cronograma de Execução Diária

### Todo dia
- **08:30** - abrir Gmail, WhatsApp e HubSpot
- **08:45** - triagem comercial e classificação de entradas
- **09:15** - lead novo WhatsApp -> HubSpot
- **10:00** - follow-up comercial crítico
- **11:00** - alerta de renovação 30/15/7
- **14:00** - rotina comercial semanal ou revisão da carteira
- **15:00** - conteúdo em batch ou revisão de pauta
- **16:00** - checagem de comissão e conciliação, quando houver fechamento
- **17:00** - relatório semanal consolidado ou fechamento do dia
- **17:30** - registrar pendências e decisão do próximo bloco

### Ajuste por dia da semana
- **Segunda:** triagem pesada + planejamento de conteúdo
- **Terça e quarta:** produção de conteúdo e follow-up comercial
- **Quinta:** revisão operacional + design/publicação
- **Sexta:** relatório semanal + limpeza de backlog
- **Fim de mês:** fechamento de comissão e conciliação

---

## Regra de Uso

- se o workflow não tiver gatilho, ele não entra em produção
- se não houver responsável, ele volta para revisão
- se não houver saída clara, ele ainda não está pronto
- se a execução gerar dúvida, registrar na auditoria antes de repetir

