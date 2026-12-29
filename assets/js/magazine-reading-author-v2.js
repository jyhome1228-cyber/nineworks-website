(()=>{
const key='nw.reading.v1';
function read(){
 try{return JSON.parse(localStorage.getItem(key)||'[]').filter(i=>typeof i.title==='string'&&/^\/(?!\/)/.test(i.url)&&new URL(i.url,location.origin).origin===location.origin)}catch{return []}
}
function bind(btn,item){
 const note=document.createElement('span');note.setAttribute('role','status');note.className='nw-magazine-save-status';
 btn.after(note);
 const sync=()=>{const active=read().some(i=>i.url===item.url);btn.textContent=active?'저장 취소':item.kind+' 담기';btn.setAttribute('aria-pressed',String(active))};
 sync();
 btn.onclick=()=>{
 const all=read(),next=all.filter(i=>i.url!==item.url),adding=next.length===all.length;
 if(adding)next.unshift(item);
 try{localStorage.setItem(key,JSON.stringify(next));sync();note.textContent=adding?item.kind+(item.kind!=='매거진'?'를':'을')+' 담았어요.':'저장을 취소했습니다.'}
 catch{note.textContent='브라우저 저장 설정을 확인해 주세요.'}
 };
}
function mount(parent,item){
 const b=document.createElement('button');b.type='button';b.className='nw-magazine-save';parent.append(b);bind(b,item)
}
window.nwShelf={bind,read,mount,key};
})();
(async () => {
  try {
    const store=await import('./post-store.js?v=29b');
    const rows=await Promise.race([store.published(),new Promise((_,fail)=>setTimeout(fail,6000))]);
    window.NW_MAGAZINE=store.merge(window.NW_MAGAZINE||[],window.NW_MAGAZINE_ARTICLES,rows);
  } catch { /* Preserve the static archive offline. */ }
   if(!(await import("./firebase-client.js")).auth?.currentUser)return;
  const root = document.querySelector('[data-magazine-detail-root]');
  if (!root) return;

  const data = window.NW_MAGAZINE_ARTICLES || {};
  const list = Array.isArray(window.NW_MAGAZINE) ? window.NW_MAGAZINE : [];
  const params = new URLSearchParams(window.location.search);
  const id = (params.get('article') || '').replace(/[^a-z0-9-]/gi, '');
  const article = data[id];
  const labels = { strategy: 'Brand Strategy', story: 'Brand Story', experience: 'Retail & Experience', ai: 'Design After AI' };

  const escapeHTML = (value = '') => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const renderNotFound = () => {
    root.innerHTML = `<section class="portfolio-not-found"><p class="eyebrow">Design Articles</p><h1>Article not found.</h1><a class="text-link" href="magazine.html">BACK TO DESIGN ARTICLES <span>↗</span></a></section>`;
  };

  const renderBlock = (block, imagePriority = 'lazy') => {
    if (!block) return '';
    if (block.type === 'text') {
      const paragraphs = (block.paragraphs || []).filter(Boolean).map((text) => `<p>${escapeHTML(text)}</p>`).join('');
      return paragraphs ? `<div class="magazine-detail-block magazine-detail-copy">${paragraphs}</div>` : '';
    }
    if (block.type === 'images') {
      const figures = (block.images || []).filter(Boolean).map((src, index) => `<figure><img src="${escapeHTML(src)}" alt="${escapeHTML(article.title)} visual ${index + 1}" loading="${imagePriority}"></figure>`).join('');
      return figures ? `<div class="magazine-detail-block magazine-detail-images">${figures}</div>` : '';
    }
    if (block.type === 'note') {
      const paragraphs = (block.paragraphs || []).filter(Boolean).map((text) => `<p>${escapeHTML(text)}</p>`).join('');
      return `<aside class="magazine-detail-block magazine-detail-note">${block.title ? `<h3>${escapeHTML(block.title)}</h3>` : ''}${paragraphs}</aside>`;
    }
    return '';
  };

  if (!article) return renderNotFound();

  document.title = `${article.title} — NINEWORKS Design Articles`;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = article.subtitle || article.summary || article.title;

  const sections = Array.isArray(article.sections) ? article.sections : [];
  const category = labels[article.category] || article.category || 'Design Article';
  const indexHTML = sections.map((section, index) => `<a href="#work-section-${index + 1}"><span>${String(index + 1).padStart(2, '0')}</span>${escapeHTML(section.title || section.label || `Chapter ${index + 1}`)}</a>`).join('');

  const summary = String(article.summary || "").trim();
  const normalized = text => String(text || "").replace(/\s+/g, " ").trim();
  const introText = (article.intro || []).filter(b=>b.type==="text").flatMap(b=>b.paragraphs || []).map(normalized).join(" ");
  const sidebarSummary = summary && !introText.includes(normalized(summary)) ? summary : "";
  const introHTML = (article.intro || []).map((block, index) => renderBlock(block, index < 2 ? 'eager' : 'lazy')).join('');
  const sectionsHTML = sections.map((section, index) => {
    const blocks = (section.blocks || []).map((block) => renderBlock(block)).join('');
    return `<section class="portfolio-scroll-section" id="work-section-${index + 1}">
      <header class="portfolio-scroll-section__head">
        <div class="portfolio-scroll-section__meta"><span class="portfolio-scroll-section__index">${String(index + 1).padStart(2, '0')}</span><span class="portfolio-scroll-section__label">${escapeHTML(section.label || "")}</span></div>
        <h2>${escapeHTML(section.title || `Chapter ${index + 1}`)}</h2>
      </header>
      ${blocks}
    </section>`;
  }).join('');

  const signatureHTML = article.signature ? '<div class="magazine-detail-block magazine-detail-copy nw-ai-signature">' + article.signature.map(t=>'<p>'+escapeHTML(t).replaceAll('\n','<br>')+'</p>').join('') + '</div>' : '';
  const referencesHTML = article.references?.length ? '<section class="magazine-detail-block magazine-detail-copy nw-ai-references"><h2>'+escapeHTML(article.referenceTitle||'참고자료')+'</h2><ul>'+article.references.map(r=>'<li>'+escapeHTML(r.prefix)+'<a href="'+escapeHTML(r.url)+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(r.title)+'</a>'+escapeHTML(r.suffix)+'</li>').join('')+'</ul></section>' : '';
  const currentIndex = list.findIndex((item) => item.id === id);
  const previous = currentIndex > 0 ? list[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < list.length - 1 ? list[currentIndex + 1] : null;
  const endHTML = (previous || next) ? `<nav class="magazine-detail-end" aria-label="다른 디자인 아티클">
    ${previous ? `<a href="magazine-detail.html?article=${encodeURIComponent(previous.id)}"><span>Previous</span><strong>${escapeHTML(previous.title)}</strong></a>` : '<span></span>'}
    ${next ? `<a href="magazine-detail.html?article=${encodeURIComponent(next.id)}"><span>Next</span><strong>${escapeHTML(next.title)}</strong></a>` : ''}
  </nav>` : '';

  const authorName = String(article.author || '').trim();
  const authorHTML = authorName === '박재영' ? `<div class="nw-author-fact"><dt>Author</dt><dd>
    <details class="nw-author-disclosure">
      <summary aria-label="박재영 작가 소개"><span>박재영</span><span class="nw-author-chevron" aria-hidden="true"></span></summary>
      <div class="nw-author-bubble">
        <button type="button" class="nw-author-close" aria-label="작가 소개 닫기">×</button>
        <strong class="nw-author-name">박재영</strong>
        <p class="nw-author-role">디자인·브랜딩·커리어·창업 칼럼니스트</p>
        <p class="nw-author-bio">나인웍스 대표 · 디자인 연구자<br>브런치스토리 에세이스트 · 출간작가 · 커리어 분야 크리에이터<br>디자인과 비즈니스, 일과 성장에 대한 경험과 생각을 기록합니다.</p>
        <div class="nw-author-stats">
          <div><span>발행 글</span><strong>152편</strong></div>
          <div><span>팔로워</span><strong>457명</strong></div>
          <div class="nw-author-views"><span>주요 글 조회수</span><strong>약 4.1만 회</strong></div>
        </div>
        <p class="nw-author-stat-note">상위 12편 합산 · 2026.12.29 기준</p>
        <div class="nw-author-books">
          <span>저서</span>
          <p>로컬비즈니스디자인, 지역창업의 새로운 모델<br>로컬브랜딩 : 지역이 브랜드가 되는법</p>
        </div>
        <div class="nw-author-books nw-author-papers">
          <span>논문</span>
          <div class="nw-author-paper">
            <p>친환경 패키지 디자인 인쇄를 위한 지류 특성 연구 : 국내 재생 펄프지와 비목재 펄프지를 중심으로</p>
            <small>국민대학교 디자인대학원 석사학위논문 · 2025.02</small>
          </div>
          <div class="nw-author-paper">
            <p><a href="https://doi.org/10.18852/bdak.2025.23.1.251" target="_blank" rel="noopener noreferrer">스타트업 브랜드 전략에서 린브랜딩과 최소브랜드컨셉(MVB)의 구현 연구 - 7개 스타트업 사례 연구를 중점으로 -</a></p>
            <small>브랜드디자인학연구 23(1), 251–264 · KCI 등재 · 2025</small>
          </div>
        </div>
        <a class="nw-author-link" href="/designer.html">디자이너 프로필 보기</a>
      </div>
    </details>
  </dd></div>` : authorName ? `<div><dt>Author</dt><dd>${escapeHTML(authorName)}</dd></div>` : '';

  root.className = 'portfolio-split-detail';
  if (article.series) root.classList.add('nw-ai-editorial');
  root.innerHTML = `<aside class="portfolio-detail-sidebar"><div class="portfolio-detail-sidebar__inner">
    <div class="portfolio-detail-sidebar__top">
      <p class="portfolio-detail-kicker">${escapeHTML(article.series || ('Design Article / '+category))}</p>
      <h1>${escapeHTML(article.title)}</h1>
      <p class="portfolio-detail-scope">${escapeHTML(article.subtitle || '')}</p>
    </div>
    ${sidebarSummary ? `<div class="portfolio-detail-story"><p class="portfolio-detail-story__summary">${escapeHTML(sidebarSummary)}</p></div>` : ""}
    <dl class="portfolio-detail-facts">
      <div><dt>Category</dt><dd>${escapeHTML(category)}</dd></div>
      ${authorHTML}
    </dl>
    ${indexHTML ? `<details class="magazine-toc"><summary>목차 (${sections.length})</summary><nav class="portfolio-detail-index" aria-label="아티클 챕터">${indexHTML}</nav></details>` : ''}
    <a class="portfolio-detail-back" href="magazine.html">← Back to Design Articles</a>
  </div></aside>
  <article class="portfolio-detail-scroll"><div class="magazine-reading-column">
    ${introHTML ? `<section class="magazine-detail-intro">${introHTML}</section>` : ''}
    ${sectionsHTML}
    ${signatureHTML}
    ${referencesHTML}
    ${endHTML}
  </div></article>`;

  const title=root.querySelector('h1');
  if(title)nwShelf.mount(title.parentElement,{title:article.title,kind:'매거진',url:'/magazine-detail.html?article='+encodeURIComponent(id)});
  const sidebar = root.querySelector('.portfolio-detail-sidebar__inner');
  const toc = root.querySelector('.magazine-toc');
  // Keep the left column fixed only when all of it fits in the viewport.
  // Expanded long tables of contents flow naturally with the document.
  const desktop = window.matchMedia('(min-width:1001px)');
  const refreshSticky = () => {
    if (!sidebar) return;
    const header = document.querySelector('.nw-header');
    const available = window.innerHeight - (header?.getBoundingClientRect().height || 72) - 8;
    sidebar.classList.toggle('is-reading-sticky', desktop.matches && sidebar.offsetHeight <= available);
  };
  if (sidebar && window.ResizeObserver) new ResizeObserver(refreshSticky).observe(sidebar);
  if (toc) {
    toc.addEventListener('toggle', refreshSticky);
    // On tall desktops, expose the index if it fits; otherwise leave it collapsed.
    if (desktop.matches && window.innerHeight >= 900) {
      toc.open = true;
      if (sidebar.offsetHeight > window.innerHeight - (document.querySelector('.nw-header')?.offsetHeight || 72) - 8) toc.open = false;
    }
  }
  const author = root.querySelector('.nw-author-disclosure');
  if (author) {
    const summary = author.querySelector('summary');
    const closeAuthor = returnFocus => {
      author.open = false;
      refreshSticky();
      if (returnFocus) summary.focus();
    };
    author.addEventListener('toggle', refreshSticky);
    author.querySelector('.nw-author-close').addEventListener('click', () => closeAuthor(true));
    document.addEventListener('pointerdown', e => {
      if (author.open && !author.contains(e.target)) closeAuthor(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && author.open) closeAuthor(true);
    });
  }
  refreshSticky();
  window.addEventListener('resize',refreshSticky,{passive:true});
  document.fonts?.ready.then(refreshSticky);
  window.dispatchEvent(new Event('resize'));
})();
