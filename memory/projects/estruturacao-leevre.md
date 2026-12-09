# Estruturação da Leevre Corretora

**Status:** em andamento
**Última atualização:** 02/04/2026

## Próximo passo
1. Instalar n8n self-hosted no VPS
2. Ler PDFs seguros Abril 2025 no Drive → criar deals no HubSpot
3. Ativar Google Sheets API (adiado pelo Marcelo)

## Bloqueios
- n8n: não instalado ainda
- Google Sheets API: Marcelo adiou
- Taxa de conversão: Marcelo não respondeu ainda

## Contexto
- 3 produtores autônomos (Gustavo, Fabrício, 3º não nomeado)
- Ferramentas atuais: planilha + WhatsApp + Agger + HubSpot
- Escritório físico inaugurado semana de 26/03/2026
- Meta 2026: R$60M em consórcio

## Integrações ativas
- ✅ HubSpot — conectado, tem contatos
- ✅ Evolution API (WhatsApp) — número 5527996101272
- ✅ Google Drive — marcelo@leevrecorretora.com.br
- ✅ Gmail + Calendar — via GOG CLI
- ✅ n8n — instalado, porta 5678 aberta, acessível externamente em http://187.77.247.207:5678
- ✅ Brevo — chave API atualizada e validada; envio transacional testado
- ✅ Evolution → n8n — webhook configurado para `http://187.77.247.207:5678/webhook/lead-whatsapp`
- ✅ n8n → HubSpot/Brevo — workflows criados usando variáveis de ambiente seguras
- ⏳ Google Sheets API — pendente de ativar


## Fluxo SDR planejado (pendente de implementar)
Lead WhatsApp → Agente IA (qualifica) → n8n → HubSpot (deal criado) → notifica Marcelo no Telegram

## Agentes de vendas planejados (pendente)
- Backlog detalhado em [`backlog-agentes.md`](/root/.openclaw/workspace/memory/projects/backlog-agentes.md)
- Caserino: busca histórico no HubSpot + argumentos por perfil de cliente
- Sales Coach: pesquisa mercado/lead + sugere produto + administradora adequada
- Briefing automático 30 min antes de cada reunião no Telegram

## Backlog operacional
- [ ] n8n self-hosted no VPS
- [ ] Ativar Google Sheets API
- [ ] Integração Agger API (cotações automáticas)
- [ ] Chatbot SDR WhatsApp
- [ ] Pipeline de seguros no HubSpot (renovações)
- [ ] Leitura PDFs seguros Abril 2025 → HubSpot
- [ ] Relatórios automáticos de vendas e metas
- [ ] Bitwarden self-hosted
- [ ] CRM: definir pipeline consórcio vs seguros
- [ ] Integrar Slack (quando time crescer)
