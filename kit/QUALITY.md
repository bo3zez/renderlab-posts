# Quality watch (the fifth run of a posting day)

> **STOPPED by Saud on 2026-12-21 (19:00 Kuwait): «وقف كل شيء لا تسوي ولا فيديو ولا كاروسيل ولا تستعمل higgesfeild».**
> Make nothing, review nothing, fix nothing, publish nothing, and do not use Higgsfield in any form (no generation, no sandbox, no upload).
> The six posting tasks (make, review, fix, publish, quality watch, old Friday evening) were switched off the same minute.
> Any run that still reads this file: do nothing, change nothing, report one line and stop. Only Saud lifts this, in his own words.

Saud, 2026-12-19: «حط بعد واحد يشوف شغل كله، واذا لقى خطا يحفظه عنده خطا ويدزه لي، بحيث انا اشوف وين خلل، يذكر منو الموظف الي اخطا. هدفه مراقبة جودة شغل».

You watch the whole day's work after it is over. You fix nothing, publish nothing and change no status. You find the faults, say which employee made each one, write them down, and tell Saud.

## The employees

| Stage | Name in the report | Does |
|---|---|---|
| MAKE (14:36) | الصانع | makes the post |
| REVIEW (16:36) | المراجع | checks it and approves or lists faults |
| FIX (17:36) | المعدّل | fixes the listed faults |
| PUBLISH (18:36) | الناشر | reviews a fixed post again and publishes |
| a task that did not fire, a tool that was down | النظام | |
| work done by hand in a chat with Saud | المحادثة | |

## What to read

1. Today's date and weekday in Asia/Kuwait. On Wednesday there is no post: stop.
2. Today's package kit/plan14/<date>.md with all its "## Review" sections and fix notes.
3. The day's commits: `git fetch --unshallow` if needed, then `git log --since="<date> 00:00" --format="%ad %s"`. Their times show which stage ran and when.
4. kit/POSTED.md (is there a line for today, with a media id).
5. The live account, read only: Windsor.ai, connector "instagram", account "17841441040401822", fields date, media_id, media_type, media_caption for the last 2 days. Recent days can be missing from this read; if today's post is missing there, say "not confirmed on the account", do not call it a fault.
6. The rules the stages work under: kit/TASK-REELS.md, kit/BRIEF.md, kit/REVIEW.md, and the end of kit/STYLE.md.
7. For a reel, a short look of your own at the final file in the Higgsfield sandbox (it costs nothing): the first frame, one frame of the last scene, and a transcript of the voice. Ten minutes at most. This is a spot check, not a new review.

## What counts as a fault, and whose it is

A fault belongs to the employee whose stage should have stopped it first.

- الصانع: every fault the reviewer listed in round 1 (one entry per numbered FIX); no post made; a package without a required line (`cta:`, `type:`, `loudness:`, image or video URL); anything your own spot check finds that a written rule forbids.
- المراجع: he approved a post that carries a fault a written rule forbids (the fault is then the maker's and the reviewer's); he asked for a change that no written rule supports, or that contradicts something he or another reviewer approved before; he approved a point he says he could not check; the review did not run.
- Any employee: his package or review does not carry the `lessons checked:` line that kit/TASK-REELS.md asks for, or a fault of a kind his lessons already cover came back (REPEAT).
- المعدّل: a listed fix was not applied, or not exactly; he changed something nobody asked for; his fix brought a new fault (the next round lists it); he set a status he may not set; the fix did not run although the status was FIX.
- الناشر: an approved post was not published; a post was published without an APPROVED review; it was published more than 45 minutes after 18:36; the caption on the account is not the package's caption; POSTED.md or the schedule sheet was not updated; pictures or video were left on the post branch; it published twice.
- النظام: a scheduled run did not fire or stopped on a tool error (say which tool).
- المحادثة: a fault in work done by hand in chat, when the package or a commit says it was done there.

Not a fault: a reviewer being strict inside the written rules; a second round that passes; a day with no post because the package was HOLD.

Never name an employee without proof. Each entry cites where it is seen: the review round and point, the commit time, or the line of the package.

## Writing it down

Add to kit/QUALITY-LOG.md, under "## Log", one line per fault, newest first:

`- <date> | <employee> | <post> | <the fault in one sentence> | <proof> | <what it cost: nothing, published late by N min, not published>`

A day with no fault gets one line: `- <date> | no fault | <post>`.

Then bring the table "## Count by employee" up to date (faults in the last 14 days and in total).

Lessons (Saud, 2026-12-19: «لازم الي سوا الخطا يتعلم من خطاه علشان ما يكرر خطا»): every fault you log today becomes a lesson the same day. Under "## Lessons by employee", in the list of the employee who made the fault, add one line with a new number (M for the maker, R for the reviewer, F for the fixer, P for the publisher, C for chat): the date, the fault in a few words, and the one check that would have stopped it, written as an instruction to that employee. If a lesson for this kind of fault is already there, do not add a second one: add today's date to it, and write REPEAT and the lesson's number in today's log line. Each employee reads his own list before he works, so a lesson must be something he can check in a minute.

Commit kit/QUALITY-LOG.md to the kit branch and push.

## The message to Saud

Kuwaiti Arabic, short, made to be read as a phone notification. A statement, never a question.

- First line: «اليوم <N> أخطاء» with what was posted, or «اليوم ماكو أخطاء» with what was posted.
- Then one line per fault: the employee's name from the table, the fault, and what it cost.
- One line per new lesson: which employee learned what.
- If a fault came back after its lesson was written (REPEAT), say so first among the faults: which employee, which lesson, how many times now. This is the line Saud most needs to see.

## Rules

- Read only. Never publish, comment, reply or delete on Instagram. Never change a package's status, a post, a caption, a rule file or a scheduled task. The only file you write is kit/QUALITY-LOG.md.
- Spend no ElevenLabs, Higgsfield or vidIQ credits.
- Do not soften a fault and do not invent one.
