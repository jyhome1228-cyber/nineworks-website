(()=>{'use strict';
const C='#4E227C', P='#BB9BC8', L='#CBC5DE', D='#231815', base='/assets/images/acliv/';
const symbol="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"202 910 84 84\"><path class=\"ac-piece ac-dark\" fill-rule=\"evenodd\" d=\"M229.4,942.65l.54-.54c4.38-4.2,1.46-10.87,7.93-17.33,4.24-4.24,10.13-5.83,15.61-4.76,1.07,5.48-.52,11.37-4.76,15.61-6.47,6.47-13.13,3.55-17.33,7.93l-.54.55c-2.41,2.46-2.89,4.62-3.45,10.67-.17,1.87-.92,3.7-2.35,5.14-3.16,3.16-8.28,3.16-11.45,0-3.16-3.16-3.16-8.28,0-11.44,1.43-1.43,3.27-2.18,5.13-2.35,6.05-.55,8.2-1.03,10.67-3.45\"/>\n    <path class=\"ac-piece ac-dark\" fill-rule=\"evenodd\" d=\"M251.71,964.96l.54-.55c4.38-4.2,1.46-10.86,7.93-17.33,4.24-4.24,10.13-5.83,15.61-4.76,1.07,5.47-.52,11.37-4.77,15.61-6.47,6.46-13.13,3.55-17.33,7.93l-.55.54c-2.41,2.46-2.89,4.62-3.45,10.67-.17,1.87-.92,3.7-2.35,5.13-3.16,3.16-8.28,3.16-11.44,0-3.16-3.16-3.16-8.29,0-11.45,1.43-1.43,3.26-2.18,5.13-2.35,6.05-.55,8.2-1.04,10.67-3.45\"/>\n    <path class=\"ac-piece ac-light\" fill-rule=\"evenodd\" d=\"M267.77,970.14c2.76,2.76,2.75,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path class=\"ac-piece ac-light\" fill-rule=\"evenodd\" d=\"M225.66,970.14c2.76,2.76,2.75,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path class=\"ac-piece ac-dark\" fill-rule=\"evenodd\" d=\"M225.66,928.03c2.75,2.75,2.76,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path class=\"ac-piece ac-light\" fill-rule=\"evenodd\" d=\"M248.63,947.76c3.55,3.55,3.55,9.31,0,12.86-3.55,3.55-9.31,3.55-12.86,0-3.55-3.55-3.55-9.31,0-12.86,3.55-3.55,9.31-3.55,12.86,0\"/>\n    <path class=\"ac-piece ac-light\" fill-rule=\"evenodd\" d=\"M266.8,929c2.22,2.22,2.22,5.82,0,8.04-2.22,2.22-5.82,2.22-8.04,0-2.22-2.22-2.22-5.82,0-8.04,2.22-2.22,5.82-2.22,8.04,0\"/>\n  </svg>";
const allImages=[
['4c61d6753f0e9.png'],
['37baf677611f5.png','d2b6948637b03.jpeg','c1eb89ae98dbe.jpeg'],
['15b75339bf243.png','3cc1478058e90.png'],
['9c5e8639c68e3.png','941592c6f8dd7.png','fbbb710588537.png','1c14cbd2952ad.png','6ac39bd6ecd53.png'],
['1be0853b5a3c2.png','05c10d6277b2a.png','9a5591378f39c.png','03efc41ffd44a.png','5fb06c68e6d29.png'],
['48932107f9c83.png','22ad630101041.png']];
const n=(tag,cl='',txt='')=>{let x=document.createElement(tag);if(cl)x.className=cl;if(txt)x.textContent=txt;return x};
function photos(a,i,alt,start=0,end=allImages[i].length){let group=n('div','ac-photos');allImages[i].slice(start,end).forEach((file,j)=>{let f=n('figure'),im=n('img');im.src='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/'+file;im.alt=alt+' '+(start+j+1);im.loading='lazy';im.decoding='async';f.append(im);group.append(f)});a.append(group)}
function panel(a,cl){let e=n('div','ac-panel '+cl);a.append(e);return e}
function symbolIn(e){let x=n('span','ac-mark');x.innerHTML=symbol;x.setAttribute('aria-hidden','true');e.append(x);return x}
function words(a,lines){let w=panel(a,'ac-words ac-motion');lines.forEach((t,i)=>{let line=n('div','ac-wordline'),s=n('span','',t);line.style.setProperty('--i',i);line.append(s);w.append(line)});symbolIn(w).classList.add('ac-wordmark-decoration');return w}
window.nwAclivCase=(a,copy,hero)=>{
 a.classList.add('bc-acliv');
 const st=n('style');st.textContent=`
.bc-acliv{min-width:0;--ac-primary:#4E227C;--ac-lilac:#BB9BC8}
#main .bc-acliv>:is(.nw-work-hero,.bc-copy,.ac-panel,.ac-photos){box-sizing:border-box;width:100%;max-width:none;margin-inline:0;min-width:0}
#main .bc-acliv>.nw-work-hero{padding:0;margin-bottom:var(--space,48px);aspect-ratio:16/9;overflow:hidden;background:#4E227C}
#main .bc-acliv>.nw-work-hero>img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain}
#main .bc-acliv>.ac-photos{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin-bottom:var(--space,48px)}
.bc-acliv .ac-photos figure{margin:0;min-width:0;width:100%;overflow:hidden}
.bc-acliv .ac-photos img{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}
.bc-acliv .ac-panel{position:relative;overflow:hidden;margin:0 0 var(--space,48px);font-family:Pretendard,sans-serif;letter-spacing:-.03em}
.bc-acliv .ac-assembly{display:grid;place-items:center;aspect-ratio:16/9;background:#4E227C;color:white}
.bc-acliv .ac-mark{display:block;width:28%;max-width:240px;aspect-ratio:1;flex-shrink:0}
.bc-acliv .ac-mark svg{display:block;width:100%;height:100%;overflow:visible}
.bc-acliv .ac-dark{fill:var(--ac-ink,#4E227C)}
.bc-acliv .ac-light{fill:var(--ac-soft,#BB9BC8)}
.bc-acliv .ac-assembly,.bc-acliv .ac-pattern{--ac-ink:white;--ac-soft:#BB9BC8}
.bc-acliv .ac-piece{transform-box:fill-box;transform-origin:center;--i:0}
.bc-acliv .ac-piece:nth-child(2){--i:1}.bc-acliv .ac-piece:nth-child(3){--i:2}.bc-acliv .ac-piece:nth-child(4){--i:3}.bc-acliv .ac-piece:nth-child(5){--i:4}.bc-acliv .ac-piece:nth-child(6){--i:5}.bc-acliv .ac-piece:nth-child(7){--i:6}
.bc-acliv .ac-assembly.is-active .ac-piece{animation:acAssemble 4.8s cubic-bezier(.2,.65,.2,1) infinite;animation-delay:calc(var(--i) * .09s)}
@keyframes acAssemble{0%,100%{transform:translate(0,0) scale(1);opacity:1}15%{transform:translate(calc((var(--i) - 3) * 2px),calc((3 - var(--i)) * 2px)) scale(.65);opacity:.55}42%,83%{transform:translate(0,0) scale(1);opacity:1}}
.bc-acliv .ac-assembly small{position:absolute;bottom:6%;left:6%;font:500 clamp(11px,1.3vw,15px)/1.4 Pretendard,sans-serif}
.bc-acliv .ac-variations{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bc-acliv .ac-variations>div{aspect-ratio:1.3;display:grid;place-items:center;overflow:hidden;background:#f3eff7}
.bc-acliv .ac-variations>div:nth-child(2){background:#4E227C;--ac-ink:#fff;--ac-soft:#BB9BC8}
.bc-acliv .ac-variations img{width:48%;display:block}
.bc-acliv .ac-variations .ac-mark{width:44%}
.bc-acliv .ac-words{min-height:clamp(212px,32vw,420px);background:#4E227C;color:white;display:flex;flex-direction:column;justify-content:center;padding:8%;gap:0}
.bc-acliv .ac-words span{display:block;font:600 clamp(29px,6vw,80px)/1.04 Poppins,Pretendard,sans-serif;letter-spacing:-.06em}
.bc-acliv .ac-words.is-active span{animation:acWord 4.8s ease-in-out infinite;animation-delay:calc(var(--i) * .16s)}
@keyframes acWord{0%,100%{opacity:1;transform:translateY(0)}12%{opacity:.4;transform:translateY(12px)}30%,83%{opacity:1;transform:translateY(0)}}
.bc-acliv .ac-colors{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.bc-acliv .ac-colors button{border:0;border-radius:0;padding:14px;min-width:0;min-height:104px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;font:500 13px/1.4 Pretendard,sans-serif;cursor:pointer;overflow-wrap:anywhere}
.bc-acliv .ac-colors button[aria-pressed=true]{outline:2px solid #171717;outline-offset:-4px}
.bc-acliv .ac-color-preview{aspect-ratio:16/7;display:grid;place-items:center;transition:background .35s;color:#fff;margin-bottom:8px}
.bc-acliv .ac-color-preview img{display:block;width:48%;max-width:360px;height:auto}
.bc-acliv .ac-color-preview[data-dark=true] img{filter:brightness(0) invert(1)}
.bc-acliv .ac-color-preview[data-dark=true]{--ac-ink:white;--ac-soft:#CBC5DE}
.bc-acliv .ac-type{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bc-acliv .ac-type>div{padding:7%;min-width:0;background:#4E227C;color:white}
.bc-acliv .ac-type h3{font-size:clamp(22px,3.5vw,48px);font-weight:600;line-height:1.14;margin:24px 0 14px;overflow-wrap:anywhere}
.bc-acliv .ac-type p{font-size:clamp(13px,1.6vw,18px);line-height:1.5;margin:8px 0;overflow-wrap:anywhere}
.bc-acliv .ac-type small{font-size:12px}
.bc-acliv .ac-pattern{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px;background:#4E227C;aspect-ratio:16/8;align-content:center;justify-items:center;padding:5%}
.bc-acliv .ac-pattern .ac-mark{width:80%;max-width:115px;opacity:.8}
.bc-acliv .ac-pattern.is-active .ac-mark{animation:acPattern 4s ease-in-out infinite;animation-delay:calc(var(--i) * .17s)}
@keyframes acPattern{0%,100%{transform:translateY(0) scale(.85);opacity:.5}50%{transform:translateY(-8%) scale(1);opacity:1}}
@media(max-width:959px){#main .bc-acliv>.bc-copy{grid-template-columns:1fr;gap:12px}}
@media(max-width:760px){#main .bc-acliv>.nw-work-hero{margin-top:0}.bc-acliv .ac-assembly{aspect-ratio:4/3}.bc-acliv .ac-assembly .ac-mark{width:38%}.bc-acliv .ac-type{grid-template-columns:1fr}.bc-acliv .ac-colors{grid-template-columns:repeat(2,minmax(0,1fr))}.bc-acliv .ac-colors button{min-height:85px}.bc-acliv .ac-pattern{gap:8px;aspect-ratio:4/3;grid-template-columns:repeat(4,minmax(0,1fr))}.bc-acliv .ac-pattern .ac-mark:nth-child(n+9){display:none}.bc-acliv .ac-variations{gap:6px}.bc-acliv .ac-words span{font-size:clamp(27px,8vw,44px)}}
@media(prefers-reduced-motion:reduce){.bc-acliv *{animation:none!important;transition:none!important}}

/* ACLIV motion system — original vector geometry, responsive by construction. */
#main .bc-acliv>.nw-work-hero>.ac-hero-svg{display:block;width:100%;height:auto;max-width:none;aspect-ratio:16/9}
.bc-acliv .ac-hero-svg g>*{transform-box:fill-box;transform-origin:center}
.bc-acliv .ac-hero-svg g>:nth-child(n+22){animation:acHeroSymbol 1.45s cubic-bezier(.16,1,.3,1) both;animation-delay:calc((var(--hero-i) - 21) * 65ms)}
.bc-acliv .ac-hero-svg g>:nth-child(n+16):nth-child(-n+21){animation:acHeroType 1.35s cubic-bezier(.16,1,.3,1) .48s both}
.bc-acliv .ac-hero-svg g>:nth-child(-n+15){animation:acHeroType 1s ease .8s both}
@keyframes acHeroSymbol{from{transform:scale(.2) rotate(-35deg);opacity:0}to{transform:none;opacity:1}}
@keyframes acHeroType{from{clip-path:inset(100% 0 0);transform:translateY(25%);opacity:0}to{clip-path:inset(0);transform:none;opacity:1}}
.bc-acliv .ac-assembly .ac-mark{width:36%;max-width:320px}
.bc-acliv .ac-assembly .ac-piece:nth-child(1){--dx:-72%;--dy:-48%;--turn:-28deg}
.bc-acliv .ac-assembly .ac-piece:nth-child(2){--dx:80%;--dy:52%;--turn:32deg}
.bc-acliv .ac-assembly .ac-piece:nth-child(3){--dx:220%;--dy:190%;--turn:0deg}
.bc-acliv .ac-assembly .ac-piece:nth-child(4){--dx:-250%;--dy:170%;--turn:0deg}
.bc-acliv .ac-assembly .ac-piece:nth-child(5){--dx:-210%;--dy:-210%;--turn:0deg}
.bc-acliv .ac-assembly .ac-piece:nth-child(6){--dx:0%;--dy:0%;--turn:0deg}
.bc-acliv .ac-assembly .ac-piece:nth-child(7){--dx:210%;--dy:-230%;--turn:0deg}
.bc-acliv .ac-assembly.is-active .ac-piece{animation:acAssembleRich 6.8s cubic-bezier(.2,.75,.2,1) infinite;animation-delay:calc(var(--i) * .065s)}
@keyframes acAssembleRich{0%,100%{transform:translate(0,0) rotate(0) scale(1);opacity:1}19%,30%{transform:translate(var(--dx),var(--dy)) rotate(var(--turn)) scale(.7);opacity:.88}50%,78%{transform:translate(0,0) rotate(0) scale(1);opacity:1}88%{transform:translate(0,0) scale(.94);opacity:.88}}
.bc-acliv .ac-assembly .ac-assembly-rule{position:absolute;bottom:6%;right:6%;width:27%;height:1px;background:#ffffff45;overflow:hidden}
.bc-acliv .ac-assembly-rule::after{content:'';display:block;width:100%;height:100%;background:white;transform-origin:left}
.bc-acliv .ac-assembly.is-active .ac-assembly-rule::after{animation:acProgress 6.8s linear infinite}
@keyframes acProgress{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}
.bc-acliv .ac-words{aspect-ratio:16/8;min-height:0;gap:3px;isolation:isolate}
.bc-acliv .ac-words .ac-wordline{overflow:hidden;display:block;position:relative}
.bc-acliv .ac-words .ac-wordline>span{display:block;position:relative;font-size:clamp(30px,7vw,94px);line-height:1.06}
.bc-acliv .ac-words.is-active .ac-wordline{animation:none}
.bc-acliv .ac-words.is-active .ac-wordline>span{animation:acTypeSlide 5.8s cubic-bezier(.16,1,.3,1) infinite;animation-delay:calc(var(--i) * .22s)}
@keyframes acTypeSlide{0%,100%{transform:translateY(0);opacity:1}10%{transform:translateY(-112%);opacity:.1}10.01%{transform:translateY(112%);opacity:.1}30%,86%{transform:translateY(0);opacity:1}}
.bc-acliv .ac-words .ac-wordmark-decoration{position:absolute;right:7%;bottom:13%;width:23%;max-width:180px;z-index:-1;--ac-ink:#BB9BC8;--ac-soft:#CBC5DE;opacity:.38}
.bc-acliv .ac-words.is-active .ac-wordmark-decoration{animation:acDrift 5.8s ease-in-out infinite}
@keyframes acDrift{0%,100%{transform:translate(0,0) rotate(0)}50%{transform:translate(-8%,-15%) rotate(14deg)}}
.bc-acliv .ac-morph{background:#f3eff7;padding:0}
.bc-acliv .ac-morph-visual{position:relative;display:grid;place-items:center;aspect-ratio:16/8;background:#f3eff7;transition:background .55s ease;overflow:hidden}
.bc-acliv .ac-morph-visual .ac-mark{grid-area:1/1;width:34%;max-width:290px}
.bc-acliv .ac-morph-outline{--ac-ink:#4E227C}
.bc-acliv .ac-morph-outline .ac-piece{fill:none;stroke:var(--ac-ink);stroke-width:.61;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;transition:stroke .5s}
.bc-acliv .ac-morph-fill .ac-piece{transition:fill .45s}
.bc-acliv .ac-morph-visual[data-shape=outline] .ac-morph-fill{opacity:0;transform:scale(.92)}
.bc-acliv .ac-morph-visual[data-shape=outline] .ac-morph-outline{opacity:1}
.bc-acliv .ac-morph-visual[data-shape=solid] .ac-morph-fill,.bc-acliv .ac-morph-visual[data-shape=reverse] .ac-morph-fill{opacity:1;transform:scale(1)}
.bc-acliv .ac-morph-visual:not([data-shape=outline]) .ac-morph-outline{opacity:0}
.bc-acliv .ac-morph-visual[data-shape=reverse]{background:#4E227C;--ac-ink:#fff;--ac-soft:#BB9BC8}
.bc-acliv .ac-morph-visual[data-shape=reverse] .ac-morph-outline{--ac-ink:#fff}
.bc-acliv .ac-morph-visual .ac-mark{transition:opacity .45s,transform .65s cubic-bezier(.16,1,.3,1)}
.bc-acliv .ac-morph-visual[data-shape=outline].ac-draw .ac-piece{animation:acDraw 1.35s ease both;animation-delay:calc(var(--i) * .06s)}
@keyframes acDraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.bc-acliv .ac-morph-controls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:#ddd}
.bc-acliv .ac-morph-controls button{font:500 13px/1.35 Pretendard,sans-serif;border:0;border-radius:0;background:#fff;color:#4E227C;padding:14px 5px;min-width:0;cursor:pointer;text-align:center}
.bc-acliv .ac-morph-controls button[aria-pressed=true]{background:#4E227C;color:#fff}
.bc-acliv .ac-morph-controls button:focus-visible,.bc-acliv .ac-colors button:focus-visible{outline:2px solid #171717;outline-offset:-3px}
.bc-acliv .ac-zone{display:grid;place-items:center;aspect-ratio:16/9;background:#CBC5DE;overflow:hidden}
.bc-acliv .ac-zone-shape{grid-area:1/1;width:28%;max-width:210px;aspect-ratio:280/365;overflow:visible}
.bc-acliv .ac-zone-shape path{fill:white;stroke:#BB9BC8;stroke-width:13;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.bc-acliv .ac-zone-inner{grid-area:1/1;display:flex;flex-direction:column;align-items:center;justify-content:center;width:22%;z-index:1;gap:8px;color:#4E227C}
.bc-acliv .ac-zone-inner .ac-mark{width:44%;max-width:70px}
.bc-acliv .ac-zone-inner strong{font:600 clamp(12px,2.2vw,25px)/1 Poppins,Pretendard,sans-serif;white-space:nowrap;letter-spacing:-.04em}
.bc-acliv .ac-zone.is-active .ac-zone-shape path{animation:acZoneDraw 6.4s ease-in-out infinite}
.bc-acliv .ac-zone.is-active .ac-zone-inner{animation:acZoneInner 6.4s cubic-bezier(.16,1,.3,1) infinite}
@keyframes acZoneDraw{0%,100%{stroke-dashoffset:0;fill:white}11%{stroke-dashoffset:1;fill:transparent}42%,83%{stroke-dashoffset:0;fill:white}}
@keyframes acZoneInner{0%,100%{opacity:1;transform:none}13%{opacity:0;transform:scale(.7)}38%,83%{opacity:1;transform:none}}
.bc-acliv .ac-pattern{gap:12px;grid-template-columns:repeat(5,minmax(0,1fr));background:#4E227C}
.bc-acliv .ac-pattern .ac-mark{width:82%;max-width:140px;opacity:1}
.bc-acliv .ac-pattern.is-active .ac-mark{animation:acTileShift 5.6s cubic-bezier(.2,.75,.2,1) infinite;animation-delay:calc(var(--i) * .10s)}
.bc-acliv .ac-pattern .ac-mark:nth-child(3n){--ac-ink:#CBC5DE;--ac-soft:#BB9BC8}
@keyframes acTileShift{0%,100%{transform:none;opacity:1}20%{transform:translate(-28%,15%) rotate(-28deg) scale(.57);opacity:.45}45%,75%{transform:none;opacity:1}}
.bc-acliv .ac-photos figure.ac-seen{animation:acPhotoReveal .85s cubic-bezier(.16,1,.3,1) both}
@keyframes acPhotoReveal{from{clip-path:inset(7% 0 7% 0);opacity:.58}to{clip-path:inset(0);opacity:1}}
@media(max-width:959px){#main .bc-acliv>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}#main .bc-acliv>.bc-copy>*,#main .bc-acliv>.ac-panel>*{min-width:0}}
@media(max-width:760px){
.bc-acliv .ac-assembly .ac-mark{width:40%}
.bc-acliv .ac-words{aspect-ratio:4/3;padding:8%}
.bc-acliv .ac-words .ac-wordline>span{font-size:clamp(28px,8vw,48px)}
.bc-acliv .ac-words .ac-wordmark-decoration{width:26%}
.bc-acliv .ac-morph-visual{aspect-ratio:4/3}
.bc-acliv .ac-morph-visual .ac-mark{width:44%}
.bc-acliv .ac-pattern{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
.bc-acliv .ac-zone{aspect-ratio:4/3}
.bc-acliv .ac-zone-shape{width:39%}
.bc-acliv .ac-zone-inner{width:30%}
.bc-acliv .ac-variations{grid-template-columns:1fr 1fr}
.bc-acliv .ac-color-preview{aspect-ratio:4/2.5}
}
@media(prefers-reduced-motion:reduce){.bc-acliv *,.bc-acliv *::after{animation:none!important;transition:none!important}.bc-acliv .ac-hero-svg g>*{opacity:1;transform:none;clip-path:none}}

`;a.append(st);
 if(hero){hero.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1440 810\"><rect width=\"1440\" height=\"810\" fill=\"#4E227C\"/><g transform=\"translate(720 405) scale(1.85) translate(-345.17 -952.13)\"><path fill=\"#fff\" d=\"M292.54,982.36h-1.73l3.35-8.58h1.46l3.35,8.58h-1.77l-.9-2.37h-2.83l-.92,2.37ZM294.88,976.19l-.82,2.21h1.64l-.81-2.21Z\"/>\n    <polygon fill=\"#fff\" points=\"303.88 982.36 303.88 973.78 305.51 973.78 305.51 980.77 308.17 980.77 308.17 982.36 303.88 982.36\"/>\n    <polygon fill=\"#fff\" points=\"314.72 973.78 316.3 979.39 317.72 973.78 318.97 973.78 320.36 979.38 321.95 973.78 323.62 973.78 321.03 982.36 319.62 982.36 318.35 977.04 317.05 982.36 315.64 982.36 313.05 973.78 314.72 973.78\"/>\n    <path fill=\"#fff\" d=\"M329.75,982.36h-1.73l3.35-8.58h1.46l3.35,8.58h-1.77l-.9-2.37h-2.83l-.92,2.37ZM332.09,976.19l-.83,2.21h1.64l-.81-2.21Z\"/>\n    <polygon fill=\"#fff\" points=\"344.97 982.36 343.33 982.36 343.33 979.19 340.71 973.78 342.53 973.78 344.16 977.37 345.79 973.78 347.61 973.78 344.97 979.26 344.97 982.36\"/>\n    <path fill=\"#fff\" d=\"M354.16,979.56c.02.47.13.83.31,1.06.17.22.42.32.75.32.36,0,.63-.1.81-.3.19-.2.29-.49.29-.86s-.1-.62-.29-.78c-.14-.13-.45-.26-.93-.41-.34-.1-.65-.22-.93-.38-.33-.18-.6-.39-.81-.64-.16-.18-.28-.39-.36-.65-.07-.23-.11-.48-.11-.74,0-.74.23-1.36.69-1.84.46-.48,1.05-.73,1.78-.73.67,0,1.23.22,1.65.67.44.47.68,1.12.73,1.95h-1.55c-.02-.39-.11-.66-.26-.83-.14-.16-.34-.25-.6-.25-.28,0-.5.08-.65.25-.14.17-.21.4-.21.72,0,.12,0,.21.02.27.02.08.06.15.12.21.1.1.23.18.4.25.11.04.3.1.56.18l.56.18c.57.21,1.01.53,1.32.96.31.42.47.92.47,1.5,0,.83-.25,1.51-.75,2.04-.5.54-1.14.8-1.93.8s-1.36-.26-1.84-.79c-.49-.54-.74-1.27-.74-2.16h1.49Z\"/>\n    <path fill=\"#fff\" d=\"M377.58,981.85c-.66.44-1.43.66-2.3.66-.63,0-1.23-.13-1.77-.38-.56-.25-1.05-.62-1.47-1.09-.36-.41-.63-.87-.83-1.38-.18-.52-.28-1.07-.28-1.64s.11-1.16.34-1.69c.23-.55.56-1.03,1-1.46.41-.4.87-.71,1.37-.93.52-.22,1.07-.32,1.65-.32.87,0,1.65.23,2.33.67.7.47,1.25,1.15,1.65,2.05h-1.85c-.27-.38-.59-.66-.95-.83-.34-.16-.74-.25-1.19-.25-.37,0-.7.07-1,.19-.31.12-.59.32-.84.58-.27.28-.48.59-.62.94-.13.34-.2.7-.2,1.07,0,.4.06.77.19,1.12.13.34.32.64.57.9.26.27.56.47.88.61.33.15.67.23,1.03.23.45,0,.84-.08,1.17-.25.34-.17.64-.43.9-.78h1.93c-.45.89-1.02,1.55-1.71,2\"/>\n    <polygon fill=\"#fff\" points=\"384.67 982.36 384.67 973.78 386.31 973.78 386.31 980.77 388.96 980.77 388.96 982.36 384.67 982.36\"/>\n    <polygon fill=\"#fff\" points=\"394.37 982.36 394.37 973.78 399.05 973.78 399.05 975.32 396.01 975.32 396.01 977.28 399.05 977.28 399.05 978.8 396.01 978.8 396.01 980.77 399.05 980.77 399.05 982.36 394.37 982.36\"/>\n    <path fill=\"#fff\" d=\"M405.79,982.36h-1.73l3.35-8.58h1.46l3.35,8.58h-1.77l-.9-2.37h-2.83l-.92,2.37ZM408.13,976.19l-.82,2.21h1.64l-.81-2.21Z\"/>\n    <polygon fill=\"#fff\" points=\"417.31 982.36 417.31 973.78 418.87 973.78 422.45 979.29 422.45 973.78 424.07 973.78 424.07 982.36 422.59 982.36 418.95 976.7 418.95 982.36 417.31 982.36\"/>\n    <polygon fill=\"#fff\" points=\"437.49 982.36 437.49 973.78 439.13 973.78 439.13 980.77 441.78 980.77 441.78 982.36 437.49 982.36\"/>\n    <rect fill=\"#fff\" x=\"447.81\" y=\"973.78\" width=\"1.63\" height=\"8.58\"/>\n    <polygon fill=\"#fff\" points=\"458.36 982.36 455.05 973.78 456.79 973.78 458.86 979.39 460.94 973.78 462.66 973.78 459.38 982.36 458.36 982.36\"/>\n    <polygon fill=\"#fff\" points=\"467.56 982.36 467.56 973.78 472.23 973.78 472.23 975.32 469.2 975.32 469.2 977.28 472.23 977.28 472.23 978.8 469.2 978.8 469.2 980.77 472.23 980.77 472.23 982.36 467.56 982.36\"/>\n    <polygon fill=\"#fff\" points=\"312.23 920.65 294.09 956.26 290.12 964 298.79 964 302.75 956.26 312.23 937.68 321.7 956.26 325.67 964 334.34 964 330.37 956.26 312.23 920.65\"/>\n    <path fill=\"#fff\" d=\"M331.98,942.32c0,11.95,9.72,21.67,21.67,21.67h21.67v-7.74h-21.67c-7.68,0-13.93-6.25-13.93-13.93s6.25-13.93,13.93-13.93h21.67v-7.74h-21.67c-11.95,0-21.67,9.72-21.67,21.67\"/>\n    <path fill=\"#fff\" d=\"M389.26,950.99v-30.28h-7.74v29.53c0,2.17.5,4.21,1.42,6.07,1.3,2.72,3.53,4.95,6.25,6.31,1.86.93,3.9,1.42,6.07,1.42h21.98v-7.74l-22.72-.06c-2.72-.37-4.89-2.54-5.26-5.26\"/>\n    <rect fill=\"#fff\" x=\"423.45\" y=\"920.65\" width=\"7.74\" height=\"43.34\"/>\n    <path fill=\"#fff\" d=\"M471.93,926.82c-1.38-.64-2.85-.87-4.26-.75l-1.19,2.33-9.48,18.58-9.47-18.58-3.96-7.74h-8.67l3.96,7.74,18.14,35.6,18.14-35.6.4-.79c-1.07,0-2.16-.2-3.21-.62-.13-.05-.27-.1-.41-.17\"/>\n    <path fill=\"#fff\" d=\"M470.44,920.65l-1.72,3.36c1.25-.02,2.53.22,3.74.78.13.06.27.11.4.16,1.22.49,2.5.67,3.74.59l2.51-4.9h-8.67Z\"/>\n    <path fill=\"#fff\" fill-rule=\"evenodd\" d=\"M229.4,942.65l.54-.54c4.38-4.2,1.46-10.87,7.93-17.33,4.24-4.24,10.13-5.83,15.61-4.76,1.07,5.48-.52,11.37-4.76,15.61-6.47,6.47-13.13,3.55-17.33,7.93l-.54.55c-2.41,2.46-2.89,4.62-3.45,10.67-.17,1.87-.92,3.7-2.35,5.14-3.16,3.16-8.28,3.16-11.45,0-3.16-3.16-3.16-8.28,0-11.44,1.43-1.43,3.27-2.18,5.13-2.35,6.05-.55,8.2-1.03,10.67-3.45\"/>\n    <path fill=\"#fff\" fill-rule=\"evenodd\" d=\"M251.71,964.96l.54-.55c4.38-4.2,1.46-10.86,7.93-17.33,4.24-4.24,10.13-5.83,15.61-4.76,1.07,5.47-.52,11.37-4.77,15.61-6.47,6.46-13.13,3.55-17.33,7.93l-.55.54c-2.41,2.46-2.89,4.62-3.45,10.67-.17,1.87-.92,3.7-2.35,5.13-3.16,3.16-8.28,3.16-11.44,0-3.16-3.16-3.16-8.29,0-11.45,1.43-1.43,3.26-2.18,5.13-2.35,6.05-.55,8.2-1.04,10.67-3.45\"/>\n    <path fill=\"#CBC5DE\" fill-rule=\"evenodd\" d=\"M267.77,970.14c2.76,2.76,2.75,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path fill=\"#CBC5DE\" fill-rule=\"evenodd\" d=\"M225.66,970.14c2.76,2.76,2.75,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path fill=\"#fff\" fill-rule=\"evenodd\" d=\"M225.66,928.03c2.75,2.75,2.76,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path fill=\"#CBC5DE\" fill-rule=\"evenodd\" d=\"M248.63,947.76c3.55,3.55,3.55,9.31,0,12.86-3.55,3.55-9.31,3.55-12.86,0-3.55-3.55-3.55-9.31,0-12.86,3.55-3.55,9.31-3.55,12.86,0\"/>\n    <path fill=\"#CBC5DE\" fill-rule=\"evenodd\" d=\"M266.8,929c2.22,2.22,2.22,5.82,0,8.04-2.22,2.22-5.82,2.22-8.04,0-2.22-2.22-2.22-5.82,0-8.04,2.22-2.22,5.82-2.22,8.04,0\"/>\n  </g></svg>";const svg=hero.querySelector('svg');svg.classList.add('ac-hero-svg');svg.setAttribute('role','img');svg.setAttribute('aria-label','ACLIV — Always Clean Live');svg.querySelectorAll('g > *').forEach((e,i)=>e.style.setProperty('--hero-i',i+1))}
 copy('Overview','매일 손이 닿는 곳에, 클린 테크의 시각 언어','아클리브는 디스플레이와 손잡이, 공용 접촉면을 위한 보호필름 브랜드입니다.\n일상에서 마주하는 다양한 표면을 생각하며 청결과 기술을 하나의 브랜드 경험으로 전달하도록 시각 체계를 설계했습니다.\n부드러운 곡선과 원형, 보라색의 조합을 중심으로 제품과 공간, 안내물에 일관된 인상을 구축했습니다.');
 photos(a,0,'아클리브 브랜드 소개');
 copy('Identity','작은 원형과 연결되는 곡선이 만드는 심볼','서로 다른 크기의 원형과 유연하게 이어지는 곡선이 하나의 심볼을 이룹니다.\n각 구성 요소는 독립적인 그래픽으로도 활용할 수 있으며, 결합된 형태는 브랜드의 기술적 이미지를 부드럽게 전달합니다.\n각진 워드마크는 유기적인 심볼과 대비를 이루며 작은 크기에서도 이름을 명확하게 읽을 수 있도록 합니다.');
 let as=panel(a,'ac-assembly ac-motion');symbolIn(as);as.append(n('small','','Symbol construction'),n('div','ac-assembly-rule'));
 photos(a,1,'Always Clean Live 브랜드 메시지');
 words(a,['Always','Clean','Live.']);
 copy('Graphic System','원형과 곡선을 활용한 확장 가능한 그래픽','원본 심볼의 외곽선과 채워진 형태는 서로 다른 그래픽 언어로 확장됩니다.\n작은 요소를 반복하거나 크기를 변화시켜 안내물과 제품 비주얼에 공통된 리듬을 부여합니다.');
 let variants=panel(a,'ac-variations');let left=n('div'),right=n('div'),ol=n('img');ol.src=base+'outline.svg';ol.alt='원본 외곽선 심볼';left.append(ol);symbolIn(right);variants.append(left,right);
 let morph=panel(a,'ac-morph ac-motion'),mv=n('div','ac-morph-visual'),mo=symbolIn(mv),mf=symbolIn(mv),controls=n('div','ac-morph-controls');mo.classList.add('ac-morph-outline');mf.classList.add('ac-morph-fill');mo.querySelectorAll('path').forEach(p=>p.setAttribute('pathLength','1'));morph.append(mv,controls);
 let selected=0,manual=false;const modes=['outline','solid','reverse'];const selectMode=(i)=>{selected=i;mv.dataset.shape=modes[i];mv.classList.remove('ac-draw');if(i===0)requestAnimationFrame(()=>requestAnimationFrame(()=>mv.classList.add('ac-draw')));controls.querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',String(j===i)))};
 ['Outline','Solid','Reverse'].forEach((label,i)=>{const b=n('button','',label);b.type='button';b.addEventListener('click',()=>{manual=true;selectMode(i)});controls.append(b)});selectMode(0);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let timer=setInterval(()=>{if(!morph.isConnected){clearInterval(timer);return}if(!manual&&!document.hidden&&morph.classList.contains('is-active'))selectMode((selected+1)%3)},2600)}
 photos(a,3,'로고와 심볼 시스템',0,3);
 let bridge=panel(a,'ac-pattern ac-motion');for(let i=0;i<10;i++){let m=symbolIn(bridge);m.style.setProperty('--i',i)}
 photos(a,3,'로고와 심볼 시스템',3);
 copy('Color System','깊은 보라색과 밝은 라벤더의 대비','짙은 퍼플은 브랜드의 중심을 잡고, 라벤더와 옅은 보라색은 시각적인 여백을 만들어 줍니다.\n화이트와 함께 배치해 기술 정보가 또렷하게 읽히고, 컬러가 달라져도 브랜드가 자연스럽게 인식되도록 구성했습니다.');
 let cb=panel(a,'ac-color-block'),preview=n('div','ac-color-preview'),mark=n('img');mark.src=base+'lockup.svg';mark.alt='ACLIV 로고 배색 미리보기';preview.append(mark);let buttons=n('div','ac-colors');cb.append(preview,buttons);
 [['Deep Purple','#4E227C',true],['Lavender','#BB9BC8',false],['Soft Lilac','#CBC5DE',false],['White','#FFFFFF',false]].forEach(([name,col,dark],i)=>{let b=n('button');b.type='button';b.style.background=col;b.style.color=dark?'#fff':'#231815';b.append(n('span','',name),n('strong','',col));b.setAttribute('aria-pressed','false');const choose=()=>{preview.style.background=col;preview.dataset.dark=String(dark);buttons.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};b.addEventListener('click',choose);buttons.append(b);if(i===0)choose()});
 photos(a,2,'보라색과 실험실 비주얼');
 copy('Typography','기하학적 워드마크와 명료한 정보의 위계','각진 영문 워드마크와 간결한 슬로건은 서로 다른 굵기와 자간으로 브랜드의 인상을 전달합니다.\n아래는 웹 콘텐츠에서 적용할 수 있도록 제안하는 Poppins와 Pretendard의 실제 서체 조합입니다.');
 let type=panel(a,'ac-type');[['Poppins · Medium / Bold','Always Clean Live','ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz 0123456789','Poppins, Pretendard, sans-serif'],['Pretendard · Regular / Bold','매일 마주하는 표면','가나다라마바사 아자차카타파하','일상 속 청결을 위한 브랜드 언어','Pretendard, sans-serif']].forEach(([name,title,abc,body,font])=>{let b=n('div');b.style.fontFamily=font;b.append(n('small','',name),n('h3','',title),n('p','',abc),n('p','',body));type.append(b)});
 words(a,['Clean.','Connected.']);
 copy('Applications','제품을 넘어 공간의 접점으로','제품 패키지와 안내 그래픽, 공용 공간에서 동일한 심볼을 활용해 브랜드의 인상을 연결합니다.\n정보와 그래픽을 구분하되 하나의 컬러와 로고 체계로 이어지도록 구성했습니다.\n사용 환경에 따라 로고와 그래픽의 크기를 조절하고 필요한 안내 정보가 먼저 읽히도록 배치합니다.');
 photos(a,4,'제품 및 공간 응용',0,2);
 copy('Signage','일상의 장소에서 보이는 ACLIV ZONE','원본 안내 그래픽의 유기적인 외곽 형태를 활용해, 심볼과 브랜드 이름이 공간에서 어떻게 인지되는지 모션으로 표현했습니다.');
 let zone=panel(a,'ac-zone ac-motion');zone.innerHTML="<svg class=\"ac-zone-shape\" viewBox=\"188 510 282 370\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><path pathLength=\"1\" d=\"M369.22,527.3c-14.97-5.02-31.05,2.85-44.12,11.72-13.07,8.86-26.34,19.37-42.1,20.27-14.84.85-29.67-7.13-44.15-3.77-14.49,3.36-24.38,17.57-27.39,32.13-3.01,14.56-.53,29.62,1.59,44.34,2.12,14.72,3.82,30.03-.62,44.22-3.51,11.22-10.82,21.67-10.4,33.42.5,14.1,11.91,25.33,15.89,38.87,3.34,11.35,1.24,23.55-1.57,35.05-2.81,11.5-6.33,23.07-5.76,34.89.57,11.82,6.23,24.26,17.03,29.11,16.51,7.41,35.7-5.58,53.48-2.2,16.1,3.06,28.46,19.09,44.85,18.72,15.58-.36,27.13-15.47,42.41-18.5,19.3-3.82,39.8,12.4,57.9,4.67,15-6.4,19.32-25.77,18.03-42.03s-6.08-32.93-1.33-48.53c3.5-11.5,12.03-21.66,12.17-33.67.19-16.68-15.43-28.84-21.89-44.22-5.32-12.64-4.18-27.15-.46-40.35,3.72-13.2,9.88-25.56,14.58-38.44,4.02-11,6.81-23.87.83-33.93-3.86-6.5-10.69-10.55-17.33-14.17-20.43-11.14-39.77-19.67-61.66-27.59\"/></svg>";let zi=n('div','ac-zone-inner');symbolIn(zi);zi.append(n('strong','','ACLIV ZONE'));zone.append(zi);
 photos(a,4,'제품 및 공간 응용',2);
 words(a,['Clean','by design.']);
 copy('Brand Archive','기존 시각 자료','제품과 브랜드의 다양한 시각적 응용을 기록한 기존 프로젝트 자료입니다.');
 photos(a,5,'아클리브 기존 작업');
 const stages=a.querySelectorAll('.ac-motion');if('IntersectionObserver'in window){const photoIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ac-seen');photoIO.unobserve(e.target)}}),{threshold:.08});a.querySelectorAll('.ac-photos figure').forEach(e=>photoIO.observe(e))}if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-active',e.isIntersecting)),{threshold:.15});stages.forEach(e=>io.observe(e))}else stages.forEach(e=>e.classList.add('is-active'));
};
})();