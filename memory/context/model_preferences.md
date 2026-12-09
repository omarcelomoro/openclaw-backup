## 🧠 Preferências de modelos

Para garantir a melhor performance e eficiência, estas são as diretrizes para a seleção de modelos:

-   **Principal:** `openai-codex/gpt-5.5` (para tarefas complexas que exigem mais raciocínio).
-   **Fallbacks (rápidas/baratas):**
    1.  `openai-codex/gpt-4o`
    2.  `anthropic-oauth/claude-haiku`
    3.  `openrouter/google/gemini-2.5-flash`
    4.  `groq/llama-3.1-70b-versatile`
-   **Uso de /model:** Sempre respeitar o modelo explicitamente escolhido pelo Marcelo via comando `/model` para a sessão atual.
-   **Autenticação OpenAI:** Não utilizar API key para modelos `openai/...` se a intenção for o uso de assinatura ChatGPT/Codex OAuth, garantindo a conformidade e uso correto das credenciais.

## Roteamento operacional atual

- **Triagem e navegação:** `anthropic-oauth/claude-haiku`
  - filtrar demanda
  - localizar informação
  - resumir contexto
  - decidir se vale aprofundar

- **Tarefas simples e repetitivas:** `anthropic-oauth/claude-haiku` ou `openrouter/google/gemini-2.5-flash`
  - respostas curtas
  - checklists
  - extração de pontos
  - reorganização de conteúdo

- **Tarefas normais:** `openai-codex/gpt-4o`
  - síntese
  - documentação
  - plano de ação
  - revisão de processo

- **Tarefas complexas:** `openai-codex/gpt-5.5`
  - arquitetura
  - estratégia
  - auditoria profunda
  - decisões com impacto

## Regra de economia de tokens

- começar pela triagem mais barata possível
- não repetir a mesma resposta em versões múltiplas sem ganho real
- comprimir contexto em memória/arquivo, não no chat
- aprofundar só quando houver valor claro
- usar template fixo para auditoria, plano e workflow
- separar triagem de produção

## Política fixa para o Grupo Leevre (05/06/2026)

- nos tópicos do Grupo Leevre, a regra padrão fica:
  - tarefa leve -> modelo leve e econômico
  - rotina normal -> GPT-4o / GPTMini
  - tarefa robusta -> GPT-5.5
  - fallback econômico -> Gemini Flash / OpenRouter
- essa política deve valer para todos os tópicos atuais e novos do grupo, usando o tópico curinga como cobertura geral
- quando um tópico tiver papel dedicado, o prompt pode afinar o tom, mas não deve contrariar a lógica de escalonamento de modelos
