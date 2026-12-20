#!/bin/bash
# Uso: tests/shot.sh "<query>" <nome>   -> tests/out/<nome>.png (pagina di prova della vista 3D, Chrome headless di Windows)
cd "$(dirname "$0")/.." && mkdir -p tests/out
W=$(wslpath -w "$PWD/tests/out")
timeout 60 "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --window-size=900,560 --hide-scrollbars --virtual-time-budget=4000 \
  --user-data-dir="$W\\profile-shot" --screenshot="$W\\$2.png" "file:///$(wslpath -m "$PWD/tests/view3d.html")?$1" >/dev/null 2>&1
