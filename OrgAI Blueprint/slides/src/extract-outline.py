# -*- coding: utf-8 -*-
"""从 deck HTML 抽取逐页标题、导语与演讲备注，生成策划对照表。"""
import io, re, sys, html

def strip_tags(s):
    s = re.sub(r'<br\s*/?>', ' ', s)
    s = re.sub(r'<[^>]+>', '', s)
    return html.unescape(s).replace('\u00a0', ' ').strip()

def grab(block, cls):
    m = re.search(r'<div class="%s"[^>]*>(.*?)</div>' % cls, block, re.S)
    return strip_tags(m.group(1)) if m else ''

def main(src, out, title):
    s = io.open(src, encoding='utf-8').read()
    secs = re.findall(r'<section class="slide[^"]*".*?</section>', s, re.S)
    lines = ['# %s 逐页对照表' % title, '',
             '由构建脚本自 `%s` 抽取，用于核对每页标题与演讲备注是否与正文一致。修改内容请改 HTML 源，不要直接改本文件。' % src.split('/')[-1],
             '', '| 页码 | 栏目 | 页面标题 | 演讲备注 |', '|---|---|---|---|']
    for i, sec in enumerate(secs, 1):
        kick = grab(sec, 'kick')
        h1s = re.findall(r'<div class="h1"[^>]*>(.*?)</div>', sec, re.S)
        if h1s:
            head = ' '.join(strip_tags(h) for h in h1s)
        else:
            head = grab(sec, 'h1-l') or grab(sec, 'h1')
        note = re.search(r'<template class="speaker-notes">(.*?)</template>', sec, re.S)
        note = strip_tags(note.group(1)) if note else ''
        lines.append('| %d | %s | %s | %s |' % (i, kick, head, note))
    io.open(out, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print(out, len(secs), 'pages')

main(sys.argv[1], sys.argv[2], sys.argv[3])
