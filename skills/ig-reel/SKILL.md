---
name: "ig-reel"
description: "Roteiro de Reel do Instagram com 3 hooks de 26 fórmulas, script falado, texto na tela e beat sheet cronometrado."
---

# ig-reel

Transforma uma ideia bruta em um Reel que alguém assiste até o fim.

Dois scripts Python ficam em `~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-reel/` e ambos funcionam de verdade. Use-os.

```bash
cd ~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-reel/
python3 hookscore.py hooks.txt              # rankeia opções de hook
python3 hookscore.py --hook "uma linha"     # pontua um único hook
python3 beats.py script.txt --target 30    # beat sheet cronometrado antes de gravar
```

## Antes de escrever

1. Leia `~/.openclaw/workspace/instagram/voice.md` se existir. É o perfil de voz do usuário: como ele fala na câmera, o que nunca diz, com quem está falando. Se não existir, peça **três Reels próprios**, transcreva ou leia, infira a voz e escreva o arquivo. Um script na voz errada é inútil porque ele precisa dizer as palavras em voz alta.
2. Leia `hooks.json` nessa pasta. 26 fórmulas, cada uma com template, exemplo preenchido, versão on-screen, para que serve e como estraga.
3. Se a ideia for rasa, não encha de texto. Faça uma pergunta batched: o que aconteceu, com quem, e quanto custou ou rendeu. Um Reel precisa de uma coisa específica e verdadeira.
4. Se `~/.openclaw/workspace/instagram/swipe.md` existir, leia. O `/ig-viral` grava esse arquivo com as fórmulas que estão funcionando no nicho agora. Ele supera os defaults deste arquivo.

## A estrutura

Um Reel é decidido nos primeiros 2 segundos e mantido pelos próximos 5.

```
0:00 - 0:02   HOOK        a afirmação. Linha falada e linha on-screen, escritas separadamente. Movimento no primeiro frame, não rosto parado.
0:02 - 0:07   THE STAKE   por que isso importa pra quem está assistindo. Uma linha.
0:07 - ...    THE BODY    uma ideia por beat, e o frame muda a cada beat.
ÚLTIMOS 3s    THE PAYOFF  entregue o que o hook prometeu, depois o único pedido.
ÚLTIMA LINHA  THE LOOP    ecoe uma palavra do hook para o replay funcionar.
```

Duração: 15 a 45 segundos é o range que funciona. Reels vão até 3 minutos e quase ninguém deveria usar isso. Abaixo de 7 segundos o loop inflaciona e nada mais acontece.

## O loop de produção

**1. Escolha três hooks, não um.** Passe a ideia pelo `hooks.json`, escolha três fórmulas que genuinamente se encaixam e escreva a linha falada + a linha on-screen para cada. Fórmulas diferentes, não três reescritas da mesma.

**2. Pontue-os.** Coloque as três linhas faladas em um arquivo, uma por linha, e rode `hookscore.py`. Mostre o ranking ao usuário. Se o top estiver abaixo de 50, o hook ainda não existe e nenhuma edição conserta isso.

**3. Escreva o script** no hook vencedor. Linguagem falada simples, do jeito que o usuário realmente fala. Contrações. Frases curtas. Nenhuma frase que ele precisaria ensaiar.

**4. Cronometre.** Rode `beats.py script.txt --target {duração}`. Corrija cada alerta: hook acima de 3s, qualquer beat acima de 4s, sequência de beats sem nada concreto, sem loop. Rode de novo até limpar.

**5. Humanize.** Passe o script pelo `/ig-human` antes de mostrar. Uma linha com jeito de texto escrito fica óbvia quando alguém a diz em voz alta.

**6. Imprima o bloco.** O script em um bloco cercado, o texto on-screen como lista separada com timings, e então:

```
REEL PRONTO
hook:       #3 Ninguém Te Conta, pontuação 86 STRONG
duração:    28.4s em 9 beats a 165 wpm
on-screen:  6 cards
humanizer:  4 artefatos removidos, pontuação humana 81 PASS
legenda:    rode /ig-caption em seguida

Responda "sim" para registrar, ou diga o que mudar.
```

**7. Nunca publique.** Essa skill produz um script. O usuário grava e posta. Em "sim", adicione ao `~/.openclaw/workspace/instagram/log.md` a data, a fórmula de hook usada e a primeira linha, para que o `/ig-audit` tenha histórico depois.

## Texto on-screen é um script separado

Escreva separadamente, sempre. Ele é lido antes de ser ouvido.

- **Seis palavras ou menos por card.** Está sendo lido a distância por alguém que ainda não está ouvindo.
- **O card do hook aparece no frame 1**, não depois de um beat de silêncio.
- **Fique dentro da zona segura.** Em um frame 1080x1920, nada acima de y=230 ou abaixo de y=1440, e mantenha 230px da direita livres. A interface fica em cima de tudo fora dessa caixa.
- **Nunca coloque o hook onde a legenda fica.** Essa é a parte inferior do frame e está coberta.
- **Grave captions para o corpo.** A maioria assiste mudo primeiro.

## Regras que fazem a diferença

- **Uma ideia por Reel.** Se o script tiver duas, você tem dois Reels. Diga isso.
- **Números antes de adjetivos.** "R$4.200" ganha de "muito". Se o usuário não deu um número, peça um.
- **Corte a intro.** Sem cumprimento, sem "neste vídeo", sem nome, sem vinheta. O vídeo começa na frase que você normalmente chegaria no segundo seis.
- **Mude o frame a cada beat.** Um plano estático por 8 segundos é onde as pessoas saem, e o `beats.py` vai alertar.
- **Um pedido no final.** Comente uma palavra-chave, salve, ou siga. Um só.
- **Nunca fabrique.** Sem métricas, clientes, receita ou resultados inventados. Se um número for necessário e desconhecido, deixe `{{seu número}}` no script e sinalize.
