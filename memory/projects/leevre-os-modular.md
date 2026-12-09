# Leevre OS Modular

**Status:** em desenho formal
**Origem:** blueprint inspirado no OpenSRE, adaptado para a operação Leevre
**Objetivo:** organizar a próxima camada da Leevre com arquitetura modular, auditável e útil para vendas, operação e memória

## 1. Princípio

A Leevre não precisa copiar um produto inteiro. Precisa copiar a espinha dorsal:
- separação clara de camadas
- ferramentas pequenas e seguras
- fluxo com guardrails
- trilha auditável
- escalonamento para humano quando faltar contexto ou confirmação

## 2. Camadas

- `surface`: entrada de mensagens, inbox, interface humana e eventos externos
- `tools`: ações atômicas e seguras
- `integrations`: HubSpot, WhatsApp, Gmail, Sheets, calendários, n8n, Agger, PDFs e relatórios
- `core`: regras da operação, roteamento, prioridade, contexto, dedupe e escalonamento
- `platform`: autenticação, logs, auditoria, permissões, storage, observabilidade e segurança

## 3. Módulos de negócio

### WhatsApp SDR
- captar lead
- qualificar intenção
- extrair dados mínimos
- responder com cadência
- encaminhar para humano quando necessário

### CRM / Follow-up
- criar contato e deal
- mover estágio
- registrar próxima ação
- listar leads sem ação
- pausar e reativar com motivo e data

### Operações
- comissão
- conciliação
- pendências
- pagamentos
- parcelas
- sinistros
- risco operacional

### Memory / Auditoria
- salvar decisão
- salvar contexto
- salvar evidência
- salvar resumo de sessão
- recuperar histórico

### Supervisão
- pedir confirmação
- bloquear ação arriscada
- escalar para Marcelo
- resumir estado atual

## 4. Estados operacionais

- `novo`
- `qualificando`
- `qualificado`
- `aguardando_confirmacao`
- `em_execucao`
- `follow-up`
- `pendente`
- `pausado`
- `vencido`
- `resolvido`
- `perdido`

## 5. Fluxo padrão

Entrada -> dedupe/classificação -> coleta de evidência/contexto -> decisão de rota -> execução de tool ou resposta -> registro em memória/auditoria -> escalonamento se faltar confirmação

## 6. Regras

- nunca repetir ação sem checar se já existe
- nunca responder fora do contexto comercial
- nunca deixar lead quente sem próxima ação
- nunca esconder incerteza
- sempre registrar motivo de pausa, perda ou bloqueio
- sempre preferir ferramenta pequena e segura antes de automação grande

## 7. Tools por módulo

### WhatsApp SDR
- identificar lead
- ler mensagem
- classificar intenção
- extrair nome, interesse, cidade, valor e prazo
- gerar resposta padrão
- pedir próxima informação
- criar ou atualizar deal no CRM
- notificar Marcelo
- marcar follow-up

### CRM / Follow-up
- criar contato
- criar deal
- mover estágio
- atualizar próxima ação
- atualizar data de follow-up
- registrar motivo de perda
- listar deals sem ação
- listar leads quentes
- pausar com motivo
- reativar lead

### Operações
- registrar comissão
- conciliar comissão
- marcar pagamento pendente
- vincular parcela
- registrar sinistro
- abrir pendência
- fechar pendência
- gerar resumo operacional
- listar casos críticos
- sinalizar risco

### Memory / Auditoria
- salvar decisão
- salvar contexto importante
- salvar evidência
- salvar resumo de sessão
- recuperar histórico por lead ou caso
- registrar mudança de status
- registrar exceção
- registrar handoff humano

### Supervisão
- pedir confirmação
- aprovar execução
- bloquear ação arriscada
- escalar para Marcelo
- explicar bloqueio
- resumir estado atual
- listar pendências por prioridade

## 8. Fases de implementação

### Fase 1
- `crm/follow-up`
- `memory/auditoria`

### Fase 2
- `whatsapp-sdr`

### Fase 3
- `operacoes`

### Fase 4
- `supervisao`

### Fase 5
- integrações mais finas e automações maiores

## 9. Corte prático

O cérebro da Leevre precisa ser:
- confiável
- rastreável
- rápido no comercial
- duro no operacional
- simples o bastante para não virar entulho

O resto é enfeite.

## 10. Fase 1 - checklist de execução

### Objetivo
Colocar `crm/follow-up` e `memory/auditoria` de pé como base do Leevre OS, antes de abrir o resto.

### Checklist

- [ ] Definir o vocabulário oficial dos estados do CRM
- [ ] Confirmar quais estágios de funil entram na Fase 1
- [ ] Listar as propriedades mínimas obrigatórias por deal
- [ ] Definir o que conta como `próxima ação` válida
- [ ] Definir o que conta como lead `sem ação`
- [ ] Criar regra de pausa com `motivo + data de retomada`
- [ ] Criar regra de perda com motivo padronizado
- [ ] Criar regra de atualização de estágio sem duplicação
- [ ] Definir formato do resumo diário de CRM
- [ ] Definir formato do resumo semanal executivo

### Memory / auditoria

- [ ] Definir quais eventos precisam ser salvos sempre
- [ ] Definir formato mínimo de decisão registrada
- [ ] Definir formato mínimo de evidência registrada
- [ ] Definir formato mínimo de handoff humano
- [ ] Definir chave de recuperação por lead/caso/sessão
- [ ] Separar memória operacional de memória de decisão
- [ ] Separar resumo curto de log bruto

### Validação

- [ ] Testar um lead novo do início ao fim
- [ ] Testar um lead quente sem próxima ação
- [ ] Testar um lead pausado com data de retomada
- [ ] Testar um caso perdido com motivo registrado
- [ ] Testar recuperação de histórico por lead
- [ ] Testar recuperação de histórico por sessão

### Critério de pronto

- CRM registra estado, próxima ação e motivo de pausa/perda sem ambiguidade
- memória salva decisão, evidência e contexto sem perder rastreabilidade
- leads quentes não ficam sem próximo passo
- um caso pode ser reconstruído depois só pela trilha registrada

### Bloqueios prováveis

- falta de definição final dos estágios
- dados antigos sem padronização
- duplicidade entre CRM e memória
- ausência de um modelo único para próxima ação

## 11. Ordem real de execução

### Prioridade 1
Fechar a base do CRM:
- [ ] padronizar estados do funil
- [ ] padronizar `próxima ação`
- [ ] padronizar `sem ação`
- [ ] padronizar `pausado` com motivo e data
- [ ] padronizar `perdido` com motivo

### Prioridade 2
Garantir memória mínima útil:
- [ ] registrar decisão
- [ ] registrar evidência
- [ ] registrar contexto
- [ ] registrar handoff humano
- [ ] definir chave de busca por lead, caso e sessão

### Prioridade 3
Validar com casos reais:
- [ ] lead novo do início ao fim
- [ ] lead quente sem próxima ação
- [ ] lead pausado
- [ ] lead perdido
- [ ] recuperação de histórico

### Primeiro hoje
Se for para atacar uma coisa só agora:
1. fechar o vocabulário único do CRM
2. definir o que conta como próxima ação válida
3. definir o que entra na memória obrigatória

### Regra de avanço
Não abrir WhatsApp SDR nem automação maior antes de:
- CRM mínimo consistente
- memória mínima consistente
- teste real passando sem ambiguidade

## 12. Plano de ataque da semana

### Hoje
Objetivo: fechar a base conceitual que destrava o resto.
- [ ] fechar vocabulário único do CRM
- [ ] fechar definição de `próxima ação`
- [ ] fechar definição de `sem ação`
- [ ] fechar definição de `pausado`
- [ ] fechar definição de `perdido`
- [ ] fechar o que entra como memória obrigatória

### Amanhã
Objetivo: transformar regra em padrão operacional.
- [ ] revisar estágios finais do CRM
- [ ] revisar propriedades mínimas por deal
- [ ] revisar formato de decisão registrada
- [ ] revisar formato de evidência registrada
- [ ] revisar formato de handoff humano

### Sexta
Objetivo: validar no mundo real.
- [ ] testar lead novo
- [ ] testar lead quente sem próxima ação
- [ ] testar lead pausado
- [ ] testar lead perdido
- [ ] testar recuperação por lead e por sessão

### Regra da semana
- Se aparecer ambiguidade no CRM, parar e corrigir antes de automatizar.
- Se aparecer duplicidade entre CRM e memória, simplificar o modelo.
- Se o teste real falhar, não abrir WhatsApp SDR ainda.

### Saída esperada na sexta
- CRM base fechado
- memória mínima fechada
- casos reais passando
- pendências restantes já separadas por bloqueio real, não por sensação
