/* NINEWORKS About Film — scene reveals and automatic headline rolling */
(() => {
  'use strict';
  const root=document.querySelector('[data-nw-about-film]');
  if(!root)return;
  const scenes=[...root.querySelectorAll('[data-film-scene]')];
  const progress=root.querySelector('[data-film-progress]');
  root.classList.add('nw-film-ready');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const wheelMotion=matchMedia('(pointer:fine) and (hover:hover)');
  if(progress){
    scenes.forEach((scene,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.setAttribute('aria-label','장면 '+String(index+1).padStart(2,'0')+'로 이동');
      button.addEventListener('click',()=>{if(wheelMotion.matches&&!reduce.matches)slideTo(scene);else scene.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'})});
      progress.append(button);
    });
  }
  const buttons=progress?[...progress.querySelectorAll('button')]:[];
  const activate=scene=>scene.classList.add('is-visible');
  // Full-page wheel navigation: one intentional gesture, one scene. Inertial
  // trackpad events are consumed until the gesture ends, not queued as commands.
  const header=document.querySelector('.nw-header[data-nw-shell]');
  const footer=document.querySelector('.nw-footer[data-nw-shell]');
  const scrollPoints=()=>[...scenes,...(footer?[footer]:[])].map(node=>{
    const headerHeight=header?.getBoundingClientRect().height||72;
    const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
    return {node,top:Math.max(0,Math.min(max,scrollY+node.getBoundingClientRect().top-headerHeight))};
  });
  let motionFrame=0,moving=false,lastWheel=-Infinity,gestureUsed=false,accumulated=0;
  function cancelSlide(){
    cancelAnimationFrame(motionFrame);motionFrame=0;moving=false;
  }
  function slideTo(node){
    const target=scrollPoints().find(point=>point.node===node);
    if(!target)return;
    cancelSlide();
    const initial=scrollY, distance=target.top-initial;
    if(Math.abs(distance)<2)return;
    if(reduce.matches){scrollTo({top:target.top,behavior:'instant'});return}
    if(scenes.includes(node))activate(node);
    const begin=performance.now(),duration=680;
    moving=true;
    const tick=now=>{
      const t=Math.min(1,(now-begin)/duration);
      const eased=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
      scrollTo({top:initial+distance*eased,behavior:'instant'});
      if(t<1)motionFrame=requestAnimationFrame(tick);
      else{motionFrame=0;moving=false}
    };
    motionFrame=requestAnimationFrame(tick);
  }
  const nestedScroll=target=>{
    for(let el=target;el instanceof Element&&el!==document.body;el=el.parentElement){
      if(el.matches('input,textarea,select,[contenteditable="true"],.nw-nav.open,dialog[open]'))return true;
      if(el.scrollHeight>el.clientHeight+4&&/auto|scroll/.test(getComputedStyle(el).overflowY))return true;
    }
    return false;
  };
  addEventListener('wheel',event=>{
    if(!wheelMotion.matches||reduce.matches||event.ctrlKey||event.shiftKey||event.altKey||event.metaKey||!event.cancelable||Math.abs(event.deltaX)>Math.abs(event.deltaY)||nestedScroll(event.target))return;
    if(!event.deltaY)return;
    const points=scrollPoints();
    if(!points.length)return;
    const now=performance.now();
    if(now-lastWheel>180){gestureUsed=false;accumulated=0}
    lastWheel=now;
    if(moving||gestureUsed){event.preventDefault();gestureUsed=true;return}
    const y=scrollY,down=event.deltaY>0;
    let index=0;
    for(let i=1;i<points.length;i++)if(points[i].top<=y+8)index=i;
    const current=points[index];
    if(!current)return;
    const footerIndex=footer?points.length-1:-1;
    // Normal scrolling within a tall scene or footer remains available.
    const rect=current.node.getBoundingClientRect();
    if(index===footerIndex){
      if(down||y>current.top+12)return;
    }else if(down&&rect.bottom>innerHeight+18&&y>=current.top-8&&rect.height>innerHeight-(header?.offsetHeight||72)+18){
      return;
    }else if(!down&&y>current.top+16&&rect.height>innerHeight-(header?.offsetHeight||72)+18){
      return;
    }
    const nextIndex=down?index+1:(y>current.top+12?index:index-1);
    if(nextIndex<0||nextIndex>=points.length)return;
    event.preventDefault();
    const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
    if(Math.sign(accumulated)!==Math.sign(delta))accumulated=0;
    accumulated+=delta;
    if(Math.abs(accumulated)<22)return;
    gestureUsed=true;accumulated=0;
    slideTo(points[nextIndex].node);
  },{passive:false});
  addEventListener('keydown',event=>{
    if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key))cancelSlide();
  });
  addEventListener('pointerdown',()=>{if(moving)cancelSlide()},{passive:true});
  addEventListener('touchstart',cancelSlide,{passive:true});
  addEventListener('pagehide',cancelSlide);
  reduce.addEventListener?.('change',()=>{if(reduce.matches)cancelSlide()});
  // Progress follows the scene at viewport center.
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