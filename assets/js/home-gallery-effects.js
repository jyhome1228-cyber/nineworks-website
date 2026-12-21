/* NINEWORKS homepage project image interaction. */
(() => {
  'use strict';
  const root=document.querySelector('.nw-home-page');
  if(!root)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const cards=[...root.querySelectorAll('.nw-home-project')];
  if(!cards.length)return;
  const active=new Set();
  let visible=true;
  function setup(card,index){
    const frame=card.querySelector('.nw-home-project-image');
    const primary=frame?.querySelector('img');
    if(!frame||!primary)return;
    const alternate=primary.dataset.homeAlternate;
    if(alternate){
      const preview=document.createElement('img');
      preview.className='nw-home-project-preview';
      preview.alt='';
      preview.setAttribute('aria-hidden','true');
      preview.loading=index<6?'eager':'lazy';
      preview.decoding='async';
      preview.addEventListener('load',()=>frame.classList.add('has-preview'),{once:true});
      preview.addEventListener('error',()=>{preview.remove();frame.classList.remove('has-preview')},{once:true});
      preview.src=alternate;
      frame.append(preview);
      if(preview.complete&&preview.naturalWidth)frame.classList.add('has-preview');
      frame.dataset.previewOffset=String((index%9)*.47);
      active.add(frame);
    }else{
      // Package designs currently have one verified source image each.
      // Give those cards a restrained automatic crop movement rather than
      // substituting an unrelated product photograph.
      frame.classList.add('nw-home-image-drift');
      frame.dataset.driftOffset=String((index%5)*.65);
    }
  }
  cards.forEach(setup);
  function paint(){
    if(document.hidden||!visible||reduced.matches)return;
    const now=performance.now();
    active.forEach(frame=>{
      if(!frame.isConnected||!frame.classList.contains('has-preview')){active.delete(frame);return;}
      const offset=Number(frame.dataset.previewOffset)*1000;
      const phase=Math.floor(Math.max(0,now-offset)/5200)%2===1;
      frame.classList.toggle('is-preview-visible',phase);
    });
    root.querySelectorAll('.nw-home-image-drift').forEach(frame=>{
      const offset=Number(frame.dataset.driftOffset)*1000;
      const phase=Math.floor(Math.max(0,now-offset)/5200)%2===1;
      frame.classList.toggle('is-drifted',phase);
    });
  }
  const timer=window.setInterval(paint,120);
  document.addEventListener('visibilitychange',paint);
  reduced.addEventListener?.('change',paint);
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>{
      visible=entries.some(entry=>entry.isIntersecting);
      paint();
    },{threshold:.02});
    observer.observe(root);
  }
  window.addEventListener('pagehide',()=>window.clearInterval(timer),{once:true});
})();
