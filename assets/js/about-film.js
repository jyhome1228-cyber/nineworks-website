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
  const activate=scene=>scene.classList.add('is-visible');
  // Native scrolling remains uninterrupted; progress follows the scene at viewport center.
  let progressFrame=0,previous=-1;
  const updateProgress=()=>{
    progressFrame=0;
    const middle=innerHeight*.5;
    let nearest=0,distance=Infinity;
    scenes.forEach((scene,i)=>{
      const rect=scene.getBoundingClientRect();
      const gap=Math.abs((rect.top+rect.bottom)/2-middle);
      if(gap<distance){nearest=i;distance=gap}
    });
    if(nearest===previous)return;
    previous=nearest;
    buttons.forEach((button,i)=>{if(i===nearest)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current')});
  };
  const scheduleProgress=()=>{if(!progressFrame)progressFrame=requestAnimationFrame(updateProgress)};
  addEventListener('scroll',scheduleProgress,{passive:true});
  addEventListener('resize',scheduleProgress,{passive:true});
  scheduleProgress();
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)activate(entry.target)}),{threshold:0.02,rootMargin:'0px 0px 6% 0px'});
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

  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const rotator=root.querySelector('[data-film-rotator]');
  if(rotator&&!reduce.matches){
    const lines=[
      '지금은, 누구나 만들 수 있는 시대입니다.',
      '아이디어를 직접 실현할 수 있는 시대입니다.',
      '작은 시작도 사업으로 확장할 수 있는 시대입니다.'
    ];
    const slides=lines.map((line,i)=>{
      const slide=document.createElement('span');
      slide.className='nw-film-roll-line'+(i===0?' is-active':'');
      slide.textContent=line;
      slide.setAttribute('aria-hidden',i===0?'false':'true');
      return slide;
    });
    // Grid layers reserve the tallest headline's height, even on narrow screens.
    rotator.replaceChildren(...slides);
    let index=0,timer=0,cleanup=0,visible=false;
    const normalize=()=>{
      clearTimeout(cleanup);
      slides.forEach((slide,i)=>{
        slide.className='nw-film-roll-line'+(i===index?' is-active':'');
        slide.setAttribute('aria-hidden',i===index?'false':'true');
      });
    };
    const rotate=()=>{
      if(document.hidden||!visible||reduce.matches)return;
      normalize();
      const old=slides[index];
      index=(index+1)%slides.length;
      const next=slides[index];
      old.classList.remove('is-active');
      old.classList.add('is-leaving');
      old.setAttribute('aria-hidden','true');
      next.classList.add('is-active','is-entering');
      next.setAttribute('aria-hidden','false');
      cleanup=setTimeout(normalize,760);
    };
    const start=()=>{if(!timer&&visible&&!document.hidden&&!reduce.matches)timer=setInterval(rotate,4200)};
    const stop=()=>{clearInterval(timer);timer=0;normalize()};
    if('IntersectionObserver' in window){
      const observer=new IntersectionObserver(entries=>{
        visible=entries[0].isIntersecting;
        if(visible)start();else stop();
      },{threshold:.25});
      observer.observe(rotator);
    }else{visible=true;start()}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()});
    if(reduce.addEventListener)reduce.addEventListener('change',()=>{if(reduce.matches)stop();else start()});
  }
  // Transition only the About CTA, leaving all other navigation and new-tab gestures intact.
  const cta=root.querySelector('.nw-film-cta');
  let cover=null,leaving=false,leaveTimer=0,safety=0;
  const resetExit=()=>{
    clearTimeout(leaveTimer);clearTimeout(safety);
    cover?.remove();cover=null;leaving=false;
  };
  if(cta)cta.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||reduce.matches)return;
    if(cta.target&&cta.target!=='_self')return;
    if(leaving){event.preventDefault();return}
    const target=new URL(cta.href,location.href);
    if(target.origin!==location.origin||target.pathname!=='/portfolio.html')return;
    try{sessionStorage.setItem('nw-about-portfolio-wipe',JSON.stringify({target:target.pathname,at:Date.now()}))}catch(_){return}
    event.preventDefault();leaving=true;
    cover=document.createElement('div');cover.id='nw-about-exit';cover.setAttribute('aria-hidden','true');
    document.body.append(cover);
    requestAnimationFrame(()=>requestAnimationFrame(()=>cover?.classList.add('is-covering')));
    leaveTimer=setTimeout(()=>{
      try{sessionStorage.setItem('nw-about-portfolio-wipe',JSON.stringify({target:target.pathname,at:Date.now()}))}catch(_){}
      location.assign(target.href);
    },350);
    safety=setTimeout(resetExit,5000);
  });
  addEventListener('pageshow',event=>{if(event.persisted)resetExit()});
  addEventListener('pagehide',resetExit);
})();