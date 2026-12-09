---
name: conciliacao-comissao-leevre
description: Concilia comissão esperada versus recebimento bancário da Leevre. Use para fechamento mensal, conferência de PDFs de seguradoras, consolidação em planilha mestre, identificação de divergências, pendências e geração de resumo executivo.
---

# conciliacao-comissao-leevre

## Objetivo
Transformar o fechamento de comissão da Leevre em processo confiável, rastreável e repetível.

## Contexto canônico
Usar `CONTEXT.md` como glossário para evitar divergência de termos entre planilha, PDF, relatório e resumo executivo. Termos críticos: `comissão esperada`, `comissão recebida`, `conciliação`, `repasse`, `retenção Leevre`, `divergência` e `pendência operacional`.

## Entradas esperadas
- PDFs ou relatórios de comissão por seguradora
- extrato ou registro de recebimento bancário
- competência / período
- produtor responsável

## Processo
1. organizar arquivos por competência e seguradora
2. extrair dados dos PDFs
3. normalizar lançamentos na base mestre
4. cruzar valor esperado com valor recebido
5. classificar cada item como:
   - conciliado
   - parcial
   - pendente
   - divergente
6. registrar ação necessária nas divergências
7. gerar resumo executivo final

## Conferências críticas
- seguradora
- produtor
- proposta ou apólice
- valor esperado
- valor recebido
- data de pagamento
- origem do arquivo

## Saída esperada
- base consolidada
- divergências abertas
- resumo por produtor, seguradora e status
- material pronto para relatório PDF

## Regra
Nenhum fechamento pode depender de memória, print solto ou interpretação informal.
