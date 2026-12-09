from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Border, Side, Alignment
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.dimensions import ColumnDimension
from pathlib import Path
import csv, collections, math

base_csv = Path('/root/.openclaw/workspace/artifacts/comissoes-2026-05-base.csv')
out = Path('/root/.openclaw/workspace/artifacts/modelo_remuneracao_leevre.xlsx')

# --- helpers ---
def parse_num(x):
    x = (x or '').strip()
    if not x:
        return 0.0
    if x.count(',') == 1 and x.count('.') >= 1:
        x = x.replace('.', '').replace(',', '.')
    else:
        x = x.replace(',', '.')
    try:
        return float(x)
    except Exception:
        return 0.0

# --- summarize current commission base ---
rows = list(csv.DictReader(base_csv.open()))
summary = collections.defaultdict(lambda: {'rows': 0, 'files': set(), 'liq': 0.0, 'brut': 0.0})
for r in rows:
    s = r['seguradora']
    summary[s]['rows'] += 1
    summary[s]['files'].add(r['arquivo_origem'])
    summary[s]['liq'] += parse_num(r.get('valor_liquido'))
    summary[s]['brut'] += parse_num(r.get('valor_bruto'))

liq_total = sum(v['liq'] for v in summary.values())
brut_total = sum(v['brut'] for v in summary.values())
file_total = sum(len(v['files']) for v in summary.values())
row_total = len(rows)

# --- workbook ---
wb = Workbook()
ws = wb.active
ws.title = 'Resumo'

# palette
navy = '0F2747'
blue = '1F6FEB'
teal = '0F766E'
gold = 'B45309'
light = 'F6F8FA'
soft_blue = 'DCEBFF'
soft_teal = 'D9F3EE'
soft_gold = 'FCEFD8'
red = 'B91C1C'
gray = '6B7280'
white = 'FFFFFF'

thin = Side(style='thin', color='D1D5DB')
medium = Side(style='medium', color='94A3B8')
box = Border(left=thin, right=thin, top=thin, bottom=thin)

for sheet in wb.worksheets:
    sheet.sheet_view.showGridLines = False

# title
ws['A1'] = 'Modelo de Remuneração Leevre'
ws['A1'].font = Font(size=18, bold=True, color=navy)
ws['A2'] = 'Baseado na OTE da planilha recebida e na comissão atual da operação.'
ws['A2'].font = Font(size=11, color=gray)

# summary blocks
blocks = [
    ('Base atual', 'Comissão líquida Maio/2026', liq_total, soft_blue, blue),
    ('Base atual', 'Comissão bruta Maio/2026', brut_total, soft_teal, teal),
    ('Base atual', 'Arquivos extraídos', file_total, soft_gold, gold),
    ('Base atual', 'Linhas processadas', row_total, light, navy),
]
row = 4
for group, label, value, fill, color in blocks:
    ws[f'A{row}'] = group
    ws[f'B{row}'] = label
    ws[f'C{row}'] = value
    for cell in [ws[f'A{row}'], ws[f'B{row}'], ws[f'C{row}']]:
        cell.border = box
    fill_obj = PatternFill(fill_type='solid', fgColor=fill)
    ws[f'A{row}'].fill = fill_obj
    ws[f'B{row}'].fill = fill_obj
    ws[f'C{row}'].fill = fill_obj
    ws[f'A{row}'].font = Font(bold=True, color=color)
    ws[f'B{row}'].font = Font(bold=True)
    ws[f'C{row}'].font = Font(bold=True, color=color)
    row += 1

ws['E4'] = 'Leitura rápida'
ws['E4'].font = Font(size=12, bold=True, color=navy)
quick = [
    '• A operação já gera um pool líquido relevante, então a remuneração precisa preservar margem da empresa.',
    '• SDR e BDR devem ser remunerados por avanço de funil, não por fechamento final.',
    '• O closer precisa ter variável mais forte, mas sem capturar toda a comissão.',
    '• O modelo abaixo usa um corte padrão de 65% empresa / 35% time comercial como ponto de partida.',
]
for i, txt in enumerate(quick, start=5):
    ws[f'E{i}'] = txt
    ws[f'E{i}'].alignment = Alignment(wrap_text=True)

# recommendation table
ws['A10'] = 'Recomendação estrutural'
ws['A10'].font = Font(size=12, bold=True, color=navy)
headers = ['Bloco', 'Papel', 'Peso sugerido', 'Observação']
for c, h in enumerate(headers, start=1):
    cell = ws.cell(row=11, column=c, value=h)
    cell.font = Font(bold=True, color=white)
    cell.fill = PatternFill(fill_type='solid', fgColor=navy)
    cell.border = box

recommendations = [
    ('Empresa', 'Remuneração da própria empresa', '65% da comissão líquida', 'Margem, impostos, operação e reinvestimento.'),
    ('Pool comercial', 'SDR', '25% do pool', 'Paga por reunião qualificada / avanço de etapa.'),
    ('Pool comercial', 'BDR', '20% do pool', 'Paga por oportunidade criada e qualificada.'),
    ('Pool comercial', 'Closer', '55% do pool', 'Paga por venda fechada e primeira comissão.'),
]
for r_idx, rec in enumerate(recommendations, start=12):
    for c_idx, v in enumerate(rec, start=1):
        cell = ws.cell(row=r_idx, column=c_idx, value=v)
        cell.border = box
        if c_idx == 1:
            cell.fill = PatternFill(fill_type='solid', fgColor=light)
            cell.font = Font(bold=True)

# scenario inputs / formulas
ws['A18'] = 'Simulador do cenário padrão'
ws['A18'].font = Font(size=12, bold=True, color=navy)
for c, h in enumerate(['Input', 'Valor'], start=1):
    cell = ws.cell(row=19, column=c, value=h)
    cell.font = Font(bold=True, color=white)
    cell.fill = PatternFill(fill_type='solid', fgColor=teal)
    cell.border = box

inputs = [
    ('Comissão líquida base', liq_total),
    ('% para empresa', 0.65),
    ('% pool comercial', '=1-B20'),
    ('SDR dentro do pool', 0.25),
    ('BDR dentro do pool', 0.20),
    ('Closer dentro do pool', '=1-B23-B24'),
    ('Qtd SDR', 1),
    ('Qtd BDR', 1),
    ('Qtd Closers', 3),
]
for idx, (label, value) in enumerate(inputs, start=20):
    ws[f'A{idx}'] = label
    ws[f'B{idx}'] = value
    ws[f'A{idx}'].border = box
    ws[f'B{idx}'].border = box
    if isinstance(value, str) and value.startswith('='):
        ws[f'B{idx}'].font = Font(bold=True, color=blue)
    else:
        ws[f'B{idx}'].font = Font(bold=True)

outputs = [
    ('Remuneração empresa', '=B20*B21'),
    ('Pool comercial total', '=B20*B22'),
    ('Pool SDR total', '=B21*B22*B23'),
    ('Pool BDR total', '=B21*B22*B24'),
    ('Pool Closers total', '=B21*B22*B25'),
    ('Variável por SDR', '=B24/B26'),
    ('Variável por BDR', '=B25/B27'),
    ('Variável por Closer', '=B26/B28'),
]
for idx, (label, formula) in enumerate(outputs, start=30):
    ws[f'A{idx}'] = label
    ws[f'B{idx}'] = formula
    ws[f'A{idx}'].border = box
    ws[f'B{idx}'].border = box
    ws[f'A{idx}'].fill = PatternFill(fill_type='solid', fgColor=soft_blue)
    ws[f'B{idx}'].fill = PatternFill(fill_type='solid', fgColor=soft_blue)
    ws[f'A{idx}'].font = Font(bold=True)
    ws[f'B{idx}'].font = Font(bold=True, color=navy)

# OTE table
ote = wb.create_sheet('OTE_Leevre')
ote.sheet_view.showGridLines = False
ote['A1'] = 'OTE sugerido - Leevre'
ote['A1'].font = Font(size=16, bold=True, color=navy)
ote['A2'] = 'Estrutura inicial para SDR, BDR e closer. Ajuste após a transcrição da empresa modelo e a tabela oficial da administradora.'
ote['A2'].font = Font(color=gray)

ote_headers = ['Cargo', 'Fixo', 'Variável máx.', 'OTE', '% variável no OTE', 'Métrica principal', 'Uso']
for c, h in enumerate(ote_headers, start=1):
    cell = ote.cell(row=4, column=c, value=h)
    cell.font = Font(bold=True, color=white)
    cell.fill = PatternFill(fill_type='solid', fgColor=navy)
    cell.border = box

ote_rows = [
    ('SDR Júnior', 2500, 1500, '=B5+C5', '=C5/D5', 'Reuniões qualificadas realizadas', 'Entrada de funil'),
    ('SDR Pleno', 3000, 2000, '=B6+C6', '=C6/D6', 'Reuniões qualificadas realizadas', 'Entrada de funil'),
    ('SDR Sênior', 3500, 2500, '=B7+C7', '=C7/D7', 'Reuniões qualificadas realizadas', 'Entrada de funil'),
    ('BDR Júnior', 3000, 2000, '=B8+C8', '=C8/D8', 'Oportunidades geradas', 'Qualificação e avanço'),
    ('BDR Pleno', 4000, 2500, '=B9+C9', '=C9/D9', 'Oportunidades geradas', 'Qualificação e avanço'),
    ('BDR Sênior', 5000, 3500, '=B10+C10', '=C10/D10', 'Oportunidades geradas', 'Qualificação e avanço'),
    ('Closer Júnior', 4500, 3500, '=B11+C11', '=C11/D11', 'Vendas fechadas / 1ª comissão', 'Fechamento'),
    ('Closer Pleno', 6000, 5000, '=B12+C12', '=C12/D12', 'Vendas fechadas / 1ª comissão', 'Fechamento'),
    ('Closer Sênior', 8000, 7000, '=B13+C13', '=C13/D13', 'Vendas fechadas / 1ª comissão', 'Fechamento'),
]
for r_idx, rowv in enumerate(ote_rows, start=5):
    for c_idx, val in enumerate(rowv, start=1):
        cell = ote.cell(row=r_idx, column=c_idx, value=val)
        cell.border = box
        if c_idx == 1:
            cell.fill = PatternFill(fill_type='solid', fgColor=light)
            cell.font = Font(bold=True)

ote['A16'] = 'Faixas de aceleração do variável'
ote['A16'].font = Font(size=12, bold=True, color=navy)
mult_headers = ['Faixa de atingimento', 'Multiplicador base', 'SDR/BDR', 'Closer']
for c, h in enumerate(mult_headers, start=1):
    cell = ote.cell(row=17, column=c, value=h)
    cell.font = Font(bold=True, color=white)
    cell.fill = PatternFill(fill_type='solid', fgColor=teal)
    cell.border = box
mult_rows = [
    ('0% a 70%', 0.3, 0.3, 0.3),
    ('71% a 85%', 0.5, 0.5, 0.5),
    ('86% a 99%', 0.8, 0.8, 0.8),
    ('100% a 119%', 1.0, 1.0, 1.0),
    ('120%+', 1.5, 1.5, 2.0),
]
for r_idx, rowv in enumerate(mult_rows, start=18):
    for c_idx, val in enumerate(rowv, start=1):
        cell = ote.cell(row=r_idx, column=c_idx, value=val)
        cell.border = box
        if c_idx == 1:
            cell.fill = PatternFill(fill_type='solid', fgColor=light)
            cell.font = Font(bold=True)

ote['F16'] = 'Como usar'
ote['F16'].font = Font(size=12, bold=True, color=navy)
notes = [
    '• SDR e BDR: remunerar por atividade controlável e não por venda final.',
    '• Closer: remunerar por venda fechada e comissão efetivamente recebida.',
    '• Empresa: manter 65% da comissão líquida como ponto de partida.',
    '• Quando a transcrição da empresa modelo chegar, eu recalibro os pesos.'
]
for i, txt in enumerate(notes, start=17):
    ote[f'F{i}'] = txt
    ote[f'F{i}'].alignment = Alignment(wrap_text=True)

# Base sheet
base = wb.create_sheet('Base_Mai2026')
base.sheet_view.showGridLines = False
base['A1'] = 'Base atual da operação - Maio/2026'
base['A1'].font = Font(size=16, bold=True, color=navy)
base['A2'] = 'Resumo consolidado do arquivo comissões-2026-05-base.csv para calibrar a remuneração.'
base['A2'].font = Font(color=gray)

b_headers = ['Seguradora', 'Linhas', 'Arquivos', 'Comissão líquida', 'Comissão bruta', 'Liquido/Bruto']
for c, h in enumerate(b_headers, start=1):
    cell = base.cell(row=4, column=c, value=h)
    cell.font = Font(bold=True, color=white)
    cell.fill = PatternFill(fill_type='solid', fgColor=navy)
    cell.border = box

r = 5
for insurer, d in sorted(summary.items(), key=lambda kv: (-kv[1]['liq'], kv[0])):
    base.cell(row=r, column=1, value=insurer)
    base.cell(row=r, column=2, value=d['rows'])
    base.cell(row=r, column=3, value=len(d['files']))
    base.cell(row=r, column=4, value=round(d['liq'], 2))
    base.cell(row=r, column=5, value=round(d['brut'], 2))
    base.cell(row=r, column=6, value=f"=D{r}/E{r}" if d['brut'] else '')
    for c in range(1,7):
        base.cell(row=r, column=c).border = box
    r += 1

# an overall line
base.cell(row=r+1, column=1, value='TOTAL').font = Font(bold=True)
base.cell(row=r+1, column=2, value=row_total).font = Font(bold=True)
base.cell(row=r+1, column=3, value=file_total).font = Font(bold=True)
base.cell(row=r+1, column=4, value=round(liq_total, 2)).font = Font(bold=True)
base.cell(row=r+1, column=5, value=round(brut_total, 2)).font = Font(bold=True)
base.cell(row=r+1, column=6, value=f'=D{r+1}/E{r+1}').font = Font(bold=True)
for c in range(1,7):
    base.cell(row=r+1, column=c).border = box
    base.cell(row=r+1, column=c).fill = PatternFill(fill_type='solid', fgColor=soft_gold)

# Notes sheet
notes_ws = wb.create_sheet('Leitura')
notes_ws.sheet_view.showGridLines = False
notes_ws['A1'] = 'Notas de implementação'
notes_ws['A1'].font = Font(size=16, bold=True, color=navy)
notes_list = [
    '1. Este arquivo é uma primeira versão operacional, não a política final.',
    '2. A empresa fica com 65% da comissão líquida por padrão; ajuste se o custo fixo for muito alto ou muito baixo.',
    '3. O pool comercial é dividido entre SDR, BDR e Closers para alinhar incentivo com papel real.',
    '4. O arquivo deve ser revisado quando a transcrição da empresa modelo chegar.',
    '5. Se a administradora tiver tabela própria por produto/canal, a estrutura pode ganhar regras por linha de produto.',
]
for i, line in enumerate(notes_list, start=3):
    notes_ws[f'A{i}'] = line
    notes_ws[f'A{i}'].alignment = Alignment(wrap_text=True)

# widths
widths = {
    'A': 28, 'B': 22, 'C': 18, 'D': 18, 'E': 22, 'F': 34, 'G': 24, 'H': 18, 'I': 18
}
for sheet in wb.worksheets:
    for col, width in widths.items():
        sheet.column_dimensions[col].width = width

# freeze panes
ws.freeze_panes = 'A11'
ote.freeze_panes = 'A4'
base.freeze_panes = 'A5'
notes_ws.freeze_panes = 'A3'

# number formats
for cell in ['C4','C5','C6','C7']:
    ws[cell].number_format = '#,##0.00'
for row_idx in range(20, 38):
    ws[f'B{row_idx}'].number_format = '#,##0.00'
for row_idx in range(5, 14):
    ote[f'B{row_idx}'].number_format = '#,##0.00'
    ote[f'C{row_idx}'].number_format = '#,##0.00'
    ote[f'D{row_idx}'].number_format = '#,##0.00'
    ote[f'E{row_idx}'].number_format = '0.0%'
for row_idx in range(5, r):
    base[f'D{row_idx}'].number_format = '#,##0.00'
    base[f'E{row_idx}'].number_format = '#,##0.00'
    base[f'F{row_idx}'].number_format = '0.0%'
for s in wb.worksheets:
    for row in s.iter_rows():
        for cell in row:
            cell.alignment = Alignment(vertical='top', wrap_text=True)

wb.save(out)
print(out)
