(()=>{
  const root=document.querySelector('[data-works-root="detail"]');
  if(!root||!window.IntersectionObserver||!Element.prototype.animate)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const effects=new Set();
  const mobile=matchMedia('(max-width: 760px)');
  const tokens=getComputedStyle(document.documentElement);
  const ease=tokens.getPropertyValue('--nw-ease').trim()||'cubic-bezier(.22,1,.36,1)';
  const step=parseFloat(tokens.getPropertyValue('--nw-step'))||72;
  const titleTime=parseFloat(tokens.getPropertyValue('--nw-type-time'))||600;
  const copyTime=parseFloat(tokens.getPropertyValue('--nw-copy-time'))||520;
  function play(el,frames,duration,delay=0){
    const a=el.animate(frames,{duration,delay,fill:'backwards',easing:ease});
    effects.add(a);
    a.onfinish=a.oncancel=()=>effects.delete(a);
  }
  const cancel=()=>effects.forEach(a=>a.cancel());
  reduced.addEventListener?.('change',()=>{if(reduced.matches)cancel()});
  window.addEventListener('pagehide',cancel);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});

  const type='.pt-specimen,.ouga-type,.paper-spec,.fl-type-column,.sl-type-panel,.cf-type-specimen,.rl-spec,.op-type,.pv-type,.bd-line';
  const tones='.bd-colors,.paper-chips,.sl-colors,.fl-colors,.pt-palette,.ouga-palette,.ch-palette,.op-palette,.qs-palette,.ae-palette,.woo-palette,.rl-palette,.cf-color-tokens';
  const covers={'bc-paper':'polygon(0 0,0 0,0 100%,0 100%)','bc-blondy':'circle(0% at 50% 50%)','bc-ouga':'inset(50% 0 50% 0)','bc-fulim':'inset(0 48% 0 48%)','bc-selit':'circle(0% at 65% 45%)'};
  function artwork(t){
    if(t.matches('.nw-work-hero')){
      const article=t.closest('.bc');
      if(article?.hasAttribute('data-nw-brand-quality')||article?.hasAttribute('data-nw-vector-qa')){play(t,[{opacity:.9,translate:'0 4px'},{opacity:1,translate:'0 0'}],520);return;}
      if(!article||article.classList.length===1){
        play(t,[{opacity:.45,translate:'0 12px'},{opacity:1,translate:'0 0'}],620);
        return;
      }
      const key=Object.keys(covers).find(k=>article.classList.contains(k));
      if(!key||key==='bc-selit'&&article.classList.length!==2)return;
      const from=covers[key];
      const frames=key==='bc-paper'?[from,'polygon(0 0,88% 0,60% 100%,0 100%)','polygon(0 0,100% 0,100% 100%,0 100%)']:[from,from.startsWith('circle')?from.replace('0% at','90% at'):'inset(0 0 0 0)'];
      play(t,frames.map(clipPath=>({clipPath})),740);
    }else if(t.matches(type)){
      const samples=t.querySelectorAll('.pt-specimen-sample,.pt-specimen-weight,.ouga-type-phrase,.ouga-type-letters,.paper-spec svg,.fl-type-example,.sl-type-example,.cf-type-aa,.op-type-line,.bd-line span,.pv-type strong,.rl-spec strong');
      [...(samples.length?samples:t.children)].forEach((el,i)=>{
        if(getComputedStyle(el).clipPath==='none')play(el,[{clipPath:'inset(-8% 100% -8% -4%)'},{clipPath:'inset(-8% -4% -8% -4%)'}],680,Math.min(i,3)*step);
      });
    }else if(t.tagName==='IMG'){
      play(t,[{opacity:.75,translate:'0 6px'},{opacity:1,translate:'0 0'}],540,t.previousElementSibling?step:0);
    }else{
      t.querySelectorAll('button').forEach((button,i)=>{
        const label=button.querySelector('strong,b,.pt-palette-name,.ouga-color-name,span');
        if(label)play(label,[{opacity:.1,translate:'0 12px'},{opacity:1,translate:'0 0'}],520,Math.min(i,3)*step);
      });
    }
  }

  // Observe paragraphs, not whole columns. Stagger only visible siblings in the same frame.
  const groups=new WeakMap();
  const onIntersect=(entries,observer)=>{
    const counts=new Map();
    const lead=document.getElementById('nw-brand-entry')?185:0;
    const readable=Boolean(root.querySelector('.bc[data-nw-brand-quality],.nw-general-case'));
    for(const {target:t,isIntersecting} of entries){
      if(!isIntersecting)continue;
      observer.unobserve(t);
      if(reduced.matches||document.hidden||!t.isConnected||t.matches(':focus-within'))continue;
      const group=groups.get(t);
      if(!group){artwork(t);continue}
      const index=counts.get(group)||0;
      counts.set(group,index+1);
      const heading=t.matches('h1,h2,h3');
      // Brand copy must remain readable during fast scrolling. Keep the same
      // rise/ease rhythm, but start slightly faded instead of fully clipped.
      if(readable){
        const small=mobile.matches;
        const frames=[{opacity:small ? .72 : .55,translate:small?'0 4px':'0 8px'},{opacity:1,translate:'0 0'}];
        const delay=Math.min(index,2)*(small?36:step);
        play(t,frames,heading?(small?340:460):(small?300:400),delay);
        continue;
      }
      const frames=heading?[
        {opacity:0,translate:'0 var(--nw-rise,16px)',clipPath:'inset(-.25em -.35em 96%)'},
        {opacity:1,translate:'0 0',clipPath:'inset(-.25em -.35em -.25em)'}
      ]:[{opacity:0,translate:'0 calc(var(--nw-rise,16px) * .7)'},{opacity:1,translate:'0 0'}];
      play(t,frames,heading?titleTime:copyTime,lead+Math.min(index,3)*step);
    }
  };
  const normalIo=new IntersectionObserver(onIntersect,{rootMargin:'0px 0px 12px 0px'});
  const brandIo=new IntersectionObserver(onIntersect,{rootMargin:'0px 0px 96px 0px'});

  const copyBlocks='.bc-meta,.project-brief,.bc-copy,.nw-work-intro,.nw-work-sidebar-section,.nw-work-overview,.nw-work-chapter-copy,.nw-work-next-step,.nw-work-spec';
  const copyParts=':scope > :is(h1,h2,h3,p,ul,dl,.brief-copy,.brief-tags,.brief-chips),:scope > .bc-text > :is(h3,p,ul)';
  let current;
  function scan(){
    const article=root.querySelector('.bc,.nw-work-layout');
    if(!article||article===current)return;
    current=article;
    normalIo.disconnect();brandIo.disconnect();
    const io=article.matches('.bc[data-nw-brand-quality],.nw-general-case')?brandIo:normalIo;
    root.querySelectorAll(copyBlocks).forEach(block=>{
      // These stories have their own text sequences.
      if(block.matches('.bc-copy')&&block.closest('.bc-botanical,.bc-mayer,.bc-reading'))return;
      const group=block.matches('.bc-meta,.project-brief')?root:block;
      block.querySelectorAll(copyParts).forEach(part=>{
        groups.set(part,group);
        io.observe(part);
      });
    });
    article.querySelectorAll(type+','+tones+',.nw-work-hero,.bd-photos>img,.qs-shot>img,.gs-row>img').forEach(t=>io.observe(t));
  }
  // Start copy as the brand panel lifts. Removing it early must never leave hidden text.
  function start(){
    new MutationObserver(scan).observe(root,{childList:true});
    scan();
  }
  const panel=document.getElementById('nw-brand-entry');
  if(!panel||panel.hasAttribute('data-revealing')){start();return}
  const intro=new MutationObserver(()=>{
    if(panel.isConnected&&!panel.hasAttribute('data-revealing'))return;
    intro.disconnect();
    start();
  });
  intro.observe(panel,{attributes:true,attributeFilter:['data-revealing']});
  intro.observe(document.body,{childList:true});
})();
