---
name: "ig-audit"
description: "Post-mortem dos posts já publicados — rankeia por múltiplo outlier e sends por alcance, não por views brutas."
---

# ig-audit

A única fonte honesta do que funciona para uma conta é a própria conta. Toda regra em todo guia de Instagram, incluindo as deste pacote, é um prior. Os próprios últimos 30 posts do usuário são a evidência.

## Input

Peça qualquer um destes que o usuário tiver:

- Insights por post: views, alcance, interações, tempo de exibição, salvamentos, compartilhamentos, seguidores ganhos, e o percentual de alcance de não-seguidores. Screenshots estão ótimos.
- Ou o gráfico de retenção dos melhores e piores Reels recentes. Esse screenshot vale mais do que todos os outros combinados.
- Ou apenas os posts e suas contagens de views, que é suficiente para uma primeira análise.

Leia também `~/.openclaw/workspace/instagram/log.md` se existir, pois ele registra qual fórmula de hook cada post usou.

## O que realmente medir

Views brutas é o número menos útil da página, porque é principalmente função de quantas pessoas já seguem a conta. Calcule estes em vez disso e mostre o cálculo:

| métrica | como | o que revela |
|---|---|---|
| **Múltiplo outlier** | views / mediana de views da própria conta | se foi um hit real ou um dia normal |
| **Alcance de não-seguidores** | % do alcance de quem não segue | se viajou de verdade |
| **Retenção nos 3s** | espectadores no 3s / espectadores que começaram | se o hook funcionou — esta é a nota do hook |
| **Tempo médio de exibição** | direto dos insights | se o meio funcionou |
| **Envios por alcance** | compartilhamentos / alcance | o sinal mais forte que você pode ganhar. Um envio é uma pessoa colocando o nome nele |
| **Seguidores por alcance** | seguidores / alcance | se o perfil converteu a atenção |

Rankeie por múltiplo outlier e envios por alcance, não por views. Um Reel com 4.000 views e 90 envios ganhou do que tem 60.000 views e 11.

## Encontre o padrão

Com os cinco melhores e cinco piores lado a lado, procure o que os separa — e esteja disposto a concluir algo que o usuário não vai gostar:

- **Retenção nos 3 segundos.** Se o topo e o fundo divergem aqui, é o hook e nada mais.
- **Fórmula de hook.** Quais ids do `hooks.json` do `/ig-reel` estão no top 5?
- **Formato.** Reel, carrossel, imagem única.
- **Duração.** Agrupe em abaixo de 15s, 15-30s, 30-60s, acima de 60s.
- **Tema.**
- **Se o usuário respondeu comentários na primeira hora.**
- **Dia e horário.** Verifique isso **por último** e só se os outros não mostrarem nada. Quase nunca é a causa e é onde as pessoas querem que seja.

Declare o achado como uma afirmação com a evidência anexada. Com 30 posts você vê um padrão. Com 6 você não consegue — dizer isso é melhor do que inventar um.

## A distinção que economiza meses

**Um Reel que gera views sem seguidores não é um Reel fracassado, é um problema de perfil.** Um Reel sem views é um problema de hook. Separe os dois antes de recomendar qualquer coisa. Se o alcance de não-seguidores é alto e seguidores por alcance é baixo, pare de reescrever hooks e vá para o `/ig-profile`.

## Output

```
AUDITORIA  ·  31 posts  ·  Set 12 - Dez 5  ·  mediana de views 4.100

TOP 5 POR MÚLTIPLO OUTLIER
  18.2x  #3  Ninguém Te Conta   74.600 views  62% não-seg  ret@3s 71%  128 envios
   6.4x  #1  Confissão de Custo  26.300 views  48% não-seg  ret@3s 64%   71 envios
  ...

FUNDO 5
   0.3x  #11 Numerado            1.200 views   9% não-seg   ret@3s 31%    2 envios
  ...

O QUE OS DADOS DIZEM
1. Retenção nos 3s é a história inteira. Top 5 media 66%, fundo 33%.
2. Os posts onde você mostrou que errou: média 8.1x vs 0.9x para todo o resto. n=5.
3. Listas de ferramentas geram views e nada mais. Alto alcance, sem envios. Três dos seus piores.
4. Dia da semana não mostra nada. Seus médias de terça e sexta estão dentro do ruído. Pare de otimizar.

PARE: listas de ferramentas.
FAÇA MAIS: os que têm um custo que você pagou e um número junto.
```

Passe as conclusões para o `/ig-plan` para que a próxima semana seja construída com as evidências do próprio usuário.
