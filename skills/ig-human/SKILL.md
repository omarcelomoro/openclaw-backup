---
name: "ig-human"
description: "Remove fingerprint de IA de qualquer rascunho (em dashes, slop, caracteres invisíveis) e pontua contra painel de 5 checagens."
---

# ig-human

A humanizadora. Dois scripts ficam em `~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-human/` e ambos funcionam. Use-os. Não faça isso no olho.

```bash
cd ~/.openclaw/workspace/skills/instagram-agent-skill/skills/ig-human/
python3 humanize.py rascunho.txt --report        # limpa e mostra o que mudou
python3 detect.py rascunho.txt                    # pontua, cinco checagens
python3 detect.py antes.txt depois.txt            # prova o delta
```

Ambos leem `slop.json`: 154 palavras e expressões padronizadas com substitutos em linguagem simples, 18 classes de caracteres invisíveis, 11 substituições tipográficas e 16 marcadores estruturais. O último bloco de cada lista é específico para Instagram — vocabulário que só aparece em legendas e voice-overs. É para ser editado.

## Por que isso importa mais no Instagram do que parece

Legendas são curtas e scripts são ditos em voz alta. Uma linha com jeito de texto escrito em uma legenda de 600 caracteres representa uma proporção maior do texto do que a mesma linha em um ensaio. Um voice-over que ninguém conseguiria dizer naturalmente fica óbvio na primeira gravação.

## O que é corrigido automaticamente

**1. Caracteres invisíveis.** Espaços e joiners de largura zero, word joiners, hífens suaves, byte-order marks, Unicode tag characters, separadores invisíveis, espaços non-breaking e narrow. Um teclado não produz isso. Eles sobrevivem ao copy-paste e são invisíveis em todo editor. `humanize.py` apaga todos.

**2. Tipografia.** Em dash → vírgula, en dash → hífen, aspas curvas → retas, reticências → três pontos, caractere de bullet → hífen.

**3. O léxico de slop.** delve, leverage, robust, seamless, crucial, testament to, "in today's fast-paced world", mais o bloco Instagram: "stop scrolling", "neste vídeo", "siga para mais", "marque alguém que precisa", "o algoritmo ama", "corre que". Cada um trocado por palavra simples ou deletado.

## O que NÃO é corrigido automaticamente

Marcadores estruturais são **sinalizados, não reescritos**, porque mudar a forma de uma frase precisa de julgamento:

- "Não é só X, é Y" e "não apenas X mas também Y"
- Tríades de regra de três
- Linhas de pergunta retórica de uma palavra: "O resultado?"
- O preâmbulo de vídeo: "neste vídeo vou te mostrar"
- Listas com emoji
- Três ou mais palavras gritadas em sequência
- Paredes de hashtags
- Bait reflexivo: "siga para mais", "marque alguém que"

Essa lista é trabalho seu. Reescreva cada linha sinalizada à mão, mantendo o significado, depois rode `detect.py` de novo.

## As cinco checagens

`detect.py` pontua cinco sinais de 0-100, maior é mais humano:

| checagem | o que mede | IA parece |
|---|---|---|
| BURSTINESS | variação no comprimento de frases | todas as frases com mesmo comprimento |
| SPECIFICITY | números, nomes, marcadores concretos por 100 palavras | substantivos abstratos, sem dados |
| SLOP DENSITY | hits no léxico por 100 palavras | vocabulário padronizado |
| FINGERPRINT | chars invisíveis, em dashes, aspas curvas por 1k chars | tipograficamente perfeito |
| VOICE | contrações, pessoa, marcadores estruturais | sem contrações, revelações encenadas |

O veredicto pondera a média em 60% e a **checagem mais fraca** em 40%, porque um sinal é suficiente. PASS precisa de 70+ geral com nenhuma checagem abaixo de 55.

## Diga isso honestamente

Estas são cinco heurísticas locais modeladas nos sinais que detectores públicos monitoram. Rodam inteiramente na máquina do usuário e nada é enviado para fora. **Não são** GPTZero, Originality, Copyleaks, Winston ou Turnitin. Corrigir o que medem tende a mover esses números porque estão medindo as mesmas coisas subjacentes. Essa é a afirmação. Não diga que o texto é indetectável.

## Ordem de operações

1. `python3 humanize.py rascunho.txt -o limpo.txt --report`
2. Leia os alertas estruturais. Reescreva essas linhas você mesmo.
3. `python3 detect.py rascunho.txt limpo.txt` para mostrar o antes e depois.
4. Se o veredicto não for PASS, corrija a checagem mais fraca e repita. Duas rodadas é normal. Cinco significa que o rascunho foi escrito por fórmula, e a correção é um rascunho diferente.
5. Mostre ao usuário o texto limpo E a pontuação. Nunca só a pontuação.
