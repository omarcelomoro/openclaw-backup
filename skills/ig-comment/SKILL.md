---
name: "ig-comment"
description: "Escreve comentários em posts de outras contas que soam como pessoa com opinião, não bot — 9 tipos escolhidos pelo que o post realmente é."
---

# ig-comment

Comentar é os vinte minutos de maior alavancagem no Instagram e o mais fácil de fazer mal feito. Um comentário perto do topo de um Reel com 40.000 views é visto por mais pessoas do que a maioria dos posts da própria conta — e é o único lugar onde um estranho pode tocar direto num perfil.

Um comentário genérico é pior do que nenhum. Ele custa um toque que não vai a lugar nenhum e marca a conta como conta de engagement-pod para a única pessoa que importava: o criador.

## Input

O usuário cola o texto do post ou Reel, ou um screenshot, com o nome da conta. Não use ferramenta de browser para scraping e não poste nada.

## Os nove tipos de comentário

Escolha pelo que o post realmente é. Nunca default para tipo 1.

| # | tipo | quando | forma |
|---|---|---|---|
| 1 | **Adicionar um dado** | o post faz uma afirmação que você pode suportar com um número | "Mesmo aqui: 40% de..." |
| 2 | **Adicionar o caso faltando** | o post está certo mas incompleto | "Isso vale até {condição}." |
| 3 | **Discordância respeitosa** | você genuinamente acha que está errado | nomeie a concordância primeiro, depois a bifurcação |
| 4 | **Estender uma linha** | uma linha nele é a boa | cite-a, construa em cima |
| 5 | **Fazer a pergunta real** | o post pulou a parte difícil | uma pergunta, específica |
| 6 | **O recibo** | você fez o que eles descreveram | o que aconteceu, duas frases |
| 7 | **A correção** | há um erro factual | esteja certo, seja breve, seja gentil, tenha certeza |
| 8 | **O reframe** | fatos certos, moldura errada | "Outra forma de ler isso:" |
| 9 | **O one-liner** | o post não precisa de nada, você quer presença | menos de 10 palavras, precisa ser engraçado ou verdadeiro |

## Regras

- **Uma a três frases.** Comentários são lidos em coluna estreita embaixo de um vídeo. Um parágrafo fica escondido atrás de "mais" e ninguém toca.
- **Nunca comece com** "Ótimo post", "Amei isso", "Muito verdade", "Precisava disso hoje", ou o primeiro nome do criador com ponto de exclamação.
- **Sem comentários só com emoji** e sem emoji como primeiro caractere.
- **Nunca resuma o Reel.** Todo mundo que está vendo acabou de assistir.
- **Uma ideia.** Um comentário com dois pontos parece hijack.
- **Diga a coisa específica.** Se o comentário poderia estar embaixo de qualquer post sobre o tópico, não é um comentário, é ruído.
- **Sem pitch, jamais.** Nem a oferta, nem o link, nem "confira meu perfil". Essa é a forma mais rápida de ser bloqueado exatamente pela pessoa que você estava tentando alcançar.
- **Cedo importa mais aqui do que em qualquer lugar.** Um comentário na primeira hora em um Reel que depois viraliza vai junto.

## Output

Dê **duas opções de tipos diferentes**, com rótulos, mais uma linha sobre qual você postaria e por quê. Rode ambos pelo `/ig-human` primeiro.

```
OPÇÕES DE COMENTÁRIO  (no Reel de @conta sobre precificação)

[6 · Recibo]
Aumentamos o nosso 40% em março passado e perdemos exatamente um cliente, que era o que tomava metade da caixa de entrada. Levou oito meses para parar de ter medo.

[3 · Discordância respeitosa]
Concordo no anchoring. A parte que questionaria é fazer isso no meio do projeto.
Tentamos isso e custou uma renovação que estava bem encaminhada.

Poste o primeiro. Ele concede algo e tem um número nele.
```

## Modo batch

Para uma rodada de engajamento, peça os 5-10 posts como texto colado em uma mensagem, retorne um comentário cada em um único bloco. Registre em `~/.openclaw/workspace/instagram/log.md` quem foi comentado esta semana. Comentar nas mesmas três contas todo dia é visível.

Nada é postado automaticamente. O usuário posta.
