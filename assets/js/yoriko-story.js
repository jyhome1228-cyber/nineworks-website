(()=>{'use strict';
const base='/assets/images/yoriko/',old='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/';
const d="M2170.06,461.91c-4.51,0-8.84.75-12.88,2.12l29.07-32.13c6.65-8.01-5.18-17.49-11.55-9.31,0,0-20.46,28.6-34.72,48.55-6.95-5.77-15.88-9.24-25.62-9.24-10.82,0-20.64,4.29-27.86,11.25-7.22-6.96-17.04-11.25-27.86-11.25-22.17,0-40.15,17.98-40.15,40.15s17.98,40.15,40.15,40.15c9.24,0,17.74-3.13,24.53-8.37v46.5h-10.33v5.7h16.19v-52.83c6.91,5.63,15.73,9.01,25.33,9.01,8.18,0,15.79-2.45,22.14-6.66v50.48h16.19v-5.7h-10.33v-49.25c7.21,6.88,16.96,11.12,27.72,11.12,22.17,0,40.15-17.98,40.15-40.15s-17.98-40.15-40.15-40.15ZM2101.36,493.55c-2.96,0-5.37-2.4-5.37-5.37s2.4-5.37,5.37-5.37,5.37,2.4,5.37,5.37-2.4,5.37-5.37,5.37ZM2127.32,493.55c-2.96,0-5.37-2.4-5.37-5.37s2.4-5.37,5.37-5.37,5.37,2.4,5.37,5.37-2.4,5.37-5.37,5.37Z";
const el=(tag,cls='',value='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=value;return n};
const pic=(src,alt)=>{const n=el('img');n.src=src;n.alt=alt;n.loading='lazy';n.decoding='async';return n};
const mark=(blink=false)=>{const wrap=el('div','yo-mark');wrap.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="2015 408 201 180" aria-hidden="true"><path fill="currentColor" d="'+d+'"/>'+(blink?'<g class="yo-lids" fill="currentColor"><circle cx="2101.36" cy="488.18" r="5.65"/><circle cx="2127.32" cy="488.18" r="5.65"/></g>':'')+'</svg>';return wrap};
const logoVector="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 488 139\" aria-hidden=\"true\"><path style=\"--i:0\" fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M4.5,1.0 20.0,0.6 23.0,1.4 33.0,1.6 35.0,2.8 36.4,8.0 38.6,43.0 39.8,51.0 42.0,52.4 44.4,51.0 45.4,45.0 46.6,24.0 49.0,2.8 56.0,0.6 67.0,0.5 81.0,1.6 83.1,3.0 81.2,11.0 59.6,71.0 59.5,133.0 57.0,138.2 29.0,138.5 25.8,137.0 25.4,74.0 0.8,5.0 1.0,2.8Z\"/><path style=\"--i:1\" fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M115.5,2.0 136.0,1.6 144.0,3.8 150.3,7.0 154.0,10.0 161.2,19.0 164.2,26.0 167.4,39.0 168.5,48.0 168.5,92.0 166.4,106.0 164.2,114.0 158.2,125.0 152.0,131.5 143.0,136.2 134.0,138.4 120.0,138.5 114.0,137.4 107.0,135.2 99.0,130.5 94.0,125.3 88.8,116.0 84.6,98.0 83.5,84.0 83.5,55.0 84.6,41.0 86.8,30.0 91.8,18.0 99.5,9.0 106.0,4.8ZM124.0,35.8 121.0,38.0 118.6,46.0 117.5,55.0 117.5,86.0 118.6,94.0 120.8,101.0 123.7,104.0 126.0,104.5 128.3,104.0 131.2,101.0 134.4,91.0 134.5,50.0 131.0,37.7 128.0,35.6Z\"/><path style=\"--i:2\" fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M182.5,1.0 195.0,0.5 200.0,1.5 231.0,1.8 240.0,4.8 248.0,9.8 256.2,20.0 262.4,38.0 263.5,45.0 263.4,61.0 260.2,76.0 258.2,81.0 250.8,92.0 249.9,95.0 262.2,134.0 262.2,137.0 261.0,138.2 229.8,138.0 227.8,135.0 219.2,108.0 216.0,103.9 214.0,104.6 212.6,107.0 212.5,135.0 211.2,138.0 182.0,138.5 178.8,137.0 178.5,5.0 179.8,2.0ZM215.0,34.8 212.6,38.0 212.6,68.0 214.0,69.4 225.0,69.2 228.2,66.0 229.4,62.0 229.2,41.0 225.0,35.8 221.0,34.6Z\"/><path style=\"--i:3\" fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M280.5,1.0 291.0,0.5 304.0,1.6 306.4,4.0 306.5,135.0 306.0,137.2 304.0,138.4 275.0,138.4 272.6,136.0 272.6,4.0 274.0,1.8Z\"/><path style=\"--i:4\" fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M325.5,1.0 344.0,0.6 351.0,1.8 352.2,3.0 352.6,50.0 355.0,52.4 357.0,51.2 358.2,48.0 369.0,2.8 371.0,1.6 378.0,0.6 387.0,0.5 400.0,1.6 402.2,3.0 402.2,6.0 382.5,70.0 402.2,133.0 402.4,136.0 401.0,138.2 372.0,138.5 369.0,137.2 358.2,91.0 357.0,88.0 355.0,87.2 353.0,88.0 352.5,90.0 352.0,137.2 349.0,138.5 323.0,138.5 321.0,138.2 318.8,136.0 318.5,5.0 320.0,1.8Z\"/><path style=\"--i:5\" fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M433.5,2.0 455.0,1.6 463.0,3.8 472.0,8.8 476.0,12.7 482.2,23.0 486.4,39.0 487.5,48.0 487.5,92.0 486.4,101.0 483.2,114.0 478.2,124.0 471.0,131.5 465.0,135.2 453.0,138.4 439.0,138.5 433.0,137.4 426.0,135.2 418.0,130.5 413.0,125.3 408.8,118.0 403.6,98.0 402.5,87.0 402.5,54.0 403.6,42.0 406.8,27.0 410.8,18.0 419.0,8.5 425.0,4.8ZM443.0,35.8 439.8,39.0 436.6,54.0 436.5,85.0 437.6,93.0 439.7,100.0 442.0,103.2 446.0,104.4 450.2,101.0 453.4,90.0 453.5,50.0 452.2,43.0 450.0,37.7 447.0,35.5Z\"/></svg>";
const words=(value,cls='yo-word')=>{const n=el('div',cls);n.setAttribute('aria-label',value);if(value==='YORIKO'&&cls==='yo-word'){n.innerHTML=logoVector;return n}[...value].forEach((c,i)=>{const s=el('span','',c===' '?'\u00a0':c);s.style.setProperty('--i',i);s.setAttribute('aria-hidden','true');n.append(s)});return n};
window.nwYorikoCase=(a,copy,hero,existing=[])=>{
a.classList.add('bc-yoriko');const css=el('style');css.textContent=`
#main .bc-yoriko>:is(.nw-work-hero,.bc-copy,.yo-panel,.yo-gallery){width:100%;max-width:none;min-width:0;margin-inline:0;box-sizing:border-box}
.bc-yoriko{--yo-blue:#3184c6;--yo-cream:#fffcf1;--yo-red:#e7353d}
.bc-yoriko .yo-panel,.bc-yoriko .yo-gallery{margin:0 0 var(--space,48px);overflow:hidden;min-width:0}
#main .bc-yoriko>.nw-work-hero,.bc-yoriko .yo-hero{display:grid;place-items:center;aspect-ratio:16/9;background:var(--yo-blue);color:var(--yo-cream);overflow:hidden;padding:0;position:relative}
.bc-yoriko .yo-lockup{width:100%;display:grid;justify-items:center;align-content:center;gap:clamp(10px,1.2vw,20px)}
.bc-yoriko .yo-lockup .yo-mark{width:clamp(80px,12%,170px);aspect-ratio:201/180}
.bc-yoriko .yo-mark svg{display:block;width:100%;height:100%;overflow:visible}
.bc-yoriko .yo-word{display:block;width:clamp(112px,27%,300px);max-width:100%;color:inherit;line-height:1}
.bc-yoriko .yo-word svg{display:block;width:100%;height:auto;overflow:visible}
.bc-yoriko .yo-word path{transform-box:fill-box;transform-origin:center}
.bc-yoriko .yo-word span,.bc-yoriko .yo-slogan span{display:inline-block}
.bc-yoriko .yo-running .yo-word path,.bc-yoriko .yo-running .yo-slogan span{animation:yoLetters 7s cubic-bezier(.2,.8,.2,1) infinite;animation-delay:calc(var(--i)*.065s)}
@keyframes yoLetters{0%,5%{opacity:0;transform:translateY(18px)}18%,84%{opacity:1;transform:none}97%,100%{opacity:0;transform:translateY(-9px)}}
.bc-yoriko .yo-running .yo-lids{animation:yoBlink 4.8s linear infinite}
.bc-yoriko .yo-lids{opacity:0}
@keyframes yoBlink{0%,43%,47%,73%,77%,100%{opacity:0}44%,46%,74%,76%{opacity:1}}
.bc-yoriko .yo-running .yo-bounce{animation:yoHop 3.8s ease-in-out infinite;transform-origin:center bottom}
@keyframes yoHop{0%,12%,100%{transform:translateY(0)}21%{transform:translateY(-9%) rotate(-4deg)}30%{transform:translateY(0) rotate(2deg)}38%{transform:translateY(-3%)}48%{transform:none}}
.bc-yoriko .yo-character{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:6%;aspect-ratio:16/8;padding:6%;background:var(--yo-blue);color:var(--yo-cream)}
.bc-yoriko .yo-character img{display:block;width:100%;max-height:100%;object-fit:contain}
.bc-yoriko .yo-character h3{margin:0;font:600 clamp(26px,4.7vw,65px)/1.02 Pretendard,sans-serif;letter-spacing:-.05em}
.bc-yoriko .yo-character p{margin:16px 0 0;font-size:clamp(13px,1.4vw,17px)}
.bc-yoriko .yo-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.bc-yoriko .yo-pair>div{display:grid;place-items:center;aspect-ratio:4/3;overflow:hidden}
.bc-yoriko .yo-pair .yo-mark{width:32%;max-width:180px}
.bc-yoriko .yo-pair>div:nth-child(1){background:var(--yo-cream);color:var(--yo-red)}
.bc-yoriko .yo-pair>div:nth-child(2){background:var(--yo-blue);color:var(--yo-cream)}
.bc-yoriko .yo-pattern{display:grid;gap:14px;align-content:center;aspect-ratio:16/6;background:var(--yo-cream);color:var(--yo-red);overflow:hidden}
.bc-yoriko .yo-track{display:flex;width:max-content;gap:clamp(35px,5vw,85px);align-items:center}
.bc-yoriko .yo-track .yo-mark{width:clamp(55px,8vw,118px);flex:none}
.bc-yoriko .yo-running .yo-track{animation:yoRoll 16s linear infinite}
.bc-yoriko .yo-running .yo-track:nth-child(2){animation-direction:reverse}
@keyframes yoRoll{to{transform:translateX(-50%)}}
.bc-yoriko .yo-color-stage{aspect-ratio:16/7;display:grid;place-items:center;transition:background .45s,color .45s}
.bc-yoriko .yo-color-stage .yo-mark{width:clamp(70px,16%,155px)}
.bc-yoriko .yo-swatches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-top:4px}
.bc-yoriko .yo-swatches button{position:relative;display:grid;gap:12px;min-height:72px;padding:12px;text-align:left;border:0;border-radius:0;cursor:pointer;font:500 13px/1.35 Pretendard,sans-serif}
.bc-yoriko .yo-swatches button[aria-pressed=true]::after{content:'';position:absolute;right:10px;top:10px;width:6px;height:6px;border-radius:50%;background:currentColor}
.bc-yoriko .yo-swatches button:focus-visible{outline:2px dotted currentColor;outline-offset:-4px}
.bc-yoriko .yo-type{background:var(--yo-cream);color:var(--yo-blue);padding:7%;min-height:clamp(220px,27vw,430px);display:grid;align-content:center;gap:24px}
.bc-yoriko .yo-type .yo-word{width:clamp(140px,24%,335px);justify-self:start}
.bc-yoriko .yo-slogan{font:500 clamp(19px,3.4vw,44px)/1.2 Pretendard,sans-serif;letter-spacing:-.045em}
.bc-yoriko .yo-type img{width:clamp(86px,18%,160px);justify-self:end}
#main .bc-yoriko .yo-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch;width:100%;max-width:100%;min-width:0;margin-inline:0;padding:0;box-sizing:border-box}
#main .bc-yoriko .yo-gallery>figure{margin:0;padding:0;min-width:0;width:100%;overflow:hidden;aspect-ratio:4/3;position:relative}
#main .bc-yoriko .yo-gallery.yo-wide-pair>figure{aspect-ratio:3/2}
#main .bc-yoriko .yo-gallery>figure>img{display:block;width:100%;max-width:100%;height:100%;object-fit:cover;object-position:center}
#main .bc-yoriko .yo-gallery>figure:only-child{grid-column:1/-1;aspect-ratio:auto}
#main .bc-yoriko .yo-gallery>figure:only-child>img{height:auto;object-fit:contain}
.bc-yoriko .yo-gallery.yo-seen figure{animation:yoPhoto .75s cubic-bezier(.2,.8,.2,1) both}
.bc-yoriko .yo-gallery.yo-seen figure:nth-child(2){animation-delay:.13s}
@keyframes yoPhoto{from{opacity:.25;transform:translateY(12px)}to{opacity:1;transform:none}}
@media(max-width:760px){#main .bc-yoriko>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}#main .bc-yoriko .yo-gallery,.bc-yoriko .yo-pair{grid-template-columns:minmax(0,1fr);gap:8px}#main .bc-yoriko .yo-gallery>figure,#main .bc-yoriko .yo-gallery.yo-wide-pair>figure{aspect-ratio:auto}#main .bc-yoriko .yo-gallery>figure>img{height:auto;object-fit:contain}.bc-yoriko .yo-character{aspect-ratio:4/3;gap:4%}.bc-yoriko .yo-pattern{aspect-ratio:16/8}.bc-yoriko .yo-swatches button{padding:9px 6px;font-size:11px;min-height:60px}.bc-yoriko .yo-type{min-height:200px}}
@media(prefers-reduced-motion:reduce){.bc-yoriko *{animation:none!important;transition:none!important}}
`;a.prepend(css);
const panel=(cls)=>{const n=el('div','yo-panel '+cls);a.append(n);return n};
const lockup=()=>{const n=el('div','yo-lockup');const m=mark(true);m.classList.add('yo-bounce');n.append(m,words('YORIKO'));return n};
if(hero){hero.classList.add('yo-hero','yo-motion');hero.replaceChildren(lockup())}else panel('yo-hero yo-motion').append(lockup());
const used=new Set();
const gallery=(ids,paired=false)=>{const n=el('div','yo-gallery'+(paired?' yo-wide-pair':''));for(const id of ids){const src=id.startsWith('http')||id.startsWith('/')?id:old+id;if(used.has(src))continue;used.add(src);const f=el('figure');f.append(pic(src,'YORIKO 브랜드 응용 이미지'));n.append(f)}if(n.children.length)a.append(n)};
copy('Overview','작은 한 스푼의 즐거움','그릭 요거트 브랜드의 아이덴티티와 패키지 디자인 프로젝트입니다.\n요거트의 부드러운 질감에서 출발해 세 개의 둥근 형태와 스푼을 결합한 캐릭터를 만들었습니다.\n블루와 크림화이트, 레드 포인트로 명확하고 유쾌한 브랜드 인상을 구성했습니다.');
gallery(['3ad11424e6677.png']);gallery(['716888b0fc55c.png']);
copy('Character Identity','요거트가 말을 걸어오는 순간','요거트의 둥글고 부드러운 실루엣을 캐릭터로 활용했습니다.\n스푼과 두 눈, 짧은 다리의 간결한 조합은 작은 크기에서도 표정을 유지하며 패키지와 그래픽의 중심이 됩니다.');
const character=panel('yo-character yo-motion');const c=pic(base+'character.png','원본 요거트 캐릭터');c.classList.add('yo-bounce');const charText=el('div');charText.append(el('h3','','i am yogurt'),el('p','','A Spoonful of Joy.'));character.append(c,charText);
const pair=panel('yo-pair yo-motion');for(let i=0;i<2;i++){const tile=el('div');const m=mark(true);m.classList.add('yo-bounce');tile.append(m);pair.append(tile)}
gallery(['d334d79cf0b48.png','916a01920804f.png']);gallery(['1624b7b47711b.png','30d6113e16989.jpeg']);
copy('Graphic System','캐릭터에서 확장된 반복의 리듬','캐릭터를 단색 심볼로 전환하고 반복 배치하여 포장지와 공간 그래픽에 적용할 수 있는 패턴으로 확장했습니다.\n스티커의 레드 포인트는 밝은 블루와 크림의 조합에 활기를 더합니다.');
const pat=panel('yo-pattern yo-motion');for(let row=0;row<2;row++){const track=el('div','yo-track');track.setAttribute('aria-hidden','true');for(let j=0;j<18;j++)track.append(mark());pat.append(track)}
copy('Color System','블루와 크림, 레드의 대비','선명한 블루를 중심에 두고 크림화이트로 요거트의 부드러운 질감을 나타냈습니다.\n레드는 배경으로 사용하지 않고 캐릭터, 스티커 등 작은 요소에 포인트 컬러로 적용합니다.');
const colors=panel('yo-colors yo-motion'),stage=el('div','yo-color-stage'),sw=el('div','yo-swatches');stage.append(mark(true));colors.append(stage,sw);
const palette=[['Yoriko Blue','#3184C6','#FFFCF1'],['Cream White','#FFFCF1','#3184C6'],['Yogurt Red · Accent','#FFFCF1','#E7353D','#E7353D']];
palette.forEach(([name,bg,fg,accent],i)=>{const b=el('button');b.type='button';b.style.background=bg;b.style.color=fg;if(accent)b.style.borderBottom='4px solid '+accent;b.append(el('span','',name),el('strong','',accent||bg));b.setAttribute('aria-pressed','false');b.onclick=()=>{stage.style.background=bg;stage.style.color=fg;[...sw.children].forEach(n=>n.setAttribute('aria-pressed',String(n===b)))};sw.append(b);if(!i)b.click()});
gallery(['54b927b6667ef.png','2f9f306291c5f.png'],true);
copy('Typography','짧고 경쾌한 브랜드의 목소리','굵고 응축된 대문자 레터링과 짧은 문장으로 친근한 인상을 만들었습니다.\n웹에서는 제공된 문구를 순차적으로 등장시키고 원본 스티커 그래픽과 연결했습니다.');
const type=panel('yo-type yo-motion');type.append(words('YORIKO'),words('A Spoonful of Joy.','yo-slogan'),pic(base+'badge.svg','YOGURT!! 원본 스티커'));
copy('Brand Applications','제품에서 공간으로 이어지는 경험','브랜드의 캐릭터와 컬러, 타이포그래피를 제품 용기와 쇼핑백, 매장 그래픽에 반복 적용했습니다.\n서로 다른 매체에서도 같은 인상을 받을 수 있도록 시각적 기준을 유지했습니다.');
gallery(['0f8a333ac32d4.png','e0ae86f02196d.png'],true);gallery(['ac357f4bd01d1.png']);gallery(['0fef4a85291b0.jpeg','c7aa4fc834501.jpeg']);gallery(['d855396a37ce8.png','65f3c08cf1001.jpeg']);gallery(['f3d1c436951e7.jpeg','8c40f99d1fb1a.png']);
const additional=existing.filter(src=>src&&!used.has(src)&&!src.includes('/assets/images/yoriko/'));if(additional.length)gallery(additional);
if('IntersectionObserver' in window){const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{target.classList.toggle('yo-running',isIntersecting);if(isIntersecting&&target.classList.contains('yo-gallery')){target.classList.add('yo-seen');observer.unobserve(target)}}),{threshold:.18});a.querySelectorAll('.yo-motion,.yo-gallery').forEach(n=>observer.observe(n))}else a.querySelectorAll('.yo-motion').forEach(n=>n.classList.add('yo-running'));
};
})();