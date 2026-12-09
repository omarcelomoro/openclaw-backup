---
name: "viral-reel-analyzer"
description: "Analisa reels do Instagram e extrai estrutura, transcrição, hooks e novas ideias."
---

# Viral Reel Analyzer

## Objetivo
Transformar reels do Instagram em inteligência criativa reutilizável: transcrição quando possível, estrutura, hook, tese, ritmo, prova, CTA e novas ideias derivadas.

## Quando usar
Use esta skill quando o usuário enviar:
- link de reel do Instagram
- vídeo curto com contexto de postagem
- legenda, transcrição, PDF ou print
- pedido de roteiro inspirado em um reel
- pedido de novas ideias a partir de um reel

## Princípio central
Copiar a estrutura, não a obra.

## Entradas aceitas
- URL do Instagram Reel
- arquivo de vídeo
- legenda do post
- transcrição parcial ou completa
- PDF com análise do reel
- print da tela com texto visível

## Fluxo de trabalho
1. Identificar a melhor fonte disponível.
   - Se o vídeo abrir, extrair fala, texto em tela, legenda e elementos visuais relevantes.
   - Se o vídeo não abrir, usar legenda, OCR, PDF, print ou transcrição fornecida.
   - Se faltar conteúdo suficiente, pedir o insumo mínimo que destrave a análise.

2. Montar a leitura do reel.
   - Tema central.
   - Hook.
   - Tese.
   - Tensão ou contraste.
   - Provas, sinais de autoridade ou exemplos.
   - Fechamento e CTA.
   - Estrutura narrativa usada.

3. Gerar variações novas.
   - Criar 3 variações mínimas no mesmo padrão estrutural.
   - Criar 5 novas ideias derivadas do mesmo mecanismo.
   - Se o usuário pedir, adaptar para a voz da Leevre.

## Saída padrão
- resumo do reel em 1 frase
- transcrição ou melhor leitura disponível
- hook
- estrutura
- tese
- prova/autoridade
- CTA
- por que funciona
- 3 variações mínimas
- 5 novas ideias
- recomendação prática
- riscos ou limites, se houver

## Regras de qualidade
- Ser curto, claro e direto.
- Não inventar detalhes que não estejam no material.
- Não afirmar que leu o vídeo se só houver legenda, print ou PDF.
- Se o Instagram bloquear acesso, seguir com o melhor fallback disponível.
- Priorizar leitura estrutural.

## Guardrails
- Não reproduzir transcrições longas.
- Não copiar roteiros de terceiros como texto final pronto sem transformação.
- Priorizar engenharia reversa de formato: hook, promessa, ritmo, prova, CTA e estrutura.
