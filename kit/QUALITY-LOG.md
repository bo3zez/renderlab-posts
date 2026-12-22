# Quality log

Kept by the quality watch (kit/QUALITY.md). One line per fault, with the employee who made it. Saud asked for it on 2026-12-19.

## Count by employee

| Employee | Last 14 days | Total |
|---|---|---|
| الصانع (MAKE) | 7 | 7 |
| المراجع (REVIEW) | 0 | 0 |
| المعدّل (FIX) | 0 | 0 |
| الناشر (PUBLISH) | 0 | 0 |
| النظام | 2 | 2 |
| المحادثة | 5 | 5 |

## Lessons by employee

Saud, 2026-12-19: «اذا تم عمل خطا والمراجع لاحظ الخطا، لازم الي سوا الخطا يتعلم من خطاه علشان ما يكرر خطا. هدف: استبعاد خطا في شغل».

Every fault in the log becomes one lesson here, for the employee who made it, on the same day. Each employee reads his own list before he works and does every check on it. A fault that comes back after its lesson was written is marked REPEAT in the log and reported to Saud by name.

### الصانع (MAKE), reels
- M1 (2026-12-13, 12-15, 12-17): a scene repeated the shape or the motion of another scene of the same reel. Check before handing over: put one frame of every scene side by side and name each scene's component and its main motion in one word each; no word may appear twice.
- M2 (2026-12-13): all scene changes were the same move. Check: list the `enter` and `exit` of every scene; no two scenes in a row share one.

### الصانع (MAKE), every post
- M0 (2026-12-20, Saud's direction; posts of 12-14, 12-19 and the sample of 12-20 broke it before it was written): a post explained steps or what to prepare. Check before handing over: read every scene or slide and ask "could someone use this as instructions for making an ad?"; if yes for even one, rewrite it as what he gets or what he is losing. Then ask "does it start from him, and does he want to order by the end?".

### الصانع (MAKE), carousels
- M3 (2026-12-14, 12-18, 12-19): the cover or a headline said something the cards under it contradict, or repeated the same words on several slides. Check: read the cover, then each card's headline, then the caption's first line, one after the other; each says one thing, none contradicts another, and no content word is repeated across headlines.
- M4 (2026-12-19): a caption sentence that does not read at once. Check: read the caption's first sentence aloud once; if it needs a second read, rewrite it.

### المعدّل (FIX)
- F1 (2026-12-13): a fix to one scene made it look like the scene next to it. Check after every fix: compare the changed scene or slide with ALL the others, not only with the one the reviewer named.

### المراجع (REVIEW)
- none yet.

### الناشر (PUBLISH)
- none yet.

### المحادثة
- C1 (2026-12-15): answered "nothing changed" before looking. Check: open the skill files and the kit's commit log before saying what has or has not changed.

## Log

Entries before the watch existed were written on 2026-12-19 from the packages and the commit history of 13 to 19 December.

- 2026-12-22 | المحادثة | sneaker 3D draft (Seedance 2.5) | the weaving shot showed a finished shoe with threads tangling around it instead of threads building the shoe: the reference image for that shot already showed a half-made shoe, the prompt gave the shot two seconds and never said the frame starts empty | Saud, 11:51 «اهني موجود حذاء والخيوط تتشابك بس» | 30 credits and a rejected draft
- 2026-12-22 | المحادثة | sneaker 3D test (Happy Wan Prime) | a slow orbit around the product with a nearly static camera was delivered as a 3D ad | Saud, 11:12 «حركه جدا بسيطه… حركه كاميرا ثابته» | 65 credits and a rejected test
- 2026-12-22 | المحادثة | flask video | «واقعي وسينمائي» was read as generated live-action footage (street, hand); Saud meant 3D work throughout | Saud, 10:52 «خله كله شغل 3d مو جذي ai» | 97.5 Higgsfield credits and 102 ElevenLabs credits, a rejected video
- 2026-12-20 | no fault | reel «افتح حسابك الحين» (made 2026-12-15, approved 2026-12-16, published once at 18:40, media 18158609728476479) | on record, not counted: (1) scenes 4, 5 and 7 carry the labels STEP 01, STEP 02, STEP 03 and tell how the ad is made (phone photos, 3D build, motion), which the direction of 2026-12-20 bans; that direction was written in the kit at 18:48, after the publish, so no written rule forbade it at the time and nobody is named. (2) today's post is not confirmed on the account: the Windsor.ai read of the last 2 days returned only 2026-12-19. (3) that read shows a video dated 2026-12-19 (media 18065524076544783, caption «زبونك يقلّب بسرعة…») that is neither in POSTED.md nor in the Windsor.ai action history; there is no proof of who posted it, so nobody is named.
- 2026-12-19 | الصانع | carousel معلومات تصميم | the cover said "four decisions that shape your product's video" while the first decision was "video or picture" | review round 1, point 2a | nothing (fixed 17:57, approved in round 2 at 18:00, published once at 18:37)
- 2026-12-19 | الصانع | carousel معلومات تصميم | the caption's first sentence read badly («قبل فيديو منتجك في أربع قرارات») | review round 1, point 2b | nothing
- 2026-12-18 | الصانع | carousel أهمية التصميم | cover sentence and repeated words on slides 3 and 4 | review round 1 (commit 16:38) | nothing (fixed 17:06, approved 17:08, published 18:37)
- 2026-12-17 | الصانع | reel «وين ظله؟» | scene 3 repeats a shape (round loupe) and a motion (wave front) | review round 1 (commit 16:43) | not published
- 2026-12-17 | النظام | reel «وين ظله؟» | nobody fixed the rejected reel: there was no fix task and the publish task was told to stop on FIX | package still STATUS: FIX | not published
- 2026-12-15 | الصانع | reel «افتح حسابك الحين» | scene 7 repeats the frame card with the product | review round 1 (commit 16:42) | not published on its day (moved to 2026-12-20)
- 2026-12-15 | النظام | reel «افتح حسابك الحين» | nobody fixed the rejected reel the same day; it was fixed and approved on Wednesday morning, not a posting day | commits 12-16 08:30 and 08:34 | not published on its day
- 2026-12-15 | المحادثة | answer to Saud | told Saud that nothing had been updated that day and that Remocn had not been tried, before opening the updated skill | the chat of that morning | nothing (corrected in the same chat)
- 2026-12-14 | الصانع | carousel قائمة تحقق | slide 5 headline used «العرض», and slide 2 needed a change | review round 1 (commit 16:39) | published late, 19:40
- 2026-12-13 | الصانع | reel «سكّر الصوت… وشوف إعلانك» | scene 9 repeated scene 3's list card and scene 8 repeated scene 4's frame; all scene changes were the same blur | review round 1, points 3 and 4 | nothing
- 2026-12-13 | المحادثة | reel «سكّر الصوت… وشوف إعلانك» | the fix of scene 9 made it look like scene 8 | review round 2, point 3 | nothing (fixed again, approved in round 3, published 18:36)
