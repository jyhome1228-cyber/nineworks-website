/* NINEWORKS: web-only presentation rules for the existing, verified vector plates.
   No brand-specific minimum-size or clear-space measurement is inferred. */
(()=>{
'use strict';
const cases=Object.freeze({"milk-please":{"src":"/assets/images/milk-please/logo-safe.svg?v=20261227.vectorqa1","bg":"#F8CC35","ratio":1.52394},"pausenality":{"src":"/assets/images/pausenality/logo-safe.svg?v=20261227.vectorqa1","bg":"#696B53","ratio":4.10356},"leanbody-lab":{"src":"/assets/images/leanbody-lab/logo-safe.svg?v=20261227.vectorqa1","bg":"#C7838E","ratio":1.35823},"make-pasta":{"src":"/assets/images/make-pasta/logo-safe.svg?v=20261227.vectorqa1","bg":"#FFFFFF","ratio":1.6658},"pizza-mama":{"src":"/assets/images/pizza-mama/logo-safe.svg?v=20261227.vectorqa1","bg":"#C22D37","ratio":2.35907},"yoriko":{"src":"/assets/images/yoriko/logo-safe.svg?v=20261227.vectorqa1","bg":"#3184C6","ratio":1.04561},"1616-brunch-coffee":{"src":"/assets/images/1616/logo-safe.svg?v=20261227.vectorqa1","bg":"#F5EED1","ratio":0.88616},"hi-protein":{"src":"/assets/images/hi-protein/logo-safe.svg?v=20261227.vectorqa1","bg":"#FFC0DA","ratio":0.96315},"roasting-visor":{"src":"/assets/images/roasting-visor/logo-safe.svg?v=20261227.vectorqa1","bg":"#FFFFFF","ratio":1.94921},"dreamhanger":{"src":"/assets/images/dreamhanger/logo-safe.svg?v=20261227.vectorqa1","bg":"#A57757","ratio":1.89565},"acliv":{"src":"/assets/images/acliv/logo-safe.svg?v=20261227.vectorqa1","bg":"#4E227C","ratio":2.78076},"dev-coffee":{"src":"/assets/images/dev-coffee/logo-safe.svg?v=20261227.vectorqa1","bg":"#232323","ratio":2.25414},"terracle":{"src":"/assets/images/terracle/logo-safe.svg?v=20261227.vectorqa1","bg":"#0D0D0D","ratio":2.75891},"mohb":{"src":"/assets/images/mohb/logo-safe.svg?v=20261227.vectorqa1","bg":"#E2A53A","ratio":2.19195},"aromachemi":{"src":"/assets/images/aromachemi/logo-safe.svg?v=20261227.vectorqa1","bg":"#4F3733","ratio":1.74753},"geongangmi":{"src":"/assets/images/geongangmi/logo-safe.svg?v=20261227.vectorqa1","bg":"#667F89","ratio":0.81168},"toylub":{"src":"/assets/images/toylub/logo-safe.svg?v=20261227.vectorqa1","bg":"#A6C6E5","ratio":2.89031},"jewood":{"src":"/assets/images/jewood/logo-safe.svg?v=20261227.vectorqa1","bg":"#534E4B","ratio":1.37775},"eat":{"src":"/assets/images/eat/logo-safe.svg?v=20261227.vectorqa1","bg":"#BD796B","ratio":1.76548},"hurbi":{"src":"/assets/images/hurbi/logo-safe.svg?v=20261227.vectorqa1","bg":"#5244F6","ratio":2.19681},"we-bring":{"src":"/assets/images/we-bring/logo-safe.svg?v=20261227.vectorqa1","bg":"#FEA924","ratio":2.55827},"chajang":{"src":"/assets/images/chajang/logo-safe.svg?v=20261227.vectorqa1","bg":"#8E42C8","ratio":2.55012},"seolgadang":{"src":"/assets/images/seolgadang/logo-safe.svg?v=20261227.vectorqa1","bg":"#4E6577","ratio":0.91412},"breeze-coffee":{"src":"/assets/images/breeze-coffee/logo-safe.svg?v=20261227.vectorqa1","bg":"#4A1122","ratio":1.56409},"botanical":{"src":"/assets/images/botanical/logo-safe.svg?v=20261227.vectorqa1","bg":"#66662D","ratio":2.9969},"greedy-scent":{"src":"/assets/images/greedy-scent/logo-safe.svg?v=20261227.vectorqa1","bg":"#000000","ratio":4.01213},"quest-school":{"src":"/assets/images/quest-school/logo-safe.svg?v=20261227.vectorqa1","bg":"#FFFFFF","ratio":2.33162},"mayer":{"src":"/assets/images/mayer/logo-safe.svg?v=20261227.vectorqa1","bg":"#904216","ratio":2.23558},"taepyung-branding":{"src":"/assets/images/taepyung/logo-safe.svg?v=20261227.vectorqa1","bg":"#22793A","ratio":2.19681},"privion":{"src":"/assets/images/privion/logo-safe.svg?v=20261227.vectorqa1","bg":"#6A6A6A","ratio":3.24771},"blondy":{"src":"/assets/images/blondy/logo-safe.svg?v=20261227.vectorqa1","bg":"#FDCF00","ratio":1.90245},"selit":{"src":"/assets/images/selit/logo-safe.svg?v=20261227.vectorqa1","bg":"#7A5BCE","ratio":2.15358},"fulim":{"src":"/assets/images/fulim/logo-safe.svg?v=20261227.vectorqa1","bg":"#A7A255","ratio":2.70544},"cfinder":{"src":"/assets/images/cfinder/logo-safe.svg?v=20261227.vectorqa1","bg":"#214FF2","ratio":2.88693},"pentagon":{"src":"/assets/images/pentagon/logo-safe.svg?v=20261227.vectorqa1","bg":"#FE8424","ratio":2.69367},"ouga":{"src":"/assets/images/ouga/logo-safe.svg?v=20261227.vectorqa1","bg":"#295520","ratio":1.20086},"somsomlike":{"src":"/assets/images/somsomlike/logo-safe.svg?v=20261227.vectorqa1","bg":"#6F9FE9","ratio":1.72589},"pajama-jam":{"src":"/assets/images/pajama-jam/logo-safe.svg?v=20261227.vectorqa1","bg":"#B063FF","ratio":3.0399},"wooje-stay":{"src":"/assets/images/wooje-stay/logo-safe.svg?v=20261227.vectorqa1","bg":"#47433F","ratio":2.95034},"aesost-branding":{"src":"/assets/images/aesost/logo-safe.svg?v=20261227.vectorqa1","bg":"#6F58FE","ratio":2.79676},"relim-branding":{"src":"/assets/images/relim/logo-safe.svg?v=20261227.vectorqa1","bg":"#343E2C","ratio":2.31304},"chapter":{"src":"/assets/images/chapter/logo-safe.svg?v=20261227.vectorqa1","bg":"#BC6E2E","ratio":3.64236},"1plan":{"src":"/assets/images/1plan/logo-safe.svg?v=20261227.vectorqa1","bg":"#3B4558","ratio":2.03093}});
const media=matchMedia('(prefers-reduced-motion: reduce)');
const el=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
const css=`
#main .bc[data-nw-vector-qa]{min-width:0;box-sizing:border-box}
#main .bc[data-nw-vector-qa]>.nw-vqa-board{width:100%;max-width:100%;min-width:0;margin:0 0 var(--space,48px);display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#main .bc[data-nw-vector-qa] .nw-vqa-card{min-width:0;aspect-ratio:16/9;position:relative;overflow:hidden;box-sizing:border-box;isolation:isolate}
#main .bc[data-nw-vector-qa] .nw-vqa-card>span{position:absolute;left:clamp(12px,1.4vw,20px);top:clamp(10px,1.25vw,18px);font-size:12px;font-weight:600;line-height:1.3;letter-spacing:-.03em;z-index:1}
#main .bc[data-nw-vector-qa] .nw-vqa-card img{position:absolute!important;inset:auto!important;left:50%!important;top:54%!important;width:min(64%,260px)!important;height:auto!important;max-width:100%!important;max-height:65%;object-fit:contain!important;display:block;margin:0!important;transform:translate(-50%,-50%);border-radius:0!important}
#main .bc[data-nw-vector-qa] .nw-vqa-card:nth-child(2) img{width:min(42%,180px)!important;max-height:48%}
#main .bc[data-nw-vector-qa] .nw-vqa-card:first-child img{animation:nwVqaBreathe 7s ease-in-out infinite paused}
#main .bc[data-nw-vector-qa] .nw-vqa-board.nw-vqa-visible .nw-vqa-card:first-child img{animation-play-state:running}
@keyframes nwVqaBreathe{0%,100%{transform:translate(-50%,-50%)}50%{transform:translate(-50%,-50%) scale(1.015)}}
#main .bc[data-nw-vector-qa] :is(.nw-vqa-offscreen,.nw-vqa-offscreen *),#main .bc[data-nw-vector-qa].nw-vqa-hidden *{animation-play-state:paused!important}
#main .bc[data-nw-vector-qa] img[data-nw-vector-safe]{max-width:100%!important;object-fit:contain!important;object-position:center}
@media(max-width:760px){
#main .bc[data-nw-vector-qa]>.bc-copy{grid-template-columns:minmax(0,1fr)!important;gap:12px;min-width:0}
#main .bc[data-nw-vector-qa]>.nw-vqa-board{grid-template-columns:minmax(0,1fr);gap:8px;margin-bottom:32px}
#main .bc[data-nw-vector-qa] .nw-vqa-card{aspect-ratio:16/9}
#main .bc[data-nw-vector-qa] .nw-vqa-card>span{font-size:12px}
#main .bc[data-nw-vector-qa] :is(.bc-gallery,.nw-work-media,.nw-vqa-board){min-width:0;max-width:100%}
#main .bc[data-nw-vector-qa] :is(.bc-gallery,.nw-work-media){grid-template-columns:minmax(0,1fr)!important}
#main .bc[data-nw-vector-qa] .bc-gallery figure{min-width:0;max-width:100%}
#main .bc[data-nw-vector-qa] .bc-gallery figure img{max-width:100%;height:auto;object-fit:contain}
}
@media(prefers-reduced-motion:reduce){#main .bc[data-nw-vector-qa] *,#main .bc[data-nw-vector-qa] *::before,#main .bc[data-nw-vector-qa] *::after{animation:none!important;transition:none!important}}
`;
let current=null;
function dark(hex){const n=hex.slice(1);const v=[0,2,4].map(i=>parseInt(n.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return (.2126*v[0]+.7152*v[1]+.0722*v[2])<.179}
function isGuide(article,id){
 // Preserve authored brand guidelines rather than append a competing guide.
 if(id==='selit'||id==='chapter')return true;
 return [...article.querySelectorAll('.bc-copy h2,.bc-copy h3')].some(x=>/logo (?:regulations|usage|guidelines)|clear space|minimum size|로고 사용 규정|최소 여백|최소 크기/i.test(x.textContent));
}
function mountUsage(article,id,title,config){
 if(isGuide(article,id)||article.querySelector('.nw-vqa-board'))return;
 const section=el('section','bc-copy nw-vqa-copy'),words=el('div','bc-text');
 words.append(el('h3','','원본 로고의 웹 적용 기준'),el('p','','원본 SVG의 형태와 조합, 컬러를 유지하고 로고 주변에 여백을 확보합니다. 아래 예시는 현재 웹 포트폴리오의 배경과 크기 적용 방식이며 공식 최소 크기나 인쇄 여백 수치를 의미하지 않습니다.'));
 section.append(el('h2','','Logo Usage'),words);
 const board=el('div','nw-vqa-board');board.setAttribute('aria-label',title+' 웹 로고 적용 예시');
 for(const label of ['기본 적용','작은 화면 적용']){
  const cell=el('div','nw-vqa-card');cell.style.backgroundColor=config.bg;cell.style.color=dark(config.bg)?'#fff':'#08070a';cell.style.boxShadow='inset 0 0 0 1px #0000000c';
  const img=new Image();img.src=config.src;img.alt=title+' 원본 벡터 로고 '+label;img.loading='lazy';img.decoding='async';img.style.aspectRatio=String(config.ratio);
  cell.append(el('span','',label),img);board.append(cell);
 }
 // Keep the identity section and its actual artwork together; insert before the next editorial section.
 const blocks=[...article.children].filter(n=>n.classList.contains('bc-copy'));
 const identity=blocks.findIndex(n=>/visual identity|brand identity|character identity|identity design|logo system|primary logo|logotype|wordmark|symbol|signature|^identity$/i.test(n.querySelector('h2')?.textContent||''));
 let before=identity>=0?blocks[identity+1]:blocks.find(n=>/color system|typography|graphic system|brand applications/i.test(n.querySelector('h2')?.textContent||''));
 if(!before)before=article.querySelector('.bc-end');
 if(before)before.before(section,board);else article.append(section,board);
}
function apply(article,id,title){
 const config=cases[id];if(!config||!article)return;
 if(current?.article===article)return;
 current?.dispose();
 article.dataset.nwVectorQa=id;
 const style=el('style');style.textContent=css;article.prepend(style);
 mountUsage(article,id,title,config);
 // Protect explicit local SVG logo/identity files, not mockup photographs or decorative repeat patterns.
 const directory=config.src.split('/')[3];
 [...article.querySelectorAll('img')].forEach(img=>{
  let url;try{url=new URL(img.getAttribute('src')||'',location.href)}catch{return}
  if(url.pathname.startsWith('/assets/images/'+directory+'/')&&/(?:^|\/)(?:card(?:-v\d+)?|cover(?:-[\w-]+)?|hero(?:-[\w-]+)?|logo(?:-[\w-]+)?|lockup(?:-[\w-]+)?|wordmark(?:-[\w-]+)?|identity|signature|reverse|english-board(?:-white)?|korean-board(?:-orange)?|symbol-board(?:-[\w-]+)?)\.svg$/i.test(url.pathname))img.dataset.nwVectorSafe='';
 });
 const panels=[...article.children].filter(n=>!n.matches('style,script,template,.bc-copy,.bc-meta,.bc-end,[hidden]'));
 let io;const reduced=()=>{if(media.matches)article.getAnimations?.({subtree:true}).forEach(a=>{if(!(typeof CSSAnimation!=='undefined'&&a instanceof CSSAnimation)&&!(typeof CSSTransition!=='undefined'&&a instanceof CSSTransition))a.cancel()})};
 const visibility=()=>{article.classList.toggle('nw-vqa-hidden',document.hidden);reduced()};
 if('IntersectionObserver'in window){
  io=new IntersectionObserver(entries=>{for(const {target,isIntersecting} of entries){target.classList.toggle('nw-vqa-offscreen',!isIntersecting);target.classList.toggle('nw-vqa-visible',isIntersecting)}reduced()},{threshold:.06});
  panels.forEach(n=>{n.classList.add('nw-vqa-offscreen');io.observe(n)});
 }else panels.forEach(n=>n.classList.add('nw-vqa-visible'));
 document.addEventListener('visibilitychange',visibility);
 media.addEventListener?.('change',reduced);
 visibility();
 current={article,dispose(){io?.disconnect();document.removeEventListener('visibilitychange',visibility);media.removeEventListener?.('change',reduced);}};
}
window.nwBrandVectorQA=Object.freeze({apply});
})();
