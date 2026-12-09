import json, os
HERE=os.path.dirname(os.path.abspath(__file__))
W=json.load(open('words.json')); S=json.load(open('scenes.json'))
ff="".join(f"@font-face{{font-family:Tajawal;font-weight:{w};src:url('file://{HERE}/../font/package/files/tajawal-{k}-{w}-normal.woff2')}}" for w in (500,700,800) for k in ("arabic","latin"))
html=r'''<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>
__FF__
html,body{margin:0;background:#181818}
#st{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Tajawal,sans-serif;background:#181818}
#cream{position:absolute;top:0;right:0;height:1920px;width:0;background:#ece6d8}
.sc{position:absolute;inset:0;opacity:0}
.ic{position:absolute;left:310px;top:300px;width:460px;height:460px}
.tx{position:absolute;right:190px;top:830px;width:700px;direction:rtl;text-align:right}
.ln{display:block;line-height:1.22;white-space:nowrap}
.w{display:inline-block;opacity:0;margin-left:.28em;font-weight:700}
.m{font-size:78px}.l{font-size:92px}.xl{font-size:132px;font-weight:800}.xl .w{font-weight:800}
svg{width:100%;height:100%;overflow:visible}
svg *{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:7}
.dark{--ink:#ece6d8;--gold:#b9a572;--dim:#6f6b63;color:#ece6d8}
.creamt{--ink:#1b1b1b;--gold:#9c8648;--dim:#9a948a;color:#1b1b1b}
.i{stroke:var(--ink)}.g{stroke:var(--gold)}.d{stroke:var(--dim)}
.gold{color:var(--gold)}.dim{color:var(--dim)}
#end{position:absolute;inset:0;opacity:0;display:flex;flex-direction:column;align-items:center}
#end img{margin-top:560px;width:780px}
</style></head><body><div id="st"><div id="cream"></div><div id="scs"></div><div id="end"><img src="file://__HERE__/logo.png"></div></div>
<script>
const W=__W__, S=__S__;
const bottle=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})" class="${c}"><rect pathLength="1" x="-34" y="-150" width="68" height="46" rx="6"/><path pathLength="1" d="M-22 -104 V-84 M22 -104 V-84"/><rect pathLength="1" x="-78" y="-84" width="156" height="234" rx="14"/><rect pathLength="1" class="g" x="-40" y="-6" width="80" height="62" rx="6"/><path pathLength="1" class="g" d="M-20 16 H20 M-20 34 H20"/></g>`;
const brackets=(c)=>`<path pathLength="1" class="${c}" d="M40 110 V40 H110 M290 40 H360 V110 M360 290 V360 H290 M110 360 H40 V290"/>`;
const phone=`<rect pathLength="1" class="i" x="105" y="20" width="190" height="360" rx="26"/><path pathLength="1" class="i" d="M170 44 H230"/>`;
const ICON={
 coin:`<circle pathLength="1" class="i" cx="200" cy="200" r="150"/><circle pathLength="1" class="i" cx="200" cy="200" r="108"/><path pathLength="1" class="i" d="M200 140 V260 M165 170 Q200 140 235 170 Q200 205 165 230 Q200 262 235 230"/><path id="x1" pathLength="1" class="g" style="stroke-width:12" d="M70 330 L330 70"/>`,
 seller:`<circle pathLength="1" class="i" cx="200" cy="110" r="66"/><path pathLength="1" class="i" d="M60 370 V310 Q60 220 150 210 L200 270 L250 210 Q340 220 340 310 V370"/><path id="x1" pathLength="1" class="g" d="M200 270 L182 300 L200 362 L218 300 Z"/>`,
 phonead:phone+`<g id="x1">`+bottle(200,215,0.62,'i')+`</g><path id="x2" pathLength="1" class="g" d="M135 95 H265 M135 335 H225"/>`,
 feed:phone+`<g id="x1"><rect pathLength="1" class="d" x="130" y="76" width="140" height="78" rx="10"/><rect pathLength="1" class="i" x="130" y="168" width="140" height="78" rx="10"/><rect pathLength="1" class="d" x="130" y="260" width="140" height="78" rx="10"/></g><path id="x2" pathLength="1" class="g" style="stroke-width:14" d="M184 186 V228 M216 186 V228"/>`,
 focus:bottle(200,205,1.0,'i')+brackets('g'),
 cart:`<path pathLength="1" class="i" d="M40 70 H95 L135 260 H315 L350 120 H110"/><circle pathLength="1" class="i" cx="155" cy="315" r="24"/><circle pathLength="1" class="i" cx="295" cy="315" r="24"/><path id="x1" pathLength="1" class="g" style="stroke-width:12" d="M175 185 L215 225 L290 140"/>`,
 weak:`<g id="x1">`+bottle(200,205,1.0,'i')+`</g>`,
 compare:`<g id="x1">`+bottle(95,215,0.72,'d')+`</g><g id="x2">`+bottle(290,205,0.95,'i')+`<path pathLength="1" class="g" d="M205 60 V30 H240 M375 30 H400 V60 M400 345 V375 H375 M240 375 H205 V345" transform="translate(-12,0)"/></g>`
};
const cl=(x)=>Math.max(0,Math.min(1,x)), ease=(x)=>1-Math.pow(1-cl(x),3);
const scs=document.getElementById('scs');
S.scenes.forEach((sc,i)=>{
  const idx=sc.lines.flatMap(l=>l.w); sc.start=W[idx[0]].s; sc.end=(i+1<S.scenes.length)?W[S.scenes[i+1].lines[0].w[0]].s:S.audio_end+0.05;
  const el=document.createElement('div'); el.className='sc '+(sc.theme=='cream'?'creamt':'dark');
  el.innerHTML=`<div class="ic"><svg viewBox="0 0 400 400">${ICON[sc.icon]}</svg></div><div class="tx">`+sc.lines.map(l=>`<span class="ln ${l.size}">`+l.w.map(k=>`<span class="w ${(l.gold||[]).includes(k)?'gold':''} ${(l.dim||[]).includes(k)?'dim':''}" data-k="${k}">${W[k].w}</span>`).join('')+`</span>`).join('')+`</div>`;
  scs.appendChild(el); sc.el=el;
  el.querySelectorAll('svg [pathLength]').forEach(p=>{p.style.strokeDasharray='1';p.style.strokeDashoffset='1';});
});
const drawAll=(root,p)=>root.querySelectorAll('[pathLength]').forEach(e=>e.style.strokeDashoffset=String(1-p));
window.setT=(t)=>{
  // background: cream between scene 4 start and scene 6 start
  const c0=S.scenes[4].start, c1=S.scenes[6].start, cr=document.getElementById('cream');
  if(t<c1){cr.style.right='0';cr.style.left='auto';cr.style.width=(1080*ease((t-c0)/0.35))+'px';}
  else{cr.style.left='0';cr.style.right='auto';cr.style.width=(1080*(1-ease((t-c1)/0.35)))+'px';}
  S.scenes.forEach((sc,i)=>{
    const el=sc.el, on=t>=sc.start&&t<sc.end;
    el.style.opacity=on?String(cl((sc.end-t)/0.12)):'0'; if(!on)return;
    const svg=el.querySelector('svg'), p=ease((t-sc.start)/0.7);
    drawAll(svg,p);
    const x1=svg.querySelector('#x1'), x2=svg.querySelector('#x2'), cue=(k)=>W[k].s;
    const ic=el.querySelector('.ic'); ic.style.transform=`scale(${0.92+0.08*p})`;
    if(sc.icon=='coin'&&x1) x1.style.strokeDashoffset=String(1-ease((t-cue(1))/0.3));
    if(sc.icon=='seller'&&x1){x1.style.strokeDashoffset=String(1-ease((t-cue(5))/0.4));}
    if(sc.icon=='phonead'){drawAll(x1,ease((t-cue(15))/0.5)); x1.style.opacity=String(cl((t-cue(15))/0.2)); x2.style.strokeDashoffset=String(1-ease((t-cue(15)-0.2)/0.4));}
    if(sc.icon=='feed'){const stop=cue(19), skip=cue(21); let y=0; if(t<stop) y=-((t-sc.start)*38)%92; else if(t>=skip) y=-ease((t-skip)/0.45)*184; x1.style.transform=`translateY(${y}px)`; x1.style.opacity=t>=skip?String(1-0.6*ease((t-skip)/0.45)):'1'; x2.style.strokeDashoffset=(t>=stop&&t<skip)?String(1-ease((t-stop)/0.25)):'1';}
    if(sc.icon=='cart'&&x1) x1.style.strokeDashoffset=String(1-ease((t-cue(30))/0.35));
    if(sc.icon=='weak'){const k=ease((t-cue(38))/0.8); x1.style.opacity=String(1-0.72*k); x1.style.transform=`translate(${200*0.0}px,0) scale(${1-0.14*k})`; x1.style.transformOrigin='200px 205px';}
    if(sc.icon=='compare'){drawAll(x1,ease((t-sc.start)/0.6)); const q=ease((t-cue(42))/0.6); drawAll(x2,q); x2.style.opacity=String(cl((t-cue(42))/0.15));}
    el.querySelectorAll('.w').forEach(w=>{const s=W[+w.dataset.k].s, o=cl((t-s+0.04)/0.16); w.style.opacity=String(o); w.style.transform=`translateY(${(1-ease(o))*26}px)`;});
  });
  const e=document.getElementById('end'), eo=cl((t-(S.audio_end+0.25))/0.5); e.style.opacity=String(eo); e.querySelector('img').style.transform=`scale(${0.94+0.06*ease(eo)})`;
};
</script></body></html>'''
html=html.replace('__HERE__',HERE).replace('__FF__',ff).replace('__W__',json.dumps(W,ensure_ascii=False)).replace('__S__',json.dumps(S,ensure_ascii=False))
open('reel.html','w').write(html)
