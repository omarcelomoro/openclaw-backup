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