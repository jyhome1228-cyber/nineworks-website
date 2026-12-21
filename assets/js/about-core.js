/* NINEWORKS About Core — one-at-a-time white accordion */
(() => {
'use strict';
const root=document.querySelector('[data-nwa-core]');
if(!root)return;
const items=[...root.querySelectorAll('.nwa-core-item')];
items.forEach(item=>{
 const button=item.querySelector('button'),detail=item.querySelector('.nwa-core-detail'),symbol=item.querySelector('.nwa-core-symbol');
 button?.addEventListener('click',()=>{
  const open=!item.classList.contains('is-open');
  items.forEach(other=>{
   const b=other.querySelector('button'),d=other.querySelector('.nwa-core-detail'),s=other.querySelector('.nwa-core-symbol');
   other.classList.remove('is-open');b?.setAttribute('aria-expanded','false');if(d)d.hidden=true;if(s)s.textContent='＋';
  });
  if(open){item.classList.add('is-open');button.setAttribute('aria-expanded','true');detail.hidden=false;if(symbol)symbol.textContent='−';}
 });
});
})();
