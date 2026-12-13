---
name: remotion-motion-reel
description: Use when Saud wants a Render Lab motion graphics reel built with Remotion (React video): Arabic headline over interface-like visuals on a dark stage, voiceover reels for Instagram (ريلز موشن، موشن جرافيك، Remotion، ريموشن).
---

# Remotion motion reel (Render Lab), look v2

Builds Render Lab's narrated motion graphics reels with Remotion. Everything around the picture is described in `kit/reel/README.md` (voiceover, word timings, adding the audio, upload). This file describes the picture.

Reply to Saud in Kuwaiti Arabic, short, result first. Do the work and report the result; do not lay out plans.

## The look (adopted by Saud on 2026-12-13 for every future video)

Saud sent a reference reel and said: "افهم طريقه وشكل والوان وحرك… ابي نفس نظام مو نفسه بظبط", then about the test made from it: "هذا النظام وطريقه فيديو يديد والستايل طبقه على كل فيديوات مستقبليه". The system, which the template already implements:

1. **One dark stage for the whole reel.** Near-black, one warm glow behind the visual, a faint dot grid, two small `+` marks at the sides. No cream screens, no gold screens, no scene with its own background.
2. **One accent colour**: Render Lab gold (`#e3c37c`, lighter `#f6e2ac`, deeper `#b9995a`) with white text and muted grey. Nothing else.
3. **Text block at the top**: a small mono label in English capitals (two parts, the second in gold, for example `QUESTION 01 · PRODUCT`), then a white Arabic headline of one or two lines with one or two words in gold. Lines arrive out of blur at the moment their first word is spoken and leave into blur.
4. **The visual is an interface or a diagram, not a picture of an object**: a card, a list with a frame that moves between rows, a player, a strip of shots, a row of steps, bars, a field of dots, small blocks that gather into a shape, a ring around one item, buttons and chips. Thin borders, soft glass cards, small mono captions, glow on what matters. Medium size, centred between y 690 and 1260, with dark space under it (Instagram covers the bottom).
5. **Motion**: everything arrives and leaves through blur and a small scale change; a frame slides from one choice to the next; a shape turns into the next shape (blocks regroup, many become one) instead of cutting; something keeps moving in every scene (a shimmer, a pulse, a drift).
6. Thick pictorial drawings, flat icons and 3D objects are not this look. Saud saw a 3D test on 2026-12-13 and said "لا مو 3d".

The reference is for the system only. Never reuse its content, its coral colour, its app logos or its layout of a specific scene.

## Setup (tested in the cloud workspace)

```bash
cp -r kit/remotion/template ./reel && cd reel
npm install --no-audit --no-fund
bash render.sh          # writes out/silent.mp4 (about 2 minutes for 30 seconds)
```

- Node 22 and npm work in the workspace. Remotion is pinned to 4.0.549.
- Remotion normally downloads its own browser; that download is blocked here. `render.sh` passes the Chromium that Playwright already has (`--browser-executable`). Set `RL_BROWSER` to another Chrome path if needed.
- Tajawal comes from the npm package `@fontsource/tajawal`, imported in `src/index.tsx`. The mono label uses DejaVu Sans Mono, which is on the machine.
- The render is video only (`--muted`). The voiceover is added afterwards.
- A quick preview: `npx remotion render src/index.tsx Reel out/prev.mp4 --codec=h264 --crf=26 --muted --scale=0.4 --log=error --browser-executable=<chrome>`.

## Files of the template

- `src/Reel.tsx`: the engine. Stage, label, headline and the blur in and out of each visual. Do not redraw these per reel.
- `src/ui.tsx`: the shared pieces: colours, `p(t, start, duration, easing)` for 0..1 progress, `card` (glass card style), `mono()` and `ar()` text styles, `Chip`, `Jar` (a simple product), easings `ease`, `io`, `back`.
- `src/icons.tsx`: the visuals of ONE reel (the template holds those of 2026-12-13 as the standard to match, not to copy). Write new ones for every reel and register them in `ICONS`.
- `src/words.json`: one entry per spoken word, `{"w": "الكلمة", "s": 1.42}` where `s` is the second it starts. The first word of the reel gets `-0.35`.
- `src/scenes.json`:

```json
{"duration": 30.8, "audio_end": 29.25,
 "scenes": [{"icon": "frame1", "label": ["QUESTION 01", "PRODUCT"], "cue": [21, 23, 26],
   "heads": [{"l1": {"w": [17, 18, 19]}, "l2": {"w": [21, 22], "gold": [21, 22]}},
             {"l1": {"w": [23, 24]}, "l2": {"w": [25, 26, 27], "gold": [26, 27]}}]}]}
```

- A scene is one visual. It runs from the first word of its first head to the first word of the next scene; the last scene holds until `duration`, then the reel fades.
- `heads` are the headline states of the scene: each has `l1` and an optional `l2` (word indexes, `gold` = which of them take the accent). A head replaces the one before it while the visual stays. Words not listed are heard, not shown. Keep a line to about 20 characters; the size is chosen from the longest line, or set `"size"` in px.
- `cue` lists word indexes the visual reacts to; the visual reads their times with `cue(0)`, `cue(1)`.
- A visual receives `{t, start, end, cue}` (seconds). All motion is computed from `t`: CSS transitions and animations do not render in Remotion. Use `random('seed')` from remotion for fixed randomness.

## Every reel is different

Saud, 2026-12-12: "لا تعيد نفس فكره… ولا اشكال نفسها… الالوان نفسها بس الفكره وحركه غير عن ثاني". The look stays; what is inside it changes. Before writing anything:

1. Read `kit/remotion/USED.md`: for each earlier reel, the advice it gave, its visuals and its motion.
2. **Idea.** Always about why ads matter to a brand owner and how they affect his business. The core advice must not be advice an earlier reel already gave, even in other words.
3. **The first two seconds are the hook.** "احتاج اول ثانتين يكون hook قوي يتابع المشاهد الى الاخر". The first scene's visual is fully on screen and already alive at frame 0 (the engine does not blur the first scene in), the hook words are there from the first frame, and something visibly changes before the hook sentence ends (a switch flips, bars fall, a card jolts).
4. **Every scene has a different visual.** "ولا تسوي اشكال نفسها". No two scenes of a reel use the same kind of component, and no visual of the last 8 reels in USED.md comes back as a main visual. A small element may return once when the script needs it (the product, the strip of shots). Kinds to draw from, as ideas and not a limit: a player or timeline, a list with a moving frame, a field of dots, a row of steps, bars growing, blocks regrouping, a ring or radar around one item, two cards compared side by side, a slider dragged, a search bar typing, a toggle group, a calendar strip, a map of pins, a chat thread, a stack of cards fanning out, a gauge filling, a graph line being drawn, a funnel narrowing, a grid where one cell lights.
5. **Motion differs from scene to scene** and from the last reels: sliding frame, regrouping, drawing a line, filling, fanning out, snapping into focus, counting steps, dragging, typing, pulsing rings.
6. A product, when the script needs one, is a simple object in gold (a jar, a box, a bottle, a bag, a cup). Never a women's product, never a perfume.
7. People are shown only as dots or pins. No faces, no hands, no women.
8. No counting numbers of views, likes or followers; ordinals such as 01, 02, 03 are fine. No statistic without a named source. No logo of Render Lab or of any real brand or app.
9. After posting, add the reel's block to USED.md (advice, visuals, motion) and save its `icons.tsx`, `scenes.json` and `words.json` under `kit/remotion/reels/<date>/`.
10. After posting, mark the reel in the content schedule sheet (https://claude.ai/artifact/DV7zW2Krr98cbVaoPH4Acr, sheet "جدول النشر"; read the Claude Docs guide topic "topic.sheets" first): on today's row set the content (D) to the reel's hook and the status (F) to "نزل".

## Saud's standing rules for these reels

- Script on the eight blocks of `kit/skills/reel-8-blocks/SKILL.md`, 30 to 35 seconds. No block asks for a follow (2026-12-12), and the line «اكتب إعلان… رأيي بإعلانك» is never used; if nothing is left to ask, the reel ends on its summary.
- The reel ends on the last scene and fades. No Render Lab logo card, in the video or on the cover.
- Text speaks to a brand owner directly (إعلانك، منتجك، براندك), never tied to one product category.
- The topic word is said once or twice at most. Every sentence is clear on its own. Write "أول ثواني", not "ثانيتين".
- Voice: `caR1ean8HmDCDRjILJ9o` (Ahmed Al-Nuaimi), model eleven_v4, one take. Never `KJe6YIQ4MHI94EGaDZC7`.
- Every reel is published with a cover: the strongest frame of the first scene, with the hook words fully on screen.
- Read `kit/STYLE.md` (section "دروس من سعود") before writing: newer corrections are added there and override this file.

## Steps for one reel

1. Script, then the voiceover once, then word timings (kit/reel/README.md).
2. Write `words.json` and `scenes.json`, then the visuals in `src/icons.tsx`.
3. Preview render, pull the first frame and two frames per scene, and look at them: the first frame is strong, no text is cut or overlaps a visual, no scene is empty, no two scenes look alike, nothing sits under y 1330.
4. `bash render.sh`, check again, add the audio and upload, make the cover.
5. Publish only when Saud says so or a scheduled task's rules allow it.

## Licence

Remotion is free for individuals and companies of up to three people, including commercial work; a company of four or more needs a paid Company License. Saud works alone, so the free licence applies. Tell him if that changes.

## In this repository

`kit/remotion/template` is the look v2 project. `kit/remotion/template-look1` is the earlier engine (word-by-word text, pictorial shapes, cream and gold screens): kept only so the reels of 2026-12-09 to 2026-12-12 can be rendered again; do not start a new reel from it. The older HTML engine in `kit/reel` is kept only for its README and its TOPICS.md.
