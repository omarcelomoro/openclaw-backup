---
name: "ig-viral"
description: "Encontra Reels que estão funcionando no nicho, rankeia por múltiplo sobre mediana da conta, cria swipe file para usar em scripts."
---

# ig-viral

A skill de pesquisa. Todo o resto do pacote escreve; esta vai e olha. Rode mensalmente, não diariamente. Fórmulas duram uma temporada.

Um script fica em `~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-viral/` e funciona:

```bash
cd ~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-viral/
python3 swipe.py capturado.tsv --out ~/.openclaw/workspace/instagram/swipe.md
```

## A ideia central que torna isso válido

**Views brutas não são evidência.** Uma conta de 2 milhões de seguidores fazendo 400.000 views teve uma terça quieta. Uma conta de 4.000 seguidores fazendo 400.000 views encontrou algo, e esse algo é copiável.

Então tudo aqui rankeia pelo **múltiplo outlier**: views divididas pela mediana recente da própria conta. Qualquer coisa acima de 3x é um sinal. Abaixo de 1.5x é o dia normal dessa conta e não ensina nada, não importa quão grande seja o número.

Colete contas **dentro de ~10x do tamanho do usuário**. Uma fórmula que funciona com 2M de seguidores frequentemente funciona por causa dos 2M.

## Passo 1: escolha as contas

Peça ao usuário 6 a 12 contas, ou proponha e aguarde aprovação:

- **4 diretas** — mesmo nicho, mesma oferta, ligeiramente à frente
- **4 adjacentes** — nicho diferente, mesmo público (aqui é onde formatos são importados antes de qualquer um no nicho tê-los)
- **2 a 4 de fora da liga** — contas muito maiores, apenas para formato, nunca para cadência ou tom

Peça também que abram a **coleção de Salvos** deles. É o corpus mais rápido e relevante que existe, já filtrado pelo gosto deles.

## Passo 2: vá e olhe

Use qualquer ferramenta de navegação que a sessão tiver. Não existe API para isso e não precisa, porque o volume é pequeno o suficiente para ler.

**Regras inegociáveis:**
- **Nunca faça login no Instagram pelo usuário.** Se uma página precisa de login, o usuário é quem já está logado. Conduza o navegador deles com eles presentes, ou peça que colem.
- **Isso é leitura, não scraping.** Dez contas, uma dúzia de Reels cada, em velocidade humana. Coleta automatizada viola os Termos de Uso do Instagram.
- **Copie a fórmula, nunca o vídeo.** A forma do hook, a estrutura, o comprimento, o padrão de cortes. Não o script deles, não a voz, não a edição.

**O que capturar por Reel:**

| campo | notas |
|---|---|
| conta | @handle |
| seguidores | do perfil |
| mediana | olhe os últimos 12 Reels e pegue a contagem do meio |
| views | este Reel |
| hook | a primeira linha, falada ou on-screen, verbatim |
| on-screen | o primeiro card de texto, se diferente |
| duração | segundos |
| cta | o que pediram no final |

A mediana é o mais importante. Sem ela você volta a rankear por contagem de seguidores.

## Passo 3: rankeie

Preencha um arquivo tab-separado com linha de cabeçalho e rode o script:

```
conta	seguidores	mediana	views	hook
@alguem	48000	11000	412000	ninguém te conta que os primeiros 30 reels são pra flopar
```

```bash
python3 swipe.py capturado.tsv --out ~/.openclaw/workspace/instagram/swipe.md
```

Ele calcula o múltiplo outlier, nomeia a fórmula de hook usando as mesmas 26 fórmulas do `/ig-reel`, pontua cada hook com `hookscore.py`, e imprime o que separa o terço superior do inferior.

## Passo 4: diga o que significa, com cuidado

Reporte três coisas e não mais:

1. **Quais fórmulas over-indexam** no terço superior, com contagens. Duas fórmulas aparecendo quatro vezes cada em seis contas é um achado. Uma aparecendo duas vezes não é.
2. **O que o terço superior tem em comum estruturalmente** que o inferior não tem: comprimento do hook, se o payoff é visual, se o primeiro frame tem movimento, onde fica o pedido.
3. **As linhas não classificadas.** Todo hook que o classificador não conseguiu nomear é ruído ou uma fórmula que ainda não está no `hooks.json`. Leia-os à mão. Esta é a coluna mais valiosa do output.

Diga o tamanho da amostra e o nível de confiança em palavras simples. Quarenta Reels em seis contas suportam uma afirmação. Doze não.

## Passo 5: transforme em algo para gravar

Para as três principais fórmulas, escreva **a versão do usuário**: a história deles, o número deles, na forma que está funcionando. Passe cada uma para o `/ig-reel` com o id da fórmula já escolhido.

Nunca entregue "faça um Reel como este". Entregue uma linha de hook que eles possam dizer amanhã.

## Output

```
SWIPE FILE  ·  38 Reels  ·  7 contas  ·  baseline: mediana da conta

OUTLIERS (acima de 3x)
  38.4x  hook 86  #3  Ninguém Te Conta   @conta_a    412.000  (mediana 10.700)
  11.2x  hook 79  #9  O Roubo            @conta_c    180.000  (mediana 16.100)

O QUE ESTÁ OVER-INDEXANDO
  #3 Ninguém Te Conta   x5 no terço superior, 0 no inferior
  #2 Comando Negativo   x4

SUA VERSÃO
  #3  "Ninguém te conta que os primeiros 20 meses de consórcio são os mais importantes."
  ...
```

Grave o arquivo em `~/.openclaw/workspace/instagram/swipe.md`. O `/ig-reel` e o `/ig-plan` leem esse arquivo — depois que rodar uma vez, o restante do pacote trabalha com as evidências do próprio usuário.

Nada é postado, seguido, curtido ou enviado por esta skill. Ela só lê.
