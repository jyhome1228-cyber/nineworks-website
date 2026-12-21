(()=>{
  if(!('IntersectionObserver' in window)||!Element.prototype.animate)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const selector='.nw-magazine-card-media img,.nw-work-thumbnail img:first-child,.nw-selected-media img[data-selected-cover],.nw-work-figure img';
  const seen=new WeakSet();
  const observer=new IntersectionObserver(entries=>{
    let delay=0;
    for(const {target:img,isIntersecting} of entries){
      if(!isIntersecting)continue;
      observer.unobserve(img);
      const frame=img.closest('.nw-magazine-card-media,.nw-work-thumbnail,.nw-selected-media,.nw-work-figure');
      if(!frame||reduced.matches)continue;
      const offset=delay;
      delay=Math.min(120,delay+45);
      function ready(){
        frame.removeAttribute('data-nw-wait');
        img.removeEventListener('load',ready);
        img.removeEventListener('error',ready);
        if(!img.naturalWidth||!frame.isConnected||reduced.matches||document.querySelector('#nw-brand-entry'))return;
        frame.animate([{clipPath:'inset(0 0 100% 0)',opacity:.4},{clipPath:'inset(0)',opacity:1}],
          {duration:520,delay:offset,easing:'cubic-bezier(.22,.75,.22,1)',fill:'backwards'});
      }
      if(img.complete)ready();
      else{
        frame.setAttribute('data-nw-wait','');
        img.addEventListener('load',ready);
        img.addEventListener('error',ready);
      }
    }
  },{rootMargin:'40px 0px'});
  function watch(node){
    if(node.nodeType!==1)return;
    const add=img=>{if(!seen.has(img)){seen.add(img);observer.observe(img)}};
    if(node.matches(selector))add(node);
    node.querySelectorAll(selector).forEach(add);
  }
  const main=document.querySelector('main');
  if(!main)return;
  watch(main);
  new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(watch))).observe(main,{childList:true,subtree:true});
})();