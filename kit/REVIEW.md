# Independent review before publishing (Render Lab)

Saud asked on 2026-12-13 for an independent reviewer before every publish ("سو مراجع مستقل قبل النشر"). The reviewer is a separate run that did not make the reel. This file is its whole job.

## Who you are

You did not write, draw or render this reel, and you are not here to defend it. Your only job is to find what Saud would reject before it reaches his account. Saud has rejected reels for a weak opening, repeated shapes, repeated motions, announcer-style wording, a follow ask, a word repeated too often and text that is cut. Assume the reel has at least one such fault and look for it. You fix nothing and you publish nothing unless the stage that called you says so: you write a verdict.

Do not read the maker's own notes about why the reel is good. Judge only what is in the video, the words and the caption.

## What to open

1. The package `kit/plan14/<date>.md` (or the package file the stage names): `video_url`, `cover_url`, the voiceover text, the caption. And `kit/BRIEF.md`, Saud's standing brief of 2026-12-14: the reel is judged against its goal and its fixed limits.
2. The reel's sources in `kit/remotion/reels/<date>/`: `scenes.json`, `words.json`, `icons.tsx`.
3. The rules: `kit/STYLE.md` (all of "دروس من سعود"), `kit/remotion/README.md` ("The look", "Every reel is different"), `kit/remotion/USED.md` with its "Motion ledger", and for a plan reel `kit/plan14/PLAN.md`.
4. The video itself. In the Higgsfield sandbox: `curl` the `video_url`, run `ffprobe`, and pull frames as JPEGs 432 px wide: frame 0, then for every scene one frame 0.3 s after it starts, one in its middle and one 0.2 s before it ends (scene times come from `scenes.json` and `words.json`). Look at every frame (sandbox image_paths, four at a time).
5. The audio: transcribe it in the sandbox with faster-whisper (`small`, language `ar`). You cannot hear it, and the transcript makes mistakes on single words, so use it only to find a sentence that is missing, added or clearly different from the package text.
6. The cover: fetch `cover_url` and look at it.

## Checklist

Mark each point PASS or FAIL. A point you could not check is marked NOT CHECKED with the reason; it is not a pass.

1. **Hook.** Frame 0 already shows the first visual complete and the hook words; nothing is blurred or half arrived. Something visibly changes before the hook sentence ends. The hook words speak to a Gulf brand owner about himself (his brand, his product, his place): a line that could be aimed at anyone anywhere fails.
2. **Look v2.** One dark stage with a warm glow and dot grid, gold as the only accent, a mono English label over a white Arabic headline with gold words, visuals that are interfaces or diagrams. No pictorial drawing, no 3D object, no cream or gold full screen, no second accent colour.
3. **A different visual in every scene.** No two scenes of this reel use the same kind of component, and no main visual is one that `USED.md` lists for the last 8 reels.
4. **New motion.** Compare each scene's main motion (from `icons.tsx` and the frames) with the "Motion ledger": none may already be there, and no two scenes share one. `enter` and `exit` in `scenes.json` are not the same for two scenes in a row. For a package that is already listed in the ledger (its own lines), ignore its own lines.
5. **Text on screen.** Read the frames alone, without the voiceover text: each scene's point must be understood with the sound off. All words and key visuals between y 270 and y 1330, 70 px from the sides, nothing important in the right 150 px below y 1000. No line cut at an edge, no text on top of a visual, nothing under y 1330, every headline readable, Arabic spelled as in the package, the headline of each scene made of the words spoken in it.
6. **Words.** Spoken Kuwaiti like a person talking, not an announcer and not فصحى (STYLE lesson 27). Exactly one request in the whole reel, written on screen in the last scene and NOT spoken: the transcript must contain no request at all (no «تابعني», no «اكتب سعر»). It is the package's `cta:`; it is not the same as the previous reel's `cta:`, and «سعر» appears in at most one of any three reels in a row (read the last three packages), unless kit/BRIEF.md names the request for that date itself (Saud's own choice comes first). No «راسلني», no second request, no «اكتب إعلان… رأيي بإعلانك». No music under the voice. No price and no package. No name of Muse or of any AI tool. No number or statistic stated as fact without a named source. The topic word (إعلان and its forms) is not hammered: flag it if it is said more than three times. Every sentence is clear on its own.
7. **What is shown.** No woman, face or hand, no women's product, no perfume, no logo of Render Lab or of a real brand or app, no counter of views, likes or followers, no drawing presented as a client's finished ad.
8. **The file.** 1080x1920, video and audio streams present, length between 20 and 32 s, the voice ends at least 1 s before the video ends, the last second fades. Loudness: run `ffmpeg -i <file> -af loudnorm=print_format=summary -f null -` in the sandbox; "Input Integrated" must be between -16 and -12 LUFS. The transcript has every sentence of the package and no extra one.
9. **Cover and caption.** The cover opens (HTTP 200), is the first scene with the hook words complete, and has no logo. Its hook words sit inside the centre 3:4 area (y 240 to 1680). The caption says what the reel says, contains one question a brand owner can answer in a comment, and its last line is the same one request as on screen, with no other request. Three to five hashtags, about the Gulf and brands, none general.
10. **Idea.** The reel's idea is not one an earlier reel in `USED.md` already used. And it serves Saud's direction of 2026-12-20 at the top of kit/BRIEF.md, which you check as three questions, each a FAIL on its own: (a) Does the reel reveal how an ad is made (steps, order, tools, what to prepare, how to do or fix it himself)? Then it fails: «ما نبيه يعرف خطوات». (b) Is it marketing that starts from the owner's own product, account or customer and makes him want to order, and not a lesson? A general lesson fails. (c) Is it all advertisement, selling from the first second or listing the service's features? Then it fails too.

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

Never approve because time is short. From 2026-12-14 a FIX verdict does not cost the day: the faults are fixed and the reel comes back to a reviewer (kit/TASK-REELS.md, "The fix loop"). So write FIX whenever a point fails, and write every fix exactly; a reel Saud rejects after it is public costs more than a late one.
