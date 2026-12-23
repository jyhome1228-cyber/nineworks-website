/* NINEWORKS About Film — robust reveal; content stays visible if JS/observer is unavailable. */
(() => {
  'use strict';
  const root=document.querySelector('[data-nw-about-film]');
  if(!root)return;
  const scenes=[...root.querySelectorAll('[data-film-scene]')];
  const progress=root.querySelector('[data-film-progress]');
  root.classList.add('nw-film-ready');
  if(progress){
    scenes.forEach((scene,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-label','장면 '+String(index+1).padStart(2,'0')+'로 이동');
      button.addEventListener('click',()=>scene.scrollIntoView({
        behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',
        block:'start'
      }));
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
    },{threshold:0.06,rootMargin:'-8% 0px -12% 0px'});
    scenes.forEach(scene=>observer.observe(scene));
  }else scenes.forEach(activate);
  if(scenes[0])activate(scenes[0]);
})();
