#!/usr/bin/env node
// 为 deck HTML 内每个带 class 的元素补上唯一的 data-pptx-id。
// 原因：DOM 测量器对未标 id 的元素按「class 名 + 页内序号」自动命名，
// 跨页会重名，而 pptx_qa 会因此判失败。这里按「页号-序号」预先生成唯一 id。
import fs from 'node:fs/promises';
import path from 'node:path';

const [inputArg, outputArg] = process.argv.slice(2);
if (!inputArg || !outputArg) {
  console.error('Usage: node assign-pptx-ids.mjs <deck.html> <deck.ids.html>');
  process.exit(1);
}

const html = await fs.readFile(path.resolve(inputArg), 'utf8');
const parts = html.split(/(?=<section\b)/);
let total = 0;

const out = parts.map((part) => {
  const slideMatch = part.match(/data-slide-id="([^"]+)"/);
  if (!slideMatch) return part;
  let n = 0;
  // 只处理开始标签里的属性，避免误改正文
  return part.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*\/?>/g, (tag, name, attrs) => {
    // 覆盖两类会被测量器自动收进来的元素：带 class 的容器，以及内联 SVG
    const covered = /\bclass="/.test(attrs) || /^svg$/i.test(name);
    if (!covered) return tag;
    if (/\bdata-pptx-id="/.test(attrs)) return tag;
    n += 1;
    total += 1;
    return `<${name}${attrs} data-pptx-id="${slideMatch[1]}-${n}">`;
  });
}).join('');

await fs.mkdir(path.dirname(path.resolve(outputArg)), { recursive: true });
await fs.writeFile(path.resolve(outputArg), out, 'utf8');
console.log(JSON.stringify({ output: path.resolve(outputArg), assigned: total }, null, 2));
