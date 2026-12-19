#!/bin/bash
# Uso: tests/shot.sh "<query>" <nome>  -> tests/out/<nome>.png
cd "$(dirname "$0")/.." && mkdir -p tests/out
CH=$(find ~/.cache/ms-playwright/chromium_headless_shell-1228 -type f -name chrome-headless-shell | head -1)
timeout 60 "$CH" --no-sandbox --hide-scrollbars --window-size=${W:-900},${H:-700} --virtual-time-budget=5000 --enable-unsafe-swiftshader --use-angle=swiftshader --allow-file-access-from-files --screenshot="$PWD/tests/out/$2.png" "file://$PWD/${PAGE:-tests/view.html}?$1" 2>/dev/null >/dev/null; ls -la tests/out/$2.png | cut -c30-
