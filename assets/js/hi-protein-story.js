(()=>{'use strict';
const base='/assets/images/hi-protein/',old='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/';
const el=(tag,cls='',value='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=value;return n};
const pic=(src,alt,eager=false)=>{const n=el('img');n.src=src;n.alt=alt;n.loading=eager?'eager':'lazy';n.decoding='async';return n};
const colors=[['Signature Pink','#FFC0DA','#CF2C2E','Primary · 01'],['Signature Red','#CF2C2E','#FFC0DA','Primary · 02'],['Lime','#B5D747','#263323','Secondary · 참고 배색']];
window.nwHiProteinCase=(a,copy,hero)=>{
a.classList.add('bc-hi-protein');
const css=el('style');css.textContent=`
#main .bc-hi-protein>:is(.nw-work-hero,.bc-copy,.hp-panel,.hp-gallery){width:100%;max-width:none;min-width:0;margin-inline:0;box-sizing:border-box}
#main .bc-hi-protein>.nw-work-hero{display:grid;place-items:center;aspect-ratio:16/9;padding:0;overflow:hidden;background:#ffc0da}
#main .bc-hi-protein>.nw-work-hero img{width:100%;height:100%;object-fit:contain;display:block}
.bc-hi-protein .bc-copy{word-break:keep-all;overflow-wrap:anywhere}
.bc-hi-protein .hp-gallery,.bc-hi-protein .hp-panel{margin:0 0 var(--space,48px);overflow:hidden;min-width:0}
.bc-hi-protein .hp-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
.bc-hi-protein .hp-gallery figure{margin:0;min-width:0;overflow:hidden;background:#fff}
.bc-hi-protein .hp-gallery figure:only-child{grid-column:1/-1}
.bc-hi-protein .hp-gallery img{display:block;width:100%;height:auto;object-fit:contain}
.bc-hi-protein .hp-gallery:has(figure:nth-child(2)) figure{aspect-ratio:3/2;display:grid;place-items:center}
.bc-hi-protein .hp-gallery:has(figure:nth-child(2)) img{width:100%;height:100%;object-fit:contain}
.bc-hi-protein .hp-logo{background:#ffc0da;display:grid;place-items:center;aspect-ratio:16/8}
.bc-hi-protein .hp-logo svg{display:block;width:24%;height:auto;overflow:visible;fill:#cf2c2e}
.bc-hi-protein .hp-logo.is-active svg .hp-letter{animation:hpUp 5s cubic-bezier(.2,.9,.3,1) infinite}
.bc-hi-protein .hp-logo.is-active svg .hp-letter:nth-child(2){animation-delay:.12s}
.bc-hi-protein .hp-logo.is-active svg .hp-dot{transform-box:fill-box;transform-origin:center;animation:hpDot 5s cubic-bezier(.22,.8,.3,1) infinite}
@keyframes hpUp{0%,7%{opacity:0;transform:translateY(28px)}22%,90%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-8px)}}
@keyframes hpDot{0%,14%{opacity:0;transform:translateY(-45px) rotate(-25deg)}28%{opacity:1;transform:translateY(5px) rotate(8deg)}38%,90%{opacity:1;transform:none}100%{opacity:0}}
.bc-hi-protein .hp-color-stage{aspect-ratio:16/7;display:grid;place-items:center;transition:background .45s ease}
.bc-hi-protein .hp-color-stage svg{display:block;width:20%;height:auto;transition:fill .45s}
.bc-hi-protein .hp-swatches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-top:4px}
.bc-hi-protein .hp-swatches button{border:0;border-radius:0;text-align:left;padding:14px 10px;min-height:76px;display:grid;align-content:space-between;font:500 13px/1.4 Pretendard,sans-serif;cursor:pointer;overflow-wrap:anywhere}
.bc-hi-protein .hp-swatches button[aria-pressed=true]{outline:2px solid currentColor;outline-offset:-5px}
.bc-hi-protein .hp-typography{padding:8%;background:#cf2c2e;color:#ffc0da;display:grid;min-height:clamp(230px,30vw,430px);align-content:center;gap:10px}
.bc-hi-protein .hp-typography h3{font:600 clamp(32px,6vw,84px)/1.02 Pretendard,sans-serif;letter-spacing:-.045em;margin:0;overflow-wrap:anywhere}
.bc-hi-protein .hp-typography p{font:400 clamp(12px,1.4vw,16px)/1.6 Pretendard,sans-serif;margin:0}
.bc-hi-protein .hp-typography.is-active h3{animation:hpType 5s ease infinite}
@keyframes hpType{0%,8%{clip-path:inset(0 100% 0 0)}35%,90%{clip-path:inset(0)}100%{clip-path:inset(0 0 0 100%)}}
.bc-hi-protein .hp-pattern{background:#ffc0da;aspect-ratio:16/8;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-content:center;gap:8%;padding:6%}
.bc-hi-protein .hp-pattern img{width:76%;height:auto;display:block;margin:auto}
.bc-hi-protein .hp-pattern.is-active img{animation:hpWave 3.8s ease-in-out infinite;animation-delay:calc(var(--i)*.12s)}
@keyframes hpWave{0%,100%{transform:none;opacity:1}45%{transform:translateY(-8%) rotate(-8deg);opacity:.65}}
@media(max-width:959px){#main .bc-hi-protein>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}}
@media(max-width:760px){.bc-hi-protein .hp-gallery{grid-template-columns:minmax(0,1fr)}.bc-hi-protein .hp-gallery:has(figure:nth-child(2)) figure{aspect-ratio:auto}.bc-hi-protein .hp-gallery:has(figure:nth-child(2)) img{height:auto}.bc-hi-protein .hp-logo,.bc-hi-protein .hp-color-stage{aspect-ratio:4/3}.bc-hi-protein .hp-logo svg{width:31%}.bc-hi-protein .hp-pattern{grid-template-columns:repeat(3,minmax(0,1fr));aspect-ratio:4/3}.bc-hi-protein .hp-pattern img:nth-child(n+7){display:none}.bc-hi-protein .hp-swatches button{font-size:11px;padding:10px 6px}}
@media(prefers-reduced-motion:reduce){.bc-hi-protein *{transition:none!important;animation:none!important}}

/* Refined logo scale, natural blinks, editorial colour system. */
#main .bc-hi-protein .hp-hero-motion,
.bc-hi-protein .hp-logo{--hp-bg:#FFC0DA;--hp-ink:#CF2C2E}
#main .bc-hi-protein .hp-hero-motion svg,.bc-hi-protein .hp-logo svg{width:14%;max-width:155px;height:auto;display:block;fill:var(--hp-ink);overflow:visible}
.bc-hi-protein svg .hp-eye{fill:var(--hp-bg,#FFC0DA);transform-box:fill-box;transform-origin:center}
.bc-hi-protein .hp-dot{transform-box:fill-box;transform-origin:center}
.bc-hi-protein .hp-logo.is-active svg .hp-letter{animation:hpEntrance .8s cubic-bezier(.2,.8,.2,1) both}
.bc-hi-protein .hp-logo.is-active svg .hp-letter:nth-child(2){animation-delay:.12s}
.bc-hi-protein .hp-logo.is-active svg .hp-dot,.bc-hi-protein .hp-hero-motion.is-active .hp-dot{animation:hpNod 6s ease-in-out infinite}
.bc-hi-protein .hp-motion.is-active .hp-eye{animation:hpBlink 5.4s ease-in-out infinite}
.bc-hi-protein .hp-swatches button:nth-child(2) .hp-eye{animation-delay:.7s}
.bc-hi-protein .hp-swatches button:nth-child(3) .hp-eye{animation-delay:1.4s}
@keyframes hpEntrance{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes hpNod{0%,22%,50%,100%{transform:rotate(0)}29%{transform:rotate(-9deg) translateY(-5px)}36%{transform:rotate(5deg)}43%{transform:rotate(-2deg)}}
@keyframes hpBlink{0%,26%,32%,62%,68%,100%{transform:scaleY(1)}28%,30%,64%,66%{transform:scaleY(.07)}}
.bc-hi-protein .hp-colors{container-type:inline-size;display:grid;gap:18px}
.bc-hi-protein .hp-swatches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0}
.bc-hi-protein .hp-swatches .hp-swatch{display:grid;grid-template-rows:auto 1fr;align-content:start;text-align:left;border:0;border-radius:0;background:transparent;color:#202020;padding:0;min-width:0;outline:0;cursor:pointer}
.bc-hi-protein .hp-color-tile{aspect-ratio:1.12;display:grid;place-items:center;background:var(--hp-bg);color:var(--hp-ink);overflow:hidden;position:relative}
.bc-hi-protein .hp-color-tile svg{width:23%;max-width:85px;fill:var(--hp-ink);height:auto;transition:transform .35s}
.bc-hi-protein .hp-swatch:hover .hp-color-tile svg{transform:scale(1.08)}
.bc-hi-protein .hp-swatches .hp-swatch[aria-pressed=true]{outline:0}
.bc-hi-protein .hp-swatch[aria-pressed=true] .hp-color-tile:after{content:'';position:absolute;inset:6px;border:1px solid var(--hp-ink);pointer-events:none}
.bc-hi-protein .hp-swatch:focus-visible .hp-color-tile{outline:2px solid #202020;outline-offset:2px}
.bc-hi-protein .hp-color-info{display:grid;gap:4px;align-content:start;padding:12px 0 0;min-width:0;font:400 13px/1.35 Pretendard,sans-serif;overflow-wrap:anywhere}
.bc-hi-protein .hp-color-info strong{font-size:15px;font-weight:500}
.bc-hi-protein .hp-color-info .hp-kind{font-size:11px;color:#606060}
.bc-hi-protein .hp-color-stage{aspect-ratio:auto;display:grid;place-items:stretch;width:100%;gap:0;background:none}
.bc-hi-protein .hp-color-sample{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1fr);align-items:center;gap:8%;min-height:clamp(124px,19cqw,220px);padding:4.5% 7%;background:var(--hp-bg);color:var(--hp-ink);transition:background-color .5s,color .5s}
.bc-hi-protein .hp-sample-logo{display:grid;place-items:center}
.bc-hi-protein .hp-color-stage .hp-sample-logo svg{width:clamp(32px,18%,65px);height:auto;fill:var(--hp-ink);transition:fill .5s}
.bc-hi-protein .hp-sample-type{font:600 clamp(21px,4cqw,43px)/1.12 Pretendard,sans-serif;letter-spacing:-.045em;white-space:pre-line;overflow-wrap:anywhere}
.bc-hi-protein .hp-color-meta{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:11px 0;border-bottom:1px solid #ddd;font:400 12px/1.4 Pretendard,sans-serif}
.bc-hi-protein .hp-gallery:has(figure:nth-child(2)) figure{aspect-ratio:3/2;display:block}
.bc-hi-protein .hp-gallery:has(figure:nth-child(2)) img{display:block;width:100%;height:100%;object-fit:cover;object-position:center}
@media(max-width:760px){
#main .bc-hi-protein .hp-hero-motion svg,.bc-hi-protein .hp-logo svg{width:21%;max-width:100px}
.bc-hi-protein .hp-swatches{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 8px}
.bc-hi-protein .hp-swatch:last-child{grid-column:1/-1;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto;align-items:center;gap:14px}
.bc-hi-protein .hp-swatch:last-child .hp-color-tile{aspect-ratio:1.8}
.bc-hi-protein .hp-color-info{padding-top:8px}.bc-hi-protein .hp-color-info strong{font-size:13px}
.bc-hi-protein .hp-sample-type{font-size:clamp(19px,5vw,26px)}
.bc-hi-protein .hp-gallery:has(figure:nth-child(2)) figure{aspect-ratio:auto}
.bc-hi-protein .hp-gallery:has(figure:nth-child(2)) img{height:auto;object-fit:contain}
}
@media(prefers-reduced-motion:reduce){.bc-hi-protein *{animation:none!important;transition:none!important}}
`;a.append(css);
const panel=cls=>{const n=el('div','hp-panel '+cls);a.append(n);return n};
const gallery=(...items)=>{const g=el('div','hp-gallery');for(const [src,alt] of items){const f=el('figure');f.append(pic(src,alt));g.append(f)}a.append(g)};
const logoMarkup="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"780 352 320 331\" aria-label=\"hi 로고\" role=\"img\"><path class=\"hp-letter\" d=\"M927.58,674.39l.27-80.83-2.23-37.93c-2.86-18.15-18.61-29.13-36.44-28.41-16.86.68-30.62,9.44-36.62,25.48-4.06,10.86-7.33,23.18-7.4,35.29l-.49,85.79c-.02,3.87-5.07,8.06-8.7,8.06l-46.53-.06c-3.81,0-7.93-3.8-7.93-8.33l-.02-309.65c0-6.2,3.64-10.54,9.72-10.54l44.49-.02c4.76,0,9.06,3.98,9.06,8.96v130.28c35.43-13.21,67.13-21.5,102.71-7.91,25.01,10.45,41.57,32.55,42.17,59.39l1.53,68.88-.36,61.68c-.02,3.38-4.6,7.3-7.82,7.3l-46.65.02c-2.67,0-8.76-3.4-8.75-7.46Z\"/><path class=\"hp-letter\" d=\"M1084.74,681.81l-47.2-.05c-4.84,0-8.22-4.82-8.22-9.66l.02-179.29c0-4.82,3.9-9.29,8.05-9.29l48.02.03c2.8,0,6.92,4.6,6.92,7.96v181.89c0,3.32-4.02,8.41-7.59,8.41Z\"/><g class=\"hp-dot\"><path d=\"M1080.46,465.91l-47.4-10.07c-4.61-.98-7.49-5.91-6.52-10.57l8.64-41.27c.72-3.42,5.85-7.46,9.69-6.64l46.97,10.03c3.14.67,7.43,6.16,6.78,9.24l-8.82,42.08c-.8,3.79-5.17,7.08-9.34,7.2Z\"/><path class=\"hp-eye\" d=\"M1080.69,418.44c.29-1.38-.86-5.05-1.88-5.96-.82-.73-3.65-.82-4.73-.26-7.69,4.01-13.3,12.27-9.91,19.06,1.69,3.39,14.18-1.59,16.52-12.85Z\"/><path class=\"hp-eye\" d=\"M1057.48,414.02c-4.12-3.79-10.54,1.02-12.94,4.63-2.26,3.39-5.36,10.42-1.47,13.7,8.67,2.26,18.25-9.64,14.41-18.33Z\"/></g></svg>";
if(hero){hero.classList.add('hp-hero-motion','hp-motion');hero.innerHTML=logoMarkup;}
copy('Overview','가볍게 건네는 인사, Hi Protein','하이프로틴은 단백질 스낵을 일상 속 친근한 제품으로 소개하기 위해 만든 브랜드입니다.\n짧은 인사말인 hi를 브랜드의 핵심으로 삼고, 기능성 제품에 익숙한 표현 대신 밝고 명료한 이미지를 구성했습니다.\n제품 패키지, 쇼핑백과 공간 비주얼이 같은 인상을 이어가도록 정리했습니다.');
gallery([old+'6a5a3c23f1e91.png','하이프로틴 핑크 제품 라이프스타일 이미지']);
copy('Visual Identity','두 글자에 담긴 경쾌한 인상','소문자 h와 i의 둥근 획은 로고의 친근한 인상을 만듭니다.\ni의 점에 작은 디테일을 더해 멀리서도 구별되는 형태를 만들었습니다.\ni의 점에 새겨진 두 눈이 자연스럽게 깜빡이고, 살짝 고개를 기울이며 인사를 건넵니다.');
const logo=panel('hp-logo hp-motion');logo.innerHTML=logoMarkup;
gallery([old+'55f618316013e.png','핑크 쇼핑백'],[old+'c54020362b769.png','하이프로틴 매장 응용']);
copy('Color System','핑크와 레드, 그리고 새로운 컬러의 확장','핑크와 레드는 서로의 배경색과 로고색으로 교차 사용해 하나의 인상을 만듭니다.\n라임과 짙은 컬러의 조합은 다른 제품 라인을 시각적으로 구분하는 참고 배색입니다.\n각 컬러를 선택하면 로고와 문구가 실제 배색으로 전환됩니다.');
const c=panel('hp-colors hp-motion'),sw=el('div','hp-swatches'),stage=el('div','hp-color-stage'),sample=el('div','hp-color-sample'),meta=el('div','hp-color-meta');
stage.append(sample,meta);c.append(sw,stage);
const sampleLogo=el('div','hp-sample-logo');sampleLogo.innerHTML=logoMarkup;
sample.append(sampleLogo,el('div','hp-sample-type','Hi Protein.\nHigh Protein.'));
const activeLabel=el('span','hp-active-label'),activeCodes=el('span','hp-active-codes');meta.append(activeLabel,activeCodes);
colors.forEach(([name,bg,fg,kind],i)=>{
 const b=el('button','hp-swatch');b.type='button';b.style.setProperty('--hp-bg',bg);b.style.setProperty('--hp-ink',fg);
 const tile=el('div','hp-color-tile');tile.innerHTML=logoMarkup;
 const info=el('div','hp-color-info'),label=el('strong','',name),code=el('span','',bg);info.append(el('span','hp-kind',kind),label,code);
 b.append(tile,info);sw.append(b);
 const select=()=>{sample.style.setProperty('--hp-bg',bg);sample.style.setProperty('--hp-ink',fg);activeLabel.textContent=name;activeCodes.textContent=bg+' / '+fg;sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};
 b.onclick=select;if(i===0)select()
});
gallery([base+'12.webp','핑크와 라임 제품 라인업']);
gallery([base+'3.webp','핑크 패키지 그리드'],[base+'11.webp','라임 스틱 패키지']);
copy('Typography','짧은 이름과 반복되는 메시지','로고의 두 글자와 제품명을 시각적으로 구분하고 크기와 굵기로 정보를 정돈했습니다.\n아래는 간결한 문구와 Pretendard를 활용한 웹 타이포그래피 응용 예시입니다.');
const ty=panel('hp-typography hp-motion');ty.append(el('p','','Typography · Web application'),el('h3','','Hi Protein.\nHigh Protein.'),el('p','','가볍게 만나는 일상의 프로틴 스낵'));
const pat=panel('hp-pattern hp-motion');for(let i=0;i<10;i++){const n=pic(base+'logo.svg','');n.style.setProperty('--i',i);pat.append(n)}
copy('Package Experience','열고, 꺼내고, 휴대하는 패키지','제품 상자에는 짧은 이름을 선명하게 드러내고, 스틱에는 간결한 정보와 컬러를 반복했습니다.\n포장지와 스티커, 쇼핑백에서는 로고를 패턴으로 확장해 개별 요소가 하나의 브랜드로 연결되도록 했습니다.');
gallery([base+'5.webp','하이프로틴 박스 측면'],[old+'784e0cc24a895.png','손에 든 핑크 젤리 스틱']);
gallery([base+'6.webp','패턴 포장지와 스티커'],[base+'9.webp','라임 컬러 선물 패키지']);
copy('Applications','공간과 제품을 하나로 연결하는 브랜드','매장의 사인, 포스터와 패키지에 동일한 컬러와 로고를 적용했습니다.\n제품을 발견하는 순간부터 휴대하는 경험까지 브랜드의 인상이 자연스럽게 이어집니다.');
gallery([base+'1.webp','하이프로틴 핑크 매장과 포스터']);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){const obs=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-active',e.isIntersecting)),{threshold:.25});a.querySelectorAll('.hp-motion').forEach(n=>obs.observe(n))}
};})();