(()=>{'use strict';
const base='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/';
const vector='/assets/images/muscovy-duvet/';
const svg=name=>vector+name+'.svg?v=guide-system';
const mark=svg('cover');
const heroLockup=svg('lockup');
const el=(tag,cls='',str='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=str;return n};
window.nwMuscovyCase=(a,copy,hero,existing=[])=>{
 a.classList.add('bc-muscovy');
 const st=el('style');st.textContent=`
#main .bc-muscovy{--md-yellow:#E9CB34;--md-ink:#08070A;--md-grey:#717071;--md-board:#f1f1f1;min-width:0;box-sizing:border-box}
#main .bc-muscovy>:is(.nw-work-hero,.bc-copy,.md-panel,.md-gallery){width:100%;max-width:100%;min-width:0;margin-inline:0;box-sizing:border-box}
#main .bc-muscovy :is(.md-panel,.md-gallery){margin-bottom:var(--space,48px);overflow:hidden}
#main .bc-muscovy .md-hero{aspect-ratio:16/9;height:auto;min-height:0;display:grid;place-items:center;position:relative;background:var(--md-yellow);overflow:hidden}
#main .bc-muscovy .md-hero img{position:absolute;inset:auto;left:50%;top:50%;width:min(36%,420px)!important;height:auto!important;max-width:100%;max-height:68%;object-fit:contain;margin:0;transform:translate(-50%,-50%);transform-origin:center}
#main .bc-muscovy .md-hero img{animation:mdHero 7s ease-in-out infinite paused}
#main .bc-muscovy .md-active.md-hero img{animation-play-state:running}
@keyframes mdHero{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.015)}}
#main .bc-muscovy .md-concept{aspect-ratio:16/8;background:var(--md-yellow);display:block;position:relative}
#main .bc-muscovy .md-concept img{position:absolute;left:50%;top:50%;height:67%!important;width:auto!important;max-height:67%;max-width:38%;margin:0;object-fit:contain;transform:translate(-50%,-50%);animation:mdFloat 5.6s ease-in-out infinite paused}
#main .bc-muscovy .md-active.md-concept img{animation-play-state:running}
@keyframes mdFloat{0%,100%{transform:translate(-50%,-50%)}50%{transform:translate(-50%,calc(-50% - 4px))}}
.md-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.md-board{background:var(--md-board);display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-width:0;overflow:hidden;padding:clamp(14px,1.6vw,24px);box-sizing:border-box}
.md-board .md-caption{font-size:12px;font-weight:650;line-height:1.5;letter-spacing:-.025em;word-break:keep-all}
.md-board .md-foot{font-size:12px;line-height:1.4;color:#555}
.md-visual{display:grid;place-items:center;min-width:0;flex:1;min-height:0}
#main .bc-muscovy .md-visual img{display:block;width:100%;height:auto;max-width:100%;max-height:100%;object-fit:contain}
.md-standard{aspect-ratio:16/7}
#main .bc-muscovy .md-standard img{width:min(42%,410px)}
.md-guide-card{min-height:clamp(195px,25vw,360px)}
#main .bc-muscovy .md-guide-card img{width:min(83%,340px)}
.md-rules .md-board{min-height:clamp(160px,19vw,270px)}
#main .bc-muscovy .md-rules .md-visual img{width:min(78%,290px)}
.md-variants .md-board{aspect-ratio:3/2;gap:6px}
#main .bc-muscovy .md-variants .md-visual img{width:min(61%,285px)}
.md-colors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
.md-color{min-height:clamp(153px,20vw,255px);padding:clamp(14px,1.6vw,24px);min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:22px;box-sizing:border-box}
.md-color strong{font-size:clamp(17px,1.8vw,27px);letter-spacing:-.04em}
.md-color .md-values{display:grid;gap:5px;font-size:12px;line-height:1.4;word-break:keep-all;font-variant-numeric:tabular-nums}
.md-color .md-hex{font-weight:650;font-size:14px}
.md-types{display:grid;gap:4px}
.md-type{background:var(--md-board);display:grid;grid-template-columns:minmax(105px,1fr) minmax(0,3fr);align-items:center;gap:16px;padding:clamp(15px,2.4vw,38px);min-width:0;overflow:hidden}
.md-type .md-caption{font-size:12px;font-weight:650}
#main .bc-muscovy .md-type img{width:100%;max-width:420px;height:auto;display:block;object-fit:contain;justify-self:center}
.md-tapes{display:grid;gap:4px;overflow:hidden}
#main .bc-muscovy .md-tape-row{overflow:hidden;min-width:0}
#main .bc-muscovy .md-tape-black{background:var(--md-ink)}
#main .bc-muscovy .md-tape-yellow{background:var(--md-yellow)}
#main .bc-muscovy .md-tape-white{background:#fff}
#main .bc-muscovy .md-tape-track{display:flex;width:max-content;animation:mdTape 35s linear infinite paused;transform:translateX(0)}
#main .bc-muscovy .md-tape-row:nth-child(2) .md-tape-track{animation-direction:reverse;animation-duration:39s}
#main .bc-muscovy .md-active .md-tape-row.md-ready .md-tape-track{animation-play-state:running}
#main .bc-muscovy .md-tape-track img{width:clamp(170px,24vw,245px);height:auto;display:block;max-width:none;flex:none;object-fit:contain}
@keyframes mdTape{to{transform:translateX(-50%)}}
#main .bc-muscovy .md-reveal :is(.md-board,.md-color,.md-type).md-seen,#main .bc-muscovy .md-gallery figure.md-seen{animation:mdIn .52s cubic-bezier(.2,.75,.25,1) both}
@keyframes mdIn{from{opacity:.88;transform:translateY(6px)}to{opacity:1;transform:none}}
#main .bc-muscovy.md-page-hidden :is(.md-hero img,.md-concept img,.md-tape-track,.md-tape-track img){animation-play-state:paused!important}
#main .bc-muscovy .md-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
#main .bc-muscovy .md-gallery figure{margin:0;width:100%;min-width:0;aspect-ratio:3/2;overflow:hidden}
#main .bc-muscovy .md-gallery img{width:100%;max-width:100%;height:100%;object-fit:cover;display:block}
#main .bc-muscovy .md-gallery figure:only-child{grid-column:1/-1;aspect-ratio:auto}#main .bc-muscovy .md-gallery figure:only-child img{height:auto;object-fit:contain}
@media(max-width:959px){body.nw-work-page #main.bc-main:has(.bc-muscovy){width:calc(100% - 40px)!important;max-width:none!important;margin-inline:auto!important;padding:0 0 42px!important}#main .brand-split>.bc.bc-muscovy{width:100%!important;max-width:none!important;margin:0!important;padding:0!important;--space:32px}#main .bc-muscovy>:is(.bc-meta,.bc-copy,.bc-end){width:100%!important;max-width:none!important;min-width:0;margin-inline:0!important}}
@media(max-width:760px){
body.nw-work-page #main.bc-main:has(.bc-muscovy){width:calc(100% - 32px)!important}
#main .bc-muscovy>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px;padding-block:28px}
#main .bc-muscovy .md-hero img{width:min(50%,260px)!important;max-height:70%}
#main .bc-muscovy .md-grid,#main .bc-muscovy .md-colors,#main .bc-muscovy .md-gallery{grid-template-columns:minmax(0,1fr)!important;gap:8px}
#main .bc-muscovy .md-gallery figure{height:auto!important;aspect-ratio:auto!important}
#main .bc-muscovy .md-gallery img{height:auto!important;object-fit:contain!important}
#main .bc-muscovy .md-panel{margin-bottom:28px}
#main .bc-muscovy .md-board{padding:16px;gap:14px}
#main .bc-muscovy .md-standard{aspect-ratio:16/10}
#main .bc-muscovy .md-standard img{width:58%;max-height:100%}
#main .bc-muscovy .md-guide-card{min-height:0}
#main .bc-muscovy .md-guide-card img{width:min(92%,310px)}
#main .bc-muscovy .md-rules .md-board{min-height:0}
#main .bc-muscovy .md-rules .md-visual img{width:min(78%,255px)}
#main .bc-muscovy .md-variants .md-board{aspect-ratio:16/10}
#main .bc-muscovy .md-variants .md-visual img{width:58%}
#main .bc-muscovy .md-color{min-height:124px;gap:14px}
#main .bc-muscovy .md-type{grid-template-columns:minmax(0,1fr);gap:14px;padding:18px}
#main .bc-muscovy .md-concept{aspect-ratio:16/10}
#main .bc-muscovy .md-tape-track{width:100%;justify-content:center;align-items:center;box-sizing:border-box;padding:7px 0;animation:none;transform:none}
#main .bc-muscovy .md-tape-track img{display:none}
#main .bc-muscovy .md-tape-track img:first-child{display:block;width:min(72%,240px);max-width:100%;animation:mdTapeMobile 6.4s ease-in-out infinite paused}
#main .bc-muscovy .md-tape-row:nth-child(2) .md-tape-track img:first-child{animation-direction:reverse;animation-duration:7.2s}
#main .bc-muscovy .md-active .md-tape-row.md-ready .md-tape-track img:first-child{animation-play-state:running}
}
@keyframes mdTapeMobile{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
@media(prefers-reduced-motion:reduce){.bc-muscovy *{animation:none!important;transition:none!important}}
`;a.prepend(st);
 const panel=cls=>{const n=el('div','md-panel md-motion '+cls);a.append(n);return n};
 const ratios={cover:[1600,900],character:[206,348],lockup:[778,572],'lockup-reverse':[778,572],'lockup-grey':[778,572],'clear-space':[128,87],'minimum-size':[128,87],'rule-grid':[108,86],'rule-distortion':[108,86],'rule-outline':[108,86],'rule-combination':[108,86],'rule-color':[108,86],'rule-effect':[108,86],'type-bold':[175,76],'type-regular':[175,76],'type-light':[175,76],'tape-black':[157095,101330],'tape-yellow':[157095,101330],'tape-white':[157095,101330]};
 const image=(src,alt,lazy=true)=>{const im=el('img');im.src=src;im.alt=alt;im.decoding='async';if(lazy)im.loading='lazy';const name=src.startsWith(vector)?src.slice(vector.length).split('.svg')[0]:'';if(ratios[name]){const [w,h]=ratios[name];im.style.aspectRatio=w+' / '+h;}return im};
 const board=(name,src,alt,cls='',foot='')=>{const n=el('div','md-board '+cls),visual=el('div','md-visual');visual.append(image(svg(src),alt));n.append(el('div','md-caption',name),visual);if(foot)n.append(el('div','md-foot',foot));return n};
 const used=new Set([mark,vector+'cover.svg',vector+'cover.svg?v=guide-original',base+'f41a34081603e.png']);const gallery=ids=>{const n=el('div','md-gallery');for(const id of ids){const src=/^(https?:|\/)/.test(id)?id:base+id;if(used.has(src))continue;used.add(src);const f=el('figure'),im=image(src,'MUSCOVY DÜVET 브랜드 디자인');im.onerror=()=>{f.remove();if(!n.children.length)n.remove()};f.append(im);n.append(f)}if(n.children.length)a.append(n)};
 if(hero){hero.classList.add('md-panel','md-motion','md-hero');hero.replaceChildren(image(heroLockup,'MUSCOVY DÜVET — BEYOND GOOSE 원본 로고',false));hero.querySelector('img').fetchPriority='high'}else panel('md-hero').append(image(heroLockup,'MUSCOVY DÜVET — BEYOND GOOSE 원본 로고',false));
 copy('Overview','포근한 순간을 만드는 침구 브랜드','머스코비 듀벳은 침실이라는 일상의 공간을 중심으로 포근함과 친근함을 표현한 침구 브랜드입니다.\n지정 옐로우와 오리 캐릭터, 굵은 워드마크로 기억에 남는 시각적 인상을 구성했습니다.\n침구 제품부터 패키지, 매장까지 하나의 브랜드 경험으로 연결했습니다.');
 gallery(['d3559db284483.png']);gallery(['9cc43824a39b1.png','1f43ce91b204a.png']);
 copy('Brand Concept','Beyond Goose','침구 제품의 인상을 친근한 오리 캐릭터와 명료한 그래픽으로 풀어냈습니다. 원본 캐릭터의 유쾌한 형태를 살려 브랜드의 온기를 전달합니다.');
 panel('md-concept').append(image(svg('character'),'원본 전신 오리 캐릭터'));
 copy('Visual Identity','캐릭터와 워드마크의 조합','캐릭터, 레터링, BEYOND GOOSE 슬로건을 가이드에 지정된 형태와 비례로 조합합니다. 로고 전체의 인상을 유지하기 위해 원본 벡터 파일을 사용합니다.');
 const identity=panel('md-reveal');identity.append(board('LOGOTYPE DESIGN','lockup','원본 기본형 로고','md-standard'));
 gallery(['febb65a246b20.png','ee8145576d6c0.png']);
 copy('Logo Regulations','기본형과 사용 규정','캐릭터, 워드마크, 슬로건의 규정된 그리드와 비례를 유지합니다. 보호 여백과 최소 크기 8mm는 브랜드 가이드의 원본 도식을 기준으로 합니다.');
 const space=panel('md-grid md-reveal');space.append(board('CLEAR SPACE  최소 여백 규정','clear-space','보호 여백 기준 6x, x, 1.5x','md-guide-card'),board('MINIMUM SIZE  최소 크기 규정','minimum-size','최소 크기 8mm 원본 규정','md-guide-card'));
 const rules=panel('md-grid md-rules md-reveal');[
 ['조합 그리드 유지 · 올바른 사용','rule-grid','원본 조합 그리드'],
 ['형태 왜곡 금지','rule-distortion','곡선 왜곡 금지 사례'],
 ['외곽선 처리 금지','rule-outline','외곽선 금지 사례'],
 ['임의 조합 금지','rule-combination','레터링 임의 배열 금지 사례'],
 ['지정 외 색상 금지','rule-color','지정 외 색상 금지 사례'],
 ['그림자·입체 효과 금지','rule-effect','그림자 효과 금지 사례']
 ].forEach(([name,src,alt])=>rules.append(board(name,src,alt)));
 copy('Color System','지정 컬러 및 배경별 로고','Black, Yellow, Grey 세 가지 전용색을 기준으로 색채 체계를 구성합니다. 밝은 배경은 기본형, 어두운 배경은 가이드의 반전형을 사용합니다. 웹 컬러는 가이드에 명기된 HEX 값을 적용하며, RGB·CMYK는 가이드 표기값을 그대로 표시합니다.');
 const colors=panel('md-colors md-reveal');[
 ['Yellow','#E9CB34','#08070A','233 / 203 / 52','10 / 16 / 93 / 0'],
 ['Black','#08070A','#FFFFFF','8 / 7 / 10','75 / 69 / 65 / 86'],
 ['Grey','#717071','#FFFFFF','113 / 113 / 113','56 / 49 / 47 / 14']
 ].forEach(([name,bg,fg,rgb,cmyk])=>{const n=el('div','md-color'),values=el('div','md-values');n.style.background=bg;n.style.color=fg;values.append(el('div','md-hex',bg),el('div','','RGB  '+rgb),el('div','','CMYK  '+cmyk));n.append(el('strong','',name),values);colors.append(n)});
 const variants=panel('md-grid md-variants md-reveal');[
 ['WHITE · 기본형','#FFFFFF','#08070A','lockup'],
 ['YELLOW · 기본형','#E9CB34','#08070A','lockup'],
 ['BLACK · 반전형','#08070A','#FFFFFF','lockup-reverse'],
 ['GREY · 반전형','#717071','#FFFFFF','lockup-grey']
 ].forEach(([name,bg,fg,src])=>{const n=board(name,src,name+' 원본 로고');n.style.background=bg;n.style.color=fg;if(bg==='#FFFFFF')n.style.boxShadow='inset 0 0 0 1px #e6e6e6';variants.append(n)});
 copy('Typography','세 가지 지정 서체 웨이트','브랜드 가이드에 수록된 Bold, Regular, Light의 서체 샘플입니다. 실제 가이드에 포함된 영문 글자 형태를 벡터로 그대로 보여줍니다.');
 const types=panel('md-types md-reveal');[['BOLD','bold'],['REGULAR','regular'],['LIGHT','light']].forEach(([label,name])=>{const n=el('div','md-type');n.append(el('div','md-caption','POPPIN '+label),image(svg('type-'+name),'가이드 원본 서체 '+label+' 샘플'));types.append(n)});
 copy('Graphic Motif','패키지 테이프의 반복 그래픽','가이드에 수록된 가로형 로고 조합의 반복 모듈을 활용합니다. 원본 형태와 색상을 유지해 테이프 그래픽을 보여줍니다. 모바일에서는 한 개의 조합이 온전히 보이도록 배치합니다.');
 const tapes=panel('md-tapes');tapes.setAttribute('role','img');tapes.setAttribute('aria-label','가이드 원본 흑색, 옐로우, 백색 패키지 테이프 반복 그래픽');['black','yellow','white'].forEach(name=>{const row=el('div','md-tape-row md-tape-'+name),track=el('div','md-tape-track');track.setAttribute('aria-hidden','true');for(let i=0;i<10;i++)track.append(image(svg('tape-'+name),'',false));const first=track.firstElementChild,ready=()=>row.classList.add('md-ready');if(first.complete&&first.naturalWidth)ready();else first.addEventListener('load',ready,{once:true});row.append(track);tapes.append(row)});
 copy('Packaging','손에 닿는 포근한 브랜드','제품 라벨과 침구 가방, 안내 인쇄물에 지정 아이덴티티를 적용하여 시각적 일관성을 유지했습니다.');
 gallery(['79e72eb72ed67.png','edbc29fc33da2.png']);
 copy('Brand Applications','침실부터 매장까지 이어지는 시각 경험','외부 간판과 안내 그래픽, 제품 진열에 아이덴티티를 적용해 브랜드를 만나는 순간마다 일관된 인상을 전달했습니다.');
 gallery(['61eb7919e3330.png']);gallery(['09542c0813cd9.png','ebbd3d8182416.png']);gallery(existing);
 const syncVisibility=()=>a.classList.toggle('md-page-hidden',document.hidden);
 syncVisibility();
 const loops=a.querySelectorAll('.md-hero,.md-concept,.md-tapes');
 const reveals=a.querySelectorAll('.md-reveal :is(.md-board,.md-color,.md-type),.md-gallery figure');
 if('IntersectionObserver'in window){
  const motion=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>target.classList.toggle('md-active',isIntersecting)),{threshold:.12});
  const reveal=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.add('md-seen');reveal.unobserve(target)}}),{threshold:.1});
  loops.forEach(n=>motion.observe(n));reveals.forEach(n=>reveal.observe(n));
  const visibility=()=>{if(!a.isConnected){motion.disconnect();reveal.disconnect();document.removeEventListener('visibilitychange',visibility);return;}syncVisibility()};
  document.addEventListener('visibilitychange',visibility);
 }else loops.forEach(n=>n.classList.add('md-active'));
};
})();
