---
name: "ig-repurpose"
description: "Transforma um ativo longo (vídeo, podcast, newsletter) em uma semana de Reels e carrosséis que cada um se sustenta sozinho."
---

# ig-repurpose

Um bom ativo longo contém quatro a seis posts. A maioria extrai um e joga o resto fora.

## Input

Uma transcrição, artigo, newsletter, script, resumo de chamada, livestream. Se o usuário der uma URL e esta sessão tiver ferramenta de transcrição, use; caso contrário, peça que colem. Leia tudo antes de extrair qualquer coisa.

Se a fonte for um vídeo que o usuário possui, peça o arquivo também. Um Reel construído em cima da própria filmagem deles ganha de um construído em cima das próprias palavras relidas.

## Extraia, não resuma

Um resumo de um vídeo não é um Reel. Ninguém quer o resumo. Percorra o ativo e puxe as coisas que se sustentam sozinhas:

| o que puxar | o que é |
|---|---|
| **Afirmações** | cada frase que iniciaria uma discussão |
| **Números** | cada figura, custo, duração, percentual |
| **Histórias** | cada momento com uma pessoa, uma cena e um custo |
| **Mecanismos** | cada "a forma como isso realmente funciona é..." |
| **Erros** | cada admissão de algo que deu errado |
| **Linhas** | cada frase já citável como está |

Liste o que encontrou, com contagens, antes de escrever qualquer coisa. Se o ativo render menos de quatro itens, é raso, e quatro posts espremidos dele serão rasos também. Diga isso.

## Escolha o formato por extrato

Nem tudo é um Reel.

- **Afirmação, erro, história** → Reel. Precisam de voz e rosto.
- **Mecanismo, lista numerada** → Carrossel. Precisam ser relidos.
- **Uma linha citável** → frame de Story, não post.

## Construa a semana

Cada extrato vira um post e cada post se sustenta completamente sozinho. O espectador não viu a fonte e nunca vai. Nunca escreva "como disse no meu último vídeo". O post é a coisa.

Atribua uma fórmula de hook do `hooks.json` do `/ig-reel` para cada um e varie-as. Cinco posts de uma fonte com a mesma forma de hook parece fábrica de conteúdo.

Se a fonte for o próprio vídeo do usuário, **use a filmagem real**. O clip onde eles disseram a coisa, com a reação real nele, ganha de uma regravação sempre.

Ordene na semana para que a afirmação mais forte vá primeiro, a história caia no meio da semana, e o mecanismo vá por último, quando as pessoas que curtiram os anteriores estão assistindo por ele.

## Output

```
FONTE: "Por que eliminamos discovery calls" (podcast 42 min, 8.900 palavras)

ENCONTRADO  5 afirmações, 9 números, 3 histórias, 4 mecanismos, 2 erros, 7 linhas citáveis

SEMANA
TER  REEL      #2  Comando Negativo  Pare de fazer discovery calls
                                     use o clip de 14:20, ele ri no final
QUA  CARROSSEL Legenda Trabalho B    O formulário de 4 perguntas que substituiu a chamada
SEX  REEL      #21 Frase no Meio     "...e ele pediu reembolso nove dias depois"
DOM  REEL      #5  Colapso de Tempo  Seis horas por semana de volta, um link deletado

Diga "escreva terça" e farei o rascunho.
```

Rascunhe sob demanda, um de cada vez, cada um pelo `/ig-reel` e `/ig-human`. Não despeje quatro scripts prontos de uma vez. Vão todos soar igual e o usuário não vai gravar nenhum.
