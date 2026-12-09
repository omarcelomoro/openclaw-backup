# WhatsApp SDR Livia — Relatório Completo

**Data:** 2026-07-25
**Escopo:** evolução, webhook, `mission-control`, testes reais no WhatsApp e diagnóstico de falhas
**Status atual:** funcionando no papel, mas ainda com baixa confiabilidade de entrega do inbound em alguns momentos do teste

## 1. Objetivo

Transformar o WhatsApp da Leevre em um fluxo SDR automatizado, com:

- recepção de mensagens reais
- qualificação do lead
- resposta humanizada pela Livia
- dedupe de mensagens repetidas
- roteamento correto da Evolution API para o `mission-control`
- registro persistente em banco local

## 2. O que foi construído

### 2.1 Webhook principal da Livia

Foi implementado e validado o endpoint:

- `POST /api/webhooks/livia`

Funções do webhook:

- recebe inbound da Evolution
- interpreta mensagens do WhatsApp
- executa lógica de SDR
- usa Anthropic quando o provider real está ativo
- registra conversa e mensagens no banco
- trata opt-out e pausa
- ignora repetição/duplicidade

### 2.2 Dedupe explícito

O cenário de duplicidade foi ajustado para retornar explicitamente:

- `{"action":"duplicate","deduped":true}`

Isso substituiu o retorno fraco que antes vinha só como `queued:true`.

### 2.3 Regras de opt-out e pós-opt-out

Foram validadas as regras para:

- respeitar opt-out do usuário
- ignorar mensagens após opt-out
- não reativar conversa por engano

### 2.4 Integração com Anthropic

O `mission-control` foi configurado para usar provider real da Anthropic com:

- `ANTHROPIC_MODEL=claude-haiku-4-5-20251001`
- `ANTHROPIC_API_KEY` carregada no runtime do processo

Depois de uma recarga real de crédito na conta, a chamada passou de fato no cenário 1.

## 3. Linha do tempo resumida

### 3.1 Fase de credenciais

- Confirmado que a chave em runtime no `mission-control` batia com a chave ativa da conta
- Confirmado que a conta Anthropic tinha saldo
- Eliminado o diagnóstico errado de “chave velha” como causa principal

### 3.2 Fase de runtime

- `mission-control` foi derrubado com `delete` e subido do zero
- Variáveis de ambiente foram recarregadas
- Runtime confirmado com a chave correta e o modelo correto

### 3.3 Fase de teste real

- Cenário 1 passou com provider real
- Cenário 2 foi melhorado para devolver duplicidade explícita
- Cenários 3 e 4 passaram com comportamento de opt-out correto

### 3.4 Fase de roteamento Evolution

- Descoberto que a Evolution estava apontando para a porta errada do webhook
- O `mission-control` estava respondendo em `3000`, não em `3001`
- Webhook da instância `livia-sdr` corrigido para:
  - `http://172.17.0.1:3000/api/webhooks/livia`

### 3.5 Fase de estado da instância

- Instância `livia-sdr` confirmada como `open`
- QR code não estava pendente
- Eventos `MESSAGES_UPSERT` e `CONNECTION_UPDATE` estavam habilitados

## 4. O que foi testado

### 4.1 Cenário 1: debounce

Resultado final:

- **PASS**

O fluxo real respondeu com a Livia no banco, sem cair no fallback local.

### 4.2 Cenário 2: duplicidade

Resultado final:

- **PASS**

Agora retorna duplicidade explícita:

- `{"action":"duplicate","deduped":true}`

### 4.3 Cenário 3: opt-out

Resultado final:

- **PASS**

O opt-out foi respeitado.

### 4.4 Cenário 4: pós-opt-out

Resultado final:

- **PASS**

Depois do opt-out, o sistema não respondeu indevidamente.

### 4.5 Teste real de WhatsApp

Foi observado no WhatsApp real:

- uma resposta humanizada correta
- identidade certa
- sem formulário
- fluxo coerente com SDR

Mas também houve momentos em que o inbound não chegou à pipeline dessa máquina.

## 5. Falhas encontradas

### 5.1 Porta errada no roteamento da Evolution

Problema principal descoberto:

- a Evolution estava com webhook apontando para `3001`
- o `mission-control` expunha o endpoint em `3000`

Efeito:

- o WhatsApp enviava mensagem
- a Evolution estava ativa
- mas o callback não chegava no `mission-control`

Correção aplicada:

- webhook da instância `livia-sdr` atualizado para `http://172.17.0.1:3000/api/webhooks/livia`

### 5.2 Inbound sem chegada na pipeline

Mesmo com a instância aberta e o webhook configurado, em algumas tentativas:

- não apareceu inbound novo nos logs do `mission-control`
- o banco permaneceu sem novas mensagens para o número

Isso sugere:

- callback ainda não disparado naquele instante
- ou inbound entrando por outro fluxo/instância
- ou atraso externo antes do webhook

### 5.3 Erro antigo de crédito Anthropic

Antes da recarga real de crédito, a Anthropic devolvia:

- `credit balance is too low`

Efeito:

- fallback local era acionado
- o cenário 1 falhava

Depois da recarga real, esse problema deixou de bloquear o teste.

### 5.4 Diferença entre `open` e “chegou mensagem”

Foi confirmado que:

- `livia-sdr` estava `open`
- QR não pendente
- webhook ativo

Mas isso não garante que o inbound real chegou naquele momento.

Ou seja:

- conexão aberta não é igual a mensagem entregue

## 6. Estado atual confirmado

- Instância `livia-sdr`: `open`
- QR code: não pendente
- Webhook da instância: ativo
- URL do webhook: `http://172.17.0.1:3000/api/webhooks/livia`
- Eventos habilitados: `MESSAGES_UPSERT` e `CONNECTION_UPDATE`
- `mission-control`: online via PM2
- Porta do `mission-control`: `3000`
- Nenhum listener útil em `3001`

## 7. Arquitetura validada

Fluxo real confirmado:

1. WhatsApp recebe a mensagem
2. Evolution processa o evento
3. Evolution faz callback para o `mission-control`
4. `mission-control` trata a mensagem
5. Livia responde ou cai em fallback
6. Banco local registra conversa e mensagens

Ponto sensível:

- o callback depende de URL e porta corretos
- se a Evolution apontar para a porta errada, o fluxo morre antes do webhook

## 8. Evidências mais importantes

- `mission-control` rodando em `3000`
- Evolution com webhook configurado e validado via `webhook/find`
- instância `livia-sdr` aberta via `connectionState`
- `fetchInstances` mostrando `status: open`
- QR não pendente
- cenário 2 devolvendo duplicidade explícita

## 9. Conclusão prática

O agente SDR foi construído e validado em várias camadas:

- lógica do webhook
- provider real da Anthropic
- dedupe
- opt-out
- estado da instância Evolution
- roteamento correto do webhook

O maior problema encontrado foi de infraestrutura e roteamento, não de lógica do agente.

Hoje, o cenário dominante é:

- Livia está pronta
- a instância está aberta
- o webhook está certo
- mas a entrega de inbound ainda precisa ser observada no próximo `Oi` real para fechar a confiança operacional

## 10. Próximo passo recomendado

Fazer um novo teste com um único `Oi` real e observar:

- chegada do inbound no `mission-control`
- criação de conversa no banco
- tempo de resposta
- eventual fallback

Se esse teste passar, o fluxo fica operacionalmente validado.
