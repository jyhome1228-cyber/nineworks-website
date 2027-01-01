/* NINEWORKS homepage project image sequences: hover-first + 4.2s rotation. */
(() => {
  'use strict';
  const root=document.querySelector('.nw-home-page');
  if(!root)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const cards=[...root.querySelectorAll('.nw-home-project')];

  const records=[];
  const brandRecords=[];
  const visibleBrands = new Set();
  const brandObserver = window.IntersectionObserver && new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (isIntersecting && target.isConnected) visibleBrands.add(target);
      else visibleBrands.delete(target);
    }
    syncMotion();
    rotateBrands();
  });
  function resetBrands(){
    brandObserver?.disconnect();
    visibleBrands.clear();
    brandRecords.length=0;
  }
  // Match the Branding archive: one representative preview, 5-second alternation, staggered starts.
  const brandingOffsets=window.nwHomeBrandSource?.autoPreview||{};
  function setupBrand(card,frame,primary,url,index){
    const id=new URL(card.querySelector('a').href).searchParams.get('work');
    card.dataset.homeBrand=id;
    if(!url)return;
    const preview=document.createElement('img');
    preview.className='nw-home-brand-preview';preview.alt='';preview.setAttribute('aria-hidden','true');
    preview.loading='lazy';preview.decoding='async';preview.fetchPriority='low';
    const record={frame,start:0,offset:(brandingOffsets[id]??0)*1000};
    const ready=()=>{frame.classList.add('nw-brand-preview-ready')};
    brandObserver?.observe(frame);
    preview.addEventListener('load',ready,{once:true});
    preview.addEventListener('error',()=>{frame.classList.remove('nw-brand-preview-ready','nw-brand-preview-visible');preview.remove();record.start=0},{once:true});
    frame.append(preview);
    const src=url.startsWith('http')||url.startsWith('/')?url:'/assets/images/'+url;
    if(window.nwLoadNear)window.nwLoadNear(preview,src,true);else preview.src=src;
    if(preview.complete&&preview.naturalWidth&&!record.start)ready();
    brandRecords.push(record);
  }
  const visible=new Set();
  function setup(card,index){
    const frame=card.querySelector('.nw-home-project-image');
    const primary=frame?.querySelector('img');
    if(!frame||!primary)return;
    const urls=(primary.dataset.homeFrames||primary.dataset.homeAlternate||'').split('|').map(x=>x.trim()).filter(Boolean);
    if(card.closest('[data-home-branding]')){
      setupBrand(card,frame,primary,urls[0],index);return;
    }
    if(!urls.length){
      frame.classList.add('nw-home-image-drift');
      return;
    }
    const previews=urls.map((url,n)=>{
      const img=document.createElement('img');
      img.className='nw-home-project-preview';
      img.alt='';
      img.setAttribute('aria-hidden','true');
      img.loading='lazy';
      img.decoding='async';
      img.fetchPriority='low';
      img.dataset.frameIndex=String(n);
      img.addEventListener('load',()=>{img.classList.add('is-loaded');if(record.index===n){img.classList.add('is-active');frame.classList.add('is-preview-visible')}},{once:true});
      img.addEventListener('error',()=>img.classList.add('is-failed'),{once:true});
      img.src=url.startsWith('http')?url:'/assets/images/'+url;
      frame.append(img);
      return img;
    });
    const record={card,frame,primary,previews,index:-1,hoverFirst:primary.dataset.homeHoverFirst==='true',hovered:false};
    records.push(record);
    const show=(n)=>{
      record.index=(n+previews.length)%previews.length;
      previews.forEach((img,i)=>img.classList.toggle('is-active',i===record.index&&img.classList.contains('is-loaded')));
      frame.classList.toggle('is-preview-visible',previews[record.index].classList.contains('is-loaded'));
    };
    record.show=show;
    const link=card.querySelector('a');
    link?.addEventListener('pointerenter',()=>{
      record.hovered=true;
      if(record.hoverFirst){show(0);frame.classList.add('is-hover-preview');}
    });
    link?.addEventListener('pointerleave',()=>{
      record.hovered=false;
      frame.classList.remove('is-hover-preview');
    });
    link?.addEventListener('focusin',()=>{
      record.hovered=true;
      if(record.hoverFirst){show(0);frame.classList.add('is-hover-preview');}
    });
    link?.addEventListener('focusout',()=>{
      record.hovered=false;
      frame.classList.remove('is-hover-preview');
    });
    frame.dataset.sequenceOrder=String(index);
  }
  cards.forEach(setup);
  const section=root.querySelector('[data-home-branding]');
  const grid=section?.querySelector('.nw-home-project-grid');
  const source=window.nwHomeBrandSource;
  if(grid && source && window.NW_FEATURED_SYNC){
    const {brandPresentation,autoPreview,brandingDisplayName}=source;
    const isConcept=work=>window.nwIsConceptWork?.(work)===true;
    const ids=Object.keys(autoPreview).filter(id=>brandPresentation[id]?.[1]&&!isConcept(id));
    for(let i=ids.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [ids[i],ids[j]]=[ids[j],ids[i]];
    }
    let first=true;
    window.NW_FEATURED_SYNC.connect({
      root:section,target:grid,flag:'featured',includeAll:true,
      filter:w=>!isConcept(w)&&ids.includes(w.id)&&[w.primaryCategory,...(w.filters||[]),...(w.categories||[])].some(c=>c==='branding'||c==='localbranding'),
      render(works,{base}){
        const byId=new Map(works.map(w=>[w.id,w]));
        const eligible=ids.filter(id=>byId.has(id));
        const key='nw-home-brands';
        const signature=()=>eligible.slice(0,9).sort().join(',');
        try{
          if(first && eligible.length>9 && sessionStorage.getItem(key)===signature()){
            const i=ids.indexOf(eligible[0]),j=ids.indexOf(eligible[9]);
            [ids[i],ids[j]]=[ids[j],ids[i]];
            [eligible[0],eligible[9]]=[eligible[9],eligible[0]];
          }
          sessionStorage.setItem(key,signature());
        }catch{}
        first=false;
        resetBrands();
        grid.replaceChildren(...eligible.slice(0,9).map((id,index)=>{
          const work=byId.get(id);
          const article=document.createElement('article');
          article.className='nw-home-project';
          article.innerHTML='<a><div class="nw-home-project-image"><img alt=""></div><div class="nw-home-project-meta"><h3></h3><p></p></div></a>';
          article.querySelector('a').href='/portfolio-detail.html?work='+encodeURIComponent(id)+'&from=home';
          article.querySelector('h3').textContent=brandingDisplayName(work);
          article.querySelector('p').textContent=window.NW_FEATURED_SYNC.describe(work,base.find(b=>b.id===id)).scope;
          const img=article.querySelector('img');
          img.loading=index===0?'eager':'lazy';
          if(index===0)img.fetchPriority='high';
          img.decoding='async';
          const [cover,alternate]=brandPresentation[id];
          img.dataset.homeFrames=alternate;
          if(window.nwLoadNear)window.nwLoadNear(img,cover);else img.src=cover;
          setupBrand(article,img.parentElement,img,img.dataset.homeFrames,index);
          return article;
        }));
        grid.hidden=false;
        queueMicrotask(syncMotion);
      },
      suspend(){resetBrands();grid.replaceChildren();queueMicrotask(syncMotion)}
    });
  }
  let active=true;
  function rotate(){
    if(document.hidden||!active||reduced.matches)return;
    records.forEach(record=>{
      if(!visible.has(record.card)||(record.hoverFirst&&record.hovered))return;
      record.show(record.index+1);
    });
  }
  const observer=('IntersectionObserver'in window)?new IntersectionObserver(entries=>{
    entries.forEach(({target,isIntersecting})=>{
      if(isIntersecting)visible.add(target);else visible.delete(target);
    });
    syncMotion();
  },{threshold:.08}):null;
  if(observer)records.forEach(({card})=>observer.observe(card));else records.forEach(({card})=>visible.add(card));
  let timer=0,brandTimer=0;
  function rotateBrands(){
    if(document.hidden)return;
    const now=Date.now();
    const paused=reduced.matches||document.getElementById('nw-opening');
    brandRecords.forEach(record=>{
      const {frame,offset}=record;
      if(paused||(brandObserver&&!visibleBrands.has(frame))||!frame.classList.contains('nw-brand-preview-ready')){
        if(record.start)frame.classList.remove('nw-brand-preview-visible');
        record.start=0;
        return;
      }
      if(!record.start)record.start=now;
      const show=Math.floor(Math.max(0,now-record.start-offset)/5000)%2===1;
      frame.classList.toggle('nw-brand-preview-visible',show);
    });
  }
  // A browser back navigation can restore this document and its cleared timers.
  function syncMotion(){
    const run=active&&!document.hidden&&!reduced.matches;
    const packageActive=run&&records.some(r=>r.card.isConnected&&visible.has(r.card));
    const brandsInView=()=>brandRecords.some(r=>r.frame.isConnected&&(!brandObserver||visibleBrands.has(r.frame)));
    const brandActive=run&&brandsInView();
    if(!packageActive){clearInterval(timer);timer=0}
    else if(!timer)timer=setInterval(rotate,4200);
    if(!brandActive){clearInterval(brandTimer);brandTimer=0;if(!document.hidden)rotateBrands()}
    else if(!brandTimer){
      rotateBrands();
      brandTimer=setInterval(()=>{
        rotateBrands();
        if(!brandsInView()){clearInterval(brandTimer);brandTimer=0}
      },250);
    }
  }
  document.addEventListener('visibilitychange',syncMotion);
  reduced.addEventListener?.('change',syncMotion);
  window.addEventListener('pagehide',()=>{active=false;syncMotion()});
  window.addEventListener('pageshow',event=>{if(event.persisted){active=true;syncMotion()}});
  syncMotion();
})();
