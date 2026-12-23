/* NINEWORKS About Film — scroll-led scene reveals and chapter progress */
(() => {
  'use strict';
  const root=document.querySelector('[data-nw-about-film]');
  if(!root)return;
  const scenes=[...root.querySelectorAll('[data-film-scene]')];
  const progress=document.querySelector('[data-film-progress]');
  if(progress){
    scenes.forEach((scene,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-label','장면 '+String(index+1).padStart(2,'0')+'로 이동');
      button.addEventListener('click',()=>scene.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));
      progress.append(button);
    });
  }
  const buttons=progress?[...progress.querySelectorAll('button')]:[];
  const activate=scene=>{
    scene.classList.add('is-visible');
    const index=scenes.indexOf(scene);
    buttons.forEach((button,i)=>{
      if(i===index)button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    });
  };
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting)activate(entry.target)});
    },{threshold:0.22,rootMargin:'0px 0px -8% 0px'});
    scenes.forEach(scene=>observer.observe(scene));
  }else scenes.forEach(activate);
  const first=scenes[0];if(first)activate(first);
  const cards=[...root.querySelectorAll('.nw-film-work-card')];
  cards.forEach((card,index)=>{card.style.setProperty('--card-index',index)});
})();