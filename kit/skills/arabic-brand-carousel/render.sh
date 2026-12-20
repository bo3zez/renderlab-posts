#!/bin/bash
# Renders every slide of an HTML file to 1080 x 1350 JPEGs and a contact sheet.
# Usage: bash render.sh <slides.html> <out dir>
# The HTML holds one <section class="slide"> per slide. ?s=N shows only slide N (see example/slides.html).
set -e
HTML=$(realpath "$1"); OUT=$(realpath -m "$2"); mkdir -p "$OUT"
HERE=$(cd "$(dirname "$0")" && pwd); KIT=$(cd "$HERE/../.." && pwd)
if [ ! -d "$KIT/font/package/files" ]; then
  mkdir -p "$KIT/font" && (cd "$KIT/font" && npm pack @fontsource/tajawal --silent >/dev/null && tar xzf fontsource-tajawal-*.tgz)
fi
# every font file the stylesheet names must exist, or the slides fall back to a system font
python3 - "$HERE/base.css" <<'PY'
import re, os, sys
css = sys.argv[1]; base = os.path.dirname(css)
missing = [u for u in re.findall(r'url\(([^)"]+\.woff2)\)', open(css).read()) if not os.path.exists(os.path.join(base, u))]
if missing: sys.exit('font files missing: ' + ', '.join(missing))
PY
B=${RL_BROWSER:-/opt/pw-browsers/chromium-1243/chrome-linux64/chrome}
N=$(grep -c 'class="slide' "$HTML")
for i in $(seq 1 "$N"); do
  "$B" --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1080,1350 --virtual-time-budget=3000 --allow-file-access-from-files \
    --screenshot="$OUT/$i.png" "file://$HTML?s=$i" >/dev/null 2>&1
done
python3 - "$OUT" "$N" <<'PY'
import sys, os
from PIL import Image
out, n = sys.argv[1], int(sys.argv[2]); w, h, g = 360, 450, 12
sheet = Image.new('RGB', (n*w + (n+1)*g, h + 2*g), '#3a3a3a')
for i in range(1, n+1):
    png = os.path.join(out, f'{i}.png')
    im = Image.open(png).convert('RGB')
    assert im.size == (1080, 1350), (i, im.size)
    im.save(os.path.join(out, f'{i}.jpg'), quality=93)
    os.remove(png)
    sheet.paste(im.resize((w, h)), (g + (i-1)*(w+g), g))
sheet.save(os.path.join(out, 'sheet.jpg'), quality=88)
print(n, 'slides in', out)
PY
