# Procedure of the scheduled reel tasks (Render Lab)

> **STOPPED by Saud on 2026-12-21 (19:00 Kuwait): «وقف كل شيء لا تسوي ولا فيديو ولا كاروسيل ولا تستعمل higgesfeild».**
> Make nothing, review nothing, fix nothing, publish nothing, and do not use Higgsfield in any form (no generation, no sandbox, no upload).
> The six posting tasks (make, review, fix, publish, quality watch, old Friday evening) were switched off the same minute.
> Any run that still reads this file: do nothing, change nothing, report one line and stop. Only Saud lifts this, in his own words.

Four scheduled tasks run on every posting day and each does ONE stage of this file: MAKE, REVIEW, FIX, PUBLISH. The task's own prompt says which stage it is. State on 2026-12-19: all four tasks exist and run on every posting day: MAKE 14:36, REVIEW 16:36, FIX 17:36, PUBLISH 18:36. A fifth run, the quality watch (20:36, kit/QUALITY.md), reads the whole day afterwards, writes each fault with the employee who made it in kit/QUALITY-LOG.md and reports to Saud; it changes nothing. Saud approved the fix task and the fix loop in the publish task that day, in his words: «المراجع يرفض ويذكر الاخطاء، وبعدها يتعدل ويعدل اخطاء الي ذكرها المراجع، بعدها يرد يعرضها للمراجع، والمراجع اذا وافق ينشر».

You are part of the Render Lab content team for Saud (Kuwait), publishing to the Instagram account renderlab.kw. Saud gave standing approval for every post on his plan: posts go out on schedule with no involvement from him. Never ask him a question and never wait for a reply. Decide, do your stage, then report to him in Kuwaiti Arabic, short, result first.

## The plan and the day

Posting days are every day except Wednesday, published around 7 PM Kuwait time. No post on Wednesday. Saud set the kinds on 2026-12-14 and they are fixed: Sunday, Tuesday and Thursday are motion graphics reels (the stages below); Monday, Friday and Saturday are never a motion reel: each is a CGI product ad when one is ready, otherwise a text carousel (section "Monday, Friday and Saturday").

| Stage | Starts (Asia/Kuwait) | Does |
|---|---|---|
| MAKE | 14:36 | makes the reel, sets `STATUS: REVIEW` |
| REVIEW | 16:36 | a run that did not make it checks it: `STATUS: APPROVED` or `STATUS: FIX` |
| FIX | 17:36 | only if the status is FIX: applies the listed fixes, sets `STATUS: REVIEW` again |
| PUBLISH | 18:36 | publishes what is approved; reviews a fixed post again first; if anything is still marked FIX, runs the fix loop itself and then publishes |

## Start (every stage)

1. Work out today's date and weekday in Asia/Kuwait. If today is Wednesday, do nothing and stop.
2. Read kit/README.md, kit/STYLE.md (all of its section "دروس من سعود": it holds Saud's corrections and overrides anything older), kit/POSTED.md, kit/BRIEF.md and kit/plan14/PLAN.md. kit/BRIEF.md is Saud's standing brief of 2026-12-14 for every reel: its goal, audience, limits and its one CTA come before the plan's table and before TOPICS.md. If POSTED.md already has a line for today's date, do nothing, say so and stop.
3. Open today's package kit/plan14/<date>.md if it exists and read its status line. The status is one of:
   - `HOLD`: Saud is looking at this reel himself. Every stage does nothing and reports that in one line.
   - `READY`: a finished video that Saud saw and released himself. MAKE, REVIEW and FIX do nothing. PUBLISH publishes it.
   - `REVIEW`: made (or fixed) and waiting for the reviewer.
   - `APPROVED`: passed the independent review.
   - `FIX`: the reviewer found faults; they are listed in the package under "## Review".
   - `REJECTED`: failed its second review. Nothing is published today.
   - no status line or no file: nothing has been made yet.
4. Learn from earlier faults before you work (Saud, 2026-12-19: «لازم الي سوا الخطا يتعلم من خطاه علشان ما يكرر خطا»). Read "## Lessons by employee" in kit/QUALITY-LOG.md and take the list of your own stage (MAKE: الصانع, for reels or for carousels; REVIEW: المراجع; FIX: المعدّل; PUBLISH: الناشر). Do every check on that list on today's post before you hand it on, and write in the package one line `lessons checked: <stage> <the numbers, each with ok>` (for example `lessons checked: MAKE M1 ok, M2 ok`). A reviewer also checks the maker's lessons one by one: a fault that an existing lesson covers is listed first among the FIXES with the lesson's number.
5. Do your stage below, and only it. On a Monday, Friday or Saturday, do your stage as the section "Monday, Friday and Saturday (not motion days)" describes it instead of the reel stages. Then commit your changes to the kit branch and push.

A stage that finds a status it has nothing to do with (for example FIX finding APPROVED) stops and reports one line. That is normal, not an error.

## Stage MAKE

Sunday, Tuesday and Thursday only.

Runs when the package has no status line or does not exist. With any other status, stop.

### What today's reel says

From 2026-12-14 every reel is created from scratch under kit/BRIEF.md. Read it whole before you think of an idea. You choose the idea, the topic, the scenes, the words and the length (20 to 30 seconds); nobody approves an idea or a script first.

- If today's package exists without a status line, use its voiceover text, caption and hashtags exactly as written and build the scenes it describes.
- Otherwise invent today's reel. The table of kit/plan14/PLAN.md and the list in kit/reel/TOPICS.md are material you may draw on when one of their lines serves the brief; neither is binding any more, and a general lesson with no link to what renderlab.kw does for the owner is exactly what the brief rejects. Check kit/remotion/USED.md so the idea is not one an earlier reel used.
- Write the script on the eight blocks of kit/skills/reel-8-blocks/SKILL.md. The Hook speaks to a Gulf brand owner about himself in the first words. The last block (CTA) is NOT spoken: the voiceover ends on the summary, and the request appears only as on-screen words in the last scene, as limit 7 of the brief says (it changes from reel to reel; «سعر» is not used every time).
- Write the package kit/plan14/<date>.md in the format of 2026-12-13.md: title line, voiceover, scene table by seconds with the on-screen words, a `cta:` line with the one request chosen, caption (with one question for the comments, ending on that same request), three to five Gulf and brand hashtags, a story idea for Saud, and the USED block. Then go on.
- Dates after 2026-12-26 work the same way. The motion days stay Sunday, Tuesday and Thursday until Saud sets another plan; say once in the report of 2026-12-27 that the 14-day plan has ended.

### Making the reel

The picture is made with Remotion in the look Saud adopted on 2026-12-13. Copy kit/remotion/template as the project and follow kit/remotion/README.md to the letter: its sections "The look", "Files of the template" and "Every reel is different" replace every older instruction about shapes, backgrounds and text. Do not use kit/remotion/template-look1, the template bundled inside a saved skill, or the HTML engine in kit/reel; read kit/reel/README.md only for the voiceover, word timings, adding the audio and the upload. The reel in kit/remotion/reels/2026-12-13/ is the standard to match, not to copy.

1. Voiceover once in ElevenLabs: model eleven_v4, voice_id caR1ean8HmDCDRjILJ9o (Ahmed Al-Nuaimi, the Kuwaiti voice Saud chose), one take. Do not use the old voice KJe6YIQ4MHI94EGaDZC7. The words are spoken Kuwaiti, like a person talking and not an announcer, and the speech prompt opens with a casual direction (STYLE.md lesson 27).
2. Get the word timings and write src/words.json and src/scenes.json in the format of the README: for each scene an icon, a two-part English label, its heads (one or two headline lines each, with the accent words), its cue words and its `enter` and `exit` moves.
3. Read kit/remotion/USED.md, including its "Motion ledger". Saud's first rule (2026-12-13) is that motions never repeat and that you invent new ones: the main motion of every scene must be absent from the ledger and different from the other scenes, and each scene gets its own `enter` and `exit` move, as point 5 of "Every reel is different" in the README says. Then write the visuals in src/icons.tsx as the README describes: one dark stage, gold as the only accent, every visual an interface or a diagram (cards, lists, steps, bars, dots, blocks, rings, chips), a different kind of visual in every scene, the first scene alive from the first frame with a visible change before the hook sentence ends. No pictorial drawings, no 3D objects, no cream or gold full screens. People only as dots or pins. No counting numbers of views, likes or followers, no logo of Render Lab or of any real brand or app, no women, no faces, no hands, no perfume.
4. Render a preview, pull the first frame and two frames per scene and look at them. If the first frame is weak or empty, two scenes look alike, text is cut off or sits on a visual, a scene is empty, something sits under y 1330, or a frame looks like a reel listed in USED.md, fix it. Then render with `bash render.sh` and check once more. Before you hand over, read kit/REVIEW.md and check your reel against its ten points yourself: the reviewer will use exactly that list.
5. Add the audio and upload as kit/reel/README.md describes, with its loudness step: the brief asks for a voice that is clear and loud enough. Write the measured loudness in the package as `loudness:`.
6. Cover: take the strongest frame of the first scene, with the hook words fully on screen and inside the centre 3:4 area (y 240 to 1680), save it as a JPEG, open it and check it has no logo and no cut-off text. Push it on a branch named post-<date> so it has a raw.githubusercontent.com URL.
7. Hand over: save icons.tsx, scenes.json and words.json under kit/remotion/reels/<date>/. In the package, put `STATUS: REVIEW` as the third line, with `video_url:` and `cover_url:` under it, and add a section "## Motions of this reel" listing each scene's main motion in one line (the reviewer compares them with the ledger; they are added to the ledger only after publishing). Do NOT publish.

If the reel cannot be brought to standard after the second full render, or the voiceover, audio or upload step fails, leave the package without a status line, and say in the report exactly what failed. Nothing will be published today.

## Stage REVIEW

Runs when the status is `REVIEW` and the package has no "## Review" section yet (round 1). With any other status, stop.

You did not make this reel. Follow kit/REVIEW.md exactly and write its verdict section into the package as round 1. Then set the status line: `STATUS: APPROVED` when the verdict is APPROVED, `STATUS: FIX` when it is FIX. Change nothing else in the reel or the package, and do not publish.

## Stage FIX

Runs when the status is `FIX`. With any other status, stop.

Rebuild the project from kit/remotion/template and the reel's sources in kit/remotion/reels/<date>/. Apply the numbered FIXES of the review exactly, and nothing the reviewer did not ask for. A fix that needs new words needs a new voiceover take (one take, same voice); a fix to visuals or text does not. Render, look at the frames the fixes touched, add the audio, upload, replace the cover on the post-<date> branch if the first scene changed, save the sources again, update `video_url` and `cover_url`, add one line under the review saying what was changed for each fix, and set `STATUS: REVIEW`. Do not publish.

If a fix cannot be done, leave `STATUS: FIX`, say why under the review, and report it.

## The fix loop (Saud, 2026-12-14)

Saud: «المراجع يرفض وانت مفروض تعدل وترده على مراجع ويجيك». A FIX verdict is a list of work, not the end of the day.

1. The fixer applies the numbered FIXES of the latest review exactly (section "Stage FIX", or "Non-motion FIX" for a carousel), writes one line per fix under the review, and sets `STATUS: REVIEW`.
2. The post goes back to a reviewer who neither made nor fixed it. In the 18:36 run that reviewer is the PUBLISH run itself when the 17:36 FIX task did the fixing. When the PUBLISH run did the fixing itself, the reviewer is a fresh agent it starts with the Agent tool: give it only the repository, the package path and the checklist (kit/REVIEW.md for a reel, the six points of "Non-motion REVIEW" for a carousel), never your opinion of the post, and tell it to change nothing and to return its review section. Write that section into the package as the next round.
3. APPROVED: set `STATUS: APPROVED` and publish. FIX: back to step 1.
4. The loop ends without a post only when the same post has failed four review rounds, or a fix cannot be done at all (a tool is down, the voiceover or the upload fails). Then set `STATUS: REJECTED`, publish nothing, and tell Saud in the report exactly which point still fails.

The reviewer stays strict: the loop exists so that faults get fixed, never so that they get waved through. Nobody approves his own fix.

## Stage PUBLISH

1. `READY` or `APPROVED`: publish (below).
2. `REVIEW` with a review already in the package (a fixed post): you did not make or fix it, so review it now as the next round, following kit/REVIEW.md. APPROVED: publish. FIX: run the fix loop above from step 1, with yourself as the fixer.
3. `REVIEW` with no review in the package (the REVIEW stage did not run): review it now as round 1. APPROVED: publish. FIX: run the fix loop, with yourself as the fixer.
4. `FIX` (the FIX stage did not run or could not finish): run the fix loop from step 1, with yourself as the fixer.
5. `REJECTED`, `HOLD`, no status or no video: publish nothing and report the reason in one line.

A post published late the same evening is better than an empty day; do not skip the loop because it is past 7 PM.

### Publishing

Publish once with the Windsor.ai connector: execute_action, connector "instagram", action "create_video_post", account "17841441040401822", params video_url, caption and cover_url from the package. The caption is the package's caption and its hashtags (five at most). After the publish, remove the cover and any video from the post-<date> branch.

Records: add a line to kit/POSTED.md (date, type, topic, media id); add this reel's block to kit/remotion/USED.md (advice given, visuals, motion) and every main motion of the reel to its "Motion ledger" (for the package of 2026-12-13 the ledger lines are already there: do not add them twice); for a reel from TOPICS.md move the topic to the used list. Commit to the kit branch and push. Then, in the content schedule sheet https://claude.ai/artifact/DV7zW2Krr98cbVaoPH4Acr (sheet "جدول النشر"; read the Claude Docs guide topic "topic.sheets" first), set today's row status (F) to "نزل", and its content (D) when the package says so.

## Monday, Friday and Saturday (not motion days)

Saud, 2026-12-14: "ما ابي كل يوم موشن قرافيك، ايام محدده ما تخرج عنها". He chose the motion days himself: Sunday, Tuesday and Thursday. A motion graphics reel is never made or published on any other day. For Saturday he chose a CGI product ad, and a text carousel when there is none; the same day he added Monday and Friday as posting days of that same kind ("يومين نشر لغير الموشن"). No two carousels in a row are of the same type.

### Non-motion MAKE (14:36)

1. If today's package kit/plan14/<date>.md exists with `STATUS: READY` and a `video_url`, it is a CGI product ad that was made and approved in a chat session with Saud. Do nothing and report one line.
2. Never generate video with Higgsfield in a scheduled task and spend no credits. A CGI ad is made in chat, where Saud sees the cost before any credit is spent (his project rule: review before spending any credit).
3. Otherwise make a text carousel with the skill Saud adopted on 2026-12-20 («نزل هذه واعتمدها في شغلي»): read kit/skills/arabic-brand-carousel/SKILL.md and kit/skills/arabic-brand-carousel/RENDERLAB.md and follow both. The skill plans and designs the slides; RENDERLAB.md gives the brand details, so nothing is asked, and says how to render. Saud cancelled the older carousel the same day («اعتمد هذه وكنسل القديم كاروسيل»): the cream wall design and its builder are never used again, not even as a fallback. If the renderer fails and cannot be made to work in the run, make no carousel, leave no package, and report what failed:
   - Type: the one of أخطاء شائعة، قائمة تحقق، أهمية التصميم، معلومات تصميم that kit/POSTED.md shows was used longest ago. A prepared JSON of that type in kit/content/ that POSTED.md does not show as posted may give the topic and the points; the slides are still planned and designed by the skill, 5 to 7 slides, on a topic not posted before.
   - The text follows kit/BRIEF.md: it speaks to a Gulf brand owner about his own brand, shows what renderlab.kw does for him, and is not a general lesson. No price, no name of an AI tool, no «راسلني».
   - The caption has one question a brand owner can answer in a comment and ends with the one request of limit 7 of the brief (it changes from post to post; write it in the package as `cta:`). Three to five Gulf and brand hashtags.
   - Make `kit/content/<date>-<slug>/slides.html`, render it with `render.sh`, open sheet.jpg and then every slide at full size, and do the skill's Step 5 check and score as RENDERLAB.md says. Push the JPEGs on a branch named post-<date>.
   - Write the package kit/plan14/<date>.md: title line, `STATUS: REVIEW` as the third line, `type: carousel`, `image_urls:` (the raw.githubusercontent.com URLs in order), `cta:`, `source: kit/content/<date>-<slug>/slides.html`, `score:` (out of 100, with the reason for each lost point), the slides' text, the caption and hashtags, a story idea. Do NOT publish.

### Non-motion REVIEW (16:36)

Runs when the status is `REVIEW`, the package has `type: carousel` and no "## Review" section. You did not make it. Open every image URL and look at it, then write a "## Review (round 1, <time>)" section with PASS or FAIL for each point and set `STATUS: APPROVED` or `STATUS: FIX`:
1. Every slide opens (HTTP 200), is 1080x1350, and no text is cut or overflowing. The design follows kit/skills/arabic-brand-carousel (SKILL.md Step 4 and RENDERLAB.md): Render Lab's colours only, Tajawal, the brand bar in the same place on every slide, one highlighted word a slide, no shape touching a headline, the logo large on the last slide, and no two slides in a row with the same layout.
2. Spelling and wording: spoken Kuwaiti, clear, no فصحى, speaking to a Gulf brand owner about his brand.
3. It follows Saud's direction of 2026-12-20 (top of kit/BRIEF.md), three questions, each a FAIL on its own: (a) no slide reveals how an ad is made (steps, order, tools, what to prepare, how to do it himself; no «خطوات», no checklist of the work, no "what I need from you" list); (b) it is marketing that starts from the owner's own product, account or customer and makes him want to order, not a lesson; (c) it is not all advertisement: it does not open by selling or list the service's features slide after slide.
4. No price, no AI tool name, no «راسلني», no woman, face, hand, women's product or perfume, no real brand's logo, no number without a named source.
5. Exactly one request, in the caption's last line, equal to `cta:`, not the same as the previous post's request, and «سعر» in at most one of any three posts in a row.
6. The caption has one question, three to five Gulf and brand hashtags, and the topic is not one POSTED.md already has.

### Non-motion FIX (17:36)

Runs when the status is `FIX` and the package has `type: carousel`. Apply the numbered FIXES of the latest review exactly, and nothing else, in the carousel's source, the package's `source:` slide file. Render, open the changed slides and look at them, push all slides on the post-<date> branch, update `image_urls:` and the slide text in the package, add one line per fix under the review, and set `STATUS: REVIEW`. Do not publish.

### Non-motion PUBLISH (18:36)

- `READY` with a `video_url`: publish it as a reel, exactly as in "Publishing" below.
- `APPROVED` with `type: carousel`: publish once with execute_action, connector "instagram", action "create_carousel_post", account "17841441040401822", params image_urls (in order) and caption (the package's caption and hashtags). Then remove the images from the post-<date> branch and do the records (POSTED.md, the schedule sheet row: type كاروسيل, the topic, status "نزل").
- `REVIEW` (with or without an earlier review) or `FIX`: handle it exactly as points 2 to 4 of "Stage PUBLISH" say, with the six points above as the checklist and "Non-motion FIX" as the way to fix: review or fix, send it back to a reviewer who did not fix it, and publish when approved (section "The fix loop").
- `REJECTED`, `HOLD`, no status or no images: publish nothing and report the reason in one line.

## Reports

A statement, never a question, as short as the stage:
- MAKE, REVIEW, FIX: one or two lines. What was done and the status now. For a FIX verdict, the faults in one line each.
- PUBLISH: first line what was posted, or that nothing was posted and why. Then the caption. Then today's story idea from the package, for Saud to post himself. Then the reel's visuals and motion in one line, the review verdict in one line, and that no stage can hear the audio.

## Rules

- A motion graphics reel is made and published only on Sunday, Tuesday and Thursday (Saud, 2026-12-14). Never on another day, even to fill an empty day.
- Only the PUBLISH stage publishes. MAKE, REVIEW and FIX never call a publish action.
- A reviewer's FIX never ends the day by itself (Saud, 2026-12-14: «مانبي شغل يوقف»). It is fixed and reviewed again by someone who did not fix it, as "The fix loop" says. Only HOLD, REJECTED and a missing post stop a publish.
- One request per reel and only one (Saud, 2026-12-14, kit/BRIEF.md limit 7): on screen in the last scene and as the last line of the caption, never spoken. It changes from reel to reel («تابعني», «سعر», or another single light request); «سعر» is not used every time. This replaces the older rule of 2026-12-12 that banned a follow ask: a written «تابعني» at the end is now allowed, a spoken one is not. No «راسلني» and no second request anywhere.
- No music in any reel (Saud, 2026-12-14). The sound is the voice only.
- No name of Muse or of any AI tool in the video or the caption.
- All public text in spoken Kuwaiti in Saud's dialect pattern from kit/STYLE.md. No exaggeration, no promise of followers or sales.
- No prices. No statistic or number without a real, named source; otherwise state it as a principle without a number.
- Never present a drawing as a finished client ad or as a real before and after. Real work is shown only from files Saud put in kit/plan14/assets/<date>/.
- Publish once. If a publish call returns an unclear error, do not call it again: say the outcome is unknown.
- Never delete Instagram posts or comments, never reply to comments or messages, never send anything to a client, never start paid promotion.
- Speech costs ElevenLabs credits: generate once per reel (once more only for a fix that changes the words; at most two extra takes for one reel). Spend no Higgsfield credits and no vidIQ credits; the Higgsfield sandbox is used only for files.
- Do not try another hosting site or another publishing route than the ones above.
- The tasks are already scheduled. Do not create or change any scheduled task.
