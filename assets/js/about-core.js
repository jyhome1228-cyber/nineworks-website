/* NINEWORKS About — interactive CORE reveal */
(() => {
  'use strict';
  const section=document.querySelector('[data-nwa-core]');
  if(!section)return;
  const trigger=section.querySelector('.nwa-core-trigger');
  const panel=section.querySelector('#nwa-core-panel');
  if(!trigger||!panel)return;
  const label=trigger.querySelector('span');
  const symbol=trigger.querySelector('b');
  let open=false;
  trigger.addEventListener('click',()=>{
    open=!open;
    section.classList.toggle('is-open',open);
    trigger.setAttribute('aria-expanded',String(open));
    if(open){
      panel.hidden=false;
      if(label)label.textContent='CLOSE CORE';
      if(symbol)symbol.textContent='−';
      requestAnimationFrame(()=>panel.classList.add('is-visible'));
    }else{
      panel.classList.remove('is-visible');
      panel.hidden=true;
      if(label)label.textContent='EXPLORE CORE';
      if(symbol)symbol.textContent='＋';
    }
  });
})();
