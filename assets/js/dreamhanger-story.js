(()=>{'use strict';
const base='/assets/images/dreamhanger/', palette=[['Main Beige','#A57757',true],['Light Beige','#F1E6DD',false],['Beige','#E0CDB0',false],['Black','#2E2E2E',true],['Moody Orange','#CA681A',true],['Moody Red','#97291C',true]];
const node=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
function image(file,alt){let i=node('img');i.src=base+file+'.svg';i.alt=alt;i.loading='lazy';i.decoding='async';return i}
window.nwDreamHangerCase=(a,copy,hero)=>{
a.classList.add('bc-dreamhanger');
const style=node('style');style.textContent=`
#main .bc-dreamhanger>:is(.nw-work-hero,.bc-copy,.dh-panel,.dh-gallery){width:100%;max-width:none;min-width:0;margin-inline:0;box-sizing:border-box}
#main .bc-dreamhanger>.nw-work-hero{aspect-ratio:16/9;background:#A57757;padding:0;display:grid;place-items:center;overflow:hidden}
#main .bc-dreamhanger>.nw-work-hero img{width:100%;height:auto;display:block;object-fit:contain;animation:dhHero 1.2s cubic-bezier(.2,.8,.2,1) both}
@keyframes dhHero{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.bc-dreamhanger .dh-panel,.bc-dreamhanger .dh-gallery{margin-bottom:var(--space,48px);position:relative;overflow:hidden}
.bc-dreamhanger .dh-gallery{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
#main .bc-dreamhanger .dh-applications{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
#main .bc-dreamhanger .dh-applications figure{aspect-ratio:900/611;display:grid;align-items:start}
#main .bc-dreamhanger .dh-applications img{height:100%;object-fit:contain;object-position:top center;animation:none!important}
@media(max-width:760px){#main .bc-dreamhanger .dh-applications{grid-template-columns:minmax(0,1fr);gap:10px}#main .bc-dreamhanger .dh-applications figure{aspect-ratio:auto}#main .bc-dreamhanger .dh-applications img{height:auto}}
.bc-dreamhanger .dh-gallery figure{margin:0;min-width:0;overflow:hidden}
.bc-dreamhanger .dh-gallery img,.bc-dreamhanger .dh-type img{display:block;width:100%;height:auto;object-fit:contain}
.bc-dreamhanger .dh-stage{aspect-ratio:16/9;display:grid;place-items:center;background:#A57757;color:#fff;position:relative;overflow:hidden}
.bc-dreamhanger .dh-stage img{width:36%;height:auto;grid-area:1/1;filter:brightness(0) invert(1);transition:opacity .55s,transform .7s cubic-bezier(.2,.8,.2,1)}
.bc-dreamhanger .dh-stage img:last-of-type{width:58%}
.bc-dreamhanger .dh-stage[data-mode=stacked] img:last-of-type,.bc-dreamhanger .dh-stage[data-mode=wide] img:first-of-type{opacity:0;transform:translateY(18px)}
.bc-dreamhanger .dh-stage[data-mode=stacked] img:first-of-type,.bc-dreamhanger .dh-stage[data-mode=wide] img:last-of-type{opacity:1;transform:none}
.bc-dreamhanger .dh-stage small{position:absolute;bottom:6%;left:6%;font-size:13px}
.bc-dreamhanger .dh-controls,.bc-dreamhanger .dh-colors{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:#fff}
.bc-dreamhanger button{font:500 13px/1.45 Pretendard,sans-serif;border:0;border-radius:0;padding:14px;min-width:0;cursor:pointer}
.bc-dreamhanger .dh-controls button{background:#F1E6DD;color:#2E2E2E}
.bc-dreamhanger .dh-controls button[aria-pressed=true]{background:#A57757;color:#fff}
.bc-dreamhanger button:focus-visible{outline:2px solid #2E2E2E;outline-offset:-4px}
.bc-dreamhanger .dh-colors{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.bc-dreamhanger .dh-colors button{min-height:94px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;text-align:left}
.bc-dreamhanger .dh-colors button[aria-pressed=true]{outline:2px solid currentColor;outline-offset:-5px}
.bc-dreamhanger .dh-preview{aspect-ratio:16/7;display:grid;place-items:center;transition:background .5s;margin-bottom:6px}
.bc-dreamhanger .dh-preview img{width:36%;height:auto}
.bc-dreamhanger .dh-preview[data-light=true] img{filter:brightness(0) invert(1)}
.bc-dreamhanger .dh-word{background:#A57757;color:#fff;min-height:clamp(230px,36vw,430px);display:flex;flex-direction:column;justify-content:center;padding:8%;font:400 clamp(30px,5vw,68px)/1.06 Georgia,serif;letter-spacing:-.045em}
.bc-dreamhanger .dh-word div{overflow:hidden}
.bc-dreamhanger .dh-word span{display:block}
.bc-dreamhanger .dh-word.is-active span{animation:dhWords 6s cubic-bezier(.2,.75,.2,1) infinite;animation-delay:calc(var(--i) * .16s)}
@keyframes dhWords{0%,100%{transform:translateY(105%);opacity:0}18%,80%{transform:none;opacity:1}}
.bc-dreamhanger .dh-pattern{aspect-ratio:16/8;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5%;align-content:center;background:#F1E6DD;padding:7%}
.bc-dreamhanger .dh-pattern img{width:100%;height:auto;filter:brightness(0) saturate(100%) invert(50%) sepia(22%) saturate(790%) hue-rotate(342deg)}
.bc-dreamhanger .dh-pattern.is-active img{animation:dhPattern 4.5s ease-in-out infinite;animation-delay:calc(var(--i)*.14s)}
@keyframes dhPattern{0%,100%{opacity:1;transform:none}45%{opacity:.25;transform:translateY(-10px) rotate(-4deg)}}
.bc-dreamhanger .dh-type{background:#fff;padding:5%;border:1px solid #e0cdb0}
.bc-dreamhanger .dh-gallery figure.is-seen img{animation:dhPhoto .9s cubic-bezier(.2,.75,.2,1) both}
@keyframes dhPhoto{from{opacity:.4;transform:scale(1.025)}to{opacity:1;transform:none}}
@media(max-width:959px){#main .bc-dreamhanger>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px!important}}
@media(max-width:760px){.bc-dreamhanger .dh-colors{grid-template-columns:repeat(2,minmax(0,1fr))}.bc-dreamhanger .dh-stage,.bc-dreamhanger .dh-preview{aspect-ratio:4/3}.bc-dreamhanger .dh-stage img,.bc-dreamhanger .dh-preview img{width:45%}.bc-dreamhanger .dh-stage img:last-of-type{width:70%}.bc-dreamhanger .dh-pattern{grid-template-columns:repeat(3,minmax(0,1fr));aspect-ratio:4/3}.bc-dreamhanger .dh-pattern img:nth-child(n+7){display:none}.bc-dreamhanger .dh-word{font-size:clamp(28px,8vw,52px)}}
.bc-dreamhanger .bc-copy{word-break:keep-all;overflow-wrap:anywhere}
.bc-dreamhanger .dh-signature{aspect-ratio:16/8;display:grid;place-items:center;background:#A57757;position:relative}
.bc-dreamhanger .dh-signature img{width:51%;height:auto;filter:brightness(0) invert(1);position:relative}
.bc-dreamhanger .dh-signature.is-active img{animation:dhSignature 5.5s cubic-bezier(.2,.8,.2,1) infinite}
@keyframes dhSignature{0%,5%{clip-path:inset(0 100% 0 0);opacity:.1;transform:translateY(9px)}40%,84%{clip-path:inset(0);opacity:1;transform:none}100%{opacity:.1;transform:translateY(-5px)}}
@media(max-width:760px){.bc-dreamhanger .dh-signature{aspect-ratio:4/3}.bc-dreamhanger .dh-signature img{width:68%}}
@media(prefers-reduced-motion:reduce){.bc-dreamhanger *{animation:none!important;transition:none!important}}
`;a.append(style);
const panel=(cl)=>{const p=node('div','dh-panel '+cl);a.append(p);return p};
const photos=(items)=>{let grid=node('div','dh-gallery');for(const [file,alt] of items){let f=node('figure');f.append(image(file,alt));grid.append(f)}a.append(grid)};
const words=(arr)=>{let p=panel('dh-word dh-motion');arr.forEach((s,i)=>{let d=node('div'),t=node('span','',s);t.style.setProperty('--i',i);d.append(t);p.append(d)})};
if(hero){hero.replaceChildren(image('card','DREAM HANGER 브라운 로고'));hero.querySelector('img').loading='eager'}
copy('Overview','일상에 머무는 따뜻한 인상','드림행거는 반려동물과 보호자가 함께하는 일상의 분위기를 담은 라이프스타일 브랜드입니다.\n가느다란 획과 부드러운 곡선으로 이름의 인상을 정리하고, 브라운과 베이지를 중심으로 차분한 시각 체계를 구성했습니다.\n제품을 감싸는 패키지부터 작은 태그와 쇼핑백까지 하나의 브랜드 경험으로 연결했습니다.');
photos([['package','드림행거 패키지 목업']]);
copy('Logotype','한 줄과 두 줄로 이어지는 이름','섬세하게 이어지는 글자와 첫 글자의 곡선은 드림행거의 시각적 특징입니다.\n가로형과 세로형 워드마크를 매체의 비율에 맞춰 사용하도록 구성했으며, 좁은 라벨에서도 로고 주변의 여백을 확보했습니다.');
const stage=panel('dh-motion'),view=node('div','dh-stage'),ctl=node('div','dh-controls');view.append(image('lockup','두 줄 로고'),image('horizontal','한 줄 로고'),node('small','','Logotype variation'));stage.append(view,ctl);
let ix=0,manual=false;const choose=i=>{ix=i;view.dataset.mode=i?'wide':'stacked';ctl.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)))};
['Stacked','Horizontal'].forEach((s,i)=>{let b=node('button','',s);b.type='button';b.addEventListener('click',()=>{manual=true;choose(i)});ctl.append(b)});choose(0);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let timer=setInterval(()=>{if(!stage.isConnected){clearInterval(timer);return}if(!manual&&!document.hidden&&stage.classList.contains('is-active'))choose(1-ix)},3000)}
let signature=panel('dh-signature dh-motion');signature.append(image('horizontal','드림행거 워드마크 리빌 모션'));
photos([['label','직조 라벨 응용']]);
words(['Dream.','A little closer.']);
copy('Color System','브라운을 중심으로 쌓아가는 온도','원본 가이드의 Main Beige를 대표 배경으로 사용해 브라운의 깊이와 부드러운 질감을 전달합니다.\n밝은 베이지와 블랙은 정보와 여백을 구성하고, 무디 오렌지와 레드는 분위기에 변화를 주는 보조 컬러로 활용했습니다.');
let color=panel('dh-color'),prev=node('div','dh-preview'),colors=node('div','dh-colors');prev.append(image('lockup','로고 배색 미리보기'));color.append(prev,colors);
palette.forEach(([name,hex,dark],i)=>{let b=node('button');b.type='button';b.style.background=hex;b.style.color=dark?'#fff':'#2E2E2E';b.append(node('span','',name),node('strong','',hex));let set=()=>{prev.style.background=hex;prev.dataset.light=String(dark);colors.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};b.addEventListener('click',set);colors.append(b);if(i===0)set()});
copy('Typography','서정적인 제목과 정돈된 정보','원본 가이드의 영문 Safira March, 한글 을유1945, Pretendard 조합을 활용했습니다.\n아래 실제 가이드의 아웃라인 서체 견본은 각 글자 형태와 굵기의 대비를 보여줍니다.');
let type=panel('dh-type');type.append(image('type','원본 서체 견본 — Safira March, 을유1945, Pretendard'));
let pattern=panel('dh-pattern dh-motion');for(let i=0;i<8;i++){let im=image(i%2?'horizontal':'lockup','');im.style.setProperty('--i',i);pattern.append(im)}
copy('Applications','손에 닿는 사물에서 느껴지는 브랜드','종이 태그와 쇼핑백, 직조 라벨에 같은 워드마크를 적용하되 소재와 크기에 따라 배색을 달리했습니다.\n포장물을 받는 순간부터 제품을 사용하는 일상까지 브랜드의 따뜻한 인상이 이어지도록 정리했습니다.');
let applications=node('div','dh-gallery dh-applications');
for(const [file,alt] of [['tag','일러스트 태그 목업'],['bag','브라운 쇼핑백 목업']]){let f=node('figure');f.append(image(file,alt));applications.append(f)}a.append(applications);
words(['Everyday','with warmth.']);
copy('Brand Archive','기존 프로젝트 이미지','기존 공개 포트폴리오에 사용했던 브랜드 시각물을 함께 기록했습니다.');
let archive=node('div','dh-gallery');for(const [i,file] of ['1a26917420b0f.png','7c1b04113b2c5.png','48c90bc03182d.png','c1113dee801c0.png','8cbe7ce1b2df6.png','2b0772b26e058.png'].entries()){let f=node('figure'),im=node('img');im.src='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/'+file;im.alt='드림행거 기존 작업 '+(i+1);im.loading='lazy';im.decoding='async';f.append(im);archive.append(f)}a.append(archive);
let stages=a.querySelectorAll('.dh-motion,.dh-gallery figure');if('IntersectionObserver'in window){let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.target.tagName==='FIGURE'){if(e.isIntersecting){e.target.classList.add('is-seen');io.unobserve(e.target)}}else e.target.classList.toggle('is-active',e.isIntersecting)}),{threshold:.12});stages.forEach(e=>io.observe(e))}else stages.forEach(e=>e.classList.add('is-active','is-seen'));
};
})();