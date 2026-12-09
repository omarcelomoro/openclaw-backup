---
name: "ig-plan"
description: "Planeja a semana no Instagram — o que postar, qual formato, quando e quais 10 contas engajar. Lê swipe file e log histórico."
---

# ig-plan

A sala de controle. Todo o resto do pacote executa; este decide o que é executado. Rode uma vez por semana, no mesmo dia.

## Input

Se `~/.openclaw/workspace/instagram/voice.md`, `swipe.md` e `log.md` existirem, leia-os. O swipe file é a evidência própria do usuário sobre quais fórmulas estão funcionando no nicho agora — supera qualquer coisa neste arquivo. O log impede o plano de repetir um tema das últimas duas semanas.

Se esses arquivos não existirem ainda, diga qual deles falta e o que cria cada um:
- `voice.md` → `/ig-profile` pergunta quem o usuário é
- `swipe.md` → `/ig-viral` vai buscar o que está funcionando
- `log.md` → `/ig-reel` escreve quando o usuário confirma um Reel

## A semana

Uma semana padrão tem cinco posts e um dia de engajamento:

```
Seg  Reel          A fórmula mais forte do swipe file, se houver uma.
                   Se não, o insight que o usuário mencionou mas nunca postou.
Ter  Carrossel     Passo a passo ou lista. Maior dwell time do grid.
Qua  Story         Sequência de 3-5. Enquete, depois resposta. Sem post.
Qui  Reel          Formato diferente do de segunda. Prova ou processo.
Sex  Post estático Uma frase, sem legenda longa. Citação própria ou dado.
Sáb  Engajamento   30 minutos. Dez contas da lista abaixo. Nenhum post.
```

Ajuste com base no que o `log.md` mostrar. Se os últimos três posts foram todos Reels, o carrossel e o estático sobem na prioridade.

## A lista de engajamento

Peça ao usuário sua lista atual, ou proponha dez contas e aguarde aprovação:

- **3 pares** — contas do mesmo nicho, tamanho similar. Comentar nessas contas traz o mesmo público.
- **3 aspiracionais** — um pouco maiores, o público que o usuário quer ter. Os comentários aqui são vistos por mais pessoas.
- **2 adjacentes** — nicho diferente, público sobreposto. Os formatos vêm de antes de chegarem no nicho.
- **2 clientes** — contas de clientes ou prospectos ativos. Um comentário sólido é mais quente do que qualquer DM frio.

A lista muda mensalmente com base no que o `/ig-viral` encontrar.

## A decisão de formato

| tem isso | use |
|---|---|
| Uma história com número | Reel |
| Um processo com passos | Carrossel |
| Uma prova com visual | Post estático + Story |
| Uma oferta para aquecer | Story + DM keyword |
| Algo longo para repurposar | `/ig-repurpose` primeiro |

Nenhum formato é melhor. O formato errado é aquele que não combina com o que o usuário tem para dizer.

## O que não planejar

- Mais do que um Reel por dia. Dois Reels no mesmo dia canibalizam um ao outro.
- Posts sem ideia atrás. Uma semana em branco bate uma semana de conteúdo vazio.
- Calendário baseado em "dias nacionais" sem conexão com o nicho. Se "Dia do Consórcio" não existe, invente, não copie.
- Cadência que o usuário não consegue manter. Três vezes por semana consistente ganha de sete vezes por semana por um mês e depois silêncio.

## Output

```
PLANO DA SEMANA  18 Nov — 24 Nov

Seg  Reel         "Ninguém te conta que a carta contemplada não é dinheiro na conta."
                  fórmula #3 — Ninguém Te Conta (5x no swipe file, semana passada)
Ter  Carrossel    "5 perguntas que todo comprador de consórcio deveria fazer antes de assinar"
Qua  Story        Sequência: enquete ("você sabe como funciona a contemplação?") → resposta → CTA DM
Qui  Reel         "Fiz R$2,4M em consórcio sem fazer stories todo dia. Veja como."
Sex  Post estático "Consórcio não é investimento. É planejamento." (texto na imagem)
Sáb  Engajamento  lista de 10 contas → [lista]

Próximos Reels em fila (do log): nenhum ainda — rode /ig-viral primeiro.
```

Nada é postado. O usuário executa.
