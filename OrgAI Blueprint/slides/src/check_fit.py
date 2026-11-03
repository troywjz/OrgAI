# -*- coding: utf-8 -*-
"""估算每个文本框换行后的高度，找出真正会溢出框底的文字。"""
import sys, unicodedata
from pptx import Presentation
from pptx.util import Pt

EMU_PT = 12700.0

def cw(ch, fs):
    return fs * (1.0 if unicodedata.east_asian_width(ch) in ('W','F') else 0.52)

def wrap_lines(txt, fs, avail_pt):
    lines = []
    for raw in txt.split('\n'):
        cur, w = '', 0.0
        for ch in raw:
            c = cw(ch, fs)
            if w + c > avail_pt and cur:
                lines.append(cur); cur, w = ch, c
            else:
                cur += ch; w += c
        lines.append(cur)
    return lines

def main(path):
    prs = Presentation(path)
    bad = 0
    for idx, s in enumerate(prs.slides, 1):
        for sh in s.shapes:
            if not sh.has_text_frame: continue
            t = sh.text_frame.text.strip()
            if not t: continue
            fs = None; mult = 1.0
            for p in sh.text_frame.paragraphs:
                if p.line_spacing:
                    mult = max(mult, float(p.line_spacing) if isinstance(p.line_spacing, float) else 1.0)
                for r in p.runs:
                    if r.font.size: fs = max(fs or 0, r.font.size.pt)
            fs = fs or 12.0
            avail = sh.width / EMU_PT
            lines = wrap_lines(t, fs, avail)
            lh = fs * 1.32 * mult
            need_h = len(lines) * lh
            have_h = sh.height / EMU_PT
            if need_h > have_h + fs * 0.45:
                bad += 1
                print(f"p{idx:02d} H-OVER: {t[:22]!r} lines={len(lines)} need={need_h:.0f}pt have={have_h:.0f}pt fs={fs:.1f} w={avail:.0f}")
    print("TOTAL", bad)

main(sys.argv[1])
