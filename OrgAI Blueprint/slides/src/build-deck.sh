#!/usr/bin/env bash
# 一条命令跑完：补唯一 id → DOM 测量 → 导出 PPTX → 结构检查
# 用法：bash build-deck.sh <deck.html> <out.pptx> [workdir]
set -euo pipefail

DECK="$1"
OUT="$2"
WORK="${3:-$(dirname "$DECK")/work}"
SKILL="$HOME/.workbuddy/skills/frontend-slides-pptx"
HERE="$(cd "$(dirname "$0")" && pwd)"

# 本机已装 Chrome，优先用它，避免每次下载 Playwright 自带浏览器
export PLAYWRIGHT_EXECUTABLE_PATH="${PLAYWRIGHT_EXECUTABLE_PATH:-/c/Program Files/Google/Chrome/Application/chrome.exe}"

mkdir -p "$WORK"
BASE="$(basename "$DECK" .html)"

node "$HERE/assign-pptx-ids.mjs" "$DECK" "$WORK/$BASE.ids.html"
node "$SKILL/scripts/dom_to_schema.mjs" "$WORK/$BASE.ids.html" "$WORK/$BASE.schema.json"
node "$HERE/normalize-schema.mjs" "$WORK/$BASE.schema.json" "$WORK/$BASE.schema.norm.json"
node "$SKILL/scripts/schema_to_pptx.mjs" "$WORK/$BASE.schema.norm.json" "$OUT"
node "$SKILL/scripts/pptx_qa.mjs" qa "$OUT"
echo "BUILD_OK $OUT"
