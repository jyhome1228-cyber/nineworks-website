/* Keep the curated presentation while applying published CMS content and visibility. */
(() => {
  'use strict';
  const brandPresentation = {'ouga-x-monggo':['/assets/images/ouga-x-monggo/cover.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/34776e47646ad.png'],'myungwon-museum':['/assets/images/myungwon-museum/cover.svg',"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/e2077cb6c2a5a.png"],haveaseat:['/assets/images/haveaseat/cover.svg','/assets/images/haveaseat/02.jpg'],alsole:['/assets/images/alsole/cover.svg',"https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021931-0k8a2922-844a5da7.webp"],viva:['/assets/images/viva/cover.svg','/assets/images/viva/mockups/city-billboard.webp'],'world-cross':['/assets/images/world-cross/cover.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/a0b3f45f7103d.png'],'muscovy-duvet':['/assets/images/muscovy-duvet/cover.svg?v=guide-system','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d3559db284483.png'],'milk-please':['/assets/images/milk-please/card.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/214073ab81ba1.png'],pausenality:['/assets/images/pausenality/card.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/95cbed01e9290.png'],'leanbody-lab':['/assets/images/leanbody-lab/card.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/502a37fac317b.png'],'make-pasta':['/assets/images/make-pasta/card.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/44f015c81f66d.png'],'pizza-mama':['/assets/images/pizza-mama/card.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/eef218ae49446.png'],yoriko:['/assets/images/yoriko/card-v3.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/3ad11424e6677.png'],'1616-brunch-coffee':['/assets/images/1616/card.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/8f2a2a999d18d.png'],'hi-protein':['/assets/images/hi-protein/card.svg?v=2','/assets/images/hi-protein/12.webp'],'roasting-visor':['/assets/images/roasting-visor/card.svg','/assets/images/package/261218/b11.webp'],'dreamhanger':['/assets/images/dreamhanger/card.svg','/assets/images/dreamhanger/package.svg'],'acliv':['/assets/images/acliv/card.svg',"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/4c61d6753f0e9.png"],'terracle':['/assets/images/terracle/card.svg','/assets/images/terracle/portfolio/terracle-09.webp'],'dev-coffee':['/assets/images/dev-coffee/card.svg','/assets/images/dev-coffee/photo-00.webp'],mohb:['/assets/images/mohb/thumbnail.svg','/assets/images/mohb/portfolio/mohb-05.webp'],aromachemi:['/assets/images/aromachemi/thumbnail.svg','/assets/images/aromachemi/portfolio/aroma-work-07.webp'],'blackpool-fc':['/assets/images/blackpool-fc/cover.svg','/assets/images/blackpool-fc/home-crest.webp'],'reading-fc':['/assets/images/reading-fc/cover.svg?v=reading6','/assets/images/reading-fc/kit-crest.webp'],geongangmi:['/assets/images/geongangmi/card.svg','/assets/images/geongangmi/portfolio/ggm-01.webp'],toylub:['/assets/images/toylub/card.svg','/assets/images/toylub/studio1.webp'],jewood:['/assets/images/jewood/card.svg','/assets/images/jewood/0.webp'],eat:['/assets/images/eat/percent-coral.svg','/assets/images/eat/eat-0.webp'],'west-bromwich-albion':['/assets/images/west-bromwich-albion/cover.svg?v=vector2','/assets/images/west-bromwich-albion/throstle-panel.svg?v=vector2'],hurbi:['/assets/images/hurbi/cover.svg','/assets/images/hurbi/hurbi-3.webp'],'tythonic-industries':['/assets/images/tythonic/cover.svg','https://cdn.imweb.me/upload/S20260219b829e728b3f2e/7a86d482ee933.png'],'we-bring':['/assets/images/we-bring/signature.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/089fe195a5ec3.png'],chajang:['/assets/images/chajang/card.svg','https://cdn.imweb.me/upload/S2023030963558ef55ba8e/5141a6fc25a19.png'],'coventry-city-fc':['/assets/images/coventry/cover.svg','/assets/images/coventry/coventry-04.webp'],seolgadang:['/assets/images/seolgadang/seol-card.svg','/assets/images/seolgadang/04.webp'],'breeze-coffee':['/assets/images/breeze-coffee/card.svg','/assets/images/breeze-coffee/sign.webp'],botanical:['/assets/images/botanical/card.svg','/assets/images/botanical/pump.jpg'],'greedy-scent':['/assets/images/greedy-scent/cover.svg','/assets/images/greedy-scent/4e.jpg'],'quest-school':['/assets/images/quest-school/cover.svg','/assets/images/quest-school/friends.svg'],mayer:["/assets/images/mayer/cover.svg","/assets/images/mayer/01.webp"],"taepyung-branding":["/assets/images/taepyung/identity.svg","https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/3f0fd784cf0df.png"],"privion":["/assets/images/privion/cover.svg","/assets/images/privion/radar.webp"],"blondy":["/assets/images/blondy/cover.svg","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/54b3db912601b.png"],"selit":["/assets/images/selit/cover.svg?v=20261220.51","/assets/images/selit/exterior-sign.webp"],"fulim":["/assets/images/fulim/cover.svg","/assets/images/fulim/store-interior.webp"],"cfinder":["/assets/images/cfinder/cover-clean.svg","/assets/images/cfinder/characters-display.webp"],"pentagon":["/assets/images/pentagon/cover-orange.svg","/assets/images/pentagon/symbol-board-white.svg"],"ouga":["/assets/images/ouga/cover-green.svg","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/7b326d236b1ba.png"],"somsomlike":["/assets/images/somsomlike/cover-blue.svg","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/ee20915f90ae8.png"],"pajama-jam":["/assets/images/pajama-jam/cover-purple.svg","/assets/images/pajama-jam/logo-sign.webp"],"wooje-stay":["/assets/images/wooje-stay/cover.svg","/assets/images/wooje-stay/lobby.webp"],"aesost-branding":["/assets/images/aesost/cover.svg","/assets/images/aesost/interior.webp"],"relim-branding":["/assets/images/relim/cover.svg","/assets/images/relim/pool-cafe.webp"],"chapter":["/assets/images/chapter/cover.svg","/assets/images/chapter/bag-and-boxes.webp"],"1plan":["/assets/images/1plan/cover.svg?v=20261220.43","https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d9d41269d7313.jpeg"]};
  // Alternate each available brand cover and preview every five seconds.
  // Offset the first switch so the grid never changes all at once.
  const autoPreview = {'ouga-x-monggo':1.2,'myungwon-museum':0,alsole:1.5,viva:0,'world-cross':0,'muscovy-duvet':3.1,'milk-please':2.7,pausenality:2.25,'leanbody-lab':2.45,'make-pasta':3.4,'pizza-mama':2.8,yoriko:2.15,'1616-brunch-coffee':2.6,'hi-protein':3.15,'roasting-visor':2.9,'dreamhanger':2.65,'acliv':2.4,'terracle':2.1,'dev-coffee':2.8,mohb:2.35,aromachemi:3.65,'blackpool-fc':1.3,'reading-fc':0,geongangmi:1.7,toylub:1.4,jewood:2.4,eat:1.85,hurbi:2.1,'we-bring':3.1,chajang:2.6,seolgadang:1.6,'breeze-coffee':3.9,botanical:3.2,'greedy-scent':2.5,'quest-school':1.9,mayer:2.9,"taepyung-branding":.45,"privion":2.2,"blondy":1.6,"selit":4,"fulim":3.5,"cfinder":0,"pentagon":1.25,"wooje-stay":2.5,"ouga":3.75,"aesost-branding":0.75,"relim-branding":2,"somsomlike":3.25,"pajama-jam":4.5,"chapter":2.75,"1plan":1.75};
  const brandNameOverrides = {
    'ouga-x-monggo':'OUGA × MONGGO',
    'myungwon-museum':'INK MEMORIES',
    'blackpool-fc':'Blackpool FC',
    'reading-fc':'Reading FC',
    'hollys': 'HOLLYS',
    'gong-cha': 'GONG CHA',
    'relim-branding': 'RE:LIM',
    'west-bromwich-albion': 'West Bromwich Albion',
    'aesost-branding': 'AESOST',
    'coventry-city-fc': 'Coventry City FC',
    'laff': 'LAFF',
    'taepyung-branding': 'TAEPYUNG PAPER',
    'tythonic-industries': 'TYTHONIC INDUSTRIES',
    'pentagon': 'PENTAGON',
    'chapter': 'CHAPTER'
  };
  if (document.querySelector('.nw-home-page [data-home-branding]')) {
    // Home cards use the same click origin and session handoff as the branding grid.
    const home = document.querySelector('[data-home-branding]');
    let entry;
    const closeEntry=()=>{entry?.remove();entry=null};
    addEventListener('pagehide',closeEntry);
    home.addEventListener('click',event=>{
      const link=event.target.closest('a[href]');
      if(!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target==='_blank' || matchMedia('(prefers-reduced-motion:reduce)').matches)return;
      const url=new URL(link.href);
      const id=url.searchParams.get('work');
      if(url.origin!==location.origin || url.pathname!=='/portfolio-detail.html' || !['haveaseat','world-cross','viva','alsole','myungwon-museum','ouga-x-monggo'].includes(id))return;
      if(!Element.prototype.animate)return;
      event.preventDefault();
      if(entry)return;
      const box=link.getBoundingClientRect();
      const x=event.detail?event.clientX:box.left+box.width/2,y=event.detail?event.clientY:box.top+box.height/2;
      const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+2;
      const panel=entry=document.createElement('div');
      panel.setAttribute('aria-hidden','true');
      panel.style.cssText='position:fixed;inset:0;background:#1D2B6C;z-index:2147483646;display:grid;place-items:center';
      const logo=new Image();
      if(id==='viva')panel.style.background='#CCFF00';
      if(id==='haveaseat')panel.style.background='#4B443E';
      if(id==='alsole')panel.style.background='#EC722A';
      if(id==='myungwon-museum')panel.style.background='#242424';
      if(id==='ouga-x-monggo')panel.style.background='#FDDC01';
      logo.alt='';logo.src='/assets/images/'+id+'/logo-safe.svg';
      logo.style.cssText='width:min(56vw,268px);max-height:46vh;object-fit:contain';
      if(id==='myungwon-museum')logo.style.width='min(22vw,132px)';
      if(id==='ouga-x-monggo')logo.style.width='min(53vw,268px)';
      panel.append(logo);document.body.prepend(panel);
      panel.animate([0,radius].map(r=>({clipPath:`circle(${r}px at ${x}px ${y}px)`})),{duration:510,easing:'cubic-bezier(.55,0,.18,1)'});
      logo.animate([{opacity:0,transform:'translateY(12px) scale(.93)'},{opacity:1,transform:'none'}],{delay:270,duration:450,fill:'both',easing:'cubic-bezier(.18,.8,.25,1)'});
      setTimeout(()=>{
        if(entry!==panel)return;
        try{sessionStorage.setItem('nw-entry',JSON.stringify([id,Date.now()]))}catch{}
        location.assign(url.href);
      },900);
      setTimeout(()=>{if(entry===panel)closeEntry()},9000);
    });
    window.nwHomeBrandSource = {brandPresentation, autoPreview, brandingDisplayName};
    return;
  }
  const grid = document.querySelector('.nw-selected-grid');
  const root = grid?.closest('.nw-selected-collection');
  if (!grid || !root) return;
  const conceptPage = document.body.classList.contains('nw-concept-page');
  const isConcept = work => window.nwIsConceptWork?.(work) === true;
  const origin = conceptPage ? 'concept' : 'selected';
  const tools = !conceptPage && root.querySelector('[data-brand-tools]');
  const search = tools && tools.querySelector('[data-brand-search]');
  const sort = tools && tools.querySelector('[data-brand-sort]');
  const clear = tools && tools.querySelector('[data-brand-clear]');
  const count = tools && tools.querySelector('[data-brand-count]');
  const note = tools && tools.querySelector('[data-brand-sort-note]');
  const empty = tools && root.querySelector('[data-brand-empty]');
  let latestViews=[], discovery=null, loading=null, composing=false, discoveryFailed=false;
  const normalize = value=>String(value||'').normalize('NFKC').toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
  function readSearch(){ if(!tools)return; const params=new URLSearchParams(location.search); search.value=params.get('q')||'';sort.value=['name','match'].includes(params.get('sort'))?params.get('sort'):'default'; }
  function writeSearch(){const url=new URL(location.href);url.hash='';if(search.value.trim())url.searchParams.set('q',search.value.trim());else url.searchParams.delete('q');if(sort.value!=='default')url.searchParams.set('sort',sort.value);else url.searchParams.delete('sort');history.replaceState(history.state,'',url.href);}
  function applySearch(){
    if(!tools || tools.hidden)return;const query=search.value.trim(), words=query.split(/\s+/).map(normalize).filter(Boolean), whole=normalize(query);
    let views=latestViews.filter(view=>!words.length || view.searchText.includes(whole)||words.every(word=>view.searchText.includes(word)));
    note.hidden=sort.value!=='match';note.textContent='';
    if(sort.value==='name')views.sort((a,b)=>a.title.localeCompare(b.title,'ko',{numeric:true,sensitivity:'base'}));
    if(sort.value==='match'){
      if(discovery){const rank=discovery.tasteRank(views);views=rank.items;note.textContent=discovery.tasteMessage(rank);}
      else if(discoveryFailed){note.textContent='취향 정보를 불러오지 못했습니다. 기본 순서로 표시합니다.';}
      else{note.textContent='좋아요 기반 취향을 확인하고 있습니다.';loading ||= import('/assets/js/portfolio-discovery.js?v=20261226.journey7').then(module=>{discovery=module;applySearch()}).catch(()=>{discoveryFailed=true;if(sort.value==='match')note.textContent='취향 정보를 불러오지 못했습니다. 기본 순서로 표시합니다.';});}
    }
    const cards=new Map([...grid.querySelectorAll('[data-selected-project]')].map(card=>[card.dataset.selectedProject,card]));
    const visible=new Set(views.map(view=>view.id));
    for(const [id,card] of cards){card.hidden=!visible.has(id);const anchor=card.querySelector('.nw-selected-card-link');const url=new URL(anchor.href,location.origin);if(query)url.searchParams.set('q',query);else url.searchParams.delete('q');if(sort.value!=='default')url.searchParams.set('sort',sort.value);else url.searchParams.delete('sort');anchor.href=url.pathname+url.search;}
    for(const view of views){const card=cards.get(view.id);if(card)grid.append(card);}
    count.textContent=(query?'검색 결과 ':'전체 ')+views.length+'건';clear.hidden=!query;empty.hidden=views.length!==0;
  }
  if(tools){readSearch();search.addEventListener('compositionstart',()=>{composing=true});search.addEventListener('compositionend',()=>{composing=false;writeSearch();applySearch()});search.addEventListener('input',e=>{if(!composing&&!e.isComposing){writeSearch();applySearch()}});clear.addEventListener('click',()=>{search.value='';writeSearch();applySearch();search.focus()});sort.addEventListener('change',()=>{writeSearch();applySearch()});window.addEventListener('popstate',()=>{readSearch();applySearch()});window.addEventListener('nw:likes',()=>{if(sort.value==='match')applySearch()});}
  let anchorPending = Boolean(location.hash), anchorFrame = 0, waitingModal = null;
  function afterModalClose() { waitingModal = null; restoreAnchor(); }
  function restoreAnchor() {
    if (!anchorPending || grid.hidden) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
    if (!id.startsWith('work-')) { anchorPending = false; return; }
    const target = document.getElementById(id), hash = location.hash;
    if (!target || !grid.contains(target)) return;
    if (target.hidden && tools){search.value='';const address=new URL(location.href);address.searchParams.delete('q');history.replaceState(history.state,'',address.href);applySearch();}
    cancelAnimationFrame(anchorFrame);
    anchorFrame = requestAnimationFrame(() => {
      if (grid.hidden || !target.isConnected || location.hash !== hash) return;
      const modal = document.querySelector('dialog[open]');
      if (modal) {
        if (waitingModal !== modal) {
          waitingModal?.removeEventListener('close', afterModalClose);
          waitingModal = modal;
          modal.addEventListener('close', afterModalClose, { once: true });
        }
        return;
      }
      waitingModal?.removeEventListener('close', afterModalClose);
      waitingModal = null;
      target.scrollIntoView({ block: 'center', behavior: 'instant' });
      target.querySelector('.nw-selected-card-link')?.focus({ preventScroll: true });
      anchorPending = false;
    });
  }
  window.addEventListener('hashchange', () => { anchorPending = true; restoreAnchor(); });
  // Native fragment navigation may clear the card focus after the grid has rendered.
  if (conceptPage && location.hash.startsWith('#work-')) {
    const initialHash = location.hash;
    window.addEventListener('pageshow', event => {
      if (event.persisted) return;
      requestAnimationFrame(() => {
        if (location.hash !== initialHash || document.activeElement !== document.body || grid.hidden || document.querySelector('dialog[open]')) return;
        const card = document.getElementById(initialHash.slice(1));
        if (!card || !grid.contains(card) || card.hidden) return;
        const bounds = card.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < innerHeight) card.querySelector('.nw-selected-card-link')?.focus({preventScroll:true});
      });
    }, {once:true});
  }
  const originalCards = [...grid.querySelectorAll('[data-selected-project]')];
  const originals = new Map(originalCards.map(card => [card.dataset.selectedProject, {
    template: card.cloneNode(true),
    title: card.querySelector('h2')?.textContent.trim() || '',
    scope: card.querySelector('.nw-selected-scope')?.textContent.trim() || '',
    thumbnail: card.querySelector('[data-selected-cover]')?.dataset.coverSrc || card.querySelector('[data-selected-cover]')?.getAttribute('src') || '',
    imageAlt: card.querySelector('[data-selected-cover]')?.getAttribute('alt') || ''
  }]));
  const metadata = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(node => {
    try {
      const data = JSON.parse(node.textContent);
      return data['@type'] === 'CollectionPage' ? [{ node, data }] : [];
    } catch (_) { return []; }
  });
  function updateMetadata(views) {
    metadata.forEach(({ node, data }) => {
      data.mainEntity = {
        '@type': 'ItemList', numberOfItems: views.length,
        itemListElement: views.map((view, index) => {
          const item = { '@type': 'CreativeWork', name: view.title, url: new URL('/portfolio-detail.html?work=' + encodeURIComponent(view.id), document.baseURI).href };
          if (view.thumbnail) item.image = new URL(view.thumbnail, document.baseURI).href;
          return { '@type': 'ListItem', position: index + 1, item };
        })
      };
      node.textContent = JSON.stringify(data);
    });
  }
  function attachImageFallback(image, id) {
    const media=image.closest('.nw-selected-media');
    const title=media?.querySelector('.nw-selected-fallback');
    if(!media||!title)return;
    let attempted=false;
    const original=image.dataset.nwSrc || image.getAttribute('src');
    const known=brandPresentation[id]?.[0];
    const safe=known&&/\.svg(?:\?|$)/i.test(known)&&!['blackpool-fc','reading-fc','west-bromwich-albion','tythonic-industries','coventry-city-fc'].includes(id)
      ? id==='muscovy-duvet'?'/assets/images/muscovy-duvet/lockup.svg?v=guide-system':known.split('/').slice(0,-1).join('/')+'/logo-safe.svg?v=20261227.vectorqa1'
      : null;
    const showTitle=()=>{
      image.hidden=true;
      media.classList.add('is-unavailable');
      title.hidden=false;
    };
    const loaded=()=>{image.hidden=false;media.classList.remove('is-unavailable');title.hidden=true};
    const fallback=()=>{
      if(safe&&!attempted&&original!==safe){
        attempted=true;
        image.hidden=false;title.hidden=true;image.style.objectFit='contain';image.style.width='72%';image.style.height='72%';image.style.transform='none';
        image.src=safe;
      }else showTitle();
    };
    image.addEventListener('load',loaded);
    image.addEventListener('error',fallback);
    if(!original)showTitle();else if(!image.dataset.nwSrc&&image.complete&&image.currentSrc&&!image.naturalWidth)fallback();
  }
  function createCard(view, index) {
    const template = originals.get(view.id)?.template || originalCards[0];
    const card = template ? template.cloneNode(true) : document.createElement('article');
    if (!template) {
      card.className = 'nw-selected-card';
      card.innerHTML = '<a class="nw-selected-card-link"><div class="nw-selected-media"><img data-selected-cover decoding="async"><span class="nw-selected-fallback" hidden></span></div><div class="nw-selected-copy"><h2></h2><p class="nw-selected-scope"></p></div></a>';
    }
    card.id = 'work-' + view.id;
    card.dataset.selectedProject = view.id;
    const link = card.querySelector('.nw-selected-card-link');
    const title = card.querySelector('h2');
    const scope = card.querySelector('.nw-selected-scope');
    title.id = 'selected-title-' + view.id;
    title.textContent = view.title;
    scope.id = 'selected-scope-' + view.id;
    scope.textContent = view.scope;
    scope.hidden = !view.scope;
    link.href = window.NW_FEATURED_SYNC.detailHref(view.id, origin);
    link.setAttribute('aria-labelledby', title.id);
    if (view.scope) link.setAttribute('aria-describedby', scope.id);
    else link.removeAttribute('aria-describedby');
    const media = card.querySelector('.nw-selected-media');
    media.classList.remove('is-unavailable');
    const fallback = media.querySelector('.nw-selected-fallback');
    fallback.textContent = view.title;
    fallback.hidden = true;
    const image = media.querySelector('[data-selected-cover]');
    image.hidden = false;
    image.alt = view.imageAlt;
    image.dataset.coverFit = view.coverFit;
    image.dataset.coverPosition = view.coverPosition;
    const firstRow = window.innerWidth > 900 ? 3 : window.innerWidth > 560 ? 2 : 1;
    image.setAttribute('loading', index < firstRow ? 'eager' : 'lazy');
    image.setAttribute('fetchpriority', index === 0 ? 'high' : 'auto');
    if (view.thumbnail && index >= firstRow && window.nwLoadNear) window.nwLoadNear(image,view.thumbnail);
    else if (view.thumbnail && window.nwSetCardImage) window.nwSetCardImage(image,view.thumbnail);
    else if (view.thumbnail) image.src = view.thumbnail;
    else image.removeAttribute('src');
    attachImageFallback(image,view.id);
    const presentation = brandPresentation[view.id];
    const automatic = Object.prototype.hasOwnProperty.call(autoPreview, view.id);
    if (presentation) media.classList.add('nw-logo-cover');
    if (presentation?.[1]) {
      const preview = document.createElement('img');
      preview.className='woo-selected-preview'; preview.alt=''; preview.setAttribute('aria-hidden','true');
      preview.loading = 'lazy'; preview.decoding='async';
      if (automatic) { media.classList.add('nw-auto-preview'); media.dataset.previewOffset = autoPreview[view.id]; }
      preview.onload=()=>{media.classList.add('woo-preview-ready');};
      preview.onerror=()=>{media.classList.remove('woo-preview-ready'); preview.remove();};
      if (window.nwLoadNear) window.nwLoadNear(preview,presentation[1],true);
      else preview.src=presentation[1];
      media.append(preview); if(preview.complete && preview.naturalWidth) preview.onload();
    }
    return card;
  }
  function brandingDisplayName(work) {
    if (brandNameOverrides[work.id]) return brandNameOverrides[work.id];
    const client = typeof work.client === 'string' ? work.client.trim() : '';
    if (client) return client.split('/')[0].trim();
    return (work.title || work.id).replace(/\\s+(브랜드 아이덴티티|기업 브랜딩|기업브랜딩|콘셉트)$/,'').trim();
  }
  function renderWorks(works, context) {
    const focusedCard = document.activeElement?.closest?.('[data-selected-project]');
    const hadFocus = focusedCard && grid.contains(focusedCard);
    const previousCards = [...grid.querySelectorAll('[data-selected-project]')];
    const previousIndex = Math.max(0, previousCards.indexOf(focusedCard));
    const focusedId = focusedCard?.dataset.selectedProject;
    const base = new Map(context.base.map(work => [work.id, work]));
    // Keep the completed logo-cover projects together, ahead of the remaining archive.
    // Preserve CMS ordering and visibility within each group.
    const hasCompletedCover = work => Object.prototype.hasOwnProperty.call(brandPresentation, work.id) || work.id === 'taepyung-branding';
    const orderedWorks = [...works.filter(hasCompletedCover), ...works.filter(work => !hasCompletedCover(work))];
    const views = orderedWorks.map(work => ({ ...window.NW_FEATURED_SYNC.describe(work, base.get(work.id), originals.get(work.id)), title: brandingDisplayName(work), searchText:normalize([brandingDisplayName(work),work.id,work.title,work.client,work.scope,work.subtitle,...(Array.isArray(work.aliases)?work.aliases:[]),...(Array.isArray(work.keywords)?work.keywords:[])].filter(Boolean).join(' ')) }));
    for (const view of views) if (brandPresentation[view.id]) { view.thumbnail = brandPresentation[view.id][0]; view.coverFit = 'cover'; view.coverPosition = 'center'; }
    const cards = views.map(createCard);
    stopPreviews();
    grid.replaceChildren(...cards);
    if(tools){latestViews=views;tools.hidden=false;applySearch();}
    watchPreviews();
    updateMetadata(views);
    if (hadFocus && cards.length) {
      const destination = cards.find(card => card.dataset.selectedProject === focusedId) || cards[Math.min(previousIndex, cards.length - 1)];
      destination.querySelector('.nw-selected-card-link')?.focus({ preventScroll: true });
    }
    restoreAnchor();
  }
  // Transition the class rather than canceling an opacity animation on hover.
  // This keeps pointer entry and exit smooth even during an automatic fade.
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const visiblePreviews = new Set();
  let previewClock = 0;
  const previewObserver = window.IntersectionObserver && new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (isIntersecting && grid.contains(target)) visiblePreviews.add(target);
      else {
        visiblePreviews.delete(target);
        target.classList.remove('nw-preview-visible');
        delete target.dataset.previewStart;
      }
    }
    syncClock();
  });
  function rotatePreviews() {
    const now = Date.now();
    for (const media of visiblePreviews) {
      if (!media.classList.contains('woo-preview-ready')) continue;
      // A newly scrolled-into project always starts on its logo.
      if (!media.dataset.previewStart) media.dataset.previewStart = now;
      const elapsed = now - Number(media.dataset.previewStart) - Number(media.dataset.previewOffset)*1000;
      media.classList.toggle('nw-preview-visible',Math.floor(Math.max(0,elapsed)/5000)%2 === 1);
    }
  }
  function syncClock() {
    if (reducedMotion.matches || document.hidden || !visiblePreviews.size) {
      clearInterval(previewClock);
      previewClock = 0;
      return;
    }
    if (previewClock) return;
    rotatePreviews();
    previewClock = setInterval(rotatePreviews,250);
  }
  function stopPreviews() {
    clearInterval(previewClock);
    previewClock = 0;
    previewObserver?.disconnect();
    visiblePreviews.clear();
  }
  function watchPreviews() {
    stopPreviews();
    for (const media of grid.querySelectorAll('.nw-auto-preview')) {
      media.classList.remove('nw-preview-visible');
      delete media.dataset.previewStart;
      if (reducedMotion.matches) continue;
      if (previewObserver) previewObserver.observe(media);
      else visiblePreviews.add(media);
    }
    syncClock();
  }
  reducedMotion.addEventListener?.('change',watchPreviews);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const media of visiblePreviews){media.classList.remove('nw-preview-visible');delete media.dataset.previewStart}}syncClock()});
  addEventListener('pagehide',stopPreviews);
  addEventListener('pageshow',e => { if (e.persisted) watchPreviews(); });
  function suspendWorks() {
    stopPreviews();
    cancelAnimationFrame(anchorFrame);
    grid.replaceChildren();
    if(tools){tools.hidden=true;empty.hidden=true;latestViews=[];}
    updateMetadata([]);
  }
  grid.hidden = true;
  updateMetadata([]);
  const sync = window.NW_FEATURED_SYNC;
  if (sync?.connect) {
    sync.connect({
      root, target: grid, flag: 'featured', includeAll: true,
      order: conceptPage ? window.NW_CONCEPT_PROJECT_IDS : ['haveaseat', 'ouga-x-monggo', 'myungwon-museum', 'alsole', 'viva', 'cfinder', 'pentagon', 'wooje-stay', 'ouga', 'aesost-branding', 'taepyung-branding', 'relim-branding', 'dev-coffee', 'terracle', 'acliv', 'dreamhanger', 'roasting-visor', 'hi-protein', '1616-brunch-coffee', 'pizza-mama', 'make-pasta', 'leanbody-lab', 'pausenality', 'milk-please', 'muscovy-duvet', 'hollys', 'cocos-matcha'],
      filter: work => conceptPage ? isConcept(work) : !isConcept(work) && work.id !== 'lorve' && !work.id.startsWith('growfarmers-') && (work.primaryCategory === 'branding' || work.primaryCategory === 'localbranding' || (work.filters || []).includes('branding') || (work.categories || []).includes('branding')),
      emptyText: conceptPage ? '공개된 콘셉트 프로젝트를 준비하고 있습니다.' : '대표 브랜딩 프로젝트를 준비하고 있습니다.',
      render: renderWorks, suspend: suspendWorks
    });
  } else {
    suspendWorks();
    const notice = document.createElement('div');
    notice.className = 'nw-featured-notice';
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.textContent = '포트폴리오 연결을 불러오지 못했습니다. 페이지를 새로고침해 주세요.';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'nw-featured-retry';
    retry.textContent = '다시 불러오기';
    retry.addEventListener('click', () => window.location.reload());
    notice.append(message, retry);
    grid.before(notice);
  }
})();
