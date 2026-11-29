#!/usr/bin/env node
// 修正字号换算：上游把 CSS px 按 ×0.72 转成 pt，但 1920×1080 画布映射到
// 13.333in（960pt）时，正确系数是 0.5 pt/px。直接用会让所有文字大 1.44 倍，
// 触发折行与压字。这里统一乘 0.5/0.72 归一到与 HTML 视觉一致。
import fs from 'node:fs/promises';
import path from 'node:path';

const [inputArg, outputArg] = process.argv.slice(2);
if (!inputArg || !outputArg) {
  console.error('Usage: node normalize-schema.mjs <schema.json> <schema.normalized.json>');
  process.exit(1);
}

const ratio = 0.5 / 0.72;
const schema = JSON.parse(await fs.readFile(path.resolve(inputArg), 'utf8'));

let touched = 0;
for (const slide of schema.slides || []) {
  for (const el of slide.elements || []) {
    if (typeof el.fs === 'number' && el.fs > 0) {
      el.fs = Math.round(el.fs * ratio * 100) / 100;
      touched += 1;
    }
  }
}

await fs.writeFile(path.resolve(outputArg), `${JSON.stringify(schema, null, 2)}\n`, 'utf8');
console.log(JSON.stringify({ output: path.resolve(outputArg), scaled: touched, ratio: Number(ratio.toFixed(4)) }, null, 2));
