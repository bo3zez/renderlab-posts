---
name: remotion-motion-reel
description: Use when Saud wants a Render Lab motion graphics reel built with Remotion (React video): kinetic Arabic text, animated line icons, voiceover reels for Instagram (ريلز موشن، موشن جرافيك، Remotion، ريموشن).
---

# Remotion motion reel (Render Lab)

Builds Render Lab's narrated motion graphics reels with Remotion instead of the hand-written HTML engine. Everything around the picture stays the same as in the `narrated-motion-reel` skill and the kit repo (`bo3zez/renderlab-posts`, branch `kit`): script, ElevenLabs voiceover, word timings, cover, adding the audio, publishing. This skill replaces only the step that draws and renders the video.

Reply to Saud in Kuwaiti Arabic, short, result first. Do the work and report the result; do not lay out plans.

## What is in this skill

- `template/`: a working Remotion project in Render Lab's look (dark #181818, cream #ece6d8, gold #b9a572, Tajawal). It renders a 1080x1920, 30 fps reel from `src/words.json` and `src/scenes.json`, the same two files the kit uses. It was rendered and checked on 2026-12-11.
- `references/`: the official Remotion agent skill files. Read `references/README.md` for which to open.

## Setup (tested in the cloud workspace)

```bash
cp -r <this skill>/template ./reel && cd reel
npm install --no-audit --no-fund
bash render.sh          # writes out/silent.mp4
```

- Node 22 and npm work in the workspace. Remotion is pinned to 4.0.549.
- Remotion normally downloads its own browser; that download is blocked here. `render.sh` passes the Chromium that Playwright already has (`--browser-executable`). Set `RL_BROWSER` to another Chrome path if needed.
- Tajawal comes from the npm package `@fontsource/tajawal`, imported in `src/index.tsx`; the reel waits for fonts before rendering.
- The render is video only (`--muted`). The voiceover is added afterwards, as the kit's `reel/README.md` describes.

## Data files

`src/words.json`: one entry per spoken word, `{"w": "الكلمة", "s": 1.42}` where `s` is the second it starts. Two spoken words may share one entry when they must appear together.

`src/scenes.json`:

```json
{"duration": 24.5, "audio_end": 22.99, "no_logo": true,
 "scenes": [{"icon": "hook", "theme": "cream", "cue": [21, 22],
   "lines": [{"w": [18, 19], "size": "m"}, {"w": [21, 22], "size": "xl", "gold": [21, 22], "ul": [22]}]}]}
```

- A scene runs from its first word to the next scene's first word. The last scene holds until `duration`, then fades.
- `lines[].w` are word indexes; `size` is m, l or xl; `gold`, `dim`, `ul` (underline) list word indexes.
- `cue` lists word indexes the visual reacts to (the moment something pops, locks or lands).
- `theme` is dark or cream; consecutive cream scenes open and close as one gold-edged circle.
- `hit` lists word indexes that punch the camera (shake, flash): one per scene at most, on its strongest word.
- `out` is how the scene leaves: omit it for a zoom-through, or set "up" when the sentence is about swiping away.

## Every reel is different

Saud, 2026-12-12: "لا تعيد نفس فكره… ولا اشكال نفسها… الالوان نفسها بس الفكره وحركه غير عن ثاني". The reel of 2026-12-12 was made of the same phone, eye and can as the day before, and he saw it at once. So, for every new reel, before writing anything:

1. Read `kit/remotion/USED.md`. It lists, for each earlier reel, the advice it gave, its objects, its motion and its look.
2. **Idea.** The topic is always about why ads matter to a brand owner and how they affect sales. Its core advice must not be advice an earlier reel already gave, even in other words.
3. **The first two seconds are the hook.** Saud, 2026-12-12, rejecting a reel whose opening was two dark boards: "احتاج اول ثانتين يكون hook قوي يتابع المشاهد الى الاخر". The reel's largest and strongest image is on screen from the very first frame, already moving, with the hook words huge beside it, and something breaks, slams or bursts before the hook sentence ends. Nothing fades in slowly, nothing waits for a cue. Give the first word of the reel a start time of about -0.35 in `words.json` so it is fully on screen at frame 0.
4. **Every scene has its own main shape and its own composition.** Same rejection: "ولا تسوي اشكال نفسها لاحظت… اشياء نفسها تتكرر". A reel that shows the same objects in every scene reads as one long repeated picture. So each scene is built around a different object, and the layout changes with it: where the text sits, how big it is, which background (dark, cream or full gold). A shape may come back once, small, when the script needs it (the product, the emblem). And no main shape may appear among the objects of the last 8 reels in USED.md. Ideas only, not a limit: a scale with two pans; a megaphone and sound waves; a target and arrows; a road with signposts; a key and a lock; a seed growing into a plant; a bridge built plank by plank; puzzle pieces; a funnel; a cash register and coins; a lighthouse; stairs or a lift; dominoes; gears; a compass; a camera on a tripod; an hourglass.
5. **A product of a new form** when the script needs a product: a box, a bottle, a bag, a cup, a jar, a pouch, a device. Never a women's product, never a perfume, and not a form used in the last 8 reels.
6. **Motion that changes from scene to scene**, and whose main kinds differ from the last 8 reels: turning around an axis, stacking and building, pouring and filling, a chain reaction, two halves compared, travelling into depth through layers, a blueprint drawn then filled, stretching and snapping back, a pendulum swing, a conveyor belt, one shape morphing into another, folding and unfolding.
7. **A new look.** Set `look` in `scenes.json` to a combination not used in the last 8 reels:
   `"look": {"text": "slam|rise|flip|slide", "cut": "zoom|up|side|spin", "wipe": "circle|diagonal|rise", "layout": "visual-top|text-top"}`.
   `text` is how words arrive, `cut` how scenes change (a scene's own `out` overrides it), `wipe` how dark turns to cream, `layout` whether the visual sits above the text or under it. With `text-top`, keep each scene to three lines.
   Full-frame scenes are the way to get different compositions: give a scene `"full": true` and its visual receives the whole 1080x1920 frame and paints its own background (see `kit/remotion/reels/2026-12-13/` for seven of them). Then set that scene's `textY` (top of the text block in px; keep text between y 250 and 1560, and clear of the right edge below y 1000), its own `text` entrance, and `theme` dark, cream or gold (gold = dark type on a gold screen). Sizes are m, l, xl and xxl. `"mark": "under"` in `look` underlines `ul` words instead of putting them on a block; `"decor": false` removes the dust and dot background.
8. Draw every object fresh in `src/icons.tsx` for this reel. `src/fx.tsx` holds only timing helpers, placement, gradients and three small effects (`Burst`, `Rings`, `Sparkle`); use each of those effects in one scene at most, because they also become a repeated shape. `src/old_parts.tsx` (phone, can, eye) is there only to render old reels again: do not import it.
9. People are shown only as dots or pins. No faces, no hands, no women.
10. After posting, add the reel's block to USED.md (advice, objects, motion, look) and save its three source files under `kit/remotion/reels/<date>/`.
11. After posting, mark the reel in the content schedule sheet (https://claude.ai/artifact/DV7zW2Krr98cbVaoPH4Acr, sheet "جدول النشر"; read the Claude Docs guide topic "topic.sheets" first): on today's row set the content (D) to the reel's topic and advice in one line, and the status (F) to "نزل". If today has no row, add one with type "ريلز موشن". The Friday and Saturday rows of that sheet carry this no-repeat rule in their content.

What never changes: the colours (dark #181818, cream #ece6d8, gold), the Tajawal font, the richness of the drawing (filled shapes, gradients, depth, glow, shadow), 20 to 30 seconds, no logo, no counting numbers.

## Visuals (the motion itself)

Saud rejected thin line icons as too simple (2026-12-11). Every scene now gets a full visual: filled shapes with gradients, depth, glow and shadows, built on a 1080x800 stage above the text. `src/icons.tsx` in the template holds the eight visuals of the reel made on 2026-12-11, as an example of the level of richness only: none of them, and none of their objects, is reused.

Helpers in `src/fx.tsx`: `At` (place anything by its centre with scale and rotation), `p(t, start, duration)` for 0..1 progress, `pop(t, start)` for an overshoot entrance, `lerp`, `rnd(i, salt)` for fixed randomness, the gradients `url(#goldG)`, `url(#goldBand)`, `url(#areaG)`, and the effects `Burst`, `Rings`, `Sparkle`. The objects themselves are drawn new for every reel (see "Every reel is different").

Rules for a visual:
- It receives `t` (seconds), the scene's `start` and `end`, the `theme` and `cue(i, fallbackWordIndex)`. Something must change on every cue word, and something must keep moving for the whole scene (a float, a spin, a pulse, a scroll).
- Show the meaning with an object and an event: something drains, bursts out, gets swiped away, lands, lights up. One clear subject per scene, large (300 px or more), with a second supporting element at most.
- Keep everything inside the 1080x800 stage and clear of the text under it; shockwaves may pass over the text only while fading.
- All motion is computed from `t`. CSS `transition`, CSS `animation` and Tailwind animation classes do not render in Remotion.
- Colours stay in the brand: dark #181818, cream #ece6d8, gold. No counting numbers of any kind, no logo, no women, no faces, no hands.

The engine (`src/Reel.tsx`) already does the rest: words slam in one by one, `ul` words sit on a highlight block, `gold` words glow, the background moves, cream scenes open as a gold-edged circle, cuts get a light sweep, and the camera punches on `hit` words.

## Saud's standing rules for these reels

- 20 to 30 seconds. A complete idea: the problem, why it happens, the fix. Under 20 seconds is too short for him.
- The reel ends on the last scene and fades. No Render Lab logo card, in the video or on the cover (`"no_logo": true`).
- Text is general advice to a brand owner, spoken to him directly (إعلانك، منتجك، براندك), never tied to one product category.
- The topic word is said once or twice at most. Every sentence must be clear on its own. No number stated as fact without a named source: write "أول ثواني", not "ثانيتين".
- Kuwaiti sentence structure with precise professional words; no street slang, no فصحى. The voice must sound Kuwaiti: on 2026-12-11 Saud rejected voice `KJe6YIQ4MHI94EGaDZC7` for its accent and picked `caR1ean8HmDCDRjILJ9o` (Ahmed Al-Nuaimi) from previews. If he has not confirmed a voice for the reel in hand, ask him once.
- No sentence asking people to message or contact. No women and no women's products in any drawing. Every reel is published with a cover.
- Read `kit/STYLE.md` (section "دروس من سعود") in the kit repo before writing: newer corrections are added there and override this list.

## Steps for one reel

1. Write the script (rules above) and show it to Saud before any voiceover, unless a scheduled task is running it.
2. Voiceover once in ElevenLabs (eleven_v4, one take). Get word timings with faster-whisper in the Higgsfield sandbox, as the kit README describes.
3. Write `words.json` and `scenes.json`. Write the visuals for this script in `src/icons.tsx` from the parts in `src/fx.tsx` and register them in `ICONS`.
4. `bash render.sh`. Pull six or more frames from `out/silent.mp4` at the busiest moments (`ffmpeg -ss <t> -i out/silent.mp4 -frames:v 1`) and look at them: no text cut off at the left edge, no empty scene, every visual large and clear, nothing crossing the text. An xl line holds about ten Arabic letters; longer lines go to size l.
5. Add the audio and upload (kit README), make the cover, and publish only when Saud says so or a scheduled task's rules allow it.

## Licence

Remotion is free for individuals and companies of up to three people, including commercial work; a company of four or more needs a paid Company License (`references/remotion-license/GUIDE.md`). Saud works alone, so the free licence applies. Tell him if that changes.


## In this repository

The project is in `kit/remotion/template`. From 2026-12-11 Saud wants every motion reel made with it; the older HTML engine in `kit/reel` is kept only for its README (voiceover, word timings, adding the audio, upload) and its TOPICS.md. `kit/remotion/cover_example.py` is the cover of the 2026-12-11 reel (no logo): copy it, change the two text lines and the drawing to fit the new reel.
