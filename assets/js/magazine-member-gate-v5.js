(async () => {
  const root = document.querySelector('[data-magazine-detail-root]');
  if (!root) return;
  const AUTH_SDK = 'https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js';

  const params = new URLSearchParams(location.search);
  const migratedSource = (params.get('source') || '').trim();
  const escapeHTML = (value = '') => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');
  const currentReturn = `${location.pathname.split('/').pop() || 'magazine-detail.html'}${location.search}`;

  const {list,isFree}=await window.nwMagazineAccess;
  const id=params.get('article');
  const selected=!migratedSource && list.find(item=>item.id===id);
  const showLock = () => {
    root.className='nw-mag-gate';
    root.innerHTML = `<section class="nw-mag-preview">
      ${selected?.thumbnail?`<img src="${escapeHTML(selected.thumbnail)}" alt="">`:''}
      <div><span>${escapeHTML(selected?.series||'NINEWORKS MAGAZINE')}</span>
      <h1>${escapeHTML(selected?.title||'나인웍스 매거진')}</h1>
      ${selected?.subtitle?`<p>${escapeHTML(selected.subtitle)}</p>`:''}</div>
    </section>
    <section class="nw-mag-join">
      <h2>무료로 가입하고 이 글을 읽어보세요.</h2>
      <p>회원은 나인웍스 매거진의 모든 글을 무료로 읽을 수 있어요. 이메일 구독은 선택 사항입니다.</p>
      <div class="nw-mag-actions">
        <a href="register.html?return=${encodeURIComponent(currentReturn)}">무료 회원가입</a>
        <a href="join.html?mode=login&return=${encodeURIComponent(currentReturn)}">로그인</a>
      </div>
      <a class="nw-mag-back" href="magazine.html">먼저 공개 글 4편 보기</a>
    </section>`;
    const image=root.querySelector('img');
    if(image)image.onerror=()=>image.remove();
  };

  const showError = (message) => {
    root.innerHTML = `<section class="member-lock magazine-member-lock container"><p class="eyebrow">MEMBER ACCESS</p><h1>지금은 글을 열 수 없습니다.</h1><p>${escapeHTML(message)}</p><div class="member-lock__actions"><a class="member-button member-button--inline" href="${escapeHTML(currentReturn)}">다시 시도</a><a class="member-text-link" href="magazine.html">매거진 목록</a></div></section>`;
  };

  const loadScript = (src) => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.async = false;
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });

  const loadLegacyArticle = async () => {
    const label=root.querySelector('.portfolio-loading p');
    if(label)label.textContent='글을 불러오고 있습니다.';
    const scripts = [

      'assets/js/magazine-articles-1.js',
      'assets/js/magazine-articles-2.js',
      'assets/js/magazine-articles-3.js',
      'assets/js/magazine-articles-4.js',
      'assets/js/magazine-articles-5.js',
      'assets/js/magazine-articles-6.js',
      'assets/js/magazine-articles-7.js',
      'assets/js/magazine-articles-8-editorial.js',
      'assets/js/magazine-hotfix-20260819.js?v=20260819-1',

    ];
    const editorial=['ai-designer-process','ai-designer-portfolio','ai-designer-career','ai-agency-business'];
    if(editorial.includes(id)) await loadScript('assets/js/magazine-articles-8-editorial.js');
    else await Promise.all(scripts.map(loadScript));
    await loadScript('assets/js/magazine-reading-author-v2.js?v=20261231.open4');
  };

  const loadMigratedArticle = async () => {
    if (!/^(?:article|magazine)-[a-z0-9-]+\.html$/i.test(migratedSource)) throw new Error('Invalid migrated article source.');
    const label=root.querySelector('.portfolio-loading p');
    if(label)label.textContent='글을 불러오고 있습니다.';
    await loadScript('assets/js/source-archive-detail.js?v=20260905-1');
  };

  if (selected && isFree(id)) {
    try { await loadLegacyArticle(); }
    catch { showError('글을 불러오지 못했습니다. 다시 시도해 주세요.'); }
    return;
  }
  Promise.all([import('./firebase-client.js'), import(AUTH_SDK)])
    .then(([client, authSdk]) => {
      if (!client.firebaseConfigReady || !client.auth) throw new Error('Firebase Authentication is not ready.');
      authSdk.onAuthStateChanged(client.auth, async (user) => {
        if (!user) {
          showLock();
          return;
        }
        root.className="";
        try {
          if (migratedSource) await loadMigratedArticle();
          else await loadLegacyArticle();
        } catch (error) {
          console.error('[NINEWORKS Design Articles] article load failed', error);
          showError('아티클을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
        }
      });
    })
    .catch((error) => {
      console.error('[NINEWORKS Design Articles] member gate failed', error);
      showError('회원 정보를 확인하지 못했습니다. 인터넷 연결을 확인한 뒤 다시 시도해 주세요.');
    });
})();
