/* NINEWORKS Magazine archive renderer and filters */
(async () => {
  const {list:data,isFree}=await window.nwMagazineAccess;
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
  const queue=window.nwLoadNear;
  const lead=innerWidth<=760?1:3;
  grid.innerHTML=data.map((article,index)=>`
    <article class="nw-magazine-card" data-access="${isFree(article.id)?'public':'member'}" id="mag-${esc(article.id)}" data-category="${esc(article.category)}">
      <a href="/magazine-detail.html?article=${encodeURIComponent(article.id)}" aria-label="${esc(article.title)} 읽기">
        <span class="nw-magazine-card-media"><img ${queue?'data-nw-src':'src'}="${esc(article.thumbnail)}" alt="${esc(article.title)}" loading="${index===0?'eager':'lazy'}" decoding="async"></span>
        <span class="nw-magazine-card-meta"><span>${String(index+1).padStart(2,'0')}</span><span>${esc(article.series||labels[article.category]||article.category||'ARTICLE')}</span></span>
        <h2>${esc(article.title)}</h2>
        <p class="nw-magazine-card-summary">${esc(article.subtitle)}</p>
        <span class="nw-magazine-card-read">글 읽기</span>
      </a>
    </article>`).join('');
  if(queue)grid.querySelectorAll('img[data-nw-src]').forEach((img,index)=>{
    if(index>=lead || !window.nwSetCardImage) return queue(img,img.dataset.nwSrc);
    const src=img.dataset.nwSrc;
    delete img.dataset.nwSrc;
    window.nwSetCardImage(img,src);
  });
  const cards=[...grid.querySelectorAll('.nw-magazine-card')];
  const invite=document.createElement('aside');
  invite.className='nw-mag-invite';
  invite.innerHTML=`<div><h2>매거진 전체를 무료로 읽어보세요.</h2><p>첫 4편은 누구나 읽을 수 있어요. 나머지 글은 무료 가입 후 열립니다.</p></div>
    <div class="nw-mag-actions"><a href="/register.html?return=magazine.html">무료 회원가입</a><a href="/join.html?mode=login&return=magazine.html">로그인</a></div>`;
  const firstMember=cards.find(card=>card.dataset.access==='member');
  firstMember?.before(invite);
  function updateAccess(member){
    grid.classList.toggle('is-guest',!member);
    cards.forEach(card=>{
      const locked=!member&&card.dataset.access==='member';
      const title=card.querySelector('h2').textContent;
      card.querySelector('a').setAttribute('aria-label',title+(locked?' · 회원 전용':' 읽기'));
      card.querySelector('.nw-magazine-card-read').textContent=locked?'회원 전용 · 로그인 후 읽기':'글 읽기';
    });
    restoreFilter();
  }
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
    invite.hidden=!grid.classList.contains('is-guest')||!cards.some(card=>!card.hidden&&card.dataset.access==='member');
    grid.classList.toggle('has-four',filter==='all');
    const back='magazine.html'+(filter==='all'?'':'?category='+encodeURIComponent(filter));
    invite.querySelectorAll('a').forEach(link=>{const url=new URL(link.href);url.searchParams.set('return',back);link.href=url.href});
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
  updateAccess(false);
  Promise.all([import('./firebase-client.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js')])
    .then(([client,sdk])=>{if(client.auth)sdk.onAuthStateChanged(client.auth,user=>updateAccess(!!user))})
    .catch(()=>{}); // Guests can still read the open articles.
  if(window.nwShelf){
    cards.forEach(card=>{
      const article=data.find(item=>card.id==='mag-'+item.id);
      if(article)window.nwShelf.mount(card,{title:article.title,url:'/magazine-detail.html?article='+encodeURIComponent(article.id),image:article.thumbnail,kind:'매거진'});
    });
  }
})();
