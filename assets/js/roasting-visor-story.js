(()=>{'use strict';
const base='/assets/images/roasting-visor/', brown='#7A6047', palette=[['Roast Brown',brown],['Deep Roast','#62462D'],['Kraft','#B49570'],['Cream','#F7F0E1'],['White','#FFFFFF']];
const el=(tag,cls='',txt='')=>{let n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
const img=(src,alt='',lazy=true)=>{let n=el('img');n.src=src;n.alt=alt;n.loading=lazy?'lazy':'eager';n.decoding='async';return n};
window.nwRoastingVisorCase=(a,copy,hero,legacy=[])=>{
a.classList.add('bc-roasting');
let css=el('style');css.textContent=`
#main .bc-roasting>:is(.nw-work-hero,.bc-copy,.rv-panel,.rv-gallery){width:100%;max-width:none;min-width:0;margin-inline:0;box-sizing:border-box}
#main .bc-roasting>.nw-work-hero{aspect-ratio:16/9;background:white;display:grid;place-items:center;overflow:hidden;padding:0}
#main .bc-roasting>.nw-work-hero img{display:block;width:100%;height:auto;object-fit:contain}
.bc-roasting .bc-copy{word-break:keep-all;overflow-wrap:anywhere}
.bc-roasting .rv-panel,.bc-roasting .rv-gallery{margin-bottom:var(--space,48px);position:relative;overflow:hidden}
.bc-roasting .rv-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
.bc-roasting .rv-gallery figure{margin:0;min-width:0;overflow:hidden;grid-column:1/-1}
.bc-roasting .rv-gallery figure.rv-pair{grid-column:auto;aspect-ratio:800/535;background:#e3e0d8}
.bc-roasting .rv-gallery figure.rv-pair img{height:100%;object-fit:contain}
@media(max-width:760px){.bc-roasting .rv-gallery{grid-template-columns:minmax(0,1fr)}}
.bc-roasting .rv-gallery img{width:100%;height:auto;display:block;object-fit:contain}
.bc-roasting .rv-logo{background:white;aspect-ratio:16/9;border:1px solid #e6ded6;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:7%}
.bc-roasting .rv-logo .rv-symbol{width:16%;aspect-ratio:1;object-fit:contain}
.bc-roasting .rv-logo .rv-wordmark{width:47%;height:auto}
.bc-roasting .rv-logo.is-active .rv-wordmark{animation:rvReveal 6s cubic-bezier(.25,.7,.2,1) infinite}
@keyframes rvReveal{0%,14%{clip-path:inset(0 100% 0 0);opacity:0}45%,86%{clip-path:inset(0);opacity:1}100%{opacity:1;clip-path:inset(0)}}
.bc-roasting .rv-color-preview{aspect-ratio:16/7;display:grid;place-items:center;background:white;transition:background .45s;border:1px solid #e6ded6}
.bc-roasting .rv-color-preview img{width:42%;height:auto;transition:filter .4s}
.bc-roasting .rv-color-preview[data-invert=true] img{filter:brightness(0) invert(1)}
.bc-roasting .rv-swatches{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin-top:4px}
.bc-roasting button{border:0;border-radius:0;cursor:pointer;font:500 12px/1.5 Pretendard,sans-serif}
.bc-roasting .rv-swatches button{padding:14px 9px;min-height:84px;display:flex;flex-direction:column;justify-content:space-between;text-align:left}
.bc-roasting button[aria-pressed=true]{outline:2px solid currentColor;outline-offset:-5px}
.bc-roasting button:focus-visible{outline:2px solid #111;outline-offset:-3px}
.bc-roasting .rv-type{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.bc-roasting .rv-type>div{background:#F7F0E1;min-width:0;padding:6%;color:#62462D;min-height:190px;display:flex;flex-direction:column;justify-content:space-between}
.bc-roasting .rv-type h3{font:400 clamp(26px,4vw,58px)/1.12 Georgia,serif;margin:18px 0;overflow-wrap:anywhere}
.bc-roasting .rv-type>div:last-child h3{font-family:Pretendard,sans-serif;font-weight:500;font-size:clamp(22px,3.2vw,40px)}
.bc-roasting .rv-type small{font-size:12px}
.bc-roasting .rv-pattern{background:#7A6047;color:white;aspect-ratio:16/8;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6%;padding:6%;align-content:center}
.bc-roasting .rv-pattern img{width:100%;filter:brightness(0) invert(1);opacity:.88}
.bc-roasting .rv-pattern.is-active img{animation:rvPulse 5s ease-in-out infinite;animation-delay:calc(var(--i)*.12s)}
@keyframes rvPulse{0%,100%{opacity:.85;transform:none}48%{opacity:.24;transform:translateY(-8%) rotate(10deg)}}
.bc-roasting .rv-roast{background:#62462D;color:white;padding:7%;min-height:clamp(265px,32vw,390px);display:grid;align-content:center;gap:20px}
.bc-roasting .rv-roast h3{font:400 clamp(30px,5vw,65px)/1.1 Georgia,serif;margin:0}
.bc-roasting .rv-roast p{margin:0;line-height:1.7;font-size:14px}
.bc-roasting .rv-roast .rv-track{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}
.bc-roasting .rv-track button{min-height:52px;color:#fff;padding:10px 4px;background:#7A6047}
.bc-roasting .rv-track button:first-child{background:#B49570;color:#25201c}
.bc-roasting .rv-track button:last-child{background:#35251A}
.bc-roasting .rv-roast.is-active h3{animation:rvText .6s ease both}
@keyframes rvText{from{transform:translateY(10px);opacity:.2}to{transform:none;opacity:1}}
@media(max-width:959px){#main .bc-roasting>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}}
@media(max-width:760px){.bc-roasting .rv-swatches{grid-template-columns:repeat(2,minmax(0,1fr))}.bc-roasting .rv-type{grid-template-columns:minmax(0,1fr)}.bc-roasting .rv-color-preview,.bc-roasting .rv-logo{aspect-ratio:4/3}.bc-roasting .rv-logo .rv-symbol{width:23%}.bc-roasting .rv-logo .rv-wordmark{width:64%}.bc-roasting .rv-pattern{grid-template-columns:repeat(3,minmax(0,1fr));aspect-ratio:4/3}.bc-roasting .rv-pattern img:nth-child(n+7){display:none}.bc-roasting .rv-color-preview img{width:55%}}
@media(prefers-reduced-motion:reduce){.bc-roasting *{transition:none!important;animation:none!important}}
`;a.append(css);
const panel=cls=>{let n=el('div','rv-panel '+cls);a.append(n);return n};
const photo=(sources)=>{let g=el('div','rv-gallery');for(const src of sources){let f=el('figure',/84458653b58bd|fc2f12d30fdab/.test(src)?'rv-pair':'');f.append(img(src,'Roasting Visor 브랜드 응용 이미지'));g.append(f)}if(g.childElementCount)a.append(g)};
if(hero){hero.replaceChildren(img(base+'card.svg','ROASTING VISOR',false))}
copy('Overview','원두에 담긴 개성과 기록','로스팅바이저는 커피 로스터리의 개성을 원두 심볼과 필기체 로고로 표현한 브랜드입니다.\n지문의 결을 닮은 원두 심볼은 커피마다 다른 인상을 연상시키며, 자유로운 워드마크가 시각적인 온도를 더합니다.\n원두 패키지와 테이크아웃 컵을 하나의 시각 체계로 연결했습니다.');
const preview='/assets/images/package/261218/b11.webp';photo([preview]);
copy('Visual Identity','원두의 결에서 시작되는 아이덴티티','가느다란 선과 작은 점으로 이루어진 원두 형태를 그대로 살렸습니다.\n심볼의 결이 순서대로 나타난 뒤 필기체 워드마크가 이어지도록 모션을 구성했습니다.');
let logo=panel('rv-logo rv-motion');let symbol=img(base+'symbol.svg','원두 지문 심볼');symbol.className='rv-symbol';let word=img(base+'wordmark.svg','Roasting Visor 워드마크');word.className='rv-wordmark';logo.append(symbol,word);
copy('Color System','커피의 깊이를 담은 브라운','원본 로고의 브라운을 기준으로 화이트와 깊은 로스트 브라운, 크라프트 계열을 배치했습니다.\n화면과 인쇄 응용을 위한 제안 팔레트이며 각 컬러를 선택하면 배색을 확인할 수 있습니다.');
let c=panel('rv-colors'), pv=el('div','rv-color-preview'), sw=el('div','rv-swatches');pv.append(img(base+'lockup.svg','로고 배색'));c.append(pv,sw);
palette.forEach(([name,hex],i)=>{let b=el('button');b.type='button';b.style.background=hex;b.style.color=i<2?'white':'#29231f';b.append(el('span','',name),el('strong','',hex));function choose(){pv.style.background=hex;pv.dataset.invert=String(i<3);sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}b.addEventListener('click',choose);sw.append(b);if(i===4)choose()});
copy('Typography','필기체의 개성과 읽기 쉬운 정보','원본 로고의 필기체는 독립적으로 유지하고, 제품 정보는 읽기 쉬운 산세리프와 세리프의 조합을 제안합니다.\n아래는 웹 응용을 위한 Georgia와 Pretendard의 예시입니다.');
let type=panel('rv-type');for(const [f,t,s] of [['Georgia · Regular','Every bean has a story.','ABCDEFGHIJKLMNOPQRSTUVWXYZ'],['Pretendard · Medium','원두마다 다른 향과 이야기','로스팅바이저 · 커피 로스터리']]){let d=el('div');d.append(el('small','',f),el('h3','',t),el('small','',s));type.append(d)}
let pat=panel('rv-pattern rv-motion');for(let i=0;i<10;i++){let n=img(base+'symbol.svg');n.style.setProperty('--i',i);pat.append(n)}
copy('Graphic System','서로 다른 로스팅의 인상을 컬러로','원두의 개성과 깊이를 전달하는 컬러 표현 예시입니다.\n실제 제품의 로스팅 스펙이 아닌 시각적 표현을 위한 인터랙션으로 구성했습니다.');
let roast=panel('rv-roast rv-motion'), title=el('h3'), desc=el('p'), track=el('div','rv-track');roast.append(title,desc,track);let chosen=0,manual=false;let options=[['Light','밝은 크라프트 톤으로 가볍고 선명한 인상을 표현합니다.','#B49570','#25201c'],['Medium','원본 브라운의 따뜻하고 균형 잡힌 인상을 전달합니다.',brown,'#fff'],['Dark','딥 브라운으로 차분하고 깊은 인상을 표현합니다.','#35251A','#fff']];function pick(i){chosen=i;let [t,d,bg,fg]=options[i];title.textContent=t;desc.textContent=d;roast.style.background=bg;roast.style.color=fg;track.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));title.style.animation='none';requestAnimationFrame(()=>title.style.animation='')}
options.forEach(([s],i)=>{let b=el('button','',s);b.type='button';b.onclick=()=>{manual=true;pick(i)};track.append(b)});pick(0);
copy('Applications','제품과 일상으로 이어지는 브랜드','원두 봉투와 테이크아웃 컵을 중심으로 로고의 크기와 여백을 조정하고, 브라운을 공통 요소로 사용했습니다.\n기존 공개 포트폴리오의 응용 이미지도 함께 보여줍니다.');
let urls=[...new Set([...["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/44d5a9269f304.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/08ded699675b2.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/7016c9627628a.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/145639ebe87de.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/84458653b58bd.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/fc2f12d30fdab.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/97728b59dd49f.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d3b93200af0b4.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/7684c70ef9075.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/83b3009429884.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/717ee80d0ae15.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/e6415e76a4957.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/83369b538fe5e.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/3b871920ba227.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/a4cdc1c89567d.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/2066b74edba4d.png","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/066b05ca2b4e7.png"],...legacy])].filter(s=>s&&s!==preview&&!s.includes('/roasting-visor/card.svg'));photo(urls);
let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduced&&'IntersectionObserver' in window){let obs=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('is-active',e.isIntersecting);if(e.target===logo)symbol.src=base+(e.isIntersecting?'symbol-motion.svg':'symbol.svg')}),{threshold:.15});a.querySelectorAll('.rv-motion').forEach(n=>obs.observe(n));let timer=setInterval(()=>{if(!a.isConnected){clearInterval(timer);obs.disconnect();return}if(!manual&&!document.hidden&&roast.classList.contains('is-active'))pick((chosen+1)%3)},3300)}
};
})();
