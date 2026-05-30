# Skill: Banco de Voz

## Objetivo
Processar áudios do Marcelo para extrair texto (transcrição), identificar insights e organizar clipes de áudio relevantes que possam ser usados para inspiração ou como base para conteúdo.

## Quando Usar
Quando um áudio for fornecido ou referenciado, e a intenção for extrair informações, insights ou preparar o áudio para virar conteúdo (diretamente ou como inspiração).

## Entrada Esperada
- **Áudio:** Um arquivo de áudio (`.mp3`, `.wav`, etc.) ou referência a um áudio já processado.
- **Texto de áudio:** Transcrição prévia de um áudio.
- **Contexto:** Solicitação específica sobre o que buscar no áudio (ex: "extrair os principais argumentos sobre X").

## Saída Esperada
- **Transcrição completa:** Texto integral do áudio em `memory/transcriptions/<YYYY-MM-DD>-audio-transcription.md`.
- **Pontos-chave/insights:** Resumo dos principais insights e citações relevantes em `memory/insights/<YYYY-MM-DD>-audio-insights.md`.
- **Clipes de áudio (futuro):** Referências a trechos de áudio que podem ser úteis para cortes ou pílulas.

## Regras
1.  **Priorizar clareza na transcrição:** A transcrição deve ser o mais fiel possível, corrigindo pequenas falhas para garantir legibilidade.
2.  **Identificar temas:** Sempre que transcrever um áudio, tentar identificar os temas principais abordados.
3.  **Contexto é rei:** Se houver uma solicitação específica sobre o áudio, focar em extrair essa informação.
4.  **Armazenar em memória:** As transcrições e insights devem ser salvos na estrutura de memória para referência futura.

## Exemplos
-   **Entrada:** `[[audio_as_voice]]` (acompanhando um áudio do Marcelo)
-   **Saída:** `[Áudio transcrito e insights salvos em memory/transcriptions/YYYY-MM-DD-audio-transcription.md e memory/insights/YYYY-MM-DD-audio-insights.md]`

-   **Entrada:** "Analise este áudio e me diga os principais pontos sobre planejamento financeiro."
-   **Saída:** `[Transcrição e resumo dos pontos sobre planejamento financeiro salvos.]`
