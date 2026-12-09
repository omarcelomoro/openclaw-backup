# tenacitOS — IIP HubSpot

**Status:** em andamento
**Última atualização:** 2026-06-20

## O que foi corrigido
- O fluxo do IIP agora atualiza o e-mail do lead duplicado quando o mesmo WhatsApp reaparece com identidade nova.
- A API do lead preserva o retorno bruto do HubSpot para não esconder falhas de sync.
- O quiz exibe aviso quando o envio ao HubSpot falha, mantendo a captura local.
- Em 2026-06-20, a base local do IIP foi limpa de 2 leads de teste para 0; buscas no HubSpot por esses e-mails e por contatos criados hoje não retornaram resultado.

## Lição operacional
- Duplicidade por WhatsApp sem atualização de e-mail faz o CRM olhar para o contato antigo e mascara o lead novo.
- Se a integração falhar, o frontend precisa ver `hubspot.ok` e `hubspot.error`, não só um `ok: true` genérico.

## Verificação
- Vitest do módulo de IIP passou.
- ESLint dos arquivos alterados passou.
- Build do `tenacitOS` passou.
