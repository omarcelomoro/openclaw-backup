---
name: conteudo-comercial-leevre
description: Skill-mãe de conteúdo comercial da Leevre. Use quando Marcelo pedir criação, revisão ou estruturação de conteúdo com intenção comercial, conectando posicionamento, voz da marca e copy para Instagram, LinkedIn, WhatsApp, roteiros, páginas, anúncios, ofertas, campanhas e mensagens comerciais em consórcio, seguros e alavancagem patrimonial.
metadata:
  author: livri
  version: 1.0.0
  domain: leevre
  owner: main
---

# Conteúdo Comercial Leevre

## Objetivo
Unificar estratégia, voz e copy para produzir conteúdo comercial que gere clareza, confiança e avanço de decisão.

Esta skill é a camada orquestradora. Ela decide quando usar a lógica de posicionamento, quando puxar a voz da marca e quando descer para copy final.

## Contexto canônico
Usar `CONTEXT.md` para manter a linguagem da Leevre consistente entre estratégia, copy e operação. Termos importantes: `conteúdo comercial`, `hook`, `CTA`, `oferta`, `objetivo do cliente`, `carta pretendida`, `parcela desejada`, `renovação`, `sinistro`, `próxima ação` e `Mission Control`.

## Use quando
- precisar criar conteúdo com intenção comercial
- precisar revisar conteúdo para ficar mais alinhado à Leevre
- precisar transformar ideia solta em mensagem vendável
- precisar conectar estratégia, linguagem e conversão
- precisar produzir conteúdo por canal sem perder consistência

## Skills-filhas
Esta skill deve trabalhar em conjunto com:
- `estrategia-posicionamento-leevre`
- `voz-da-marca-leevre`
- `copy-comercial-leevre`

## Lógica de uso

### 1. Descobrir o nível do pedido
Classificar rapidamente o pedido em um destes níveis:

#### Nível 1: Estratégia
Quando o problema é:
- ICP confuso
- oferta mal posicionada
- promessa fraca
- falta de diferenciação
- conteúdo sem direção

Nesse caso, puxar primeiro `estrategia-posicionamento-leevre`.

#### Nível 2: Voz
Quando o problema é:
- texto parece genérico
- tom está desalinhado
- linguagem está artificial
- falta consistência entre canais

Nesse caso, puxar `voz-da-marca-leevre`.

#### Nível 3: Copy
Quando o problema já está claro e falta transformar em peça comercial.
Exemplos:
- headline
- CTA
- anúncio
- legenda
- mensagem de follow-up
- página
- roteiro curto

Nesse caso, puxar `copy-comercial-leevre`.

## Fluxo ideal

### Etapa 1. Enquadramento
Definir:
- qual peça está sendo criada
- qual oferta ou ação está por trás
- para qual perfil de cliente
- em qual canal
- qual próximo passo essa peça deve gerar

### Etapa 2. Validar base estratégica
Checar rapidamente:
- ICP está claro?
- dor principal está clara?
- proposta de valor está nítida?
- diferenciação está forte o bastante?

Se não estiver, corrigir antes da copy.

### Etapa 3. Ajustar a voz
Garantir que o texto soe Leevre:
- claro
- firme
- humano
- consultivo
- sem hype
- sem clichê

### Etapa 4. Descer para peça final
Produzir a peça com objetivo comercial explícito.

## Regras centrais
- conteúdo não pode existir solto da oferta
- copy não deve nascer antes da clareza estratégica
- voz não é enfeite, é critério de confiança
- conteúdo da Leevre deve educar e vender ao mesmo tempo
- toda peça precisa apontar para um próximo passo real

## Perguntas mínimas antes de escrever
Se o pedido vier incompleto, responder assumindo hipóteses razoáveis, mas checar mentalmente:
- o que exatamente precisa ser vendido ou avançado?
- quem é o público principal?
- qual dor ou desejo está em jogo?
- qual objeção pesa mais?
- que ação a pessoa deve tomar depois?

## Tipos de saída

### 1. Estrutura antes da execução
Quando o pedido estiver nebuloso, entregar:
- diagnóstico
- ângulo recomendado
- mensagem central
- canal ideal
- peça sugerida

### 2. Conteúdo pronto
Quando o contexto estiver suficiente, entregar:
- versão principal
- 2 ou 3 variações se útil
- CTA adequado

### 3. Revisão e lapidação
Quando o usuário trouxer um texto pronto, entregar:
- o que está fraco
- o que está fora da voz
- versão ajustada
- observação de conversão

## Regras por canal

### Instagram
- hook forte
- clareza rápida
- autoridade leve
- CTA simples

### LinkedIn
- mais raciocínio
- mais contexto
- menos apelo publicitário
- mais leitura estratégica

### WhatsApp
- curto
- humano
- direto
- sem automação aparente

### Página
- promessa clara
- desenvolvimento simples
- objeções tratadas
- CTA visível

### Roteiro curto
- abrir com contraste, erro ou dor
- desenvolver com clareza
- fechar com direção prática

## Sinais de alerta
Parar e corrigir se o conteúdo estiver:
- bonito, mas vazio
- chamativo, mas pouco confiável
- persuasivo, mas genérico
- técnico demais para o canal
- desalinhado da jornada do cliente

## Formato preferido de resposta
1. leitura rápida do objetivo
2. diagnóstico do nível do problema
3. peça ou estrutura recomendada
4. versão final
5. próximos passos se úteis
