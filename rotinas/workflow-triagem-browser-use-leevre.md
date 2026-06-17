# Browser Use — triagem Gmail/HubSpot da Leevre

## Objetivo
Classificar entrada comercial com navegador real, sem perder contexto e sem disparo automático.

---

## Quando usar
- triagem de Gmail
- leitura de inbox com muito ruído
- checagem de HubSpot por interface
- validação visual de um fluxo que a API ainda não cobre bem

---

## Regra de segurança
- leitura primeiro
- rascunho depois
- envio só com aprovação explícita
- nada de resposta automática por padrão

---

## Onde roda aqui
- runtime local: `/root/.openclaw/workspace/repos/external/browser-use`
- binário: `/root/.openclaw/workspace/repos/external/browser-use/.venv/bin/browser-use`
- atalho: `/root/.openclaw/workspace/scripts/browser-use-leevre.sh`

---

## Pré-requisitos
- sessão do navegador autenticada
- acesso válido ao Gmail de `atendimento@leevrecorretora.com.br`
- acesso válido ao HubSpot
- canal WhatsApp só entra se a instância estiver online

---

## Fluxo recomendado

### 1. Abrir e medir
```bash
/root/.openclaw/workspace/scripts/browser-use-leevre.sh doctor
/root/.openclaw/workspace/scripts/browser-use-leevre.sh state
```

### 2. Gmail
Classificar em:
- urgente hoje
- follow-up crítico
- financeiro/operacional
- ruído / marketing

O que procurar:
- casos de seguradora com prazo ou risco
- pedidos que dependem de resposta do Marcelo
- mensagens que precisam virar tarefa
- itens que entram em pendência viva

### 3. HubSpot
Checar:
- deals sem próxima ação
- follow-ups vencidos
- pausados sem data de retomada
- ativos antigos que precisam revisão manual

### 4. Consolidar saída
Formato de saída:
- urgente hoje
- aguardando Marcelo
- aguardando terceiros/sistema
- follow-up vencido
- próximo passo

---

## Regras operacionais
- não enviar e-mail sem aprovação
- não editar CRM sem entender o efeito
- não confundir inbox limpo com funil saudável
- se o canal estiver fora, registrar como bloqueio

---

## Uso prático na Leevre
1. abrir Gmail de atendimento
2. separar o que é ruído do que vira ação
3. abrir HubSpot e localizar a fila sem próxima ação
4. cruzar o que apareceu no inbox com o que está parado no CRM
5. devolver um digest curto, não um relatório grande

