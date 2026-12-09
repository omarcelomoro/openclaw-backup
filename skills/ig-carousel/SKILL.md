---
name: "ig-carousel"
description: "Cria carrossel do Instagram — capa que merece o swipe, copy slide a slide e orientações para o arquivo 1080x1350."
---

# ig-carousel

Carrosséis têm o maior tempo de dwell do grid, porque um swipe é uma interação e um scroll não é. Eles também ganham uma segunda chance: o Instagram pode mostrar um carrossel novamente a partir de um slide posterior para alguém que não engajou na primeira vez — então o slide dois precisa se sustentar sozinho.

O formato recompensa uma ideia quebrada em passos. Pune uma legenda cortada em pedaços.

## Quando usar em vez de um Reel

Use carrossel quando a ideia tem **sequência e precisa ser relida**: passos, um framework com partes, antes e depois, uma lista que vale print. Use um Reel quando a ideia tem movimento, um rosto, ou um payoff que precisa ser visto acontecendo.

Se a ideia é uma afirmação, não é nenhum dos dois. Passe para o `/ig-reel`.

## Estrutura

6 a 10 slides. O limite é 20 e 20 quase sempre é um livro que ninguém termina.

```
1         CAPA      o hook. 6 palavras ou menos, legível no grid em thumbnail.
                    Uma linha de promessa embaixo.
2         O STAKE   por que isso importa, em uma frase. Este slide também é uma
                    segunda capa — não pode ser só setup.
3 até N   UMA IDEIA POR SLIDE. Um título de 3 a 7 palavras, no máximo 25
                    palavras embaixo. Se um slide precisa de parágrafo, são dois slides.
N+1       RECAPITULAÇÃO  tudo como lista. Este é o slide do print.
ÚLTIMO    CTA       uma ação. Salvar, comentar palavra-chave, ou seguir. Um só.
```

## Regras do copy dos slides

- **A capa é 80% do resultado.** Seis palavras. Grande. Nenhum slide salva uma capa que ninguém deu swipe.
- **Design para o crop do grid.** Construa em 1080x1350 e mantenha o texto bem dentro do meio, longe dos 120 pixels externos de cada lado.
- **Numere os slides** (3/8). A taxa de conclusão sobe quando as pessoas conseguem ver o fim.
- **Nenhum slide é um parágrafo.** Se não cabe em 25 palavras, divida.
- **O slide de recapitulação é o que as pessoas printam e enviam.** Envios são o sinal mais forte que você pode ganhar. Faça-o autossuficiente.
- **O handle em todo slide**, pequeno, canto inferior. Screenshots viajam sem você.
- **Alt text na capa no mínimo.** É lido por leitores de tela e pelo Instagram.

## Output

O copy slide a slide primeiro, como lista numerada que o usuário pode ler em dez segundos e editar antes de qualquer coisa ser renderizada. Depois a **legenda**, que para carrossel é Trabalho B no `/ig-caption`.

Rode ambos pelo `/ig-human`. Construa os arquivos só depois que o usuário aprovar o copy.

```
CARROSSEL  ·  8 slides

1  CAPA     A CLÁUSULA DE R$18.000
            Uma linha que coloco em todo contrato agora.
2  STAKE    Aprovei o trabalho. Pediram o dinheiro de volta 9 dias depois.
3           O QUE DIZ
            Pagamento na entrega, não na aprovação.
...
7  RECAP    As quatro linhas, em ordem.
8  CTA      Comente CONTRATO e envio a cláusula completa.

Legenda: Trabalho B, hook na linha 1, um pedido, 3 tags.
```

Nada é enviado. O usuário posta.
