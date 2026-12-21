/* Original artwork stays visible without motion or scripting. */
(()=>{
 const boards=["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 600\" width=\"900\" height=\"600\"><rect width=\"900\" height=\"600\" fill=\"#FFFFFF\"/><rect x=\".5\" y=\".5\" width=\"899\" height=\"599\" fill=\"none\" stroke=\"#e5e5e5\"/><g transform=\"translate(322.25 179.55) scale(3.65)\"><path d=\"M55.6195 24.8289C58.89 24.524 62.1473 24.0866 65.3653 23.3974C66.3635 23.1853 66.6919 21.8864 65.8775 21.2767C65.8513 21.2634 65.8381 21.2502 65.8119 21.2237L38.5709 1.26248C36.2855 -0.420828 33.1857 -0.420828 30.9003 1.26248L17.6607 10.9647C16.9121 11.5214 17.0434 12.6878 17.8972 13.0457C27.0388 16.8762 36.2723 20.5079 45.6635 23.636C48.8683 24.7096 52.257 25.1337 55.6326 24.8156L55.6195 24.8289Z\" fill=\"#FFB500\"/><path d=\"M21.8246 17.9231C19.5654 17.1146 17.2932 16.3326 15.0078 15.5903C14.443 15.4048 13.9045 15.9879 14.154 16.5446C15.9272 20.574 17.7529 24.5768 19.6048 28.5664C21.575 32.8211 23.6109 37.0492 25.7387 41.2376C26.7763 43.2788 29.4295 43.8753 31.2157 42.4438C36.2331 38.441 41.0666 34.2128 45.7031 29.7593C46.5963 28.8978 46.3204 27.3603 45.1777 26.8698C37.5072 23.596 29.679 20.7198 21.8246 17.9231Z\" fill=\"#FE8424\"/><path d=\"M17.648 65.8648C15.1262 65.8648 18.1997 61.6101 18.6069 61.1197C30.7432 46.5531 33.6721 44.2336 44.9941 34.2927C45.9792 33.4312 47.0037 32.6094 48.1201 31.9202C48.7112 31.5623 49.3153 31.5358 49.7882 32.1455C50.4449 32.9938 50.4449 34.4385 50.5894 35.4591L51.2199 39.6873C52.3494 47.2158 53.6235 54.7046 54.7662 62.2198C54.8975 63.0814 55.0814 64.1815 54.5429 64.9502C54.1489 65.5069 53.5053 65.6527 52.8748 65.6527C47.8312 65.7057 42.7875 65.6527 37.7438 65.6925C34.0662 65.719 30.4017 65.7588 26.724 65.7853C24.1496 65.8118 21.5884 65.825 19.014 65.8515C18.5543 65.8515 18.0946 65.8515 17.6218 65.8515L17.648 65.8648Z\" fill=\"#FFB500\"/><path d=\"M59.4291 58.2299C59.0482 59.4227 57.3407 59.3035 57.1174 58.0708C57.0517 57.6997 56.986 57.3418 56.9335 57.0104C55.5018 48.5011 54.2935 39.9652 53.3872 31.3896C53.2427 29.9714 54.2015 28.6592 55.5938 28.3809C59.5998 27.5723 63.619 26.9494 67.6907 26.7108C68.5181 26.6578 69.1355 27.4796 68.8728 28.2748L59.4291 58.2299Z\" fill=\"#FE8424\"/><path d=\"M13.0771 62.3916C16.4396 58.3888 19.7101 54.3064 22.7967 50.0915C24.0707 48.3419 24.3334 46.0489 23.4928 44.0608C22.7441 42.2847 21.9692 40.5218 21.1943 38.759C17.9894 31.6679 14.6533 24.6298 11.1595 17.6844C10.8311 17.0217 9.99053 16.8229 9.38634 17.2603L2.20177 22.5356C0.336665 23.914 -0.451406 26.3396 0.257858 28.5531L10.9362 61.7024C10.9756 61.8217 11.015 61.941 11.0676 62.047C11.4091 62.8953 12.5124 63.0809 13.0903 62.3916H13.0771Z\" fill=\"#FE8424\"/></g></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 900 600\" width=\"900\" height=\"600\"><rect width=\"900\" height=\"600\" fill=\"#FE8424\"/><g transform=\"translate(322.25 179.55) scale(3.65)\"><path d=\"M55.6195 24.8289C58.89 24.524 62.1473 24.0866 65.3653 23.3974C66.3635 23.1853 66.6919 21.8864 65.8775 21.2767C65.8513 21.2634 65.8381 21.2502 65.8119 21.2237L38.5709 1.26248C36.2855 -0.420828 33.1857 -0.420828 30.9003 1.26248L17.6607 10.9647C16.9121 11.5214 17.0434 12.6878 17.8972 13.0457C27.0388 16.8762 36.2723 20.5079 45.6635 23.636C48.8683 24.7096 52.257 25.1337 55.6326 24.8156L55.6195 24.8289Z\" fill=\"#FFFFFF\"/><path d=\"M21.8246 17.9231C19.5654 17.1146 17.2932 16.3326 15.0078 15.5903C14.443 15.4048 13.9045 15.9879 14.154 16.5446C15.9272 20.574 17.7529 24.5768 19.6048 28.5664C21.575 32.8211 23.6109 37.0492 25.7387 41.2376C26.7763 43.2788 29.4295 43.8753 31.2157 42.4438C36.2331 38.441 41.0666 34.2128 45.7031 29.7593C46.5963 28.8978 46.3204 27.3603 45.1777 26.8698C37.5072 23.596 29.679 20.7198 21.8246 17.9231Z\" fill=\"#FFFFFF\"/><path d=\"M17.648 65.8648C15.1262 65.8648 18.1997 61.6101 18.6069 61.1197C30.7432 46.5531 33.6721 44.2336 44.9941 34.2927C45.9792 33.4312 47.0037 32.6094 48.1201 31.9202C48.7112 31.5623 49.3153 31.5358 49.7882 32.1455C50.4449 32.9938 50.4449 34.4385 50.5894 35.4591L51.2199 39.6873C52.3494 47.2158 53.6235 54.7046 54.7662 62.2198C54.8975 63.0814 55.0814 64.1815 54.5429 64.9502C54.1489 65.5069 53.5053 65.6527 52.8748 65.6527C47.8312 65.7057 42.7875 65.6527 37.7438 65.6925C34.0662 65.719 30.4017 65.7588 26.724 65.7853C24.1496 65.8118 21.5884 65.825 19.014 65.8515C18.5543 65.8515 18.0946 65.8515 17.6218 65.8515L17.648 65.8648Z\" fill=\"#FFFFFF\"/><path d=\"M59.4291 58.2299C59.0482 59.4227 57.3407 59.3035 57.1174 58.0708C57.0517 57.6997 56.986 57.3418 56.9335 57.0104C55.5018 48.5011 54.2935 39.9652 53.3872 31.3896C53.2427 29.9714 54.2015 28.6592 55.5938 28.3809C59.5998 27.5723 63.619 26.9494 67.6907 26.7108C68.5181 26.6578 69.1355 27.4796 68.8728 28.2748L59.4291 58.2299Z\" fill=\"#FFFFFF\"/><path d=\"M13.0771 62.3916C16.4396 58.3888 19.7101 54.3064 22.7967 50.0915C24.0707 48.3419 24.3334 46.0489 23.4928 44.0608C22.7441 42.2847 21.9692 40.5218 21.1943 38.759C17.9894 31.6679 14.6533 24.6298 11.1595 17.6844C10.8311 17.0217 9.99053 16.8229 9.38634 17.2603L2.20177 22.5356C0.336665 23.914 -0.451406 26.3396 0.257858 28.5531L10.9362 61.7024C10.9756 61.8217 11.015 61.941 11.0676 62.047C11.4091 62.8953 12.5124 63.0809 13.0903 62.3916H13.0771Z\" fill=\"#FFFFFF\"/></g></svg>"];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const targets='.bc-pentagon img[src*="symbol-board-"],.pt-palette,.ouga-palette,.ae-breathe,.woo-emblem,.pj-rhythm,.som-float,.fl-round,.bd-mark,.rl-grow';

 const play=(node,frames,duration,delay=0,iterations=Infinity)=>{
   const effect=node.animate(frames,{duration,delay,iterations,easing:'linear'});
   effect.pause();return effect;
 };
 function build(panel){
   const effects=[];
   const loop=(node,frames,duration,delay,iterations)=>{
     if(!node)return;
     node.style.transformBox='fill-box';node.style.transformOrigin='center';
     effects.push(play(node,frames.map(([offset,transform,opacity=1])=>({offset,transform,opacity,easing:'cubic-bezier(.32,0,.18,1)'})),duration,delay,iterations));
   };
   const all=q=>Array.from(panel.querySelectorAll(q));
   const svg=panel.querySelector('svg');
   if(panel.matches('.nw-five')){
     const invert=panel.dataset.reverse==='yes';
     const dirs=[[4,-11],[-4,-3],[1,11],[10,2],[-10,4]];
     all('path').forEach((p,i)=>{
       const [x,y]=dirs[i],angle=invert?-14:14;
       loop(p,[[0,'none'],[.13,'none'],[.34,'translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale(.93)'],[.51,'translate('+(-x*.07)+'px,'+(-y*.07)+'px)'],[.59,'none'],[1,'none']],4900,i*85+(invert?1200:0));
     });
   }else if(panel.matches('.pt-palette')){
     all('.pt-palette-chip').forEach((p,i)=>{loop(p,[[0,'scaleX(.02)'],[1,'none']],780,i*95,1);p.style.transformOrigin='left'});
   }else if(panel.matches('.pj-rhythm')){
     all('.pj-letter-rhythm').forEach((g,i)=>loop(g,[[0,'none'],[.07,'translateY(2px) scaleY(.94)'],[.17,'translateY(-8px) rotate(-4deg)'],[.25,'translateY(1px)'],[.31,'none'],[.55,'none'],[.62,'translateY(-4px)'],[.71,'none'],[1,'none']],3400,85*i));
     if(svg)svg.style.overflow='visible';
   }else if(panel.matches('.som-float')){
     if(svg)svg.style.overflow='visible';
     all('path').forEach((p,i)=>loop(p,[[0,'none'],[.12,'translateY(-3px) rotate(-5deg)'],[.24,'translateY(1px)'],[.31,'none'],[1,'none']],4100,i*95));
   }else if(panel.matches('.fl-round')){
     loop(svg,[[0,'none'],[.12,'rotate(-10deg)'],[.46,'rotate(366deg)'],[.56,'rotate(360deg)'],[1,'rotate(360deg)']],7900);
   }else if(panel.matches('.ae-breathe')){
     loop(svg,[[0,'none'],[.1,'translateY(4%) scale(1.06,.91)'],[.26,'translateY(-19%) rotate(12deg)'],[.39,'translateY(4%) scale(1.09,.9)'],[.5,'translateY(-4%) rotate(-3deg)'],[.6,'none'],[1,'none']],4600);
   }else if(panel.matches('.woo-emblem')){
     effects.push(play(svg,[{clipPath:'circle(75% at 50% 50%)',offset:0},{clipPath:'circle(16% at 50% 50%)',offset:.22},{clipPath:'circle(75% at 50% 50%)',offset:.58},{clipPath:'circle(75% at 50% 50%)',offset:1}],6100));
   }else if(panel.matches('.ouga-palette')){
     all('.ouga-color-mark').forEach((mark,i)=>{
       const moon=mark.querySelector('.moon'),roof=mark.querySelector('.roof');
       loop(moon,[[0,'none'],[.13,'translate(-26px,22px)',0],[.16,'translate(-22px,14px)',0],[.38,'translate(-3px,-4px)'],[.5,'none'],[1,'none']],5400,i*350);
       loop(roof,[[0,'none'],[.16,'scaleX(.75)'],[.38,'none'],[1,'none']],5400,i*350);
     });
   }else if(panel.matches('.bd-mark')){
     effects.push(play(svg,[{clipPath:'inset(-5%)',offset:0},{clipPath:'inset(-5% -5% -5% 105%)',opacity:0,offset:.17},{clipPath:'inset(-5% 105% -5% -5%)',opacity:0,offset:.1701},{clipPath:'inset(-5%)',opacity:1,offset:.55},{clipPath:'inset(-5%)',offset:1}],5500,panel.previousElementSibling?420:0));
     all('path').forEach(p=>{const x=(p.getBBox().x-svg.viewBox.baseVal.x)/svg.viewBox.baseVal.width;loop(p,[[0,'none'],[.17,'none'],[.29,'translateY(-1.5px)'],[.4,'none'],[1,'none']],5500,Math.max(0,x*1450))});
   }else if(panel.matches('.rl-grow')){
     all('.rl-part').forEach((p,i)=>{loop(p,[[0,'none'],[.18,'scaleY(.18)'],[.38,'scaleY(1.045)'],[.46,'none'],[1,'none']],5100,i*85);p.style.transformOrigin='bottom'});
   }
   return effects;
 }

 if(!('IntersectionObserver'in window)||!Element.prototype.animate)return;
 const active=new Map(),visible=new Set();
 function sync(node){
   if(reduce.matches){active.get(node)?.forEach(a=>a.cancel());active.delete(node);return}
   const show=visible.has(node)&&!document.hidden;
   if(show&&!active.has(node))active.set(node,build(node));
   active.get(node)?.forEach(a=>{if(a.playState!=='finished')show?a.play():a.pause()});
 }
 const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   if(isIntersecting)visible.add(target);else visible.delete(target);
   sync(target);
 }));
 function scan(){
   for(const n of active.keys())if(!n.isConnected){io.unobserve(n);visible.delete(n);active.delete(n)}
   document.querySelectorAll(targets).forEach(n=>{
     if(n.matches('img')){
       const reverse=n.src.includes('orange');
       const box=document.createElement('span');
       box.className='nw-five';box.style.cssText='display:block;width:100%';box.dataset.reverse=reverse?'yes':'no';
       box.setAttribute('role','img');box.setAttribute('aria-label',n.alt);
       box.innerHTML=boards[Number(reverse)];box.firstChild.style.cssText='display:block;width:100%;height:auto';
       const frame=n.closest('figure');if(frame){frame.style.aspectRatio='3 / 2';frame.style.border='0'}
       n.replaceWith(box);n=box;
     }
     io.observe(n);
   });
 }
 const root=document.querySelector('main');
 if(!root)return;
 new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches(targets)||n.querySelector(targets)))))scan()}).observe(root,{childList:true,subtree:true});
 document.addEventListener('visibilitychange',()=>visible.forEach(sync));
 reduce.addEventListener('change',()=>new Set([...active.keys(),...visible]).forEach(sync));
 scan();
})();
;(()=>{
 if(!('IntersectionObserver' in window))return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const palettes='.rl-palette,.ae-palette,.woo-palette,.cf-color,.pt-palette,.ouga-palette,.som-color,.pj-palette,.ch-palette,.op-palette,.fl-colors,.paper-chips,.pv-palette,.bd-colors,.sl-colors,.my-palette,.qs-palette,.gs-tones';
 const seen=new WeakSet();
 const watch=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting})=>{
 if(!isIntersecting)return;
 watch.unobserve(t);
 if(motion.matches||!t.animate)return;
 const photo=t.tagName==='IMG';
 (photo?[t]:Array.from(t.children)).forEach((el,i)=>{
 if(getComputedStyle(el).clipPath!=='none')return;
 el.animate([{clipPath:photo?'inset(0 0 12% 0)':'inset(0 92% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:photo?900:680,delay:Math.min(i,5)*85,easing:'cubic-bezier(.19,1,.22,1)',fill:'backwards'});
 });
 }),{threshold:.04});
 function scan(){document.querySelectorAll('.bc :is('+palettes+'),.bc figure img,.bc .nw-work-figure img').forEach(el=>{
 if(seen.has(el)||el.closest('header,.gs-board')||(el.tagName==='IMG'&&!/\.(webp|jpe?g|png)(\?|$)/i.test(el.src)))return;
 seen.add(el);watch.observe(el);
 })}
 scan();const observer=new MutationObserver(scan);observer.observe(document.body,{childList:true,subtree:true});setTimeout(()=>observer.disconnect(),30000);
})();