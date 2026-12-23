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

  const rotator=root.querySelector('[data-film-rotator]');
  if(rotator){
    const lines=[
      '누구나 만들 수 있는 시대입니다.',
      'AI는 더 적은 자원으로 더 많은 일을 가능하게 합니다.',
      '작은 시작도 더 큰 사업으로 확장할 수 있습니다.',
      '중요한 것은 가능성을 실제 결과로 만드는 일입니다.'
    ];
    let index=0,timer=null,active=false;
    const rotate=()=>{
      rotator.classList.add('is-changing');
      window.setTimeout(()=>{
        index=(index+1)%lines.length;
        rotator.textContent=lines[index];
        rotator.classList.remove('is-changing');
      },380);
    };
    const start=()=>{
      if(active||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
      active=true;timer=window.setInterval(rotate,3000);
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