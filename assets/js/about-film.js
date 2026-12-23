/* NINEWORKS About Film — scene reveals and automatic headline rolling */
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
      button.addEventListener('click',()=>scene.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));
      progress.append(button);
    });
  }
  const buttons=progress?[...progress.querySelectorAll('button')]:[];
  const activate=scene=>{
    scene.classList.add('is-visible');
    const index=scenes.indexOf(scene);
    buttons.forEach((button,i)=>{if(i===index)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current')});
  };
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)activate(entry.target)}),{threshold:0.06,rootMargin:'-8% 0px -12% 0px'});
    scenes.forEach(scene=>observer.observe(scene));
  }else scenes.forEach(activate);
  if(scenes[0])activate(scenes[0]);

  const counter=root.querySelector('[data-film-count]');
  if(counter&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    let counted=false;
    const count=()=>{
      if(counted)return;
      counted=true;
      const start=performance.now();
      counter.textContent='1';
      const tick=now=>{
        const progress=Math.min((now-start)/1250,1);
        counter.textContent=String(Math.min(10,1+Math.floor(9*(1-Math.pow(1-progress,2)))));
        if(progress<1)requestAnimationFrame(tick);else counter.textContent='10';
      };
      requestAnimationFrame(tick);
    };
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{
        if(entries.some(entry=>entry.isIntersecting)){count();observer.disconnect()}
      },{threshold:.35});
      observer.observe(counter);
    }else count();
  }

  const rotator=root.querySelector('[data-film-rotator]');
  if(rotator){
    const lines=[
      '지금은, 누구나 만들 수 있는 시대입니다.',
      '아이디어를 직접 실현할 수 있는 시대입니다.',
      '작은 시작도 사업으로 확장할 수 있는 시대입니다.'
    ];
    let index=0,timer=null,active=false;
    const rotate=()=>{
      rotator.classList.add('is-changing');
      window.setTimeout(()=>{
        index=(index+1)%lines.length;
        rotator.textContent=lines[index];
        rotator.classList.remove('is-changing');
      },350);
    };
    const start=()=>{
      if(active||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      active=true;timer=window.setInterval(rotate,4200);
    };
    const stop=()=>{if(timer){window.clearInterval(timer);timer=null}active=false};
    if('IntersectionObserver' in window){
      const rotationObserver=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{if(entry.isIntersecting)start();else stop()});
      },{threshold:0.35});
      rotationObserver.observe(rotator);
    }else start();
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden)stop();
      else if(rotator.getBoundingClientRect().top<innerHeight&&rotator.getBoundingClientRect().bottom>0)start();
    });
  }
})();