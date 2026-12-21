(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(!window.IntersectionObserver||!Element.prototype.animate)return;
 const done=new WeakSet(),effects=new Set();
 const play=(el,frames,ms,delay=0)=>{
  const a=el.animate(frames,{duration:ms,delay,fill:'backwards',easing:'cubic-bezier(.2,.72,.18,1)'});
  effects.add(a);a.onfinish=a.oncancel=()=>effects.delete(a);
 };
 reduce.addEventListener('change',()=>{if(reduce.matches)effects.forEach(a=>a.cancel())});
 const type='.pt-specimen,.ouga-type,.paper-spec,.fl-type-column,.sl-type-panel,.cf-type-specimen,.rl-spec,.op-type,.pv-type,.bd-line';
 const tones='.bd-colors,.paper-chips,.sl-colors,.fl-colors,.pt-palette,.ouga-palette,.ch-palette,.op-palette,.qs-palette,.ae-palette,.woo-palette,.rl-palette,.cf-color-tokens';
 const covers={ 'bc-paper':'polygon(0 0,0 0,0 100%,0 100%)','bc-blondy':'circle(0% at 50% 50%)','bc-ouga':'inset(50% 0 50% 0)','bc-fulim':'inset(0 48% 0 48%)','bc-selit':'circle(0% at 65% 45%)'};
 const io=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting})=>{
  if(!isIntersecting)return;
  io.unobserve(t);
  if(reduce.matches||!t.isConnected)return;
  const a=t.closest('.bc');
  if(!a)return;
  if(t.matches('.nw-work-hero')){
   const key=Object.keys(covers).find(k=>a.classList.contains(k));
   if(!key||key==='bc-selit'&&a.classList.length!==2)return;
   const from=covers[key],paper=key==='bc-paper';
   const frames=paper?['polygon(0 0,0 0,0 100%,0 100%)','polygon(0 0,88% 0,60% 100%,0 100%)','polygon(0 0,100% 0,100% 100%,0 100%)']:[from,from.startsWith('circle')?from.replace('0% at','90% at'):'inset(0 0 0 0)'];
   play(t,frames.map(clipPath=>({clipPath})),1150);
  }else if(t.matches('.bc-copy')){
   const title=t.querySelector('h2'),body=t.querySelector('.bc-text');
   if(title)play(title,[{opacity:.25,translate:'0 9px'},{opacity:1,translate:'0 0'}],560);
   if(body)play(body,[{opacity:.2,translate:'0 16px'},{opacity:1,translate:'0 0'}],720,70);
  }else if(t.matches(type)){
   const samples=t.querySelectorAll('.pt-specimen-sample,.pt-specimen-weight,.ouga-type-phrase,.ouga-type-letters,.paper-spec svg,.fl-type-example,.sl-type-example,.cf-type-aa,.op-type-line,.bd-line span, .pv-type strong,.rl-spec strong');
   [...(samples.length?samples:t.children)].forEach((el,i)=>{
    if(getComputedStyle(el).clipPath==='none')play(el,[{clipPath:'inset(-8% 100% -8% -4%)'},{clipPath:'inset(-8% -4% -8% -4%)'}],980,Math.min(i,7)*95);
   });
  }else if(t.tagName==='IMG'){
   play(t,[{opacity:.35,clipPath:'inset(0 0 18% 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],1100,t.previousElementSibling?140:0);
  }else{
   [...t.querySelectorAll('button')].forEach((el,i)=>{
    const label=el.querySelector('strong,b,.pt-palette-name,.ouga-color-name,span');
    if(label)play(label,[{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],620,250+i*100);
    play(el,[{boxShadow:'inset 0 0 0 0 #ffffff00'},{boxShadow:'inset 0 -6px 0 0 #ffffffaa'},{boxShadow:'inset 0 0 0 0 #ffffff00'}],1450,460+i*180);
   });
  }
 }),{threshold:0,rootMargin:'0px 0px -6% 0px'});
 function scan(){
  const a=document.querySelector('main .bc:not(.bc-botanical)');
  if(!a||done.has(a)||!a.querySelector('.bc-copy'))return;
  done.add(a);
  a.querySelectorAll(type+','+tones+',.nw-work-hero,.bd-photos>img,.qs-shot>img,.gs-row>img'+(a.matches('.bc-mayer')?'':',.bc-copy')).forEach(t=>io.observe(t));
 }
 const main=document.querySelector('main');
 if(main){new MutationObserver(scan).observe(main,{childList:true,subtree:true});scan()}
})();