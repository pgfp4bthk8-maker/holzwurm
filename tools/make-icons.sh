#!/bin/sh
# Erzeugt die App-Symbole aus tools/icon.html (Hugo).
# Voraussetzung: Vorschau-Server läuft auf Port 8123, Edge und Python mit Pillow sind installiert.
# Aufruf in Git Bash im Projektordner:  sh tools/make-icons.sh
# Pfade zu Edge und Python können über EDGE und PY gesetzt werden.

EDGE="${EDGE:-/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe}"
PY="${PY:-python}"

"$EDGE" --headless=old --disable-gpu --hide-scrollbars --window-size=512,512 \
  --virtual-time-budget=3000 --screenshot="$(pwd -W 2>/dev/null || pwd)/icons/icon-512.png" \
  "http://localhost:8123/tools/icon.html"

"$PY" -c "
from PIL import Image
im = Image.open('icons/icon-512.png').convert('RGB')
im.save('icons/icon-512.png')
im.resize((192, 192), Image.LANCZOS).save('icons/icon-192.png')
im.resize((180, 180), Image.LANCZOS).save('icons/apple-touch-icon.png')
print('Symbole erstellt')
"
