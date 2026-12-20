# Render Lab carousel kit

NOTE (2026-12-20): the carousel builder described in the first section below (`build.py`, `bg.jpg`, the cream wall design) was cancelled by Saud and moved to `old-carousel/`. Do not use it. Carousels are made with `skills/arabic-brand-carousel/` (see "Carousels from 2026-12-20").

Builds Instagram carousel slides (1080x1350 JPEG) in the Render Lab template.

    cd kit
    mkdir -p font && (cd font && npm pack @fontsource/tajawal --silent && tar xzf fontsource-tajawal-*.tgz)
    python3 build.py content/<file>.json /tmp/out

`content/` holds one JSON per ready carousel, named by its posting date, with its caption.
The builder refuses text that overflows the frame and any contact call-to-action.
Post images are never stored on this branch.

Before writing any new text, read `STYLE.md` and follow it: all copy is in Saud's own Kuwaiti dialect.

## Carousels from 2026-12-20

Saud adopted the skill `arabic-brand-carousel` (github.com/saoudphotos/arabic-brand-carousel). It is in `skills/arabic-brand-carousel/`: `SKILL.md` is the skill as published, `RENDERLAB.md` gives Render Lab's brand details and the build steps, `base.css` the identity, `render.sh` the renderer, `example/` one finished carousel. The older carousel described above (the cream wall design, `build.py`, `bg.jpg`) was cancelled by Saud the same day and moved to `old-carousel/`; nothing uses it any more. The JSON files in `content/` remain only as topic material.

## Scheduled reel tasks

The four scheduled reel tasks (make, review, fix, publish) follow `TASK-REELS.md`. The independent reviewer's checklist is `REVIEW.md`. Change those two files to change what the tasks do. What every reel is for (goal, audience, fixed limits, the one CTA) is Saud's standing brief of 2026-12-14 in `BRIEF.md`.
