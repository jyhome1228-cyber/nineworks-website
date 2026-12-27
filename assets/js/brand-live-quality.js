/* Branding only: retain original artwork, keep slow media stable and pause off-screen motion. */
(()=>{
'use strict';
const css=`
#main .bc[data-nw-brand-quality]{min-width:0;box-sizing:border-box}
#main .bc[data-nw-brand-quality] img[data-nw-brand-logo]{max-width:100%!important;object-fit:contain!important;object-position:center;clip-path:none!important}
#main .bc[data-nw-brand-quality] .nw-work-hero.nw-brand-asset-pending,
#main .bc[data-nw-brand-quality] .nw-work-hero.nw-brand-asset-error{width:100%;min-height:clamp(160px,34vw,440px);position:relative;isolation:isolate;display:grid;align-items:center;background:#f5f5f3}
#main .bc[data-nw-brand-quality] .nw-work-hero.nw-brand-asset-pending img{width:100%;min-height:clamp(160px,34vw,440px);object-fit:contain}
#main .bc[data-nw-brand-quality] img[hidden]{display:none!important}
#main .bc[data-nw-brand-quality] .nw-brand-media-error{position:relative;min-height:120px;background:#f5f5f3;display:grid;place-items:center}
#main .bc[data-nw-brand-quality] .nw-brand-asset-note{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;padding:16px;color:#303030;text-align:center;font-size:13px;line-height:1.5;z-index:2;pointer-events:none}
#main .bc[data-nw-brand-quality] .nw-brand-asset-note button{pointer-events:auto;border:1px solid #aaa;padding:8px 14px;border-radius:0;background:#fff;color:#222;font:inherit;cursor:pointer}
#main .bc[data-nw-brand-quality] .nw-brand-asset-note[hidden]{display:none!important}
#main .bc[data-nw-brand-quality] :is(.nw-brand-offscreen,.nw-brand-offscreen *),
#main .bc[data-nw-brand-quality].nw-brand-tab-hidden *{animation-play-state:paused!important}
@media(max-width:760px){
  #main.bc-main:has(.bc[data-nw-brand-quality]){width:calc(100% - 32px)!important;max-width:none!important;box-sizing:border-box}
  #main .bc[data-nw-brand-quality]>.bc-copy{grid-template-columns:minmax(0,1fr)!important;min-width:0;gap:12px}
  #main .bc[data-nw-brand-quality] .bc-gallery{grid-template-columns:minmax(0,1fr)!important;min-width:0;max-width:100%}
  #main .bc[data-nw-brand-quality] .bc-gallery figure{min-width:0;max-width:100%}
  #main .bc[data-nw-brand-quality] .bc-gallery figure img{max-width:100%;height:auto;object-fit:contain}
}
@media(prefers-reduced-motion:reduce){
  #main .bc[data-nw-brand-quality] *,#main .bc[data-nw-brand-quality] *::before,#main .bc[data-nw-brand-quality] *::after{animation:none!important;transition:none!important}
}
`;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current;
function apply(article,id,title){
 if(!article||current?.article===article)return;
 current?.dispose();
 article.dataset.nwBrandQuality=id;
 const sheet=document.createElement('style');sheet.textContent=css;article.prepend(sheet);
 const controller=new AbortController(), signal=controller.signal, timers=new Set(), observed=new WeakSet();
 let io;
 const visible=()=>article.classList.toggle('nw-brand-tab-hidden',document.hidden);
 const reduce=()=>{if(reduced.matches&&article.getAnimations)for(const a of article.getAnimations({subtree:true})){
   if(!(typeof CSSAnimation!=='undefined'&&a instanceof CSSAnimation)&&!(typeof CSSTransition!=='undefined'&&a instanceof CSSTransition))a.cancel();
 }};
 document.addEventListener('visibilitychange',visible,{signal});reduced.addEventListener?.('change',reduce,{signal});visible();
 if(!article.hasAttribute('data-nw-vector-qa')&&'IntersectionObserver'in window){
   io=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('nw-brand-offscreen',!e.isIntersecting);reduce()},{threshold:.02});
   for(const panel of article.children)if(!panel.matches('style,script,template,.bc-copy,.bc-meta,.bc-end,[hidden]')){panel.classList.add('nw-brand-offscreen');io.observe(panel)}
 }
 const mark=(img)=>{
   const src=img.getAttribute('src');if(!src||img.hidden||observed.has(img)||src.startsWith('data:'))return;
   observed.add(img);
   let path='';try{path=new URL(src,location.href).pathname}catch{}
   if(/\/assets\/images\/.+\/(?:card(?:-v\d+)?|cover(?:-[\w-]+)?|hero(?:-[\w-]+)?|logo(?:-[\w-]+)?|lockup(?:-[\w-]+)?|wordmark(?:-[\w-]+)?|signature|symbol|badge|horizontal|english-board(?:-white)?|korean-board(?:-orange)?|symbol-board(?:-[\w-]+)?)\.svg$/i.test(path))img.dataset.nwBrandLogo='';
   const candidate=img.closest('.nw-work-hero');
   const hero=candidate&&candidate.querySelectorAll('img').length===1?candidate:null;
   const fig=img.closest('.nw-work-figure');
   const container=hero||fig;
   const holder=img.parentElement;
   let note,timer;
   const clear=()=>{if(timer){clearTimeout(timer);timers.delete(timer);timer=undefined}note?.remove();note=null};
   const status=(msg,retry=false)=>{
     if(!container)return;
     note?.remove();note=document.createElement('div');note.className='nw-brand-asset-note';note.setAttribute('role','status');
     const words=document.createElement('span');words.textContent=msg;note.append(words);
     if(retry){const b=document.createElement('button');b.type='button';b.textContent='다시 불러오기';b.addEventListener('click',()=>{
       clear();img.hidden=false;img.loading='eager';container.classList.remove('nw-brand-asset-error','nw-brand-media-error');fig?.classList.remove('has-image-error');fig?.setAttribute('aria-busy','true');
       if(!holder.contains(img))holder.replaceChildren(img);
       img.removeAttribute('src');img.setAttribute('src',src);pending();
     },{once:true,signal});note.append(b)}
     container.append(note);
   };
   const pending=()=>{
     img.dataset.nwAssetState='loading';
     if(hero){hero.classList.add('nw-brand-asset-pending');timer=setTimeout(()=>{timers.delete(timer);if(img.dataset.nwAssetState==='loading')status('이미지를 불러오는 중입니다.');},1500);timers.add(timer)}
   };
   const done=()=>{
     clear();img.dataset.nwAssetState='loaded';hero?.classList.remove('nw-brand-asset-pending','nw-brand-asset-error');container?.classList.remove('nw-brand-media-error');fig?.classList.remove('has-image-error');fig?.classList.add('is-loaded');fig?.setAttribute('aria-busy','false');
   };
   const failed=()=>{
     clear();img.dataset.nwAssetState='error';
     if(!container)return; // keep the original image and alt text for custom interactive panels
     hero?.classList.remove('nw-brand-asset-pending');hero?.classList.add('nw-brand-asset-error');if(!hero)container.classList.add('nw-brand-media-error');
     fig?.setAttribute('aria-busy','false');img.hidden=true;
     // Existing gallery handler may have removed the image. Replace only its own error text.
     if(holder&&!holder.contains(img)&&holder.children.length===1&&holder.firstElementChild.tagName==='SPAN')holder.replaceChildren();
     status('원본 이미지를 불러오지 못했습니다.',true);
   };
   img.addEventListener('load',done,{signal});img.addEventListener('error',failed,{signal});
   if(hero){img.loading='eager';img.fetchPriority='high'}
   if(img.complete&&img.naturalWidth)done();else if(img.complete&&img.currentSrc)failed();else pending();
 };
 article.querySelectorAll('img[src]').forEach(mark);
 const mo=new MutationObserver(entries=>{for(const entry of entries)for(const n of entry.addedNodes)if(n.nodeType===1){if(n.matches('img[src]'))mark(n);n.querySelectorAll?.('img[src]').forEach(mark)}});
 mo.observe(article,{childList:true,subtree:true});reduce();
 current={article,dispose(){controller.abort();io?.disconnect();mo.disconnect();timers.forEach(clearTimeout)}};
}
window.nwBrandLiveQuality={apply};
})();
