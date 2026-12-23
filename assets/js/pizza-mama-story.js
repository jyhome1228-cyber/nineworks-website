(()=>{'use strict';
const paths=["M262.77,166.55c1.8,11.16,2.75,22.56,12.97,28.85,4.59,2.82,9.62,4.41,15.22,5.27,1.36,26-19.43,47.77-45.32,47.76-25.77,0-46.76-21.79-45.22-47.76,5.93-.95,11.4-2.68,16.22-5.95,9.2-6.24,10.09-17.11,11.85-28.12l14.04-.05.03,9.03,6.19.1v-9.12s14.01,0,14.01,0ZM259,170.92l-5.89-.03-.02,9.09-14.86-.02.03-9.07-5.97.03c-2.68,19.25-8.3,28.59-27.65,33.51.92,22.56,19.45,39.88,41.58,39.62,21.73-.25,39.81-17.81,40.41-39.76-19.18-4.51-25.15-14.93-27.63-33.38Z","M415.67,225.56l-8.01,20.64c-.83,2.14-6.03,2.24-6.92.03l-7.97-19.74-.38,20.23c-.95,1.98-5.41,1.97-6.57.09l.02-31.85c2.2-1.9,7.9-2.68,9.03.33l9.43,24.99c3.59-8.75,5.5-17.08,9.3-25.01,1.47-2.95,7.39-2.31,9.26-.11l.02,31.25c0,.94-2.43,1.94-3.34,1.84-1.02-.11-2.38-.73-3.42-1.66-.08-7.08.2-13.07-.45-21.04Z","M336.85,225.14l-8.01,20.91c-.94,2.45-6.18,2.38-7.16-.08l-7.67-19.31-.66,19.86c-.07,2.22-5.43,2.23-6.43.34v-31.62c1.73-2.36,7.99-2.91,9.11.08l9.37,25.01,9.15-24.96c1.12-3.05,7.06-2.39,9.38-.44v31.75c-.81,2.01-6.29,2.14-6.36,0l-.72-21.53Z","M449.25,198.24l-15.13.05-1.78,4.43c-.96,2.39-2.61,3.81-5.54,3.04-.59-.15-1.76-.63-2.16-1.07-.48-.53-.57-2.14-.57-3.13l13.38-33.46c1.7-2.4,7.34-2.97,8.61.2l13.17,32.93c.32.8-.04,2.71-.54,3.36s-2.14,1.24-3.26,1.29c-1.7.07-3.48-1.15-4.04-2.49l-2.14-5.14ZM446.62,191.57l-5.08-14.57-5.15,14.62,10.23-.05Z","M382.54,205.43l-27.17.03c-1.3,0-3.15-.77-3.62-1.73-.44-.91-.28-3.31.42-4.2l20.37-25.82-18.76-.26c-1.07-.01-2.03-2.47-1.98-3.49s1.17-3.32,2.34-3.32l26.21-.08c1.03,0,2.71.68,3.12,1.42.46.84.4,3.26-.22,4.05l-20.66,26.29,19.41.24c.9.01,2.14,2.14,2.15,3.01.01,1.06-.61,2.52-1.62,3.89Z","M418.71,205.39l-27.73.07c-.93,0-2.66-1.06-3.02-1.85-.4-.88-.29-3.11.42-4.01l20.48-25.94-18.91-.21c-1-.01-1.91-2.51-1.88-3.5s1.2-3.3,2.24-3.3l26.74-.09c.81,0,2.47.72,2.71,1.42.29.85.15,2.62-.05,3.84l-20.88,26.49,19.22.23c1.08.01,2.23,1.97,2.35,2.85.13.99-.63,3.39-1.68,4.01Z","M314.95,191.34l-.32,12.71c-.03,1.08-2.83,1.95-3.9,1.88s-3.37-.87-3.89-2.06l-.09-34.3c0-1.23,1.23-3.02,2.45-3l15.95.24c6.72.1,10.76,5.33,10.9,11.65s-3.63,11.35-10.16,12.65l-10.93.23ZM324.17,184.34c3.05-.69,3.7-3.77,3.5-6.06-.18-2.07-1.73-4.88-4.36-4.96l-8.47-.28.02,11.88c3.44-.02,6.35.1,9.32-.57Z","M450.42,241.46l-13.37.03-1.36,3.62c-.69,1.83-1.99,2.96-3.65,3.16-1.26.15-4.72-1.02-3.92-3.03l12.11-30.57c.82-2.06,5.93-1.97,7.11-.29l12.03,30.33c.73,1.84-1.86,3.54-3.17,3.51-1.44-.03-3.37-.9-4.03-2.5l-1.75-4.26ZM448.1,235.51l-4.43-12.58-4.62,12.66,9.05-.08Z","M371.54,241.5l-13.32-.04-2.21,5.29c-.39.94-2.54,1.49-3.74,1.51-1.13.01-3.48-1.59-3.14-2.99l12.08-30.31c.97-2.44,6.47-2.49,7.42-.08l11.94,30.32c.68,1.72-2.43,3.13-3.58,3.04-1.56-.12-3.15-1.14-3.85-2.86l-1.6-3.88ZM369.18,235.45l-4.42-12.55-4.61,12.72,9.04-.17Z","M347.82,203.68c-1.84,3.01-5.8,2.86-8.11.35l.07-36.02c1.05-2.48,6.65-2.61,7.91-.06l.13,35.73Z","M255.99,220.57c-.79-.02-2.17-1.36-2.14-2.11s1.28-2.18,2.12-2.18l15.25.02c-3.55,10.84-13.18,18.14-23.93,18.85-20.14,1.33-30.16-18.31-25.77-18.75.73-.07,2.09.29,2.86.69,3.27,7.91,10.51,12.64,18.35,13.7,8.36.73,16.38-2.53,21.51-10.04l-8.25-.18Z"],order=[6,9,4,5,3,2,8,1,7],base='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/';
const el=(tag,cls='',txt='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
const mark=(kind='lock')=>{const n=el('div','pm-logo pm-'+kind);const ps=i=>'<path class="'+(i===0?'pm-face':i===10?'pm-smile':'pm-letter')+'" style="--i:'+order.indexOf(i)+'" d="'+paths[i]+'"/>';const symbol='<g class="pm-character">'+ps(0)+ps(10)+'</g>',word=order.map(ps).join('');n.innerHTML='<svg viewBox="'+(kind==='symbol'?'198 163 96 89':kind==='word'?'304 164 160 87':'198 164 265 87')+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="currentColor">'+(kind==='symbol'?symbol:kind==='word'?word:symbol+word)+'</svg>';n.setAttribute('aria-label',kind==='symbol'?'Pizza Mama symbol':'Pizza Mama');return n};
window.nwPizzaMamaCase=(a,copy,hero,existing=[])=>{
a.classList.add('bc-pizza-mama');const css=el('style');css.textContent=`
#main .bc-pizza-mama{--pm-red:#c22d37;--pm-white:#fff;min-width:0;box-sizing:border-box}
#main .bc-pizza-mama>:is(.nw-work-hero,.bc-copy,.pm-panel,.pm-gallery){width:100%;max-width:100%;min-width:0;margin-inline:0;box-sizing:border-box}
#main .bc-pizza-mama .pm-panel,#main .bc-pizza-mama .pm-gallery{margin-bottom:var(--space,48px);overflow:hidden}
#main .bc-pizza-mama .pm-hero{background:var(--pm-red);color:#fff;display:grid;place-items:center;aspect-ratio:16/9;overflow:hidden;position:relative;padding:0}
.pm-logo{line-height:0;max-width:100%;min-width:0}
.pm-logo svg{width:100%;height:auto;display:block;overflow:visible}
.pm-hero .pm-lock{width:clamp(140px,34%,400px)}
.pm-logo path{transform-origin:center;transform-box:fill-box}
.pm-active .pm-letter{animation:pmLetter 5.8s cubic-bezier(.22,.8,.25,1) infinite;animation-delay:calc(var(--i)*.07s)}
@keyframes pmLetter{0%,4%{opacity:0;transform:translateY(10px)}18%,86%{opacity:1;transform:none}97%,100%{opacity:0;transform:translateY(-6px)}}
.pm-active .pm-face{animation:pmFace 4.6s ease-in-out infinite}
.pm-active .pm-smile{animation:pmSmile 4.6s ease-in-out infinite}
@keyframes pmFace{0%,15%,100%{transform:none}25%{transform:translateY(-3px) rotate(-3deg)}36%{transform:rotate(2deg)}48%{transform:none}}
@keyframes pmSmile{0%,12%,100%{transform:none}25%{transform:translateY(-3px) rotate(-3deg)}36%{transform:rotate(2deg)}44%{transform:scaleX(1.08) translateY(-1px)}55%{transform:none}}
.pm-tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.pm-tile{display:grid;place-items:center;aspect-ratio:4/3;overflow:hidden;background:#f7f7f7;color:var(--pm-red)}
.pm-tile:nth-child(2){background:var(--pm-red);color:white}
.pm-tile .pm-symbol{width:34%;max-width:140px}
.pm-tile .pm-word{width:43%;max-width:210px}
.pm-color-stage{display:grid;place-items:center;aspect-ratio:16/7;background:var(--pm-red);color:#fff;transition:background .4s,color .4s;border:1px solid #eee}
.pm-color-stage .pm-lock{width:34%;max-width:300px}
.pm-swatches{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:4px}
.pm-swatches button{cursor:pointer;border:0;border-radius:0;padding:14px;text-align:left;display:grid;gap:10px;min-height:76px;font:500 13px/1.4 Pretendard,sans-serif}
.pm-swatches button:first-child{background:var(--pm-red);color:#fff}
.pm-swatches button:last-child{background:#f6f6f6;color:var(--pm-red)}
.pm-swatches button[aria-pressed=true]::after{content:'●';justify-self:end;font-size:9px;line-height:1}
.pm-swatches button:focus-visible{outline:2px solid currentColor;outline-offset:-4px}
.pm-type{display:grid;grid-template-columns:1fr .48fr;gap:6%;align-items:center;aspect-ratio:16/7;padding:7%;background:#fff;color:var(--pm-red);border:1px solid #e6e6e6}
.pm-type .pm-word{width:75%;max-width:330px}
.pm-type .pm-symbol{width:55%;justify-self:center;max-width:130px}
.pm-type p{font:500 clamp(15px,2.1vw,27px)/1.2 Pretendard,sans-serif;letter-spacing:-.03em;margin:22px 0 0}
.pm-type .pm-active-text{overflow:hidden}
.pm-active .pm-active-text{animation:pmText 5.8s ease-in-out infinite}
@keyframes pmText{0%,5%{opacity:0;transform:translateY(12px)}20%,88%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-8px)}}
.pm-motionstrip{background:var(--pm-red);color:white;display:grid;align-content:center;aspect-ratio:16/5;overflow:hidden}
.pm-track{display:flex;gap:clamp(28px,5vw,80px);width:max-content;align-items:center}
.pm-track .pm-symbol{width:clamp(42px,7vw,90px);flex:none}
.pm-active .pm-track{animation:pmTrack 13s linear infinite}
@keyframes pmTrack{to{transform:translateX(-50%)}}
#main .bc-pizza-mama .pm-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch;padding:0}
#main .bc-pizza-mama .pm-gallery>figure{width:100%;min-width:0;aspect-ratio:3/2;overflow:hidden;margin:0;padding:0}
#main .bc-pizza-mama .pm-gallery.pm-portrait>figure{aspect-ratio:3/4}
#main .bc-pizza-mama .pm-gallery>figure>img{display:block;width:100%;height:100%;max-width:100%;object-fit:cover;object-position:center}
#main .bc-pizza-mama .pm-gallery>figure:only-child{grid-column:1/-1;aspect-ratio:auto}
#main .bc-pizza-mama .pm-gallery>figure:only-child>img{height:auto;object-fit:contain}
.pm-seen figure{animation:pmPhoto .7s cubic-bezier(.2,.7,.2,1) both}
.pm-seen figure:nth-child(2){animation-delay:.12s}
@keyframes pmPhoto{from{opacity:.35;transform:translateY(12px)}to{opacity:1;transform:none}}
@media(max-width:760px){#main .bc-pizza-mama>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}#main .bc-pizza-mama .pm-gallery,.pm-tiles{grid-template-columns:minmax(0,1fr);gap:8px}#main .bc-pizza-mama .pm-gallery>figure,#main .bc-pizza-mama .pm-gallery.pm-portrait>figure{aspect-ratio:auto}#main .bc-pizza-mama .pm-gallery>figure>img{height:auto;object-fit:contain}.pm-tile{aspect-ratio:16/9}.pm-type{aspect-ratio:16/9}.pm-type p{margin-top:12px}.pm-color-stage{aspect-ratio:16/9}.pm-swatches button{min-height:58px;padding:10px}}
@media(prefers-reduced-motion:reduce){.bc-pizza-mama *{animation:none!important;transition:none!important}}

#main .bc-pizza-mama .pm-hero{height:auto;min-height:0;margin-bottom:var(--space)}
#main .bc-pizza-mama .pm-character{transform-box:fill-box;transform-origin:50% 75%}
#main .bc-pizza-mama .pm-active .pm-character{animation:pmHop 4.8s cubic-bezier(.3,.75,.3,1) infinite}
#main .bc-pizza-mama .pm-active .pm-face{animation:none}
#main .bc-pizza-mama .pm-active .pm-smile{animation:pmGrin 4.8s ease-in-out infinite;transform-origin:center}
@keyframes pmHop{0%,11%,42%,100%{transform:none}17%{transform:translateY(3px) scale(1.08,.91)}25%{transform:translateY(-12px) rotate(-12deg) scale(.96,1.04)}33%{transform:translateY(-4px) rotate(9deg)}38%{transform:translateY(2px) scale(1.05,.95)}}
@keyframes pmGrin{0%,14%,47%,100%{transform:none}25%{transform:scaleX(1.13) scaleY(1.12)}36%{transform:scaleX(.93) scaleY(.8)}}
#main .bc-pizza-mama .pm-dance{background:#fff;color:var(--pm-red);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));place-items:center;aspect-ratio:16/6;border:1px solid #eee;overflow:hidden}
#main .bc-pizza-mama .pm-dance .pm-symbol{width:44%;max-width:120px}
#main .bc-pizza-mama .pm-dance .pm-symbol:nth-child(2){color:#fff;background:var(--pm-red);padding:9%;box-sizing:content-box}
#main .bc-pizza-mama .pm-dance .pm-symbol:nth-child(2) .pm-character,#main .bc-pizza-mama .pm-dance .pm-symbol:nth-child(2) .pm-smile{animation-delay:.22s}
#main .bc-pizza-mama .pm-dance .pm-symbol:nth-child(3) .pm-character,#main .bc-pizza-mama .pm-dance .pm-symbol:nth-child(3) .pm-smile{animation-delay:.44s}
#main .bc-pizza-mama .pm-track .pm-symbol:nth-child(3n+2) .pm-character{animation-delay:-.5s}
#main .bc-pizza-mama .pm-track .pm-symbol:nth-child(3n+3) .pm-character{animation-delay:-1s}
@media(max-width:959px){
body.nw-work-page #main.bc-main:has(.bc-pizza-mama){width:calc(100% - 40px)!important;max-width:none!important;margin-inline:auto!important;padding:0 0 42px!important}
#main .brand-split>.bc.bc-pizza-mama{width:100%!important;max-width:none!important;min-width:0;margin:0!important;padding:0!important;--space:32px}
#main .bc-pizza-mama>.bc-meta,#main .bc-pizza-mama>.bc-copy,#main .bc-pizza-mama>.bc-end{width:100%!important;max-width:none!important;margin-inline:0!important;min-width:0}
#main .bc-pizza-mama .bc-copy>*{min-width:0;overflow-wrap:anywhere}
}
@media(max-width:760px){
body.nw-work-page #main.bc-main:has(.bc-pizza-mama){width:calc(100% - 32px)!important}
#main .bc-pizza-mama .pm-gallery{grid-template-columns:minmax(0,1fr)!important;gap:8px;align-items:start}
#main .bc-pizza-mama .pm-gallery>figure{width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;aspect-ratio:auto!important;margin:0!important}
#main .bc-pizza-mama .pm-gallery>figure>img{width:100%!important;max-width:100%!important;height:auto!important;object-fit:contain!important}
#main .bc-pizza-mama .pm-hero .pm-lock{width:43%;max-width:180px}
#main .bc-pizza-mama .pm-dance{aspect-ratio:16/8}
#main .bc-pizza-mama .pm-type{padding:6%;gap:4%;min-width:0;box-sizing:border-box}
#main .bc-pizza-mama .pm-type>*{min-width:0}
}
@media(prefers-reduced-motion:reduce){#main .bc-pizza-mama *{animation:none!important;transition:none!important}}
`;a.prepend(css);
const panel=cls=>{const n=el('div','pm-panel pm-motion '+cls);a.append(n);return n};
const used=new Set();const gallery=(ids,portrait=false)=>{const n=el('div','pm-gallery'+(portrait?' pm-portrait':''));for(const id of ids){const src=/^(https?:|\/)/.test(id)?id:base+id;if(used.has(src)||src.includes('/assets/images/pizza-mama/'))continue;used.add(src);const f=el('figure'),im=el('img');im.src=src;im.alt='Pizza Mama 브랜드 응용 이미지';im.loading='lazy';im.decoding='async';f.append(im);n.append(f)}if(n.children.length)a.append(n)};
if(hero){hero.classList.add('pm-hero','pm-motion');hero.replaceChildren(mark())}else panel('pm-hero').append(mark());
copy('Overview','매일 가볍게 즐기는 피자 하우스','1인 피자와 파스타를 중심으로 한 캐주얼 피자 브랜드입니다.\n친근한 표정의 심볼과 명료한 워드마크, 선명한 레드로 부담 없이 들어갈 수 있는 매장의 인상을 표현했습니다.\n제품과 매장 안내, 홍보 그래픽이 하나의 브랜드로 연결되도록 정리했습니다.');
gallery(['eef218ae49446.png']);
copy('Brand Identity','한눈에 기억되는 표정','둥근 윤곽과 미소를 결합한 심볼, 두 줄로 구성된 워드마크가 브랜드의 중심입니다.\n작은 매체에서도 인식하기 쉬운 형태를 유지하도록 구성했습니다.');
const tiles=panel('pm-tiles');for(const kind of ['symbol','word']){const t=el('div','pm-tile');t.append(mark(kind));tiles.append(t)}
gallery(['6dced8bd9dcab.png','a09e294232e0f.png']);
copy('Color System','레드와 화이트의 명확한 대비','원본 로고에 사용된 레드와 화이트를 중심으로 시각 체계를 구성했습니다.\n두 색상의 배색을 바꾸어 매장 그래픽과 인쇄물에서의 적용 기준을 살펴볼 수 있습니다.');
const color=panel('pm-colors'),stage=el('div','pm-color-stage'),sw=el('div','pm-swatches');stage.append(mark());color.append(stage,sw);
[['Pizza Red','#C22D37','#fff'],['White','#FFFFFF','#c22d37']].forEach(([label,bg,fg],i)=>{const b=el('button');b.type='button';b.append(el('span','',label),el('strong','',bg));b.setAttribute('aria-pressed',String(!i));b.onclick=()=>{stage.style.background=bg;stage.style.color=fg;[...sw.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};sw.append(b)});
gallery(['ab62605e6f409.png','3bf0519d87681.png']);
copy('Typography','두 줄로 완성되는 이름','PIZZA와 MAMA의 균형을 원본 레터링 그대로 보여줍니다.\n둥근 획과 간결한 글자 배열이 캐주얼한 이미지를 더합니다.');
const type=panel('pm-type');const tw=el('div');tw.append(mark('word'),el('p','pm-active-text','PIZZA · PASTA'));type.append(tw,mark('symbol'));
copy('Graphic System','심볼로 이어지는 브랜드 그래픽','간결한 심볼을 반복하거나 단독으로 활용해 매체마다 같은 인상을 전달합니다.');
const dance=panel('pm-dance');for(let i=0;i<3;i++)dance.append(mark('symbol'));const strip=panel('pm-motionstrip'),track=el('div','pm-track');track.setAttribute('aria-hidden','true');for(let i=0;i<18;i++)track.append(mark('symbol'));strip.append(track);
gallery(['2bb0c1d52c592.png','e10ced435e345.png']);gallery(['3304950f0fcaf.png']);
copy('Brand Applications','매장과 일상에서 만나는 피자마마','매장 운영에 필요한 안내와 홍보물을 동일한 로고와 컬러 기준으로 전개했습니다.\n고객이 매장에 들어서고 주문하는 과정에서 브랜드가 일관되게 인식되도록 구성했습니다.');
gallery(['f155c19ae5fbd.jpeg','9a7fab26feedd.jpeg'],true);gallery(['a0e699025fb2c.png']);
const more=existing.filter(src=>src&&!used.has(src)&&!src.includes('/assets/images/pizza-mama/'));for(let i=0;i<more.length;i+=2)gallery(more.slice(i,i+2));
if('IntersectionObserver' in window){const o=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{target.classList.toggle('pm-active',isIntersecting);if(isIntersecting&&target.classList.contains('pm-gallery')){target.classList.add('pm-seen');o.unobserve(target)}}),{threshold:.15});a.querySelectorAll('.pm-motion,.pm-gallery').forEach(n=>o.observe(n))}else a.querySelectorAll('.pm-motion').forEach(n=>n.classList.add('pm-active'));
};
})();