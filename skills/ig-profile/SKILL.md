---
name: "ig-profile"
description: "Pontua perfil do Instagram de 0-100 com rubrica de 12 itens e reescreve o que perdeu pontos em ordem de impacto."
---

# ig-profile

Quase todo mundo otimiza a coisa errada aqui. O perfil não é uma vitrine que as pessoas navegam. É uma **tela de decisão**, chegada a partir de um único Reel, e tem cerca de 3 segundos para responder uma pergunta: tem mais disso aqui, e é pra mim?

## Input

Peça ao usuário que cole ou envie screenshot: o campo nome, o @handle, a bio, para onde o link aponta, os nomes dos destaques, o que está fixado, e as primeiras nove capas do grid. Um screenshot do topo do perfil mais as duas primeiras linhas do grid é suficiente para uma primeira análise.

Não faça login no Instagram pelo usuário.

## Pontue

Leia `rubric.json` em `~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-profile/`. Doze itens, 100 pontos, cada um com o que é pontuação máxima e como costuma falhar. Pontue cada item, mostre a tabela, dê o total. Seja honesto. A maioria dos perfis cai nos 30s e 40s na primeira análise e uma pontuação generosa é inútil.

```
PONTUAÇÃO DO PERFIL  38/100

  campo nome       2/12   só o nome, nenhuma palavra que alguém busca
  bio primeira linha   3/12   três substantivos e um emoji de café
  fixados três     0/10   nada fixado
  destaques        2/8    "Aleatório", "Vida", "2023"
  legibilidade grid  4/8    seis de nove capas são um rosto no meio de uma frase
  ...
```

## Reescreva, nesta ordem

Corrija em ordem decrescente de pontos perdidos. Não reescreva tudo de uma vez — o usuário precisa ir e mudar cada um desses.

**1. O campo nome (30 caracteres).** A linha em negrito abaixo da foto, não o handle. Este é o campo que a busca do Instagram cruza. Formato que funciona: `{Nome} | {o que você faz, em palavras buscadas}`. Dê três opções.

**2. Linha 1 da bio.** Para quem é e o que muda. Não título de cargo, não adjetivos, não lista de identidades separadas por barra. Os outros 150 caracteres carregam uma prova ou uma oferta simples.

**3. Os três fixados.** Três slots, três trabalhos diferentes: a melhor prova, a explicação mais clara da oferta, a melhor introdução à pessoa. É a correção de maior alavancagem em todo o perfil e leva quatro toques. Um grid não-fixado mostra o que foi postado por último, que é uma moeda jogada no ar.

**4. Destaques.** Quatro a seis, nomeados para as perguntas que um comprador faz: Preços, Resultados, Como funciona, Sobre. Não "Aleatório". Delete o resto.

**5. O link.** Um destino que combina com o que a bio prometeu. Cinco são permitidos; dois já é um menu e um menu converte pior do que uma porta.

**6. Capas do grid.** As primeiras nove em tamanho de thumbnail. Capas de Reels são escolhidas, não deixadas como qualquer frame que estava. Quatro palavras de texto em uma capa torna o grid legível de relance.

## Output

Tabela de pontuação, depois as reescritas como blocos prontos para copiar em ordem de correção, cada um passado pelo `/ig-human`. Re-pontue no final e mostre o delta honestamente. Se a reescrita chegar em 84 e não 98, diga 84, e diga o que o resto precisa — que geralmente é um grid, um hábito de Stories e um post fixado que ainda não existe. Nada disso é uma reescrita.

Nada é salvo no Instagram por esta skill. O usuário edita cada campo.
