"""Builds the weekly report page from history.json. Usage: python3 build_report.py [out.html]
The last entry of "weeks" is the current week; the one before it is the comparison."""
import json, sys, html, os
HERE=os.path.dirname(os.path.abspath(__file__))
H=json.load(open(f"{HERE}/history.json")); W=H["weeks"]; cur=W[-1]; prev=W[-2] if len(W)>1 else None
e=html.escape
def n(v): return "—" if v is None else f"{v:,}"
def delta(key):
    a=cur.get(key); b=prev.get(key) if prev else None
    if a is None or b is None: return '<span class="dl eq">ماكو مقارنة</span>'
    d=a-b
    if d>0: return f'<span class="dl up">▲ +{d:,}</span>'
    if d<0: return f'<span class="dl dn">▼ {d:,}</span>'
    return '<span class="dl eq">● بدون تغيير</span>'
def cls(key):
    a=cur.get(key); b=prev.get(key) if prev else None
    if a is None or b is None or a==b: return ""
    return " up" if a>b else " dn"
K=[("followers_total","المتابعين","العدد الكلي الحين"),("new_followers","متابعين جدد","دشوا هالأسبوع"),("views","المشاهدات","كل المحتوى"),
   ("reach","الوصول","حسابات شافت محتواك"),("views_non_followers","مشاهدات غير المتابعين","ناس جدد وصلهم المحتوى"),
   ("interactions","التفاعل","لايك، تعليق، حفظ، مشاركة"),("accounts_engaged","حسابات تفاعلت","عدد الناس اللي تفاعلوا"),("saves","الحفظ","يدل إن المحتوى مفيد")]
cards="".join(f'<div class="kpi{cls(k)}"><div class="kl">{t}</div><div class="kv">{n(cur.get(k))}</div>{delta(k)}<div class="kp">الأسبوع اللي قبله: {n(prev.get(k) if prev else None)}</div><div class="ks">{s}</div></div>' for k,t,s in K)
def li(xs,empty): return "".join(f"<li>{e(x)}</li>" for x in xs) if xs else f'<li class="mut">{empty}</li>'
posts="".join(f'<tr><td><b>{e(p["title"])}</b><span>{e(p["type"])} · {e(p["date"])}{" · "+e(p["note"]) if p.get("note") else ""}</span></td><td>{n(p.get("views"))}</td><td>{n(p.get("reach"))}</td><td>{n((p.get("likes") or 0)+(p.get("comments") or 0))}</td><td>{n((p.get("saves") or 0)+(p.get("shares") or 0))}</td></tr>' for p in cur.get("posts",[])) or '<tr><td colspan="5" class="mut">ما نزل شي هالأسبوع</td></tr>'
hist="".join(f'<tr><td>{e(w["start"][5:])} → {e(w["end"][5:])}</td><td>{n(w.get("followers_total"))}</td><td>{n(w.get("new_followers"))}</td><td>{n(w.get("views"))}</td><td>{n(w.get("reach"))}</td><td>{n(w.get("interactions"))}</td></tr>' for w in reversed(W[-8:]))
page=f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>تقرير Render Lab الأسبوعي</title>
<meta name="claude:search" content="Weekly Instagram report for the Render Lab account in Arabic. Shows followers, views, reach and engagement for the week against the week before, green when a number rose and red when it fell, the posts of the week, problems found, what was fixed, and what needs the owner. Dark page with gold accents; a weekly social media scorecard.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800&display=swap">
<style>
:root{{--bg:#181818;--card:#211f1d;--line:#33302b;--ink:#ece6d8;--mut:#9a948a;--gold:#b9a572;--up:#4fbf7a;--dn:#e2574c}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font-family:Tajawal,system-ui,sans-serif;line-height:1.55}}
.wrap{{max-width:860px;margin:0 auto;padding:22px 16px 60px}}
@media (prefers-reduced-motion:reduce){{*,*::before,*::after{{animation:none!important;transition:none!important}}}}
header{{border-bottom:1px solid var(--line);padding-bottom:16px;margin-bottom:18px}}
.br{{color:var(--gold);font-weight:800;letter-spacing:2px;font-size:13px}}h1{{margin:4px 0 2px;font-size:26px;font-weight:800}}
.wk{{color:var(--mut);font-size:15px}}.sum{{background:var(--card);border:1px solid var(--line);border-right:4px solid var(--gold);border-radius:12px;padding:14px 16px;margin:16px 0 4px;font-size:16px}}
h2{{font-size:19px;font-weight:800;margin:30px 0 12px;display:flex;align-items:center;gap:8px}}h2 i{{width:10px;height:10px;border-radius:50%;background:var(--gold);display:inline-block}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px}}
.kpi{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px;border-top:3px solid var(--line)}}
.kpi.up{{border-top-color:var(--up)}}.kpi.dn{{border-top-color:var(--dn)}}
.kl{{color:var(--mut);font-size:14px;font-weight:700}}.kv{{font-size:34px;font-weight:800;line-height:1.2;font-variant-numeric:tabular-nums}}
.dl{{display:inline-block;font-weight:800;font-size:14px;border-radius:20px;padding:1px 10px;direction:ltr}}
.dl.up{{color:var(--up);background:rgba(79,191,122,.14)}}.dl.dn{{color:var(--dn);background:rgba(226,87,76,.14)}}.dl.eq{{color:var(--mut);background:rgba(154,148,138,.14);direction:rtl}}
.kp{{color:var(--mut);font-size:13px;margin-top:6px}}.ks{{color:#6f6b63;font-size:12px}}
.leg{{color:var(--mut);font-size:13px;margin-top:10px}}.leg b.u{{color:var(--up)}}.leg b.d{{color:var(--dn)}}
.tb{{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:14px}}table{{width:100%;border-collapse:collapse;font-size:14px;min-width:460px}}
th,td{{padding:10px 12px;text-align:right;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}}th{{color:var(--mut);font-weight:700;font-size:13px}}tr:last-child td{{border-bottom:0}}
td span{{display:block;color:var(--mut);font-size:12px}}.mut{{color:var(--mut)}}
.box{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:6px 16px}}.box ul{{margin:10px 0;padding:0 18px 0 0}}.box li{{margin:8px 0}}
.box.bad{{border-right:4px solid var(--dn)}}.box.ok{{border-right:4px solid var(--up)}}.box.you{{border-right:4px solid var(--gold)}}
footer{{color:#6f6b63;font-size:12px;margin-top:34px;border-top:1px solid var(--line);padding-top:12px}}
</style></head><body><div class="wrap">
<header><div class="br">RENDER LAB</div><h1>تقرير الأسبوع</h1><div class="wk">من {e(cur["start"])} إلى {e(cur["end"])} · حساب {e(H["account"])}</div>
{f'<div class="sum">{e(cur["summary"])}</div>' if cur.get("summary") else ""}</header>
<h2 id="numbers"><i></i>الأرقام</h2><div class="grid">{cards}</div>
<div class="leg"><b class="u">▲ أخضر</b> الرقم زاد عن الأسبوع اللي قبله · <b class="d">▼ أحمر</b> الرقم نقص · رمادي بدون تغيير أو ماكو مقارنة</div>
<h2 id="posts"><i></i>بوستات الأسبوع</h2><div class="tb"><table><tr><th>البوست</th><th>مشاهدات</th><th>وصول</th><th>لايك وتعليق</th><th>حفظ ومشاركة</th></tr>{posts}</table></div>
<h2 id="issues"><i style="background:var(--dn)"></i>وين الخلل</h2><div class="box bad"><ul>{li(cur.get("issues",[]),"ماكو خلل واضح هالأسبوع")}</ul></div>
<h2 id="done"><i style="background:var(--up)"></i>شنو سويت وعدلت</h2><div class="box ok"><ul>{li(cur.get("done",[]),"ماكو تعديلات هالأسبوع")}</ul></div>
<h2 id="needs"><i></i>يحتاج تدخل منك</h2><div class="box you"><ul>{li(cur.get("needs",[]),"ماكو شي ينتظرك")}</ul></div>
<h2 id="history"><i></i>الأسابيع السابقة</h2><div class="tb"><table><tr><th>الأسبوع</th><th>المتابعين</th><th>جدد</th><th>مشاهدات</th><th>وصول</th><th>تفاعل</th></tr>{hist}</table></div>
<footer>المصدر: بيانات انستقرام عن طريق Windsor.ai. آخر تحديث: {e(cur["generated_at"][:16].replace("T"," "))} بتوقيت الكويت. يتحدث كل جمعة الساعة 1 الظهر. البوستات الممسوحة ما تنحسب. عدد المتابعين الكلي يتسجل من يوم التقرير، فالمقارنة عليه تبدأ من ثاني تقرير.</footer>
</div></body></html>'''
out=sys.argv[1] if len(sys.argv)>1 else f"{HERE}/index.html"
open(out,"w").write(page); print("wrote",out)
