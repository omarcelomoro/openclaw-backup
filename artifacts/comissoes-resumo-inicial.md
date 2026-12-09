# Comissoes - resumo inicial

Base inicial extraida da pasta compartilhada `Comissoes / 2026 / MAIO`.

## Resultado rapido

- Estrutura do Drive confirmada por seguradora.
- Arquivos encontrados em formatos diferentes:
  - PDF textual / XML embutido
  - PDF textual nativo
  - PDF escaneado que exige OCR
- Melhor formato final para operacao: `Sheets + PDF executivo`.

## Registros ja confirmados

### Allianz
- Arquivo: `comissao-paga-detalhada - 2026-06-09T153124.238.pdf`
- Competencia: `01/06/2026 a 09/06/2026`
- Data pagto: `06/06/2026`
- Nome segurado: `Luiz Antonio Gomes da Silva`
- Valor liquido do demonstrativo: `450.05`
- Observacao: o mesmo arquivo tambem contem `Vilma Francisca de Aguiar Luz`.

### Banestes
- Arquivo: `1gVIfjhqF0gH8Z30s81h4o2LHOogPkYVj_15.pdf`
- Data pagto: `04/05/2026`
- Nome segurado: `Barbara Ravanini de Carvalho`
- Valor liquido: `646.21`

- Arquivo: `1lW-4-TOSn1O7Jiy9TMKWMZJj2jSebUIX_14.pdf`
- Data pagto: `05/05/2026`
- Nome segurado: `Marina Ravanini de Carvalho`
- Valor liquido: `733.82`

- Arquivo: `1oRKuMFDVStl7V4L1rNkKDFdvqYOD9rak_1.pdf`
- Data pagto: `08/06/2026`
- Nome segurado: `Geraldo dos Reis da Fonseca`
- Valor liquido: `761.71`

### HDI
- Arquivo: `1E4tsIPn6GVfhil0S6teu-YCNFV1L9tVt_C500083529_1781029642197.pdf`
- Data pagto: `29/05/2026`
- Nome identificado no demonstrativo: `Andresca Ribeiro Barbosa`
- Valor: `81.50`

### Bradesco
- Arquivo: `1Nr0uT1urfUqD3YhO8rL6ywzowNh90uLs_extrato-comissoes_01062026_5711_41606205000100.pdf`
- Competencia: `01/06/2026`
- Valor liquido do extrato: `54.84`
- Participantes lidos no detalhe:
  - `Kivia Larissa Alves Souza Meneses`
  - `Jose Carlos Nascimento Meneses`
  - `Lara Sophia Alves Meneses`
  - `Victor Hugo Alves Meneses`

## O que ainda falta

- Processar o restante dos PDFs da pasta para fechar a base completa.
- Padronizar `seguradora`, `nome`, `data_pagamento`, `valor_bruto`, `valor_liquido`, `impostos`.
- Montar a aba `RAW` e a aba `CONCILIADO`.
- Gerar o PDF executivo final.

## Recomendacao

Manter:
- `Sheets` como base mestre
- `PDF` como visao executiva
- `skill` atualizada para repetir o processo mensalmente

