/* NINEWORKS Magazine archive renderer and filters */
(() => {
  'use strict';
  const data=Array.isArray(window.NW_MAGAZINE)?window.NW_MAGAZINE:[];
  const grid=document.querySelector('[data-magazine-grid]');
  const filters=[...document.querySelectorAll('[data-magazine-filter]')];
  const count=document.querySelector('[data-magazine-count]');
  if(!grid)return;
  const labels={strategy:'Brand Strategy',story:'Brand Story',experience:'Retail & Experience'};
  const esc=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#039;");
  if(!data.length){grid.innerHTML='<p class="nw-magazine-empty">등록된 매거진 콘텐츠가 없습니다.</p>';return;}
  grid.innerHTML=data.map((article,index)=>`
    <article class="nw-magazine-card" id="mag-${esc(article.id)}" data-category="${esc(article.category)}">
      <a href="/magazine-detail.html?article=${encodeURIComponent(article.id)}" aria-label="${esc(article.title)} 읽기">
        <span class="nw-magazine-card-media"><img src="${esc(article.thumbnail)}" alt="${esc(article.title)}" loading="${index<6?'eager':'lazy'}" decoding="async"></span>
        <span class="nw-magazine-card-meta"><span>${String(index+1).padStart(2,'0')}</span><span>${esc(labels[article.category]||article.category||'ARTICLE')}</span></span>
        <h2>${esc(article.title)}</h2>
        <p class="nw-magazine-card-summary">${esc(article.subtitle)}</p>
        <span class="nw-magazine-card-read">READ ARTICLE ↗</span>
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
  filters.forEach(button=>button.addEventListener('click',()=>apply(button.dataset.magazineFilter)));
  apply('all');
  if(window.nwShelf){
    cards.forEach(card=>{
      const article=data.find(item=>card.id==='mag-'+item.id);
      if(article)window.nwShelf.mount(card,{title:article.title,url:'/magazine-detail.html?article='+encodeURIComponent(article.id),image:article.thumbnail,kind:'매거진'});
    });
  }
})();