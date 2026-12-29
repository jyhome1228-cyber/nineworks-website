/* NINEWORKS Magazine archive renderer and filters */
(async () => {
  try {
    const store=await import('./post-store.js?v=29b');
    const rows=await Promise.race([store.published(),new Promise((_,fail)=>setTimeout(fail,6000))]);
    window.NW_MAGAZINE=store.merge(window.NW_MAGAZINE||[],window.NW_MAGAZINE_ARTICLES,rows);
  } catch { /* Preserve the static archive offline. */ }
   'use strict';
  const data=Array.isArray(window.NW_MAGAZINE)?window.NW_MAGAZINE:[];
  const grid=document.querySelector('[data-magazine-grid]');
  const filters=[...document.querySelectorAll('[data-magazine-filter]')];
  const count=document.querySelector('[data-magazine-count]');
  if(!grid)return;
  const labels={strategy:'Brand Strategy',story:'Brand Story',experience:'Retail & Experience',ai:'Design After AI'};
  const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#039;");
  if(!data.length){grid.innerHTML='<p class="nw-magazine-empty">등록된 매거진 콘텐츠가 없습니다.</p>';return;}
  // Network failures should leave a readable article link, without a broken cover.
  grid.addEventListener('error',event=>{
    if(event.target.matches('.nw-magazine-card-media img'))event.target.parentElement.classList.add('is-missing');
  },true);
  grid.innerHTML=data.map((article,index)=>`
    <article class="nw-magazine-card" id="mag-${esc(article.id)}" data-category="${esc(article.category)}">
      <a href="/magazine-detail.html?article=${encodeURIComponent(article.id)}" aria-label="${esc(article.title)} 읽기">
        <span class="nw-magazine-card-media"><img src="${esc(article.thumbnail)}" alt="${esc(article.title)}" loading="${index===0?'eager':'lazy'}" decoding="async"></span>
        <span class="nw-magazine-card-meta"><span>${String(index+1).padStart(2,'0')}</span><span>${esc(article.series||labels[article.category]||article.category||'ARTICLE')}</span></span>
        <h2>${esc(article.title)}</h2>
        <p class="nw-magazine-card-summary">${esc(article.subtitle)}</p>
        <span class="nw-magazine-card-read">글 읽기</span>
      </a>
    </article>`).join('');
  const cards=[...grid.querySelectorAll('.nw-magazine-card')];
  function apply(filter){
    let visible=0;
    filters.forEach(button=>{
      const active=button.dataset.magazineFilter===filter;
      button.classList.toggle('is-active',active);
      button.setAttribute('aria-pressed',String(active));
    });
    cards.forEach(card=>{
      const show=filter==='all'||card.dataset.category===filter;
      card.hidden=!show;if(show)visible++;
    });
    if(count)count.textContent=String(visible).padStart(2,'0')+' ARTICLES';
  }
  function restoreFilter(){
    const value=new URLSearchParams(location.search).get('category');
    apply(filters.some(button=>button.dataset.magazineFilter===value)?value:'all');
  }
  filters.forEach(button=>button.addEventListener('click',()=>{
    const value=button.dataset.magazineFilter;
    apply(value);
    const url=new URL(location.href);
    if(value==='all')url.searchParams.delete('category');
    else url.searchParams.set('category',value);
    history.replaceState(history.state,'',url);
  }));
  window.addEventListener('popstate',restoreFilter);
  restoreFilter();
  if(window.nwShelf){
    cards.forEach(card=>{
      const article=data.find(item=>card.id==='mag-'+item.id);
      if(article)window.nwShelf.mount(card,{title:article.title,url:'/magazine-detail.html?article='+encodeURIComponent(article.id),image:article.thumbnail,kind:'매거진'});
    });
  }
})();
