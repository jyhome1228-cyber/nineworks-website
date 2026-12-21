/* NINEWORKS homepage project image sequences: hover-first + 4.2s rotation. */
(() => {
  'use strict';
  const root=document.querySelector('.nw-home-page');
  if(!root)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const cards=[...root.querySelectorAll('.nw-home-project')];
  if(!cards.length)return;
  const records=[];
  const visible=new Set();
  function setup(card,index){
    const frame=card.querySelector('.nw-home-project-image');
    const primary=frame?.querySelector('img');
    if(!frame||!primary)return;
    const urls=(primary.dataset.homeFrames||primary.dataset.homeAlternate||'').split('|').map(x=>x.trim()).filter(Boolean);
    if(!urls.length){
      frame.classList.add('nw-home-image-drift');
      return;
    }
    const previews=urls.map((url,n)=>{
      const img=document.createElement('img');
      img.className='nw-home-project-preview';
      img.alt='';
      img.setAttribute('aria-hidden','true');
      img.loading='lazy';
      img.decoding='async';
      img.dataset.frameIndex=String(n);
      img.addEventListener('load',()=>{img.classList.add('is-loaded');if(record.index===n){img.classList.add('is-active');frame.classList.add('is-preview-visible')}},{once:true});
      img.addEventListener('error',()=>img.classList.add('is-failed'),{once:true});
      img.src=url.startsWith('http')?url:'/assets/images/'+url;
      frame.append(img);
      return img;
    });
    const record={card,frame,primary,previews,index:-1,hoverFirst:primary.dataset.homeHoverFirst==='true',hovered:false};
    records.push(record);
    const show=(n)=>{
      record.index=(n+previews.length)%previews.length;
      previews.forEach((img,i)=>img.classList.toggle('is-active',i===record.index&&img.classList.contains('is-loaded')));
      frame.classList.toggle('is-preview-visible',previews[record.index].classList.contains('is-loaded'));
    };
    record.show=show;
    const link=card.querySelector('a');
    link?.addEventListener('pointerenter',()=>{
      record.hovered=true;
      if(record.hoverFirst){show(0);frame.classList.add('is-hover-preview');}
    });
    link?.addEventListener('pointerleave',()=>{
      record.hovered=false;
      frame.classList.remove('is-hover-preview');
    });
    link?.addEventListener('focusin',()=>{
      record.hovered=true;
      if(record.hoverFirst){show(0);frame.classList.add('is-hover-preview');}
    });
    link?.addEventListener('focusout',()=>{
      record.hovered=false;
      frame.classList.remove('is-hover-preview');
    });
    frame.dataset.sequenceOrder=String(index);
  }
  cards.forEach(setup);
  let active=true;
  function rotate(){
    if(document.hidden||!active||reduced.matches)return;
    records.forEach(record=>{
      if(!visible.has(record.card)||(record.hoverFirst&&record.hovered))return;
      record.show(record.index+1);
    });
  }
  const observer=('IntersectionObserver'in window)?new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting)visible.add(target);else visible.delete(target);
    });
  },{threshold:.08}):null;
  if(observer)cards.forEach(card=>observer.observe(card));else cards.forEach(card=>visible.add(card));
  const timer=window.setInterval(rotate,4200);
  document.addEventListener('visibilitychange',rotate);
  reduced.addEventListener?.('change',rotate);
  window.addEventListener('pagehide',()=>{active=false;window.clearInterval(timer);observer?.disconnect()},{once:true});
})();
