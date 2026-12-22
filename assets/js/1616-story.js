(()=>{'use strict';
const base='/assets/images/1616/',old='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/';
const el=(tag,cls='',value='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=value;return n};
const pic=(src,alt,eager=false)=>{const n=el('img');n.src=src;n.alt=alt;n.loading=eager?'eager':'lazy';n.decoding='async';return n};
window.nw1616Case=(a,copy,hero)=>{
a.classList.add('bc-1616');
const css=el('style');css.textContent=`
#main .bc-1616>:is(.nw-work-hero,.bc-copy,.s16-panel,.s16-gallery){width:100%;max-width:none;min-width:0;margin-inline:0;box-sizing:border-box}
#main .bc-1616>.nw-work-hero{display:grid;place-items:center;aspect-ratio:16/9;padding:0;overflow:hidden;background:#F5EED1}
#main .bc-1616>.nw-work-hero img{display:block;width:100%;height:100%;object-fit:contain}
.bc-1616 .bc-copy{word-break:keep-all;overflow-wrap:anywhere}
.bc-1616 .s16-panel,.bc-1616 .s16-gallery{margin:0 0 var(--space,48px);min-width:0;overflow:hidden}
.bc-1616 .s16-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
.bc-1616 .s16-gallery figure{margin:0;min-width:0;overflow:hidden}
.bc-1616 .s16-gallery figure:only-child{grid-column:1/-1}
.bc-1616 .s16-gallery img{display:block;width:100%;height:auto;object-fit:contain}
.bc-1616 .s16-gallery:has(figure:nth-child(2)) figure{aspect-ratio:4/3;background:#f5f3ef;display:grid;place-items:center}
.bc-1616 .s16-gallery:has(figure:nth-child(2)) img{width:100%;height:100%;object-fit:contain}
.bc-1616 .s16-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.bc-1616 .s16-pair>div{display:grid;place-items:center;aspect-ratio:4/3;overflow:hidden}
.bc-1616 .s16-pair>div:first-child{background:#F5EED1}
.bc-1616 .s16-pair>div:last-child{background:#5D161C}
.bc-1616 .s16-pair img{width:31%;height:auto;display:block}
.bc-1616 .s16-pair.is-active img{animation:s16Reveal 5s cubic-bezier(.2,.7,.25,1) infinite}
.bc-1616 .s16-pair.is-active>div:last-child img{animation-delay:.25s}
@keyframes s16Reveal{0%,7%{opacity:0;transform:translateY(12px) scale(.96);clip-path:inset(100% 0 0)}26%,88%{opacity:1;transform:none;clip-path:inset(0)}100%{opacity:0;transform:translateY(-5px);clip-path:inset(0)}}
.bc-1616 .s16-character{background:#F5EED1;aspect-ratio:16/8;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:7%;gap:4%;color:#5D161C}
.bc-1616 .s16-character img{width:59%;max-height:95%;object-fit:contain;justify-self:center;display:block}
.bc-1616 .s16-character h3{font:400 clamp(26px,4.2vw,65px)/1.05 Georgia,serif;letter-spacing:-.045em;margin:0}
.bc-1616 .s16-character p{font:400 clamp(12px,1.3vw,16px)/1.5 Pretendard,sans-serif;margin:15px 0 0}
.bc-1616 .s16-character.is-active img{animation:s16Serve 4s ease-in-out infinite}
@keyframes s16Serve{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-5%) rotate(1deg)}}
.bc-1616 .s16-colors>div:first-child{aspect-ratio:16/7;display:grid;place-items:center;transition:background .4s}
.bc-1616 .s16-colors>div:first-child img{display:block;height:58%;max-width:32%;object-fit:contain}
.bc-1616 .s16-swatches{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-top:4px}
.bc-1616 .s16-swatches button{border:0;border-radius:0;text-align:left;padding:14px 9px;min-height:74px;font:500 13px/1.4 Pretendard,sans-serif;display:grid;align-content:space-between;cursor:pointer}
.bc-1616 .s16-swatches button[aria-pressed=true]{outline:2px solid currentColor;outline-offset:-5px}
.bc-1616 .s16-type{display:grid;align-content:center;gap:24px;padding:7%;color:#5D161C;background:#F5EED1;min-height:clamp(220px,28vw,430px)}
.bc-1616 .s16-type img{display:block;width:48%;height:auto}
.bc-1616 .s16-type h3{font:400 clamp(23px,4.6vw,67px)/1 Georgia,serif;margin:0;letter-spacing:-.035em}
.bc-1616 .s16-type p{margin:0;font:400 clamp(12px,1.4vw,16px)/1.4 Pretendard,sans-serif}
.bc-1616 .s16-type.is-active img{animation:s16Type 5s ease-in-out infinite}
@keyframes s16Type{0%,8%{clip-path:inset(0 100% 0 0)}40%,90%{clip-path:inset(0)}100%{clip-path:inset(0 0 0 100%)}}
.bc-1616 .s16-banner{display:grid;align-content:center;gap:16px;min-height:clamp(125px,17vw,230px);background:#5D161C;color:#F5EED1;overflow:hidden}
.bc-1616 .s16-track{display:flex;align-items:center;width:max-content;gap:28px;white-space:nowrap;font:400 clamp(30px,5vw,74px)/1 Georgia,serif}
.bc-1616 .s16-banner.is-active .s16-track{animation:s16Roll 20s linear infinite}
@keyframes s16Roll{to{transform:translateX(-50%)}}
@media(max-width:959px){#main .bc-1616>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}}
@media(max-width:760px){.bc-1616 .s16-gallery,.bc-1616 .s16-pair{grid-template-columns:minmax(0,1fr);gap:8px}.bc-1616 .s16-gallery:has(figure:nth-child(2)) figure{aspect-ratio:auto}.bc-1616 .s16-gallery:has(figure:nth-child(2)) img{height:auto}.bc-1616 .s16-character{aspect-ratio:4/3;padding:6%}.bc-1616 .s16-character img{width:78%}.bc-1616 .s16-colors>div:first-child{aspect-ratio:4/3}.bc-1616 .s16-swatches button{font-size:11px;padding:10px 6px}.bc-1616 .s16-type img{width:65%}}
@media(prefers-reduced-motion:reduce){.bc-1616 *{animation:none!important;transition:none!important}}
`;a.append(css);
const panel=cls=>{const n=el('div','s16-panel '+cls);a.append(n);return n};
const gallery=(...ids)=>{const g=el('div','s16-gallery');ids.forEach(id=>{const f=el('figure');f.append(pic(old+id,'1616 Brunch & Coffee 브랜드 응용 이미지'));g.append(f)});a.append(g)};
if(hero)hero.replaceChildren(pic(base+'card.svg','1616 Brunch & Coffee 로고',true));
copy('Overview','주소에서 시작된 브런치 카페','울산의 공간이 위치한 주소에서 이름을 가져온 브런치 카페의 브랜드 아이덴티티입니다.\n숫자 1616을 기억하기 쉬운 시각적 기호로 삼고 미국식 레트로 다이너의 클래식한 분위기를 더했습니다.\n메뉴를 즐기는 순간부터 테이크아웃 포장을 받아 드는 순간까지 같은 인상을 느낄 수 있도록 설계했습니다.');
gallery('8f2a2a999d18d.png');
copy('Brand Identity','숫자와 일러스트로 기억하는 이름','1616이라는 숫자는 위치를 알려주는 정보이면서 브랜드를 기억하게 하는 이름입니다.\n곡선을 따라 배치한 BRUNCH & COFFEE와 클래식한 숫자 레터링, 음식을 내어주는 인물 캐릭터를 한 엠블럼으로 구성했습니다.\n작은 인쇄물과 넓은 공간 그래픽에서도 선명한 인상을 유지하도록 크림 바탕과 버건디 바탕의 두 가지 조합을 만들었습니다.');
const pair=panel('s16-pair s16-motion');['logo.svg','reverse.svg'].forEach((n,i)=>{const d=el('div');d.append(pic(base+n,i?'버건디 바탕의 흰색 엠블럼':'크림 바탕의 버건디 엠블럼'));pair.append(d)});
gallery('7f618bff6b107.png','cc64f288ae29d.png');
copy('Character Identity','한 접시를 내어주는 환대의 표정','손님에게 음식을 건네는 인물을 브랜드의 대표 일러스트로 사용했습니다.\n선으로 그린 인물은 과장되지 않은 유쾌함과 사람의 온기를 전달합니다.\n캐릭터를 엠블럼에서 분리해도 고유한 표정이 남도록 컵과 포장지, 코스터 및 공간 그래픽에 활용했습니다.');
const ch=panel('s16-character s16-motion'),ct=el('div');ch.append(pic(base+'character.svg','원본 1616 서빙 캐릭터'));ct.append(el('h3','','Good food.\nGood company.'),el('p','','Brunch & Coffee, 1616'));ch.append(ct);
gallery('3f053693b066e.png');
copy('Color System','크림과 버건디의 클래식한 대비','부드러운 크림은 식사 공간의 따뜻함을, 짙은 버건디는 로고와 인쇄물의 선명한 존재감을 나타냅니다.\n짙은 바탕 위에는 흰색 로고를 사용해 동일한 형태를 유지합니다.\n아래 배색을 선택하면 원본 엠블럼의 적용 방식을 비교할 수 있습니다.');
const co=panel('s16-colors'),stage=el('div'),sw=el('div','s16-swatches'),im=pic(base+'logo.svg','1616 컬러 조합');stage.append(im);co.append(stage,sw);
[['Cream','#F5EED1','#5D161C','logo.svg'],['Burgundy','#5D161C','#FFFFFF','reverse.svg'],['White','#FFFFFF','#5D161C','logo.svg']].forEach(([name,bg,fg,src],i)=>{const b=el('button');b.type='button';b.style.background=bg;b.style.color=fg;b.append(el('span','',name),el('strong','',bg));const set=()=>{stage.style.backgroundColor=bg;im.src=base+src;sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};sw.append(b);b.onclick=set;if(i===0)set()});
gallery('39ac846fa39e4.png');
copy('Typography','숫자의 반복으로 만들어지는 리듬','로고의 1616은 세리프와 굵은 획의 대비가 살아 있는 형태로 제작했습니다.\n같은 숫자가 반복되는 구조를 강조해 짧고 분명한 인상을 만듭니다.\n아래 원본 숫자 레터링과 클래식한 세리프 서체를 활용한 웹 응용은 로고와 일반 문구의 위계를 보여줍니다.');
const ty=panel('s16-type s16-motion');ty.append(pic(base+'numbers.svg','1616 원본 숫자 레터링'),el('h3','','Brunch & Coffee'),el('p','','Typography · Web application'));
gallery('674087699fe35.png','5e8a57d2d672c.png');
const banner=panel('s16-banner s16-motion'),track=el('div','s16-track');track.setAttribute('aria-hidden','true');for(let i=0;i<8;i++)track.append(el('span','','1616 · BRUNCH & COFFEE ·'));banner.append(track);
copy('Applications','테이블에서 포장까지 이어지는 경험','포장지, 컵, 코스터와 쇼핑백에 같은 엠블럼과 컬러를 적용해 서로 다른 제품도 하나의 시각 체계로 읽히도록 정리했습니다.\n유리창 그래픽과 사인, 내부 인쇄물은 매장에 들어서는 순간부터 식사를 마치고 나가는 순간까지 일관된 분위기를 전달합니다.\n클래식한 색과 캐릭터는 일상의 한 끼를 기억하게 하는 작은 디테일로 남습니다.');
gallery('69cb12433db8c.png','c7d60f1794440.png');
gallery('525a4830d1810.png','54931b77b2ef7.png');
gallery('441527da0cb75.jpeg','f40acc87f33dc.jpeg');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){const obs=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-active',e.isIntersecting)),{threshold:.25});a.querySelectorAll('.s16-motion').forEach(n=>obs.observe(n))}
};})();