# 원고(md) → 원고(docx). 원고 원본은 drafts/NN.md (저장소에서 두 컴퓨터를 오간다).
#   python render.py drafts/01.md "<출력.docx>"
# 문법: '# ' 장 제목 · '## ' 절 · '### ' 소제목 · ':::box 제목' / ':::prompt 제목' / ':::insight 제목' … ':::' 상자
#       '[그림 …]' 그림 자리 · '- ' 목록 · '☐ ' 체크 · '| a | b |' 표 · '**굵게**' · '[확인 필요 …]' 빨간 표시 · '%% …' 저자 메모(회색)
import re
import sys

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor

NAVY, GOLD, GRAY, RED = '14213D', 'B07D12', '8A8A8A', 'C0392B'
FONT = '맑은 고딕'


def style_run(r, size=10.5, bold=False, color=None, italic=False):
    r.font.size = Pt(size); r.bold = bold; r.italic = italic
    r.font.name = FONT; r._element.rPr.rFonts.set(qn('w:eastAsia'), FONT)
    if color:
        r.font.color.rgb = RGBColor.from_string(color)


def inline(p, text, size=10.5, color=None, bold=False):
    for tok in re.split(r'(\*\*[^*]+\*\*|\[확인 필요[^\]]*\])', text):
        if not tok:
            continue
        if tok.startswith('**'):
            style_run(p.add_run(tok[2:-2]), size, True, color or NAVY)
        elif tok.startswith('[확인 필요'):
            style_run(p.add_run(tok), size - 1, True, RED)
        else:
            style_run(p.add_run(tok), size, bold, color)


def shade(cell, hexcolor):
    tcPr = cell._element.get_or_add_tcPr()
    sh = OxmlElement('w:shd'); sh.set(qn('w:val'), 'clear'); sh.set(qn('w:color'), 'auto'); sh.set(qn('w:fill'), hexcolor)
    tcPr.append(sh)


def box(d, kind, title, lines):
    fill = {'box': 'F3F1EA', 'prompt': 'EEF1F6', 'insight': 'FBF4E3'}[kind]
    t = d.add_table(rows=1, cols=1); t.alignment = WD_TABLE_ALIGNMENT.CENTER
    c = t.rows[0].cells[0]; shade(c, fill)
    p = c.paragraphs[0]
    label = {'box': '', 'prompt': '프롬프트  ', 'insight': '◆ 필로소피 인사이트 — '}[kind]
    style_run(p.add_run(label + title), 11.5 if kind == 'insight' else 10.5, True, GOLD if kind == 'insight' else NAVY)
    for ln in lines:
        q = c.add_paragraph()
        if kind == 'prompt':
            style_run(q.add_run(ln), 10, color='1F2A44')
        elif ln.startswith('- '):
            inline(q, '• ' + ln[2:])
        else:
            inline(q, ln)
    d.add_paragraph()


def table(d, rows):
    rows = [r for r in rows if not re.match(r'^\|\s*-', r)]
    cells = [[c.strip() for c in r.strip('|').split('|')] for r in rows]
    t = d.add_table(rows=len(cells), cols=len(cells[0])); t.style = 'Table Grid'
    for i, row in enumerate(cells):
        for j, v in enumerate(row):
            c = t.rows[i].cells[j]; p = c.paragraphs[0]
            if i == 0:
                shade(c, 'E8EBF2'); style_run(p.add_run(v), 10, True, NAVY)
            else:
                inline(p, v, 10)
    d.add_paragraph()


def render(src, out):
    d = Document()
    lines = open(src, encoding='utf-8').read().splitlines()
    i = 0
    while i < len(lines):
        ln = lines[i].rstrip()
        if ln.startswith(':::') and ln != ':::':
            kind, _, title = ln[3:].partition(' ')
            body = []; i += 1
            while lines[i].strip() != ':::':
                if lines[i].strip():
                    body.append(lines[i].strip())
                i += 1
            box(d, kind, title, body)
        elif ln.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append(lines[i]); i += 1
            table(d, rows); continue
        elif ln.startswith('# '):
            p = d.add_paragraph(); style_run(p.add_run(ln[2:]), 20, True, NAVY)
        elif ln.startswith('## '):
            p = d.add_paragraph(); p.paragraph_format.space_before = Pt(16); style_run(p.add_run(ln[3:]), 14, True, NAVY)
        elif ln.startswith('### '):
            p = d.add_paragraph(); p.paragraph_format.space_before = Pt(8); style_run(p.add_run(ln[4:]), 11.5, True, GOLD)
        elif ln.startswith('[그림'):
            p = d.add_paragraph(); style_run(p.add_run(ln), 10, color=GRAY, italic=True)
        elif ln.startswith('%%'):
            p = d.add_paragraph(); style_run(p.add_run('✎ ' + ln[2:].strip()), 9, color=GRAY)
        elif ln.startswith('- '):
            p = d.add_paragraph(); p.paragraph_format.left_indent = Pt(14); inline(p, '• ' + ln[2:])
        elif ln.startswith('☐ '):
            p = d.add_paragraph(); p.paragraph_format.left_indent = Pt(14); inline(p, ln)
        elif ln.strip():
            p = d.add_paragraph(); p.paragraph_format.line_spacing = 1.5; inline(p, ln)
        i += 1
    d.save(out)


if __name__ == '__main__':
    render(sys.argv[1], sys.argv[2])
    print('ok', sys.argv[2])
