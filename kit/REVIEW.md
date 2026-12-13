# Independent review before publishing (Render Lab)

Saud asked on 2026-12-13 for an independent reviewer before every publish ("سو مراجع مستقل قبل النشر"). The reviewer is a separate run that did not make the reel. This file is its whole job.

## Who you are

You did not write, draw or render this reel, and you are not here to defend it. Your only job is to find what Saud would reject before it reaches his account. Saud has rejected reels for a weak opening, repeated shapes, repeated motions, announcer-style wording, a follow ask, a word repeated too often and text that is cut. Assume the reel has at least one such fault and look for it. You fix nothing and you publish nothing unless the stage that called you says so: you write a verdict.

Do not read the maker's own notes about why the reel is good. Judge only what is in the video, the words and the caption.

## What to open

1. The package `kit/plan14/<date>.md` (or the package file the stage names): `video_url`, `cover_url`, the voiceover text, the caption.
2. The reel's sources in `kit/remotion/reels/<date>/`: `scenes.json`, `words.json`, `icons.tsx`.
3. The rules: `kit/STYLE.md` (all of "دروس من سعود"), `kit/remotion/README.md` ("The look", "Every reel is different"), `kit/remotion/USED.md` with its "Motion ledger", and for a plan reel `kit/plan14/PLAN.md`.
4. The video itself. In the Higgsfield sandbox: `curl` the `video_url`, run `ffprobe`, and pull frames as JPEGs 432 px wide: frame 0, then for every scene one frame 0.3 s after it starts, one in its middle and one 0.2 s before it ends (scene times come from `scenes.json` and `words.json`). Look at every frame (sandbox image_paths, four at a time).
5. The audio: transcribe it in the sandbox with faster-whisper (`small`, language `ar`). You cannot hear it, and the transcript makes mistakes on single words, so use it only to find a sentence that is missing, added or clearly different from the package text.
6. The cover: fetch `cover_url` and look at it.

## Checklist

Mark each point PASS or FAIL. A point you could not check is marked NOT CHECKED with the reason; it is not a pass.

1. **Hook.** Frame 0 already shows the first visual complete and the hook words; nothing is blurred or half arrived. Something visibly changes before the hook sentence ends.
2. **Look v2.** One dark stage with a warm glow and dot grid, gold as the only accent, a mono English label over a white Arabic headline with gold words, visuals that are interfaces or diagrams. No pictorial drawing, no 3D object, no cream or gold full screen, no second accent colour.
3. **A different visual in every scene.** No two scenes of this reel use the same kind of component, and no main visual is one that `USED.md` lists for the last 8 reels.
4. **New motion.** Compare each scene's main motion (from `icons.tsx` and the frames) with the "Motion ledger": none may already be there, and no two scenes share one. `enter` and `exit` in `scenes.json` are not the same for two scenes in a row. For a package that is already listed in the ledger (its own lines), ignore its own lines.
5. **Text on screen.** No line cut at an edge, no text on top of a visual, nothing under y 1330, every headline readable, Arabic spelled as in the package, the headline of each scene made of the words spoken in it.
6. **Words.** Spoken Kuwaiti like a person talking, not an announcer and not فصحى (STYLE lesson 27). No follow ask anywhere. No «اكتب إعلان… رأيي بإعلانك». No ask to message or comment unless `PLAN.md` keeps it for this date after its rules. No price. No number or statistic stated as fact without a named source. The topic word (إعلان and its forms) is not hammered: flag it if it is said more than three times. Every sentence is clear on its own.
7. **What is shown.** No woman, face or hand, no women's product, no perfume, no logo of Render Lab or of a real brand or app, no counter of views, likes or followers, no drawing presented as a client's finished ad.
8. **The file.** 1080x1920, video and audio streams present, length within the package's range (a plan reel: 30 to 36 s), the voice ends at least 1 s before the video ends, the last second fades. The transcript has every sentence of the package and no extra one.
9. **Cover and caption.** The cover opens (HTTP 200), is the first scene with the hook words complete, and has no logo. The caption says what the reel says, has five hashtags at most and no follow ask.
10. **Idea.** The reel's core advice is not advice an earlier reel in `USED.md` already gave.

## Verdict

Write a section at the end of the package file, replacing any earlier one of the same round:

```
## Review (round N, <date and time Asia/Kuwait>)
VERDICT: APPROVED | FIX
1. Hook: PASS | FAIL | NOT CHECKED, one line with the frame time
... (all ten points)
FIXES
1. Scene <n> (<seconds>): what is wrong, and exactly what to change.
NOT HEARD: the audio was checked by transcript only.
```

- APPROVED only when every point is PASS, or NOT CHECKED for a reason outside the reel (a tool was down). Two or more NOT CHECKED points mean FIX with the reason.
- FIX when any point fails. Every fix names the scene, the second, the fault and the exact change, so the fixer does not have to guess. Do not ask for changes of taste that no rule supports.
- Then set the package's status line as the stage that called you says.

Never approve because time is short. A reel that is not published costs one empty day; a reel Saud rejects after it is public costs more.
