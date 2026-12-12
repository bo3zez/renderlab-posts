<div dir="rtl">

# reel-8-blocks · هيكل الريل 🧱

مهارة لـ Claude تكتب لك سكربت ريل على **٨ خطوات بالترتيب**، علشان الناس تكمل فيديوك للآخر:

**Hook ← Lead ← Body ← Open Loop ← Body ← Open Loop ← Body ← CTA**

- تعطيه موضوعك بس، ويكتب لك بداية تشد من أول ثانية، وبعدها المعلومة على طول، بدون لف ودوران.
- بين كل معلومة والثانية يحط جملة تخليك تبي تعرف الباقي.
- يكتبه **بأسلوبك انت**: عطه سكربت قديم لك أو فيديو من فيديوهاتك، ويمشي على طريقتك.
- واذا عندك سكربت جاهز، يرتبه لك بنفس الطريقة، أو يفحصه ويقول لك شنو ناقص.

## شنو تحتاج
- **Claude Code**: من تطبيق Claude افتح تبويب **Code**، أو من الترمنال.
- أو **claude.ai**: نزّل الملفات كـ zip وارفعها من Settings ← Capabilities ← Skills.

## التثبيت (دقيقة وحدة)
**الطريقة الأسهل:** افتح Claude Code واكتب له:

```
ثبّت هالمهارة في ~/.claude/skills: https://github.com/saoudphotos/reel-8-blocks
```

**أو بنفسك من الترمنال:**

```bash
git clone https://github.com/saoudphotos/reel-8-blocks ~/.claude/skills/reel-8-blocks
```

وبعدها افتح محادثة جديدة.

## طريقة الاستخدام
```
اكتب لي سكربت ريل عن [موضوعك]
```
```
عيد صياغة هالسكربت على الهيكل: [الصق السكربت]
```
```
افحص سكربتي وقل لي شنو ناقص
```
وبيعطيك السكربت مقسم بالخطوات، ونسخة نظيفة جاهزة للتصوير.

</div>

---

## English
A Claude skill that writes short-video / Reel scripts on the 8-block retention structure: **Hook → Lead → Body → Open Loop → Body → Open Loop → Body → CTA**. It writes in your own dialect and style (give it an old script or one of your videos), rewrites existing scripts or other people's reels onto the structure, and audits a script for missing blocks. Includes a fill-in template (`assets/template.md`) and a worked example (`references/example.md`).

**Install**
```bash
git clone https://github.com/saoudphotos/reel-8-blocks ~/.claude/skills/reel-8-blocks
```
Then start a new Claude Code session and say: "write me a reel script about <topic>".

Made by [@saoudalajme](https://instagram.com/saoudalajme) · MIT License
