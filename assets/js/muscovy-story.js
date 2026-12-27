(()=>{'use strict';
const base='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/';
const vector='/assets/images/muscovy-duvet/';
const mark=vector+'cover.svg?v=guide-original';
const el=(tag,cls='',str='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=str;return n};
window.nwMuscovyCase=(a,copy,hero,existing=[])=>{
 a.classList.add('bc-muscovy');
 const st=el('style');st.textContent=`
#main .bc-muscovy{--md-yellow:#FFCB41;--md-ink:#211C16;--md-linen:#F5F1E9;min-width:0;box-sizing:border-box}
#main .bc-muscovy>:is(.nw-work-hero,.bc-copy,.md-panel,.md-gallery){width:100%;max-width:100%;min-width:0;margin-inline:0;box-sizing:border-box}
#main .bc-muscovy :is(.md-panel,.md-gallery){margin-bottom:var(--space,48px);overflow:hidden}
#main .bc-muscovy .md-hero{aspect-ratio:16/9;height:auto;min-height:0;display:grid;place-items:center;position:relative;background:var(--md-yellow);overflow:hidden}
#main .md-hero img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none;object-fit:contain;transform:scale(var(--md-hero-scale,1));transform-origin:50% 50%}
.md-active.md-hero img{animation:mdHero 7s ease-in-out infinite}
@keyframes mdHero{0%,100%{transform:scale(var(--md-hero-scale,1))}50%{transform:scale(calc(var(--md-hero-scale,1) + .035))}}
.md-statement{background:var(--md-linen);color:var(--md-ink);aspect-ratio:16/7;display:grid;align-content:center;justify-items:center;gap:16px;padding:4%;text-align:center}
.md-statement .md-phrase{display:flex;flex-wrap:wrap;justify-content:center;gap:.18em;font-size:clamp(31px,7vw,100px);font-weight:850;letter-spacing:-.055em;line-height:.98}
.md-phrase span{display:inline-block;transform-origin:center bottom}
.md-active .md-phrase span{animation:mdRise 5.5s cubic-bezier(.2,.8,.2,1) infinite;animation-delay:calc(var(--i)*.09s)}
@keyframes mdRise{0%,5%{transform:translateY(18px);opacity:0}19%,90%{transform:none;opacity:1}100%{transform:translateY(-9px);opacity:0}}
.md-statement p{margin:0;font-size:clamp(12px,1.3vw,19px);letter-spacing:.09em}
.md-symbols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.md-symbol{aspect-ratio:3/2;background:var(--md-yellow);display:grid;place-content:center;text-align:center;gap:18px;min-width:0;overflow:hidden}
.md-crop{position:relative;overflow:hidden;isolation:isolate;background:var(--md-yellow);margin:auto}
.md-crop img{position:absolute!important;inset:0;width:100%!important;max-width:100%!important;height:100%!important;object-fit:contain;display:block!important}
.md-duck{width:clamp(68px,8vw,116px);aspect-ratio:20.6276/34.7568}
.md-word{width:clamp(170px,24vw,370px);aspect-ratio:76.1/7.79}
.md-active .md-duck{animation:mdDuck 4.8s ease-in-out infinite;transform-origin:50% 85%}
@keyframes mdDuck{0%,100%{transform:translateY(0) rotate(0)}12%{transform:translateY(-8px) rotate(-3deg)}24%{transform:translateY(0) rotate(3deg)}35%,90%{transform:none}}
.md-symbol small{font:600 12px/1.4 Pretendard,sans-serif;letter-spacing:.11em}
.md-colors{display:grid;grid-template-columns:1.8fr 1fr 1fr;min-height:clamp(190px,26vw,390px);gap:4px}
.md-color{padding:clamp(12px,2.1vw,32px);min-width:0;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.md-color strong{font-size:clamp(16px,2.9vw,40px);letter-spacing:-.04em;overflow-wrap:anywhere}.md-color span{font-size:12px}
.md-active .md-color{animation:mdColor .9s cubic-bezier(.2,.8,.2,1) both}
.md-active .md-color:nth-child(2){animation-delay:.1s}.md-active .md-color:nth-child(3){animation-delay:.2s}
@keyframes mdColor{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
.md-marquee{aspect-ratio:16/4;display:grid;align-content:center;background:var(--md-yellow);color:var(--md-ink);overflow:hidden}
.md-track{display:flex;width:max-content;white-space:nowrap;gap:.5em;font-size:clamp(35px,7.5vw,110px);font-weight:850;letter-spacing:-.045em;line-height:1}
.md-active .md-track{animation:mdScroll 24s linear infinite}
@keyframes mdScroll{to{transform:translateX(-50%)}}
#main .bc-muscovy .md-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
#main .bc-muscovy .md-gallery figure{margin:0;width:100%;min-width:0;aspect-ratio:3/2;overflow:hidden}
#main .bc-muscovy .md-gallery img{width:100%;max-width:100%;height:100%;object-fit:cover;display:block}
#main .bc-muscovy .md-gallery figure:only-child{grid-column:1/-1;aspect-ratio:auto}#main .bc-muscovy .md-gallery figure:only-child img{height:auto;object-fit:contain}
.md-seen figure{animation:mdPhoto .75s ease-out both}.md-seen figure+figure{animation-delay:.15s}
@keyframes mdPhoto{from{opacity:.5;transform:translateY(12px)}to{opacity:1;transform:none}}
@media(max-width:959px){body.nw-work-page #main.bc-main:has(.bc-muscovy){width:calc(100% - 40px)!important;max-width:none!important;margin-inline:auto!important;padding:0 0 42px!important}#main .brand-split>.bc.bc-muscovy{width:100%!important;max-width:none!important;margin:0!important;padding:0!important;--space:32px}#main .bc-muscovy>:is(.bc-meta,.bc-copy,.bc-end){width:100%!important;max-width:none!important;min-width:0;margin-inline:0!important}}
@media(max-width:760px){#main .bc-muscovy .md-hero{--md-hero-scale:1.2}body.nw-work-page #main.bc-main:has(.bc-muscovy){width:calc(100% - 32px)!important}#main .bc-muscovy>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px}#main .bc-muscovy .md-gallery,.md-symbols{grid-template-columns:minmax(0,1fr)!important;gap:8px}#main .bc-muscovy .md-gallery figure{height:auto!important;aspect-ratio:auto!important}#main .bc-muscovy .md-gallery img{height:auto!important;object-fit:contain!important}.md-symbol{aspect-ratio:16/9}.md-statement{aspect-ratio:16/9}.md-colors{grid-template-columns:minmax(0,1fr);min-height:0}.md-color{min-height:100px}.md-marquee{aspect-ratio:16/5}}
@media(prefers-reduced-motion:reduce){.bc-muscovy *{animation:none!important;transition:none!important}}
`;a.prepend(st);
 const panel=cls=>{const n=el('div','md-panel md-motion '+cls);a.append(n);return n};
 const image=(src,alt)=>{const im=el('img');im.src=src;im.alt=alt;im.decoding='async';return im};
 const used=new Set([mark,vector+'cover.svg',base+'f41a34081603e.png']);const gallery=ids=>{const n=el('div','md-gallery');for(const id of ids){const src=/^(https?:|\/)/.test(id)?id:base+id;if(used.has(src))continue;used.add(src);const f=el('figure'),im=image(src,'MUSCOVY DÜVET 브랜드 디자인');im.loading='lazy';im.onerror=()=>{f.remove();if(!n.children.length)n.remove()};f.append(im);n.append(f)}if(n.children.length)a.append(n)};
 if(hero){hero.classList.add('md-panel','md-motion','md-hero');hero.replaceChildren(image(mark,'MUSCOVY DÜVET 브랜드 로고'))}else panel('md-hero').append(image(mark,'MUSCOVY DÜVET 브랜드 로고'));
 copy('Overview','포근한 순간을 만드는 침구 브랜드','머스코비 듀벳은 침실이라는 일상의 공간을 중심으로 포근함과 친근함을 표현한 침구 브랜드입니다.\n밝은 옐로우와 오리 캐릭터, 굵은 워드마크로 기억에 남는 시각적 인상을 구성했습니다.\n침구 제품부터 패키지, 매장까지 하나의 브랜드 경험으로 연결했습니다.');
 gallery(['d3559db284483.png']);gallery(['9cc43824a39b1.png','1f43ce91b204a.png']);
 copy('Brand Concept','Beyond Goose','Beyond Goose라는 브랜드 메시지를 중심으로 침구 제품의 인상을 친근한 캐릭터와 명료한 그래픽으로 풀어냈습니다.');
 const statement=panel('md-statement'),phrase=el('div','md-phrase');['Beyond','Goose.'].forEach((w,i)=>{const s=el('span','',w);s.style.setProperty('--i',i);phrase.append(s)});statement.append(phrase,el('p','','Create a cozy moment.'));
 copy('Visual Identity','친근한 오리 캐릭터와 묵직한 워드마크','오리 캐릭터의 원본 일러스트와 굵은 영문 레터링이 브랜드의 명확하고 유쾌한 인상을 만듭니다.');
 const symbols=panel('md-symbols');for(const [type,label] of [['duck','Character'],['word','Wordmark']]){const tile=el('div','md-symbol'),crop=el('div','md-crop md-'+type);crop.append(image(vector+(type==='duck'?'character.svg?v=guide-original':'wordmark.svg?v=guide-original'),label));tile.append(crop,el('small','',label));symbols.append(tile)}
 gallery(['febb65a246b20.png','ee8145576d6c0.png']);
 copy('Color System','따뜻한 옐로우와 침구의 자연스러운 색감','브랜드 이미지의 밝은 노란색을 중심으로 짙은 잉크 컬러와 부드러운 린넨 톤을 조합했습니다. 아래 색상은 제공된 이미지에 기반한 웹 표현용 색상입니다.');
 const colors=panel('md-colors');[['Signature Yellow','#FFCB41','#211C16'],['Ink','#211C16','#FFFFFF'],['Linen','#F5F1E9','#211C16']].forEach(([name,bg,fg])=>{const n=el('div','md-color');n.style.background=bg;n.style.color=fg;n.append(el('strong','',name),el('span','',bg));colors.append(n)});
 copy('Typography','짧고 선명한 브랜드 메시지','원본 로고의 형태는 그대로 유지하고, 간결하고 굵은 영문 타이포그래피로 제품과 공간 사이에 리듬을 더했습니다.');
 const marquee=panel('md-marquee'),track=el('div','md-track');for(let i=0;i<4;i++)track.append(el('span','','BEYOND GOOSE · CREATE A COZY MOMENT ·'));track.setAttribute('aria-hidden','true');marquee.append(track);
 copy('Packaging','손에 닿는 포근한 브랜드','제품 라벨과 침구 가방, 안내 인쇄물에서 같은 캐릭터와 컬러를 사용하여 시각적 일관성을 유지했습니다.');
 gallery(['79e72eb72ed67.png','edbc29fc33da2.png']);
 copy('Brand Applications','침실부터 매장까지 이어지는 시각 경험','외부 간판과 안내 그래픽, 제품 진열에 아이덴티티를 적용해 브랜드를 만나는 순간마다 일관된 인상을 전달했습니다.');
 gallery(['61eb7919e3330.png']);gallery(['09542c0813cd9.png','ebbd3d8182416.png']);gallery(existing);
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{target.classList.toggle('md-active',isIntersecting);if(isIntersecting&&target.classList.contains('md-gallery')){target.classList.add('md-seen');observer.unobserve(target)}}),{threshold:.1});a.querySelectorAll('.md-motion,.md-gallery').forEach(n=>observer.observe(n))}
 else a.querySelectorAll('.md-motion').forEach(n=>n.classList.add('md-active'));
};
})();
