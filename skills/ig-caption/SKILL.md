---
name: "ig-caption"
description: "Escreve e linta a legenda do Instagram — linha antes do \"... mais\", corpo, CTA e até 5 hashtags."
---

# ig-caption

Um script fica em `~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-caption/` e funciona:

```bash
cd ~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-caption/
python3 caption.py legenda.txt
python3 caption.py legenda.txt --keywords "consórcio imóvel,carta de crédito"
```

Ele imprime a legenda do jeito que o feed a imprime: os primeiros 125 caracteres em uma caixa, tudo mais atrás do tap. Leia essa caixa antes de ler qualquer outra coisa que escreveu.

## Primeiro, decida qual trabalho esta legenda tem

**Trabalho A: o vídeo já fez o hook.** Um Reel carrega o próprio hook nos primeiros 2 segundos, falado e on-screen. A legenda não é um segundo hook. Seu trabalho é o pedido, o contexto que torna o pedido compreensível, e as palavras que as pessoas buscam.

**Trabalho B: a legenda é o conteúdo.** Uma foto, uma imagem única, uma capa de carrossel que abre um loop. Aqui a linha 1 é o hook e funciona exatamente como um hook de Reel: concreto, curto, cortado em um precipício.

Pergunte qual dos dois está escrevendo. Se o usuário tem um Reel com hook forte, escreva A e explique por quê.

## A estrutura

```
Linha 1     125 caracteres de espaço visível.
            Trabalho A: o pedido, diretamente.
            Trabalho B: o hook.
            Nunca cumprimento, nunca hashtag, nunca emoji como primeiro caractere.
Corpo       parágrafos curtos, uma linha em branco entre cada. Dois a seis.
            Aqui ficam os termos de busca.
O pedido    um. Comente uma palavra-chave, salve, ou envie DM. Um.
Hashtags    até cinco, em linha própria no fim, ou nenhuma.
```

Limite é 2.200 caracteres e quase nada precisa de 2.200. Uma legenda que merece o tap e entrega 600 caracteres ganha de uma que entrega 1.800.

## Hashtags, honestamente

Hashtags não são mais uma alavanca de alcance. **O Instagram limitou hashtags a cinco por post em 18 de dezembro de 2025**, de trinta, dizendo que "usar menos (até 5) hashtags mais direcionadas" performa melhor. Adam Mosseri já havia dito em fevereiro de 2025 que hashtags não funcionam para aumentar alcance e são um rótulo, não uma alavanca de distribuição.

Então: até cinco, específicas, como rótulos de tópico. `#viral`, `#fyp`, `#explorepage` não descrevem nada. Corte-as.

## Termos de busca importam mais do que hashtags agora

A busca do Instagram lê o texto da legenda. Então a frase pela qual o usuário quer ser encontrado vai na legenda como uma frase que um humano digitaria, em uma frase que lê normalmente.

Peça dois ou três desses termos, depois passe para o linter:

```bash
python3 caption.py rascunho.txt --keywords "consórcio imóvel,carta de crédito"
```

## Regras

- **Sem link na legenda.** Legendas não são clicáveis. Uma URL no corpo é texto morto. Bio ou DM.
- **Um pedido.** Dois pedidos é o mesmo que nenhum.
- **A palavra-chave do pedido precisa ser uma palavra que as pessoas consigam digitar.** Uma palavra, sem espaços, sem emoji. `Comente CONSÓRCIO` funciona.
- **Escreva o primeiro comentário separadamente** se houver um link. Diga isso no recibo.
- **Emoji como pontuação, não decoração.** O linter sinaliza mais de 4 por 100 caracteres.

## O loop

1. Decida Trabalho A ou B e diga qual.
2. Faça o rascunho.
3. Rode `/ig-human` nele. Legendas são curtas, então slop é mais barulhento aqui.
4. Rode `caption.py` com os termos de busca do usuário. Corrija todo FAIL. Decida cada WARN em voz alta.
5. Imprima o bloco pronto para copiar, depois o recibo:

```
LEGENDA PRONTA
trabalho:   A — o Reel carrega o hook
visível:    118 de 125 caracteres usados antes do corte
pedido:     um, comente CONSÓRCIO
hashtags:   3
busca:      "consórcio imóvel" na linha 3, "carta de crédito" na linha 5
linter:     PRONTO
```

Nada é postado. O usuário cola.
