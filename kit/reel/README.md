# Render Lab narrated motion reel

A 9:16 kinetic-typography reel in the Render Lab look (dark #181818, cream #ece6d8, gold #b9a572, line icons, word-by-word Arabic text, logo end card), timed to an ElevenLabs voiceover.

## Pipeline (tested 2026-12-09)
1. Write the script following ../STYLE.md, 20 to 30 seconds of speech (about 250 to 350 characters). No contact call-to-action.
2. ElevenLabs: creative_generate_speech, model eleven_v4, voice_id KJe6YIQ4MHI94EGaDZC7, generations_count 1, with tags such as [calm] and [pause]. Read the audio URL with creative_get_generations.
3. Higgsfield sandbox (sandbox_exec): curl the audio, get its duration with ffprobe, and get word timings with faster-whisper (model "small", language "ar", word_timestamps). Map the timings onto the script words in order: keep the script spelling, take only the start times.
4. In the working folder write words.json ([{"w","s"}]) and scenes.json (see example/): each scene has an icon, a theme (dark or cream) and lines of word indexes with size m, l or xl and optional gold or dim words. One scene per phrase; set "audio_end" to the audio duration and "duration" to audio_end + 2.5.
5. `python3 build_html.py` then capture a few frames and look at them before `python3 render.py` (writes silent.mp4, 1080x1920, 30 fps).
6. Push silent.mp4 on the post branch, then in the sandbox: curl it, mux with the audio (`-c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,apad" -ar 48000 -c:a aac -b:a 192k -shortest`; then measure it with `ffmpeg -i out.mp4 -af loudnorm=print_format=summary -f null -` and check that "Input Integrated" is between -16 and -12 LUFS: Saud's brief of 2026-12-14 asks for a voice that is clear and loud enough), and PUT the result to a media_upload URL. media_confirm, then remove silent.mp4 from the branch.
7. The finished file is at the media_upload read URL.
8. Cover: `python3 cover.py '<short first line>' '<gold key phrase>' cover.jpg` (2 to 3 words per line, taken from the reel's main sentence), open it and check it, push it on the post branch, and pass its raw.githubusercontent.com URL as cover_url when publishing. Remove it from the branch after the publish. Every reel is published with a cover; never leave the first frame as the cover.

## Motion rules (from Saud, 2026-12-09)
The reel must read as cinematic motion graphics close to his reference reel, never a static icon with captions:
- Every icon tells the phrase's story and keeps moving for the whole scene (a feed that scrolls and then stops, a cart that rolls in and receives the product, brackets that snap in, a product that fades when the phrase says so).
- Things happen on the spoken word: use the word start time (cue) of the word that names the action.
- The camera pushes in slowly through each scene and punches in on every cut; scenes leave with a short blur and slide.
- Words arrive with blur and rise; key words are gold, larger, and get an underline that draws in.
- A cream section wipes in from the side for the positive middle part and wipes back out.

## No repeated key word (from Saud, 2026-12-09)
Do not repeat the topic word through the script. "الإعلان" (or whatever the reel is about) is said once or twice at most; after that use هو, a pronoun, or a different exact word (التصوير, العرض, طريقة عرضه). Read the script once before voicing it and count repeated words.

## No counters (from Saud, 2026-12-09)
Nothing in the reel shows a view count, like count, follower count or any other counting number, real or invented. The views icon is an eye and a cart only.

Icons in build_html.py (each has an entry in ICON and an animation in ANIM): coin, seller, phonead, feed, focus, cart, weak, compare, views, graph, bar3. In scenes.json a line may carry "gold", "dim" and "ul" (underline) word lists. A new idea gets a new icon: add its SVG to ICON with pathLength="1" on every stroke and write its ANIM function in the same style, with at least one continuous motion and one cue-driven event.

Topics are in TOPICS.md: take the first unused one and move it to the used list with the date.


## Short reel scenes (added 2026-12-11)
Three more icons in build_html.py: timer (phone, video card, gold ring that drains), skip (card swiped up out of the phone, feed runs), hook (strong shot pops into the phone, ring pulses). Their animations are tied to word indexes in the script they were made for ("المشاهد يعطيك ثانيتين / إذا ما شديته يكمل سحب / ابدأ بأقوى لقطة عندك"); for another script, change the c(n) indexes inside ANIM or add new icons the same way.


## Cues and ending (added 2026-12-11)
- A scene may carry "cue": [word indexes]; the icons hook, weak, focus, intro, tail and stay read their animation moments from it, so they work with any script.
- New icons: intro (logo mark and a slow bar inside the phone while a ring drains), tail (a mark sliding to the end of a timeline), stay (strong shot in the phone, bar under it fills to the end).
- Set "no_logo": true in scenes.json: the reel ends on the last scene and fades, with no Render Lab logo card. Saud wants every reel this way, and 20 to 30 seconds long.
