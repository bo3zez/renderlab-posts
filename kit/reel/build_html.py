import json, os
HERE=os.path.dirname(os.path.abspath(__file__))
FONT=os.environ.get("RL_FONT", "/home/claude/carousel/font/package/files")
W=json.load(open('words.json')); S=json.load(open('scenes.json'))
ff="".join(f"@font-face{{font-family:Tajawal;font-weight:{w};src:url('file://{FONT}/tajawal-{k}-{w}-normal.woff2')}}" for w in (500,700,800) for k in ("arabic","latin"))
html=r'''<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>
__FF__
html,body{margin:0;background:#181818}
#st{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Tajawal,sans-serif;background:#181818}
#cream{position:absolute;top:0;right:0;height:1920px;width:0;background:#ece6d8;box-sizing:border-box}
#cam{position:absolute;inset:0;transform-origin:540px 760px}
.sc{position:absolute;inset:0;opacity:0}
.ic{position:absolute;left:290px;top:250px;width:500px;height:500px;transform-origin:50% 50%}
.tx{position:absolute;right:170px;top:840px;width:760px;direction:rtl;text-align:right}
.ln{display:block;line-height:1.22;white-space:nowrap}
.w{display:inline-block;opacity:0;margin-left:.28em;font-weight:700;--u:0}
.ul{background:linear-gradient(var(--gold),var(--gold)) no-repeat right bottom/calc(var(--u)*100%) 7px;padding-bottom:4px}
.m{font-size:78px}.l{font-size:94px}.xl{font-size:136px}.xl .w{font-weight:800}
svg{width:100%;height:100%;overflow:visible}
svg *{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:7}
svg .t{fill:var(--ink);stroke:none;font:700 40px Tajawal,sans-serif}
svg .tg{fill:var(--gold);stroke:none;font:800 46px Tajawal,sans-serif}
svg .fg{fill:var(--gold);stroke:none}
.dark{--ink:#ece6d8;--gold:#b9a572;--dim:#6f6b63;--bg:#181818;color:#ece6d8}
.creamt{--ink:#1b1b1b;--gold:#9c8648;--dim:#9a948a;--bg:#ece6d8;color:#1b1b1b}
.i{stroke:var(--ink)}.g{stroke:var(--gold)}.d{stroke:var(--dim)}
.gold{color:var(--gold)}.dim{color:var(--dim)}
#end{position:absolute;inset:0;opacity:0;display:flex;flex-direction:column;align-items:center}
#end img{margin-top:540px;width:800px}
</style></head><body><div id="st"><div id="cream"></div><div id="cam"><div id="scs"></div></div><div id="end"><img src="file://__HERE__/logo.png"></div></div>
<script>
const W=__W__, S=__S__;
const cl=(x)=>Math.max(0,Math.min(1,x)), ease=(x)=>1-Math.pow(1-cl(x),3), eio=(x)=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const back=(x)=>{x=cl(x);const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const P='pathLength="1"';
const bottle=(id,x,y,s,c)=>`<g id="${id}"><g transform="translate(${x},${y}) scale(${s})"><g class="${c} seq"><rect ${P} x="-78" y="-84" width="156" height="234" rx="14"/><path ${P} d="M-22 -84 V-104 M22 -84 V-104"/><rect ${P} x="-34" y="-150" width="68" height="46" rx="6"/><rect ${P} class="g" x="-40" y="-6" width="80" height="62" rx="6"/><path ${P} class="g" d="M-20 16 H20 M-20 34 H20"/></g></g></g>`;
const corner=(id,d)=>`<path id="${id}" ${P} class="g" d="${d}"/>`;
const brackets=(p='')=>corner(p+'c1','M40 110 V40 H110')+corner(p+'c2','M290 40 H360 V110')+corner(p+'c3','M360 290 V360 H290')+corner(p+'c4','M110 360 H40 V290');
const phone=`<g class="seq"><rect ${P} class="i" x="105" y="20" width="190" height="360" rx="26"/><path ${P} class="i" d="M170 44 H230"/></g>`;
const feedc=(id)=>`<clipPath id="${id}"><rect x="118" y="62" width="164" height="300" rx="8"/></clipPath><g clip-path="url(#${id})"><g class="feed">`+[0,1,2,3,4,5,6].map(k=>`<rect class="d" x="130" y="${70+k*92-184}" width="140" height="78" rx="10"/>`).join('')+`</g></g>`;
const ring=(cx,cy)=>`<circle class="g ring" cx="${cx}" cy="${cy}" r="40" style="stroke-width:5;opacity:0"/>`;
const ICON={
 coin:`<g id="a"><g class="seq"><circle ${P} class="i" cx="200" cy="200" r="150"/><circle ${P} class="i" cx="200" cy="200" r="108"/><path ${P} class="i" d="M200 140 V260 M165 170 Q200 140 235 170 Q200 205 165 230 Q200 262 235 230"/></g></g><path id="x1" ${P} class="g" style="stroke-width:13" d="M60 340 L340 60"/><path id="x2" ${P} class="g" style="stroke-width:10" d="M300 150 V40 M262 78 L300 40 L338 78"/>`,
 seller:`<g id="a" class="seq"><circle ${P} class="i" cx="200" cy="120" r="66"/><path ${P} class="i" d="M60 380 V320 Q60 230 150 220 L200 280 L250 220 Q340 230 340 320 V380"/></g><path id="x1" ${P} class="g" d="M200 280 L182 310 L200 372 L218 310 Z"/>`+ring(322,74)+`<g id="b"><circle class="g" cx="322" cy="74" r="40" style="fill:var(--bg)"/><text class="tg" x="322" y="90" text-anchor="middle">1</text></g>`,
 phonead:phone+feedc('cp1')+`<g id="b">`+bottle('bx',14,215,0.5,'d')+`</g><g id="x1"><rect ${P} class="g" x="126" y="110" width="148" height="190" rx="12" style="fill:var(--bg)"/>`+bottle('by',200,210,0.42,'i')+`</g>`+ring(200,205),
 feed:phone+feedc('cp2')+`<path id="x2" ${P} class="g" style="stroke-width:16" d="M182 176 V240 M218 176 V240"/>`+ring(200,208),
 focus:bottle('a',200,205,1.0,'i')+brackets()+`<path id="x1" ${P} class="g" style="stroke-width:6" d="M372 8 L398 -18 M388 60 H420 M340 -8 V-40"/>`,
 cart:`<g id="a"><g class="seq"><path ${P} class="i" d="M40 90 H95 L135 280 H315 L350 140 H110"/><circle ${P} class="i" cx="155" cy="335" r="24"/><circle ${P} class="i" cx="295" cy="335" r="24"/></g><g id="b">`+bottle('bz',225,170,0.42,'i')+`</g><path id="x1" ${P} class="g" style="stroke-width:13" d="M300 40 L330 70 L390 5"/></g>`,
 weak:bottle('a',200,205,1.0,'i')+`<g id="b">`+brackets('w')+`</g>`,
 compare:`<g id="l">`+bottle('bl',200,205,0.95,'i')+`</g><g id="r">`+bottle('br',200,205,0.95,'i')+`<g transform="translate(200,205) scale(0.62) translate(-200,-205)">`+brackets('k')+`</g></g>`,
 timer:phone+`<g id="card" class="seq"><rect ${P} class="d" x="126" y="110" width="148" height="190" rx="12"/><path ${P} class="d" d="M184 176 L224 203 L184 230 Z"/><path ${P} class="d" d="M146 264 H254 M146 282 H214"/></g><circle id="rg" ${P} class="g" cx="200" cy="203" r="58" transform="rotate(-90 200 203)" style="stroke-width:10"/>`,
 skip:phone+feedc('cp3')+`<g clip-path="url(#cp3)"><g id="card" class="seq"><rect ${P} class="d" x="126" y="110" width="148" height="190" rx="12"/><path ${P} class="d" d="M184 176 L224 203 L184 230 Z"/><path ${P} class="d" d="M146 264 H254 M146 282 H214"/></g></g><path id="x1" ${P} class="g" style="stroke-width:10" d="M340 300 V120 M306 154 L340 120 L374 154"/>`,
 hook:phone+`<g id="x1"><rect ${P} class="g" x="126" y="110" width="148" height="190" rx="12" style="fill:var(--bg)"/>`+bottle('by2',200,210,0.42,'i')+`</g><path id="sp" ${P} class="g" style="stroke-width:6" d="M312 92 L340 64 M326 150 H362 M276 70 V34"/>`+ring(200,205),
  intro:phone+`<g id="card" class="seq"><rect ${P} class="d" x="126" y="110" width="148" height="190" rx="12"/></g><g id="em"><circle ${P} class="g" cx="200" cy="182" r="36"/><path ${P} class="g" d="M200 160 L222 182 L200 204 L178 182 Z"/></g><rect class="d" x="146" y="254" width="108" height="12" rx="6" style="stroke-width:4"/><rect id="fill" class="fg" x="146" y="254" width="0" height="12" rx="6"/><circle id="rg" ${P} class="g" cx="338" cy="66" r="34" transform="rotate(-90 338 66)" style="stroke-width:9"/>`,
 tail:`<g class="seq"><path ${P} class="d" d="M350 215 H50" style="stroke-width:6"/><path ${P} class="d" d="M350 195 V235 M50 195 V235"/><rect ${P} class="i" x="268" y="110" width="74" height="62" rx="10"/><rect ${P} class="i" x="178" y="110" width="74" height="62" rx="10"/><rect ${P} class="i" x="88" y="110" width="74" height="62" rx="10"/></g>`+ring(50,215)+`<g id="em"><circle class="g" cx="0" cy="0" r="28" style="fill:var(--bg)"/><path class="g" d="M0 -15 L15 0 L0 15 L-15 0 Z"/></g>`,
 stay:phone+`<g id="x1"><rect ${P} class="g" x="126" y="110" width="148" height="190" rx="12" style="fill:var(--bg)"/>`+bottle('by3',200,210,0.42,'i')+`</g><rect class="d" x="105" y="400" width="190" height="12" rx="6" style="stroke-width:4"/><rect id="fill" class="fg" x="295" y="400" width="0" height="12" rx="6"/>`+ring(200,205),
  views:`<g id="a" class="seq"><path ${P} class="i" d="M60 150 Q150 60 240 150 Q150 240 60 150 Z"/><circle ${P} class="g" cx="150" cy="150" r="30"/></g><g id="b" class="seq"><path ${P} class="d" d="M260 110 H285 L302 200 H372 L386 140 H292"/><circle ${P} class="d" cx="310" cy="228" r="10"/><circle ${P} class="d" cx="364" cy="228" r="10"/><path ${P} class="g" d="M262 240 L392 96"/></g>`,
 graph:`<g class="seq"><path ${P} class="i" d="M50 40 V350 H370"/></g><path id="x1" ${P} class="g" style="stroke-width:9" d="M60 330 C180 325 260 250 360 70"/><circle id="dot" class="fg" r="14" cx="60" cy="330"/>`,
 bar3:`<rect class="d" x="40" y="180" width="320" height="34" rx="6" style="stroke-width:5"/><rect id="fill" class="fg" x="40" y="180" width="0" height="34" rx="6"/><path ${P} class="i" d="M104 160 V234"/><text class="t" x="40" y="270" style="font-size:28px">0s</text><text class="t" x="92" y="270" style="font-size:28px">3s</text><text class="t" x="322" y="270" style="font-size:28px">15s</text>`
};
const scs=document.getElementById('scs'), cam=document.getElementById('cam');
S.scenes.forEach((sc,i)=>{
  const idx=sc.lines.flatMap(l=>l.w); sc.start=W[idx[0]].s; sc.end=(i+1<S.scenes.length)?W[S.scenes[i+1].lines[0].w[0]].s:(S.no_logo?S.duration+1:S.audio_end+0.1);
  const el=document.createElement('div'); el.className='sc '+(sc.theme=='cream'?'creamt':'dark');
  el.innerHTML=`<div class="ic"><svg viewBox="0 0 400 400">${ICON[sc.icon]}</svg></div><div class="tx">`+sc.lines.map(l=>`<span class="ln ${l.size}">`+l.w.map(k=>`<span class="w ${(l.gold||[]).includes(k)?'gold':''} ${(l.dim||[]).includes(k)?'dim':''} ${(l.ul||[]).includes(k)?'ul':''}" data-k="${k}">${W[k].w}</span>`).join('')+`</span>`).join('')+`</div>`;
  scs.appendChild(el); sc.el=el; sc.q=(s)=>el.querySelector(s);
  el.querySelectorAll('svg [pathLength]').forEach(p=>{p.style.strokeDasharray='1';p.style.strokeDashoffset='1';});
});
const dr=(e,p)=>{if(e)e.style.strokeDashoffset=String(1-cl(p));};
const seq=(g,p)=>{if(!g)return;const k=[...g.querySelectorAll('[pathLength]')];k.forEach((e,i)=>dr(e,p*k.length-i));};
const allseq=(root,p)=>root.querySelectorAll('.seq').forEach(g=>seq(g,p));
const tf=(e,o)=>{if(!e)return;e.style.transformBox='fill-box';e.style.transformOrigin=o.or||'center';e.style.transform=`translate(${o.x||0}px,${o.y||0}px) rotate(${o.r||0}deg) scale(${o.sx??o.s??1},${o.sy??o.s??1})`;if(o.o!==undefined)e.style.opacity=String(o.o);if(o.blur!==undefined)e.style.filter=o.blur>0.05?`blur(${o.blur}px)`:'none';};
const pulse=(e,t,t0,cx)=>{if(!e)return;if(t<t0){e.style.opacity='0';return;}const k=((t-t0)%1.1)/1.1;e.setAttribute('r',String(44+k*70));e.style.opacity=String(0.7*(1-k));};
const ANIM={
 coin(t,sc,c){const p=t-sc.start;allseq(sc.el,ease(p/0.6));tf(sc.q('#a'),{y:(1-back(p/0.5))*-140,r:Math.sin(p*3.2)*5,o:t>c(2)?1-0.55*ease((t-c(2))/0.4):1});dr(sc.q('#x1'),ease((t-c(1))/0.28));dr(sc.q('#x2'),ease((t-c(2)-0.15)/0.45));tf(sc.q('#x2'),{y:-Math.max(0,t-c(2))*14});},
 seller(t,sc,c){const p=t-sc.start;seq(sc.q('#a'),ease(p/0.8));dr(sc.q('#x1'),ease((t-c(6))/0.4));const k=back((t-c(5))/0.35);tf(sc.q('#b'),{s:t>=c(5)?k:0,o:t>=c(5)?1:0});pulse(sc.q('.ring'),t,c(5)+0.1);tf(sc.q('#a'),{y:Math.sin(p*2.4)*4});},
 phonead(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.6));const stop=c(15),run=Math.min(t,stop)-sc.start;sc.q('.feed').style.transform=`translateY(${(run*70)%92}px)`;sc.q('.feed').style.opacity=String(t>stop?1-0.75*ease((t-stop)/0.3):1);
   seq(sc.q('#bx .seq'),ease((t-c(12))/0.5));tf(sc.q('#b'),{o:t<c(12)?0:(t>c(13)+0.2?1-0.7*ease((t-c(13)-0.2)/0.5):1),x:(1-ease((t-c(12))/0.4))*-40});
   const k=back((t-stop)/0.45);tf(sc.q('#x1'),{y:(1-k)*-260,o:t>=stop?1:0});dr(sc.q('#x1>rect'),t>=stop?1:0);seq(sc.q('#by .seq'),ease((t-stop-0.1)/0.5));pulse(sc.q('.ring'),t,stop+0.2);},
 feed(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.5));const stop=c(19),skip=c(21);let y,blur=0,o=1;const d0=(stop-sc.start)*80;
   if(t<stop)y=p*80; else if(t<skip)y=d0+12*ease((t-stop)/0.3); else{const k=t-skip;y=d0+12+k*900;blur=Math.min(10,k*40);o=1-0.6*ease(k/0.4);}
   const f=sc.q('.feed');f.style.transform=`translateY(${y%92}px)`;f.style.filter=blur>0.1?`blur(${blur}px)`:'none';f.style.opacity=String(o);
   dr(sc.q('#x2'),(t>=stop&&t<skip)?ease((t-stop)/0.22):0);pulse(sc.q('.ring'),t<skip?t:-1,stop+0.05);tf(sc.el.querySelector('.ic svg'),{s:t>=stop&&t<skip?1+0.05*back((t-stop)/0.3):1});},
 focus(t,sc,c){const p=t-sc.start;seq(sc.q('#a .seq'),eio(p/0.9));const tb=c(sc.cue?sc.cue[0]:26);[['#c1',-1,-1],['#c2',1,-1],['#c3',1,1],['#c4',-1,1]].forEach(([id,dx,dy],i)=>{const k=back((t-tb-i*0.05)/0.4);dr(sc.q(id),t>=tb?1:0);tf(sc.q(id),{x:dx*(1-k)*70,y:dy*(1-k)*70,o:t>=tb?1:0});});
   const sp=c(sc.cue?sc.cue[1]:27)+0.1;dr(sc.q('#x1'),ease((t-sp)/0.3));tf(sc.q('#x1'),{o:t>sp+0.9?1-ease((t-sp-0.9)/0.3):1});tf(sc.q('#a'),{s:1+0.04*ease((t-tb)/0.5),r:Math.sin(p*7)*7*cl((tb-t)/0.5),x:Math.sin(p*5)*16*cl((tb-t)/0.5)});},
 cart(t,sc,c){const p=t-sc.start;allseq(sc.q('#a'),1);const k=ease(p/0.7);tf(sc.q('#a'),{x:(1-k)*-520,r:(1-k)*-4});const td=c(30),kb=back((t-td)/0.45);seq(sc.q('#bz .seq'),t>=td?1:0);tf(sc.q('#b'),{y:(1-kb)*-300,o:t>=td?1:0});dr(sc.q('#x1'),ease((t-c(32))/0.35));},
 weak(t,sc,c){const p=t-sc.start;seq(sc.q('#a .seq'),ease(p/0.6));['#wc1','#wc2','#wc3','#wc4'].forEach(id=>dr(sc.q(id),ease((p-0.3)/0.4)));const k=eio((t-c(sc.cue?sc.cue[0]:38))/0.9);tf(sc.q('#b'),{y:k*120,r:k*14,o:1-k});tf(sc.q('#a'),{s:1-0.16*k,o:1-0.68*k,r:-3*k});},
 compare(t,sc,c){const p=t-sc.start;seq(sc.q('#bl .seq'),ease(p/0.6));seq(sc.q('#br .seq'),ease(p/0.6));const sp=eio((t-c(42))/0.6),hi=c(43);tf(sc.q('#l'),{x:-sp*105,s:1-0.2*ease((t-hi)/0.5),o:1-0.68*ease((t-hi)/0.5)});tf(sc.q('#r'),{x:sp*105,s:1+0.1*back((t-hi)/0.45)});
   [['#kc1',-1,-1],['#kc2',1,-1],['#kc3',1,1],['#kc4',-1,1]].forEach(([id,dx,dy],i)=>{const k=back((t-hi-0.1-i*0.04)/0.4);dr(sc.q(id),t>=hi+0.1?1:0);tf(sc.q(id),{x:dx*(1-k)*60,y:dy*(1-k)*60,o:t>=hi+0.1?1:0});});},
 timer(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.5));const d0=c(1),k=eio((t-d0)/(sc.end-d0-0.05));dr(sc.q('#rg'),Math.min(ease(p/0.4),1-k));tf(sc.q('#card'),{s:1-0.03*k,o:1-0.35*k});},
 skip(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.22));const sk=c(6),k=ease((t-sk)/0.32);tf(sc.q('#card'),{y:-k*340,blur:k*9,o:1-0.85*k,x:t<sk?Math.sin(p*26)*2.2*cl((t-c(5))/0.2):0});const f=sc.q('.feed');f.style.opacity=String(t<sk?0:0.9);const run=Math.max(0,t-sk);f.style.transform=`translateY(${(run*520)%92}px)`;f.style.filter=run>0?'blur(5px)':'none';dr(sc.q('#x1'),ease((t-sk)/0.3));tf(sc.q('#x1'),{y:-Math.max(0,t-sk)*40});},
 hook(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.4));const hit=c(sc.cue?sc.cue[0]:9),k=back((t-hit)/0.45);tf(sc.q('#x1'),{s:t>=hit?0.4+0.6*k:0,o:t>=hit?1:0});dr(sc.q('#x1>rect'),t>=hit?1:0);seq(sc.q('#by2 .seq'),ease((t-hit-0.08)/0.45));dr(sc.q('#sp'),ease((t-c(sc.cue?sc.cue[1]:10))/0.3));pulse(sc.q('.ring'),t,hit+0.2);tf(sc.el.querySelector('.ic svg'),{s:1+0.06*back((t-hit)/0.4)*(t>=hit?1:0)});},
 intro(t,sc,c){const p=t-sc.start,d=sc.end-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.4));const c0=c(sc.cue[0]),c1=c(sc.cue[1]);seq(sc.q('#em'),ease((t-c0)/0.4));tf(sc.q('#em'),{s:t>=c0?0.7+0.3*back((t-c0)/0.4):1});sc.q('#fill').setAttribute('width',String(108*0.42*eio((t-c1)/(sc.end-c1))));dr(sc.q('#rg'),Math.min(ease(p/0.35),1-eio(p/(d-0.05))));tf(sc.q('#card'),{o:1-0.4*eio((t-c1)/(sc.end-c1))});},
 tail(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.5));const c0=c(sc.cue[0]),c1=c(sc.cue[1]),k=eio((t-c0)/0.75);tf(sc.q('#em'),{x:350-300*k,y:215,s:t>=c1?1+0.3*back((t-c1)/0.4):1,or:'0 0'});pulse(sc.q('.ring'),t,c1+0.1);},
 stay(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.4));dr(sc.q('#x1>rect'),ease(p/0.4));seq(sc.q('#by3 .seq'),ease((p-0.1)/0.5));const hit=c(sc.cue[0]),c1=c(sc.cue[1]);pulse(sc.q('.ring'),t,hit+0.05);const w=190*eio((t-c1)/(S.audio_end-c1+0.3));const f=sc.q('#fill');f.setAttribute('width',String(w));f.setAttribute('x',String(295-w));tf(sc.el.querySelector('.ic svg'),{s:1+0.05*back((t-hit)/0.4)*(t>=hit?1:0)});},
 views(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.8));},
 graph(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.5));const k=eio((p-0.3)/(sc.end-sc.start-0.5));const pa=sc.q('#x1');dr(pa,k);const L=pa.getTotalLength(),pt=pa.getPointAtLength(L*k);sc.q('#dot').setAttribute('cx',pt.x);sc.q('#dot').setAttribute('cy',pt.y);},
 bar3(t,sc,c){const p=t-sc.start;allseq(sc.el.querySelector('svg'),ease(p/0.4));sc.q('#fill').setAttribute('width',String(64*eio(p/1.2)));}
};
window.setT=(t)=>{
  const cs=S.scenes.filter(s=>s.theme=='cream'), cr=document.getElementById('cream');
  if(cs.length){const c0=cs[0].start, last=cs[cs.length-1], nx=S.scenes[S.scenes.indexOf(last)+1], c1=nx?nx.start:S.audio_end+0.3;
    if(t<c1){cr.style.right='0';cr.style.left='auto';cr.style.width=(1080*eio((t-c0+0.05)/0.38))+'px';const w=parseFloat(cr.style.width);cr.style.borderLeft=(w>2&&w<1078)?'8px solid #b9a572':'none';cr.style.borderRight='none';}
    else{cr.style.left='0';cr.style.right='auto';cr.style.width=(1080*(1-eio((t-c1+0.05)/0.38)))+'px';const w=parseFloat(cr.style.width);cr.style.borderRight=(w>2&&w<1078)?'8px solid #b9a572':'none';cr.style.borderLeft='none';}}
  let camS=1,camY=0;
  S.scenes.forEach((sc,i)=>{
    const el=sc.el, on=t>=sc.start&&t<sc.end;
    if(!on){el.style.opacity='0';return;}
    const out=cl((sc.end-t)/0.16), k=(t-sc.start)/(sc.end-sc.start), inn=ease((t-sc.start)/0.32);
    el.style.opacity=String(out); el.style.transform=`translateY(${-(1-out)*46}px)`; el.style.filter=out<0.98?`blur(${(1-out)*8}px)`:'none';
    camS=(1+0.05*k)*(1.07-0.07*inn); camY=-10*k;
    const ic=el.querySelector('.ic'); ic.style.opacity=String(cl((t-sc.start)/0.15));
    ANIM[sc.icon](t,sc,(n)=>W[n].s);
    el.querySelectorAll('.w').forEach(w=>{const s=W[+w.dataset.k].s, o=cl((t-s+0.05)/0.2), e=ease(o); w.style.opacity=String(o); w.style.transform=`translateY(${(1-e)*34}px) scale(${w.classList.contains('gold')?0.9+0.1*back(o):1})`; w.style.filter=o<0.98?`blur(${(1-o)*9}px)`:'none'; if(w.classList.contains('ul'))w.style.setProperty('--u',String(eio((t-s-0.15)/0.4)));});
  });
  const eo=S.no_logo?0:cl((t-(S.audio_end+0.3))/0.45), e=document.getElementById('end'), im=e.querySelector('img');
  e.style.opacity=String(eo); im.style.transform=`scale(${1.12-0.12*ease(eo)+0.03*cl((t-S.audio_end-0.3)/2.5)})`; im.style.filter=eo<0.98?`blur(${(1-eo)*14}px)`:'none';
  if(eo>0){camS=1;camY=0;}
  cam.style.transform=`translateY(${camY}px) scale(${camS})`;cam.style.opacity=S.no_logo?String(1-cl((t-(S.duration-0.5))/0.4)):'1';
};
</script></body></html>'''
html=html.replace('__HERE__',HERE).replace('__FF__',ff).replace('__W__',json.dumps(W,ensure_ascii=False)).replace('__S__',json.dumps(S,ensure_ascii=False))
open('reel.html','w').write(html)
