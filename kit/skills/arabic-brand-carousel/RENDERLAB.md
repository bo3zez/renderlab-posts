# arabic-brand-carousel for Render Lab

Saud sent this skill on 2026-12-20 (github.com/saoudphotos/arabic-brand-carousel) and said «نزل هذه واعتمدها في شغلي». From that day every Render Lab text carousel is planned and designed with SKILL.md in this folder. This file answers the questions the skill would ask, so that nobody asks Saud anything, and says how the scheduled runs use it.

## Brand details (the skill's Step 1: never ask, use these)

- Brand mark: the Render Lab logo, `kit/reel/logo.png` (cream mark on a transparent ground), and the handle `@renderlab.kw`.
- Base: #0C0B0A. Text: #F4F1EA. Accent: gold #E3C37C, with #C99A4A for glows and gradients. Muted text: #8F897C. No other colours. One accent for the whole series.
- Font: Tajawal, weight 900 for headlines, 700 or 800 for labels, 500 for body. It is Saud's brand font, so it replaces the skill's default Cairo. It is loaded from local files (`kit/font`, fetched by `render.sh`), never from the network.
- Dialect: spoken Kuwaiti, as kit/STYLE.md says.

`base.css` holds all of this: the colours, the font faces, the brand bar and the text sizes. Link it; do not copy its rules into the slide file and do not change it for one carousel.

## The brand bar

On every slide, from `base.css`: `.count` top left ("3 / 6"), `.pill` top right (a short topic label), `.brand` bottom right (logo and handle), `.swipe` bottom left («اسحب ←», on every slide except the last). This follows the skill's own example covers, where the swipe cue sits bottom left and the handle bottom right.

## What stays from Render Lab's own rules

The skill decides the angle, the number of slides, the cover type and the layouts. Render Lab's rules decide what may be said:

- kit/BRIEF.md, and first its direction of 2026-12-20: the carousel is marketing that makes a Gulf brand owner want to order an ad for his product. It starts from him (his product, his account, his customer), not from the service. It never reveals how an ad is made: no steps, no how-to, no checklist of the work, no list of what to prepare. The skill's "step-by-step" and "numbered list" layouts may be used for reasons, results or signs, never for a method. No price or package. No name of an AI tool. No «راسلني».
- The last slide carries the post's one request (limit 7 of the brief: it changes from post to post, write it in the package as `cta:`), and the logo large. The caption ends with the same request.
- Say about the service only what Saud's own material says: 3D and CGI product ads and motion, with no shooting and no studio, built from the product's photo, for brands in the Gulf, for a launch, an offer or an always-on ad. No number without a named source. No promise of sales or followers.
- No woman, face or hand, no women's product, no perfume, no real brand's logo. No photos: the skill allows photos only when the user uploads or approves them, and a scheduled run has neither. Use the skill's abstract shapes.
- 5 to 7 slides. Under 40 words a slide.
- The topic's type still rotates (أخطاء شائعة، قائمة تحقق، أهمية التصميم، معلومات تصميم), and the topic is not one kit/POSTED.md already has.

## How to build one

1. Do the skill's Steps 2 and 3 (analyse, plan). Vary the layouts: no two slides in a row share one, and the set of layouts is not the same as the previous carousel's (read its slide file in kit/content/).
2. Make the slide file `kit/content/<date>-<slug>/slides.html`. Start from `example/slides.html` for the skeleton only (the link to `base.css`, one `<section class="slide">` per slide, the brand bar, the small script at the end). From that folder the paths are `../../skills/arabic-brand-carousel/base.css` and `../../reel/logo.png`. Write this carousel's own layouts in the file's `<style>`; never ship the example's text or its exact layouts again.
3. Render: `bash kit/skills/arabic-brand-carousel/render.sh kit/content/<date>-<slug>/slides.html /tmp/out`. It writes `1.jpg` … `N.jpg` (1080 x 1350) and `sheet.jpg`, and stops if a font file is missing.
4. Look at `sheet.jpg` and then at every slide at full size (the skill's Step 5): the headline is Tajawal (heavy, geometric; a thin naskh-looking text means the font did not load), nothing is cut, no shape touches the headline, the brand bar is in the same place on every slide, the highlighted word has its underline, there is one highlight a slide.
5. Score the carousel out of 100 as the skill's Step 5 says, and write the score with one reason and one fix per lost point in the package under `score:`. Apply the fixes that cost points before handing over.
6. Hand over as kit/TASK-REELS.md says (push the JPEGs on the post-<date> branch, write the package, `STATUS: REVIEW`). The skill's "send the PNG files to the user for review" is done by the independent reviewer: Saud gave standing approval and is not asked.

The older carousel is cancelled (Saud, 2026-12-20: «اعتمد هذه وكنسل القديم كاروسيل»). Its builder and its cream wall background were moved to `kit/old-carousel/` and are never used, not even as a fallback. If `render.sh` fails and cannot be made to work in the run, make no carousel and report exactly what failed.
