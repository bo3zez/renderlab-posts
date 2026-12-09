import asyncio, subprocess, json, os
from playwright.async_api import async_playwright
D=json.load(open('scenes.json'))["duration"]; FPS=30; N=int(D*FPS)
async def main():
    ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-","-c:v","libx264","-crf","17","-preset","medium","-pix_fmt","yuv420p","-movflags","+faststart","silent.tmp.mp4"],stdin=subprocess.PIPE)
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1080,"height":1920})
        await pg.goto("file://"+os.path.abspath("reel.html")); await pg.wait_for_timeout(800)
        for i in range(N):
            await pg.evaluate(f"setT({i/FPS})")
            ff.stdin.write(await pg.screenshot(type="jpeg",quality=92))
        await b.close()
    ff.stdin.close(); assert ff.wait()==0
    import os; os.rename("silent.tmp.mp4","silent.mp4")
asyncio.run(main())
