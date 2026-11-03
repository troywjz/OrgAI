# -*- coding: utf-8 -*-
"""检测 PPTX 里两类版式风险：文字超框、文字框互相重叠。"""
import sys, unicodedata
from pptx import Presentation

def is_wide(ch):
    return unicodedata.east_asian_width(ch) in ('W','F')

def est_width(txt, fs):
    """粗略估算单行文本宽度（单位 pt）"""
    w=0.0
    for ch in txt:
        w += fs*1.0 if is_wide(ch) else fs*0.55
    return w

def main(path):
    prs=Presentation(path)
    SW=prs.slide_width; SH=prs.slide_height
    issues=[]
    for idx, s in enumerate(prs.slides, 1):
        texts=[]
        for sh in s.shapes:
            if not sh.has_text_frame: continue
            t=sh.text_frame.text.strip()
            if not t: continue
            fs=None
            for p in sh.text_frame.paragraphs:
                for r in p.runs:
                    if r.font.size: fs=max(fs or 0, r.font.size.pt)
            fs = fs or 12.0
            lines=t.split('\n')
            longest=max(lines, key=lambda l: est_width(l, fs))
            # 容差：允许 4% 与 4pt
            need=est_width(longest, fs)
            avail=(sh.width/914400)*72
            if need > avail*1.04+4:
                issues.append((idx,'OVERFLOW', f"{t[:24]!r} 需≈{need:.0f}pt 框宽{avail:.0f}pt fs={fs:.1f}"))
            texts.append((sh, t, fs))
        # 文本框重叠
        for i in range(len(texts)):
            for j in range(i+1, len(texts)):
                a,ta,fa=texts[i]; b,tb,fb=texts[j]
                ax,ay,aw,ah=a.left,a.top,a.width,a.height
                bx,by,bw,bh=b.left,b.top,b.width,b.height
                ox=min(ax+aw,bx+bw)-max(ax,bx)
                oy=min(ay+ah,by+bh)-max(ay,by)
                if ox>0 and oy>0:
                    area=ox*oy
                    small=min(aw*ah,bw*bh)
                    if small>0 and area/small>0.30 and (fa or 12)>6 and (fb or 12)>6:
                        issues.append((idx,'OVERLAP', f"{ta[:16]!r} × {tb[:16]!r} 重叠{area/small*100:.0f}%"))
    for i,(p,k,m) in enumerate(issues):
        print(f"p{p:02d} {k}: {m}")
    print(f"TOTAL {len(issues)}")

main(sys.argv[1])
