#!/usr/bin/env bash
# Renders the reel to out/silent.mp4 (video only; the voiceover is added afterwards).
set -euo pipefail
cd "$(dirname "$0")"
BROWSER="${RL_BROWSER:-$(python3 -c 'from playwright.sync_api import sync_playwright as s
with s() as p: print(p.chromium.executable_path)' 2>/dev/null || true)}"
ARGS=()
[ -n "$BROWSER" ] && ARGS+=(--browser-executable="$BROWSER")
mkdir -p out
npx remotion render src/index.tsx Reel out/silent.mp4 --codec=h264 --crf=18 --muted --log=error "${ARGS[@]}"
echo "wrote out/silent.mp4"
