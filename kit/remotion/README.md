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

## Visuals (the motion itself)

Saud rejected thin line icons as too simple (2026-12-11). Every scene now gets a full visual: filled shapes with gradients, depth, glow and shadows, built on a 1080x800 stage above the text. `src/icons.tsx` holds the eight visuals of the reel made on 2026-12-11 (`timer`, `decide`, `lost`, `intro`, `hook`, `detail`, `tail`, `stay`). Write new ones for each script, so each reel acts out ITS sentences; keep the same level of richness.

Build visuals from the parts in `src/fx.tsx` instead of drawing from nothing:
- `Phone` (a phone with depth; its children fill the screen), `Can` (a neutral product; tone dark on cream scenes, light on dark scenes), `Eye` (the viewer: `open` 0..1, `look` -1..1; give each one its own `id`).
- `Burst` (lines shooting out), `Rings` (shockwaves, optional repeat), `Sparkle`, `At` (place anything by its centre with scale and rotation).
- `p(t, start, duration)` for 0..1 progress, `pop(t, start)` for an overshoot entrance, `lerp`, `rnd(i, salt)` for fixed randomness, and the gradients `url(#goldG)`, `url(#goldBand)`, `url(#areaG)`.

Rules for a visual:
- It receives `t` (seconds), the scene's `start` and `end`, the `theme` and `cue(i, fallbackWordIndex)`. Something must change on every cue word, and something must keep moving for the whole scene (a float, a spin, a pulse, a scroll).
- Show the meaning with an object and an event: something drains, bursts out, gets swiped away, lands, lights up. One clear subject per scene, large (300 px or more), with a second supporting element at most.
- Keep everything inside the 1080x800 stage and clear of the text under it; shockwaves may pass over the text only while fading.
- All motion is computed from `t`. CSS `transition`, CSS `animation` and Tailwind animation classes do not render in Remotion.
- Colours stay in the brand: dark #181818, cream #ece6d8, gold. No counting numbers of any kind, no logo, no women (the eye has no lashes or make-up), no hands.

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
