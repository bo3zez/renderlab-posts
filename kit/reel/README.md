# Render Lab narrated motion reel

A 9:16 kinetic-typography reel in the Render Lab look (dark #181818, cream #ece6d8, gold #b9a572, line icons, word-by-word Arabic text, logo end card), timed to an ElevenLabs voiceover.

## Pipeline (tested 2026-12-09)
1. Write the script following ../STYLE.md, 20 to 30 seconds of speech (about 250 to 350 characters). No contact call-to-action.
2. ElevenLabs: creative_generate_speech, model eleven_v4, voice_id KJe6YIQ4MHI94EGaDZC7, generations_count 1, with tags such as [calm] and [pause]. Read the audio URL with creative_get_generations.
3. Higgsfield sandbox (sandbox_exec): curl the audio, get its duration with ffprobe, and get word timings with faster-whisper (model "small", language "ar", word_timestamps). Map the timings onto the script words in order: keep the script spelling, take only the start times.
4. In the working folder write words.json ([{"w","s"}]) and scenes.json (see example/): each scene has an icon, a theme (dark or cream) and lines of word indexes with size m, l or xl and optional gold or dim words. One scene per phrase; set "audio_end" to the audio duration and "duration" to audio_end + 2.5.
5. `python3 build_html.py` then capture a few frames and look at them before `python3 render.py` (writes silent.mp4, 1080x1920, 30 fps).
6. Push silent.mp4 on the post branch, then in the sandbox: curl it, mux with the audio (`-c:v copy -af apad -c:a aac -shortest`), and PUT the result to a media_upload URL. media_confirm, then remove silent.mp4 from the branch.
7. The finished file is at the media_upload read URL.

Icons available in build_html.py: coin, seller, phonead, feed, focus, cart, weak, compare. Add a new icon as an SVG string in ICON with pathLength="1" on every stroke, and optional cue logic in setT.
