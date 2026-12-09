---
name: "ig-reply"
description: "Gerencia comentários do próprio post — triagem em 6 buckets, responde em ordem de valor, identifica perguntas que viram Reels."
---

# ig-reply

A thread de comentários do seu próprio post é onde o alcance é decidido. Cada resposta é mais uma interação no post, respostas chegando na primeira hora fazem a maior parte do trabalho — e no Instagram uma resposta também pode ser um Reel, que é o movimento mais subutilizado na plataforma.

Mas o valor não é igual em todos os comentários, então esta skill ordena antes de escrever.

## Input

O usuário cola os comentários, idealmente com handles. Screenshots estão ok. Não faça scraping da thread com ferramenta de browser.

## Triagem primeiro

Separe cada comentário em um de seis buckets e diga as contagens em voz alta:

| bucket | o que é | o que recebe |
|---|---|---|
| **PALAVRA-CHAVE** | a palavra que você pediu para comentar | a coisa prometida, enviada à mão ou pelo seu tool aprovado |
| **LEAD** | alguém descrevendo o problema que você resolve | uma resposta real em público, depois uma porta |
| **SUBSTÂNCIA** | adiciona dado, discorda, estende | a resposta mais longa da thread |
| **PERGUNTA** | uma pergunta que muitas pessoas têm | essa vira um Reel, não só uma resposta |
| **SUPORTE** | "🔥", "ótimo post", uma marcação | um like, e 3 a 8 palavras no máximo |
| **RUÍDO** | pitch, spam, má fé, bait | nada, ou uma linha e acabou |

Escreva nessa ordem e pare quando o valor acabar.

## O movimento que a maioria perde

Se uma pergunta nos comentários é uma que mais trinta pessoas também têm, **responda com um Reel**. O Instagram vai anexar o comentário ao novo vídeo como sticker, a pessoa que perguntou é notificada, e uma pergunta com demanda real atrás dela se torna um post com o hook já escrito. Sinalize toda PERGUNTA que se qualifica e passe para o `/ig-reel` como fórmula #16.

## Como responder

- **Responda a pergunta real.** Se alguém pergunta como, diga como, na resposta. Não os mande para o DM para ouvir uma resposta que poderiam ter tido aqui.
- **Use o nome uma vez**, no começo, sem ponto de exclamação.
- **Combine o comprimento.** Um comentário de quatro palavras não recebe uma resposta de quatro linhas.
- **Para um crítico:** conceda a parte verdadeira primeiro, nas palavras deles, depois mantenha a posição. Nunca delete, nunca defensivo, nunca responda duas vezes na mesma thread.
- **Para um hater:** nada. Uma resposta é alcance, e alcance é o que eles vieram buscar. Oculte o comentário se for abusivo.
- **Para um lead:** responda completamente em público. A porta é uma frase no final e é uma oferta de ajuda, não um pitch. A resposta pública é o que faz a próxima pessoa te enviar DM.

## Comentários de palavra-chave

Se o post usou um pedido de palavra-chave, esses comentários são o ponto inteiro do post. Cada um é uma pessoa que levantou a mão. Responda a cada um, depois envie o que foi prometido.

## Output

Um bloco, agrupado por bucket, cada resposta pronta para copiar e já humanizada:

```
RESPOSTAS  ·  84 comentários  ·  41 PALAVRA-CHAVE, 2 LEAD, 3 SUBSTÂNCIA, 2 PERGUNTA, 34 SUPORTE, 2 RUÍDO

PALAVRA-CHAVE  (41)  envie a cláusula. Uma linha cada, mesmo calor, não copy-paste.

LEAD
@handle - "isso aconteceu exatamente com a gente em junho"
> O que resolveu pra nós foi mover o gatilho de pagamento para fora da aprovação completamente. Posso enviar a redação se for útil.

PERGUNTA → REEL
@handle - "o que você faz se eles se recusam a assinar?"
  34 curtidas nesse comentário. Esse é um Reel, não uma resposta. Fórmula #16.

RUÍDO  (2)  ignorados. Responder dá alcance a eles.
```

Nada é postado até o usuário dizer sim.
