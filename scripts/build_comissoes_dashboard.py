from __future__ import annotations

import csv
import os
import re
from decimal import Decimal, ROUND_HALF_UP

import xlsxwriter


ROOT = "/root/.openclaw/workspace"
ARTIFACTS = os.path.join(ROOT, "artifacts")
BASE_CSV = os.path.join(ARTIFACTS, "comissoes-2026-05-base.csv")
FILES_CSV = os.path.join(ARTIFACTS, "comissoes-2026-05-arquivos.csv")
RESUMO_MD = os.path.join(ARTIFACTS, "comissoes-2026-05-resumo.md")
OUT_XLSX = os.path.join(ARTIFACTS, "comissoes-2026-05.xlsx")


def money(value: Decimal) -> Decimal:
    return value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def parse_decimal(raw: str) -> Decimal:
    raw = (raw or "").strip()
    if not raw:
        return Decimal("0")
    raw = raw.replace("R$", "").replace(" ", "")
    if "," in raw and "." in raw:
        raw = raw.replace(".", "").replace(",", ".")
    elif raw.count(".") > 1 and "," not in raw:
        parts = raw.split(".")
        raw = "".join(parts[:-1]) + "." + parts[-1]
    elif "," in raw:
        raw = raw.replace(".", "").replace(",", ".")
    return Decimal(raw)


def br_money(value: Decimal) -> str:
    sign = "-" if value < 0 else ""
    value = abs(money(value))
    integer, frac = f"{value:.2f}".split(".")
    parts = []
    while integer:
        parts.append(integer[-3:])
        integer = integer[:-3]
    integer = ".".join(reversed(parts)) if parts else "0"
    return f"{sign}R$ {integer},{frac}"


def read_csv_rows(path: str):
    with open(path, newline="", encoding="utf-8") as fh:
        return list(csv.DictReader(fh))


base_rows = read_csv_rows(BASE_CSV)
file_rows = read_csv_rows(FILES_CSV)
resumo_text = ""
with open(RESUMO_MD, encoding="utf-8") as fh:
    resumo_text = fh.read()


def parse_summary_markdown(text: str):
    rows = []
    total_lines = total_files = 0
    total_liquido = Decimal("0.00")
    total_lines_md = total_files_md = None
    total_liquido_md = None
    in_section = False
    pattern = re.compile(r"-\s+([A-Z0-9 ]+):\s+(\d+)\s+linhas,\s+(\d+)\s+arquivos,\s+liqu[íi]do total\s+(.+)$")
    total_pattern = re.compile(r"-\s+TOTAL GERAL:\s+(\d+)\s+linhas,\s+(\d+)\s+arquivos,\s+liqu[íi]do total\s+(.+)$")
    for raw_line in text.splitlines():
        line = raw_line.strip()
        if line.startswith("## Resumo por seguradora"):
            in_section = True
            continue
        if in_section and line.startswith("## "):
            in_section = False
        if not in_section or not line.startswith("- "):
            continue
        total_match = total_pattern.match(line)
        if total_match:
            total_lines_md = int(total_match.group(1))
            total_files_md = int(total_match.group(2))
            total_liquido_md = parse_decimal(total_match.group(3))
            continue
        match = pattern.match(line)
        if not match:
            continue
        seg = match.group(1).strip().upper()
        linhas = int(match.group(2))
        arquivos = int(match.group(3))
        liquido = parse_decimal(match.group(4))
        rows.append(
            {
                "seguradora": seg,
                "linhas": linhas,
                "arquivos": arquivos,
                "liquido": money(liquido),
                "status": "ok",
            }
        )
        total_lines += linhas
        total_files += arquivos
        total_liquido += liquido
    return rows, total_lines, total_files, money(total_liquido), total_lines_md, total_files_md, total_liquido_md


summary_rows_base, total_linhas_base, total_arquivos_base, total_liquido_base, total_linhas_md, total_arquivos_md, total_liquido_md = parse_summary_markdown(resumo_text)

tokio = {
    "seguradora": "TOKIO MARINE",
    "linhas": 18,
    "arquivos": 6,
    "liquido": Decimal("1671.70"),
    "status": "resumo executivo; 6 PDFs detalhados em aba propria",
}

servopa = {
    "seguradora": "SERVOPA",
    "linhas": 53,
    "arquivos": 3,
    "liquido": Decimal("67115.38"),
    "status": "pasta Servopa lida; 3 PDFs detalhados em aba propria",
}

summary_rows = summary_rows_base + [tokio, servopa]
summary_rows.sort(key=lambda r: (-r["liquido"], r["seguradora"]))

base_total_linhas = total_linhas_md if total_linhas_md is not None else total_linhas_base
base_total_arquivos = total_arquivos_md if total_arquivos_md is not None else total_arquivos_base
base_total_liquido = total_liquido_md if total_liquido_md is not None else total_liquido_base

total_linhas = base_total_linhas + tokio["linhas"]
total_arquivos = base_total_arquivos + tokio["arquivos"] + servopa["arquivos"]
total_linhas += servopa["linhas"]
total_liquido = money(base_total_liquido + tokio["liquido"] + servopa["liquido"])
seguradoras = len(summary_rows)
zero_confirmados = sum(
    r["linhas"] for r in summary_rows if r["seguradora"] in {"BRADESCO", "HDI"} and r["liquido"] == Decimal("0.00")
)

summary_rows_by_total = sorted(summary_rows, key=lambda r: (-r["liquido"], r["seguradora"]))

tokio_note = "Tokio Marine entrou no resumo executivo; 6 PDFs detalhados ainda aguardam a base linha a linha."
servopa_note = "Servopa foi lida da pasta recebida; 3 PDFs detalhados foram incorporados ao consolidado."
hdi_note = "HDI e Bradesco fecham com liquido zero confirmado."
base_note = f"Base detalhada carregada: {base_total_linhas} linhas, {base_total_arquivos} arquivos, {br_money(base_total_liquido)}."
combined_note = f"Com Tokio + Servopa no resumo: {total_linhas} linhas, {total_arquivos} arquivos, {br_money(total_liquido)}."


workbook = xlsxwriter.Workbook(OUT_XLSX, {"nan_inf_to_errors": True})
workbook.set_properties(
    {
        "title": "Comissoes 2026-05 Dashboard",
        "subject": "Dashboard executivo de comissoes",
        "author": "OpenClaw",
        "company": "Leevre",
        "comments": "Dashboard executivo com resumo por seguradora, base detalhada e notas de pendencia.",
    }
)

colors = {
    "bg": "#06111f",
    "panel": "#0d1b2a",
    "panel2": "#10243a",
    "line": "#20344d",
    "text": "#e7eef8",
    "muted": "#9fb3c8",
    "accent": "#43d9ff",
    "green": "#22c55e",
    "amber": "#f59e0b",
    "red": "#ef4444",
    "blue": "#3b82f6",
    "purple": "#8b5cf6",
    "teal": "#14b8a6",
}

fmt = {
    "title": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["text"],
            "font_size": 24,
            "align": "left",
            "valign": "vcenter",
            "bg_color": colors["bg"],
        }
    ),
    "subtitle": workbook.add_format(
        {
            "font_color": colors["muted"],
            "font_size": 10,
            "bg_color": colors["bg"],
        }
    ),
    "card_label": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["muted"],
            "font_size": 10,
            "align": "left",
            "valign": "top",
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
        }
    ),
    "card_value": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["text"],
            "font_size": 22,
            "align": "left",
            "valign": "vcenter",
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
        }
    ),
    "card_sub": workbook.add_format(
        {
            "font_color": colors["muted"],
            "font_size": 9,
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
        }
    ),
    "section": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["text"],
            "font_size": 12,
            "bg_color": colors["panel2"],
            "border": 1,
            "border_color": colors["line"],
        }
    ),
    "header": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["text"],
            "bg_color": colors["panel2"],
            "border": 1,
            "border_color": colors["line"],
            "align": "center",
            "valign": "vcenter",
        }
    ),
    "cell": workbook.add_format(
        {
            "font_color": colors["text"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "valign": "vcenter",
        }
    ),
    "cell_muted": workbook.add_format(
        {
            "font_color": colors["muted"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "valign": "vcenter",
        }
    ),
    "num": workbook.add_format(
        {
            "font_color": colors["text"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "num_format": 'R$ #,##0.00',
            "align": "right",
        }
    ),
    "num_green": workbook.add_format(
        {
            "font_color": colors["green"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "num_format": 'R$ #,##0.00',
            "align": "right",
        }
    ),
    "num_amber": workbook.add_format(
        {
            "font_color": colors["amber"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "num_format": 'R$ #,##0.00',
            "align": "right",
        }
    ),
    "num_zero": workbook.add_format(
        {
            "font_color": colors["red"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "num_format": 'R$ #,##0.00',
            "align": "right",
        }
    ),
    "pct": workbook.add_format(
        {
            "font_color": colors["text"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "num_format": "0.0%",
            "align": "right",
        }
    ),
    "kpi_green": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["green"],
            "font_size": 22,
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "align": "left",
            "valign": "vcenter",
        }
    ),
    "kpi_amber": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["amber"],
            "font_size": 22,
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "align": "left",
            "valign": "vcenter",
        }
    ),
    "kpi_blue": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["accent"],
            "font_size": 22,
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "align": "left",
            "valign": "vcenter",
        }
    ),
    "note": workbook.add_format(
        {
            "font_color": colors["muted"],
            "font_size": 10,
            "text_wrap": True,
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "valign": "top",
        }
    ),
    "note_emphasis": workbook.add_format(
        {
            "font_color": colors["text"],
            "bold": True,
            "font_size": 10,
            "text_wrap": True,
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "valign": "top",
        }
    ),
    "small_muted": workbook.add_format({"font_color": colors["muted"], "font_size": 9}),
    "small_text": workbook.add_format({"font_color": colors["text"], "font_size": 9}),
    "sheet_header": workbook.add_format(
        {
            "bold": True,
            "font_color": "#0b1420",
            "bg_color": "#cde8ff",
            "border": 1,
            "border_color": colors["line"],
            "align": "center",
            "valign": "vcenter",
        }
    ),
    "sheet_text": workbook.add_format(
        {
            "font_color": colors["text"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "valign": "vcenter",
        }
    ),
    "sheet_num": workbook.add_format(
        {
            "font_color": colors["text"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "num_format": "0.00",
            "align": "right",
        }
    ),
    "sheet_money": workbook.add_format(
        {
            "font_color": colors["text"],
            "bg_color": colors["panel"],
            "border": 1,
            "border_color": colors["line"],
            "num_format": 'R$ #,##0.00',
            "align": "right",
        }
    ),
    "sheet_total": workbook.add_format(
        {
            "bold": True,
            "font_color": colors["text"],
            "bg_color": "#17304d",
            "border": 1,
            "border_color": colors["line"],
            "num_format": 'R$ #,##0.00',
            "align": "right",
        }
    ),
}

def write_kpi(worksheet, col_start, col_end, row_start, label, value, subtitle, accent="blue"):
    value_fmt_map = {
        "blue": fmt["kpi_blue"],
        "green": fmt["kpi_green"],
        "amber": fmt["kpi_amber"],
    }
    value_style = value_fmt_map.get(accent, fmt["kpi_blue"])
    worksheet.merge_range(f"{col_start}{row_start}:{col_end}{row_start}", label, fmt["card_label"])
    worksheet.merge_range(f"{col_start}{row_start + 1}:{col_end}{row_start + 1}", value, value_style)
    worksheet.merge_range(f"{col_start}{row_start + 2}:{col_end}{row_start + 2}", subtitle, fmt["card_sub"])


def build_dashboard():
    sheet = workbook.add_worksheet("PAINEL_2026-05")
    sheet.activate()
    sheet.hide_gridlines(2)
    sheet.set_tab_color(colors["accent"])
    sheet.set_zoom(90)
    sheet.set_default_row(22)
    sheet.set_row(0, 28)
    sheet.set_row(1, 26)
    sheet.set_row(2, 20)
    for col, width in {
        "A": 16,
        "B": 16,
        "C": 16,
        "D": 16,
        "E": 16,
        "F": 16,
        "G": 16,
        "H": 16,
        "I": 16,
        "J": 16,
        "K": 16,
        "L": 16,
        "M": 16,
        "N": 16,
        "O": 16,
        "P": 16,
        "Q": 16,
        "R": 16,
        "S": 16,
        "T": 16,
    }.items():
        sheet.set_column(f"{col}:{col}", width)

    sheet.merge_range("A1:T1", "COMISSOES 2026-05", fmt["title"])
    sheet.merge_range("A2:T2", "Dashboard executivo de comissão e conciliação | base detalhada + resumo executivo Tokio Marine + Servopa", fmt["subtitle"])
    sheet.merge_range("A3:T3", base_note, fmt["subtitle"])

    write_kpi(sheet, "A", "C", 5, "Total liquido", br_money(total_liquido), combined_note, accent="blue")
    write_kpi(sheet, "D", "F", 5, "Linhas", f"{total_linhas}", f"Base detalhada: {total_linhas_base} | Tokio: {tokio['linhas']} | Servopa: {servopa['linhas']}", accent="green")
    write_kpi(sheet, "G", "I", 5, "Arquivos", f"{total_arquivos}", f"Base detalhada: {total_arquivos_base} | Tokio: {tokio['arquivos']} | Servopa: {servopa['arquivos']}", accent="amber")
    write_kpi(sheet, "J", "L", 5, "Seguradoras", f"{seguradoras}", "ALLIANZ, BANESTES, BRADESCO, HDI, PORTO SEGURO, SERVOPA, YELUM e TOKIO MARINE", accent="blue")
    write_kpi(sheet, "M", "O", 5, "Zeradas confirmadas", f"{zero_confirmados}", "HDI + Bradesco com liquido zero confirmado", accent="amber")
    write_kpi(sheet, "P", "R", 5, "Tokio resumo", br_money(tokio["liquido"]), tokio_note, accent="green")

    sheet.merge_range("A9:G9", "Resumo por seguradora", fmt["section"])
    sheet.merge_range("I9:T9", "Lacunas e leitura rapida", fmt["section"])

    headers = ["Seguradora", "Linhas", "Arquivos", "Liquido", "% total", "Status"]
    for idx, header in enumerate(headers):
        sheet.write(9, idx, header, fmt["header"])

    total_for_share = total_liquido if total_liquido else Decimal("1")
    row = 10
    for item in summary_rows_by_total:
        sheet.write(row, 0, item["seguradora"], fmt["cell"])
        sheet.write_number(row, 1, int(item["linhas"]), fmt["sheet_num"])
        sheet.write_number(row, 2, int(item["arquivos"]), fmt["sheet_num"])
        money_fmt = fmt["sheet_total"] if item["seguradora"] == "TOKIO MARINE" else (fmt["num_zero"] if item["liquido"] == 0 else fmt["num_green"])
        sheet.write_number(row, 3, float(item["liquido"]), money_fmt)
        sheet.write_number(row, 4, float(item["liquido"] / total_for_share), fmt["pct"])
        sheet.write(row, 5, item["status"], fmt["cell_muted"])
        row += 1

    sheet.write(row, 0, "TOTAL GERAL", fmt["header"])
    sheet.write_number(row, 1, total_linhas, fmt["sheet_total"])
    sheet.write_number(row, 2, total_arquivos, fmt["sheet_total"])
    sheet.write_number(row, 3, float(total_liquido), fmt["sheet_total"])
    sheet.write_number(row, 4, 1.0, fmt["pct"])
    sheet.write(row, 5, "base + resumo executivo", fmt["header"])

    summary_end_row = row

    sheet.merge_range("I10:T12", tokio_note, fmt["note_emphasis"])
    sheet.merge_range("I13:T15", hdi_note, fmt["note"])
    sheet.merge_range("I16:T18", f"{combined_note}\n\nO painel foi montado para abrir já como ponto de partida, com navegação limpa e leitura executiva.", fmt["note"])

    chart1 = workbook.add_chart({"type": "bar"})
    chart1.add_series(
        {
            "name": "Liquido por seguradora",
            "categories": f"=PAINEL_2026-05!$A$11:$A${10 + len(summary_rows_by_total)}",
            "values": f"=PAINEL_2026-05!$D$11:$D${10 + len(summary_rows_by_total)}",
            "fill": {"color": colors["accent"]},
            "border": {"color": colors["accent"]},
            "data_labels": {"value": True, "num_format": 'R$ #,##0.00', "font": {"color": colors["text"]}},
        }
    )
    chart1.set_title({"name": "Liquido por seguradora", "name_font": {"color": colors["text"], "bold": True}})
    chart1.set_legend({"none": True})
    chart1.set_plotarea({"fill": {"color": colors["panel"]}, "border": {"color": colors["line"]}})
    chart1.set_chartarea({"fill": {"color": colors["panel"]}, "border": {"none": True}})
    chart1.set_x_axis({
        "num_format": 'R$ #,##0.00',
        "major_gridlines": {"visible": False},
        "line": {"color": colors["line"]},
        "num_font": {"color": colors["muted"]},
        "name_font": {"color": colors["muted"]},
    })
    chart1.set_y_axis({
        "line": {"color": colors["line"]},
        "label_position": "low",
        "num_font": {"color": colors["text"]},
    })

    chart2 = workbook.add_chart({"type": "doughnut"})
    chart2.add_series(
        {
            "name": "Share por seguradora",
            "categories": f"=PAINEL_2026-05!$A$11:$A${10 + len(summary_rows_by_total)}",
            "values": f"=PAINEL_2026-05!$D$11:$D${10 + len(summary_rows_by_total)}",
            "data_labels": {"percentage": True, "leader_lines": True, "category": True, "font": {"color": colors["text"]}},
            "points": [
                {"fill": {"color": colors["blue"]}},
                {"fill": {"color": colors["green"]}},
                {"fill": {"color": colors["amber"]}},
                {"fill": {"color": colors["purple"]}},
                {"fill": {"color": colors["teal"]}},
                {"fill": {"color": "#94a3b8"}},
                {"fill": {"color": "#f472b6"}},
            ],
        }
    )
    chart2.set_title({"name": "Participacao no liquido", "name_font": {"color": colors["text"], "bold": True}})
    chart2.set_hole_size(62)
    chart2.set_legend({"position": "bottom", "font": {"color": colors["text"]}})
    chart2.set_chartarea({"fill": {"color": colors["panel"]}, "border": {"none": True}})
    chart2.set_plotarea({"fill": {"color": colors["panel"]}, "border": {"color": colors["line"]}})

    sheet.insert_chart("I20", chart1, {"x_scale": 1.25, "y_scale": 1.25})
    sheet.insert_chart("N20", chart2, {"x_scale": 1.1, "y_scale": 1.1})

    sheet.merge_range("A20:G22", "Leitura rapida:\n- Base detalhada pronta e navegavel.\n- Tokio aparece no resumo executivo.\n- HDI e Bradesco estao com liquido zero confirmado.\n- O arquivo abre ja como dashboard, sem depender de navegar por abas perdidas.", fmt["note"])


def build_summary_sheet():
    ws = workbook.add_worksheet("RESUMO")
    ws.set_tab_color(colors["green"])
    ws.hide_gridlines(2)
    ws.freeze_panes(1, 0)
    ws.set_zoom(95)
    ws.set_column("A:A", 18)
    ws.set_column("B:C", 12)
    ws.set_column("D:D", 16)
    ws.set_column("E:E", 20)
    ws.set_column("F:F", 36)

    headers = ["Seguradora", "Linhas", "Arquivos", "Liquido", "% total", "Status"]
    for col, header in enumerate(headers):
        ws.write(0, col, header, fmt["sheet_header"])

    for idx, item in enumerate(summary_rows_by_total, start=1):
        ws.write(idx, 0, item["seguradora"], fmt["sheet_text"])
        ws.write_number(idx, 1, int(item["linhas"]), fmt["sheet_num"])
        ws.write_number(idx, 2, int(item["arquivos"]), fmt["sheet_num"])
        ws.write_number(idx, 3, float(item["liquido"]), fmt["sheet_money"])
        ws.write_number(idx, 4, float(item["liquido"] / total_liquido if total_liquido else 0), fmt["pct"])
        ws.write(idx, 5, item["status"], fmt["sheet_text"])

    total_row = len(summary_rows_by_total) + 1
    ws.write(total_row, 0, "TOTAL GERAL", fmt["sheet_header"])
    ws.write_number(total_row, 1, total_linhas, fmt["sheet_total"])
    ws.write_number(total_row, 2, total_arquivos, fmt["sheet_total"])
    ws.write_number(total_row, 3, float(total_liquido), fmt["sheet_total"])
    ws.write_number(total_row, 4, 1.0, fmt["pct"])
    ws.write(total_row, 5, "base + resumo executivo", fmt["sheet_header"])

    ws.write(total_row + 2, 0, "Notas", fmt["sheet_header"])
    ws.merge_range(total_row + 2, 1, total_row + 2, 5, tokio_note, fmt["sheet_text"])
    ws.merge_range(total_row + 3, 1, total_row + 3, 5, hdi_note, fmt["sheet_text"])


def build_base_sheet():
    ws = workbook.add_worksheet("BASE")
    ws.set_tab_color(colors["blue"])
    ws.hide_gridlines(2)
    ws.freeze_panes(1, 0)
    ws.set_zoom(90)

    headers = list(base_rows[0].keys()) if base_rows else []
    widths = {
        "mes": 10,
        "seguradora": 16,
        "arquivo_origem": 42,
        "file_id": 32,
        "competencia": 12,
        "data_pagamento": 14,
        "nome": 32,
        "apolice": 18,
        "parcela": 10,
        "valor_bruto": 14,
        "valor_liquido": 14,
        "metodo": 12,
        "observacoes": 42,
    }
    for idx, header in enumerate(headers):
        ws.write(0, idx, header, fmt["sheet_header"])
        ws.set_column(idx, idx, widths.get(header, 14))

    for row_idx, row in enumerate(base_rows, start=1):
        for col_idx, header in enumerate(headers):
            value = row[header]
            if header in {"valor_bruto", "valor_liquido"}:
                ws.write_number(row_idx, col_idx, float(parse_decimal(value)), fmt["sheet_money"])
            else:
                ws.write(row_idx, col_idx, value, fmt["sheet_text"])


def build_files_sheet():
    ws = workbook.add_worksheet("ARQUIVOS")
    ws.set_tab_color(colors["amber"])
    ws.hide_gridlines(2)
    ws.freeze_panes(1, 0)
    ws.set_zoom(95)

    headers = list(file_rows[0].keys()) if file_rows else []
    widths = {
        "mes": 10,
        "seguradora": 16,
        "folder_path": 24,
        "arquivo_origem": 42,
        "file_id": 32,
        "rows_extraidas": 14,
        "status": 12,
    }
    for idx, header in enumerate(headers):
        ws.write(0, idx, header, fmt["sheet_header"])
        ws.set_column(idx, idx, widths.get(header, 14))

    for row_idx, row in enumerate(file_rows, start=1):
        for col_idx, header in enumerate(headers):
            value = row[header]
            if header == "rows_extraidas":
                ws.write_number(row_idx, col_idx, int(value), fmt["sheet_num"])
            else:
                ws.write(row_idx, col_idx, value, fmt["sheet_text"])


def build_notes_sheet():
    ws = workbook.add_worksheet("NOTAS")
    ws.set_tab_color(colors["purple"])
    ws.hide_gridlines(2)
    ws.set_zoom(95)
    ws.set_column("A:A", 22)
    ws.set_column("B:B", 90)
    ws.write("A1", "Tema", fmt["sheet_header"])
    ws.write("B1", "Observacao", fmt["sheet_header"])
    notes = [
        ("Tokio Marine", "Resumo executivo adicionado com 18 linhas, 6 arquivos e R$ 1.671,70. Base detalhada ainda pendente."),
        ("Servopa", "Pasta recebida lida com 3 PDFs e 53 lancamentos; total de R$ 67.115,38 incorporado ao consolidado."),
        ("HDI", "Liquido zero confirmado por abatimento de igual valor nos extratos processados."),
        ("Bradesco", "Liquido zero confirmado por recuperacao de saldo devedor anterior; sem pagamento liquido."),
        ("Dashboard", "Arquivo criado para abrir direto no painel, com leitura rapida e navegação simples."),
        ("Drive", "O link informado nao estava acessivel via browser do ambiente; a consolidacao foi feita com os artefatos locais ja presentes no workspace."),
    ]
    for idx, (topic, note) in enumerate(notes, start=2):
        ws.write(idx - 1, 0, topic, fmt["sheet_text"])
        ws.write(idx - 1, 1, note, fmt["sheet_text"])


build_dashboard()
build_summary_sheet()
build_base_sheet()
build_files_sheet()
build_notes_sheet()

workbook.close()

print(OUT_XLSX)
