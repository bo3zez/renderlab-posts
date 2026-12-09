"""Reel cover, 1080x1920 JPEG. Usage: python3 cover.py '<line 1>' '<gold line 2>' [out.jpg]
Everything sits inside the centre 1080x1350 area so the profile grid crop keeps it."""
import sys, os, asyncio
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
FONT=os.environ.get("RL_FONT", "/home/claude/carousel/font/package/files")
l1,l2=sys.argv[1],sys.argv[2]; out=sys.argv[3] if len(sys.argv)>3 else "cover.jpg"
ff="".join(f"@font-face{{font-family:Tajawal;font-weight:{w};src:url('file://{FONT}/tajawal-{k}-{w}-normal.woff2')}}" for w in (500,700,800) for k in ("arabic","latin"))
html=f'''<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>{ff}
html,body{{margin:0}}#c{{position:relative;width:1080px;height:1920px;background:radial-gradient(900px 700px at 540px 700px,#242321 0%,#181818 70%);font-family:Tajawal,sans-serif;overflow:hidden}}
svg{{position:absolute;left:340px;top:400px;width:400px;height:400px;overflow:visible}}
svg *{{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:7}}.i{{stroke:#ece6d8}}.g{{stroke:#b9a572}}
.t{{position:absolute;left:90px;right:90px;top:880px;text-align:center;direction:rtl;line-height:1.2}}
.a{{display:block;font-weight:700;font-size:92px;color:#ece6d8}}
.b{{display:inline-block;font-weight:800;font-size:150px;color:#b9a572;border-bottom:8px solid #b9a572;padding-bottom:6px}}
img{{position:absolute;left:390px;top:1300px;width:300px}}
</style></head><body><div id="c">
<svg viewBox="0 0 400 400"><path class="g" d="M40 110 V40 H110"/><path class="g" d="M290 40 H360 V110"/><path class="g" d="M360 290 V360 H290"/><path class="g" d="M110 360 H40 V290"/>
<g transform="translate(200,215)"><rect class="i" x="-78" y="-84" width="156" height="234" rx="14"/><path class="i" d="M-22 -84 V-104 M22 -84 V-104"/><rect class="i" x="-34" y="-150" width="68" height="46" rx="6"/><rect class="g" x="-40" y="-6" width="80" height="62" rx="6"/><path class="g" d="M-20 16 H20 M-20 34 H20"/></g></svg>
<div class="t"><span class="a">{l1}</span><span class="b">{l2}</span></div>
<img src="file://{HERE}/logo.png"></div></body></html>'''
open("cover.html","w").write(html)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1920})
        await pg.goto("file://"+os.path.abspath("cover.html")); await pg.wait_for_timeout(700)
        await pg.screenshot(path=out,type="jpeg",quality=92); await b.close()
asyncio.run(main())
