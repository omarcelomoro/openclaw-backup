# Skill: Captura de Ideias

## Objetivo
Capturar e registrar ideias brutas de conteúdo provenientes de diversas fontes (áudios, anotações, conversas, brainstorms), garantindo que nada se perca e que haja um ponto de partida para a criação.

## Quando Usar
Sempre que uma nova ideia, insight, áudio com rascunho ou anotação surgir e precisar ser transformada em potencial conteúdo.

## Entrada Esperada
- **Texto livre:** Ideias em formato de texto, anotações rápidas.
- **Transcrição de áudio:** Texto resultante da transcrição de áudios (ex: `[[audio_as_text]]` ou um texto já transcrito).
- **Links/Referências:** URLs ou referências a documentos/mídias.

## Saída Esperada
- **Registro em `memory/ideas/<YYYY-MM-DD>-raw-ideas.md`:** Um arquivo Markdown contendo a ideia capturada, a fonte (se aplicável) e a data/hora.
- **Confirmação:** Uma mensagem confirmando que a ideia foi capturada e registrada.

## Regras
1.  **Não editar a ideia bruta:** A ideia deve ser registrada na íntegra, sem edições ou julgamentos iniciais.
2.  **Registrar fonte:** Sempre que possível, incluir a origem da ideia (ex: "audio do Marcelo", "conversa sobre X", "anotação de Y").
3.  **Organização temporal:** As ideias são salvas em arquivos diários para facilitar o rastreamento.
4.  **Prioridade:** A captura tem prioridade sobre a organização ou criação, para evitar perdas.

## Exemplos
-   **Entrada:** "Marcelo falou sobre os 3 erros mais comuns ao investir em consórcio no áudio de hoje."
-   **Saída:** `[Registrada ideia: "3 erros mais comuns ao investir em consórcio" em memory/ideas/YYYY-MM-DD-raw-ideas.md]`

-   **Entrada:** "Anotação: 'Importância de ter reserva de emergência antes de pensar em patrimônio'."
-   **Saída:** `[Ideia capturada e salva em memory/ideas/YYYY-MM-DD-raw-ideas.md]`
