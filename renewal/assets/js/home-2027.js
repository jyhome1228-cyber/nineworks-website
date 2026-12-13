(() => {
'use strict';
if(!document.querySelector('.nw-header[data-nw-shell]')){
const menu=document.querySelector('.nw-menu'),nav=document.querySelector('.nw-nav');
const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','메뉴 열기')};
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}});
}
const root=document.querySelector('[data-featured-projects]');
const source=new Map((window.NW_PORTFOLIO||[]).map(p=>[p.id,p]));
const el=(tag,cls,value)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(value)node.textContent=value;return node};
const list=window.NW_HOME_FEATURED||[];

// Load only when a visitor approaches the card. Keep the original image
// underneath the overlay at all times; failed alternate URLs never blank it.
function attachHover(link,media,primary,selection){
 if(!root.hasAttribute('data-gallery-hover')||!primary)return;
 const candidates=[...new Set((selection.hoverImages||[]).filter(Boolean).map(url=>new URL(url,location.origin+'/').href))].filter(url=>url!==primary.src);
 if(!candidates.length)return;
 let hovered=false,focused=false,ready=false,loading=false,exhausted=false;
 const fine=matchMedia('(hover: hover) and (pointer: fine)');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const sync=()=>media.classList.toggle('is-alternate',ready&&!reduce.matches&&(hovered||focused));
 function prepare(){
  if(ready||loading||exhausted||reduce.matches)return;
  loading=true;
  let index=0;
  function attempt(){
   if(index>=candidates.length){loading=false;exhausted=true;return}
   const alternate=el('img','nw-image-alternate');
   alternate.alt='';alternate.setAttribute('aria-hidden','true');alternate.decoding='async';
   alternate.addEventListener('load',()=>{
    if(!media.contains(primary)){loading=false;return}
    media.append(alternate);ready=true;loading=false;
    requestAnimationFrame(()=>requestAnimationFrame(sync));
   },{once:true});
   alternate.addEventListener('error',attempt,{once:true});
   alternate.src=candidates[index++];
  }
  attempt();
 }
 link.addEventListener('pointerenter',event=>{if(!fine.matches||event.pointerType==='touch')return;hovered=true;prepare();sync()});
 link.addEventListener('pointerleave',()=>{hovered=false;sync()});
 link.addEventListener('focus',()=>{focused=link.matches(':focus-visible');if(focused)prepare();sync()});
 link.addEventListener('blur',()=>{focused=false;sync()});
 reduce.addEventListener?.('change',sync);
}

const fragment=document.createDocumentFragment();
let count=0;
for(const selection of list){
 const p=source.get(selection.id);if(!p||p.id==='nineworks-crm')continue;
 const card=el('article','nw-card'),a=el('a');
 a.href=root.hasAttribute('data-gallery-hover')?'/renewal/work.html?work='+encodeURIComponent(p.id):(p.detailUrl?new URL(p.detailUrl,location.origin+'/').href:'/portfolio-detail.html?work='+encodeURIComponent(p.id));
 const media=el('div','nw-image');
 if(p.thumbnail){const image=el('img');image.src=new URL(p.thumbnail,location.origin+'/').href;image.alt=p.title+' 프로젝트';image.loading=count<3?'eager':'lazy';image.decoding='async';image.className='nw-image-primary';image.addEventListener('error',()=>{media.classList.add('is-text');media.replaceChildren(el('span','',p.title))},{once:true});media.append(image);attachHover(a,media,image,selection)}
 else{media.classList.add('is-text');media.append(el('span','',p.title))}
 const meta=el('div','nw-card-meta'),copy=el('div');copy.append(el('h3','',p.title),el('p','',selection.label||p.subtitle||p.scope));meta.append(copy,el('span','nw-card-type',selection.type||''));a.append(media,meta);card.append(a);fragment.append(card);count++;
}
if(count)root.replaceChildren(fragment);
else{const fallback=el('a','nw-link','기존 포트폴리오에서 프로젝트 보기');fallback.href='/portfolio.html';root.replaceChildren(fallback)}
})();
