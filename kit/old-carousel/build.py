#!/usr/bin/env python3
"""Render Lab carousel builder.
Usage: python3 build.py content/<name>.json out_dir
Needs: playwright (chromium), Pillow, and the Tajawal font:
  mkdir -p font && cd font && npm pack @fontsource/tajawal --silent && tar xzf fontsource-tajawal-*.tgz && cd ..
Output: out_dir/1.jpg ... N.jpg (1080x1350 JPEG, ready for Instagram) and out_dir/sheet.jpg (overview).
Slide layouts in the JSON "slides" list:
  {"layout":"cover","chip":..,"head":..,"sub":..}
  {"layout":"one","chip":..,"head":..,"text":..}
  {"layout":"two","chip":..,"head":..,"label1":..,"text1":..,"label2":..,"text2":..}
  {"layout":"shot","img":"path/to/vertical.jpg","chip":..,"head":..,"text":..}   (real ad frames only)
  {"layout":"summary","head":..,"dark":..}
"""
import sys, os, json, asyncio
from playwright.async_api import async_playwright
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__))
CARD="background:#e6ddd3;border-radius:20px;box-shadow:0 10px 24px rgba(60,45,30,0.22),inset 0 1px 0 rgba(255,255,255,0.6)"
def chip(t): return f'<div style="align-self:flex-start;background:#262424;color:#efe6dc;font-size:26px;font-weight:700;padding:10px 26px;border-radius:12px">{t}</div>'
def lab(t): return f'<div style="font-size:24px;font-weight:800;color:#4f463f;margin-bottom:8px">{t}</div>'
def body(s):
    L=s["layout"]
    if L=="cover": return f'''<div style="display:flex;flex-direction:column;gap:28px">{chip(s["chip"])}<h1 style="margin:0;font-size:68px;font-weight:800;line-height:1.25">{s["head"]}</h1><div style="{CARD};padding:30px 34px"><p style="margin:0;font-size:34px;font-weight:500;line-height:1.5">{s["sub"]}</p></div><div style="display:flex;align-items:center;gap:14px;font-size:30px;font-weight:700;color:#262424"><span>اسحب</span><svg width="44" height="24" viewBox="0 0 44 24" fill="none" stroke="#262424" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M42 12H3M12 3l-9 9 9 9"/></svg></div></div>'''
    if L=="one": return f'''<div style="display:flex;flex-direction:column;gap:26px">{chip(s["chip"])}<h1 style="margin:0;font-size:62px;font-weight:800;line-height:1.25">{s["head"]}</h1><div style="{CARD};padding:30px 34px"><p style="margin:0;font-size:34px;font-weight:500;line-height:1.5">{s["text"]}</p></div></div>'''
    if L=="two": return f'''<div style="display:flex;flex-direction:column;gap:24px">{chip(s["chip"])}<h1 style="margin:0;font-size:58px;font-weight:800;line-height:1.25">{s["head"]}</h1><div style="{CARD};padding:26px 30px">{lab(s["label1"])}<p style="margin:0;font-size:32px;font-weight:500;line-height:1.45">{s["text1"]}</p></div><div style="{CARD};padding:26px 30px">{lab(s["label2"])}<p style="margin:0;font-size:32px;font-weight:500;line-height:1.45">{s["text2"]}</p></div></div>'''
    if L=="shot": return f'''<div style="display:flex;flex-direction:row;gap:30px;align-items:flex-start"><div style="flex:0 0 340px;height:604px;border-radius:20px;overflow:hidden;box-shadow:0 12px 26px rgba(40,30,20,0.3)"><img src="file://{os.path.abspath(s["img"])}" style="display:block;width:340px;height:604px;object-fit:cover"></div><div style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;gap:20px">{chip(s["chip"])}<h1 style="margin:0;font-size:44px;font-weight:800;line-height:1.3">{s["head"]}</h1><div style="{CARD};padding:26px 28px"><p style="margin:0;font-size:30px;font-weight:500;line-height:1.5">{s["text"]}</p></div></div></div>'''
    if L=="summary": return f'''<div style="display:flex;flex-direction:column;gap:30px">{chip("الخلاصة")}<h1 style="margin:0;font-size:56px;font-weight:800;line-height:1.3">{s["head"]}</h1><div style="background:#262424;color:#efe6dc;border-radius:20px;padding:30px 34px;box-shadow:0 12px 26px rgba(40,30,20,0.35)"><p style="margin:0;font-size:44px;font-weight:800;line-height:1.3">{s["dark"]}</p></div><div style="font-size:30px;font-weight:700;color:#262424;direction:ltr;text-align:right">@renderlab.kw</div></div>'''
    raise SystemExit("unknown layout "+L)
def html(s,i,n):
    ff="".join(f"@font-face{{font-family:Tajawal;font-weight:{w};src:url('file://{HERE}/font/package/files/tajawal-{k}-{w}-normal.woff2')}}" for w in (400,500,700,800) for k in ("arabic","latin"))
    return f'''<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>{ff}body{{margin:0}}</style></head><body><div dir="rtl" style="position:relative;width:1080px;height:1350px;overflow:hidden;font-family:Tajawal,sans-serif;color:#1f1d1d;background:#d9cfc4"><img src="file://{HERE}/bg.jpg" style="position:absolute;top:0;left:0;width:1080px;height:1350px;object-fit:cover"><div id="c" style="position:absolute;top:610px;left:190px;width:820px;box-sizing:border-box">{body(s)}</div><div style="position:absolute;bottom:36px;left:70px;font-size:24px;font-weight:500;color:#4f463f;direction:ltr">{i} / {n}</div></div></body></html>'''
async def main(cfile,out):
    data=json.load(open(cfile)); slides=data["slides"]; os.makedirs(out,exist_ok=True)
    assert os.path.exists(f"{HERE}/font/package/files/tajawal-arabic-800-normal.woff2"), "font missing: see the header of this file"
    for s in slides:
        assert "راسلني" not in json.dumps(s,ensure_ascii=False), "contact call-to-action is not allowed"
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1350}); ims=[]
        for i,s in enumerate(slides,1):
            open(f"{out}/tmp.html","w").write(html(s,i,len(slides)))
            await pg.goto(f"file://{os.path.abspath(out)}/tmp.html"); await pg.wait_for_timeout(500)
            h=await pg.evaluate("document.getElementById('c').getBoundingClientRect().height")
            assert h<=660, f"slide {i} text is too long for the frame ({h:.0f}px > 660px): shorten it"
            await pg.screenshot(path=f"{out}/tmp.png"); im=Image.open(f"{out}/tmp.png").convert("RGB"); im.save(f"{out}/{i}.jpg",quality=93); ims.append(im)
        await b.close()
    os.remove(f"{out}/tmp.html"); os.remove(f"{out}/tmp.png")
    cols=3; rows=(len(ims)+2)//3; sh=Image.new("RGB",(cols*360+40,rows*450+(rows-1)*20),"white")
    for i,im in enumerate(ims): sh.paste(im.resize((360,450)),((i%3)*380,(i//3)*470))
    sh.save(f"{out}/sheet.jpg",quality=85); print("built",len(ims),"slides; caption:",data.get("caption",""))
asyncio.run(main(sys.argv[1],sys.argv[2]))
