import os, asyncio
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__)); FONT="/home/claude/carousel/font/package/files"
ff="".join(f"@font-face{{font-family:Tajawal;font-weight:{w};src:url('file://{FONT}/tajawal-{k}-{w}-normal.woff2')}}" for w in (500,700,800) for k in ("arabic","latin"))
H=f'''<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>{ff}
html,body{{margin:0}}#c{{position:relative;width:1080px;height:1920px;background:radial-gradient(900px 800px at 540px 760px,#27251f 0%,#181818 72%);font-family:Tajawal,sans-serif;overflow:hidden;direction:rtl}}
svg{{position:absolute;left:290px;top:330px;width:500px;height:640px;overflow:visible}}svg *{{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:8}}
.i{{stroke:#ece6d8}}.g{{stroke:#b9a572}}.d{{stroke:#4a4741}}
.t{{position:absolute;left:60px;right:60px;top:1030px;text-align:center;line-height:1.15}}
  .a{{display:block;font-weight:800;font-size:190px;color:#b9a572}}.b{{display:block;font-weight:700;font-size:64px;color:#ece6d8;margin-top:8px}}
img{{position:absolute;left:455px;top:1440px;width:170px}}
</style></head><body><div id="c">
<svg viewBox="0 0 500 640"><rect class="i" x="110" y="20" width="280" height="560" rx="40"/><path class="i" d="M205 56 H295"/>
<circle class="d" cx="250" cy="300" r="150" style="stroke-width:16"/><path class="g" d="M250 150 A150 150 0 0 1 400 300" style="stroke-width:16"/>
<g transform="translate(250,305) scale(0.78)"><rect class="i" x="-78" y="-84" width="156" height="234" rx="14"/><path class="i" d="M-22 -84 V-104 M22 -84 V-104"/><rect class="i" x="-34" y="-150" width="68" height="46" rx="6"/><rect class="g" x="-40" y="-6" width="80" height="62" rx="6"/><path class="g" d="M-20 16 H20 M-20 34 H20"/></g>
<path class="g" d="M430 120 L470 80 M450 200 H500 M380 90 V40" style="stroke-width:7"/></svg>
<div class="t"><span class="a">أول ثواني</span><span class="b">تحدد إذا المشاهد يكمل أو يسحب</span></div>
</div></body></html>'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1920})
        open("cover.html","w").write(H); await pg.goto("file://"+os.path.abspath("cover.html")); await pg.wait_for_timeout(700)
        await pg.screenshot(path="cover.jpg",type="jpeg",quality=92); await b.close()
asyncio.run(main())
