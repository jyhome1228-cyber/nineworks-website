(() => {
  const root = document.querySelector('[data-magazine-detail-root]');
  if (!root) return;
  const AUTH_SDK = 'https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js';

  const params = new URLSearchParams(location.search);
  const migratedSource = (params.get('source') || '').trim();
  const escapeHTML = (value = '') => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');
  const currentReturn = `${location.pathname.split('/').pop() || 'magazine-detail.html'}${location.search}`;

  const showLock = () => {
    root.innerHTML = `<section class="member-lock magazine-member-lock container"><p class="eyebrow">MEMBERS ONLY</p><h1>로그인하고 글을 이어서 읽으세요.</h1><p>나인웍스 회원은 매거진 전문을 무료로 읽을 수 있습니다. 처음 방문하셨다면 이메일로 가입해 주세요.</p><div class="member-lock__actions"><a class="member-button member-button--inline" href="register.html?return=${encodeURIComponent(currentReturn)}">무료 회원가입</a><a class="member-text-link" href="join.html?mode=login&return=${encodeURIComponent(currentReturn)}">로그인</a></div></section>`;
  };

  const showError = (message) => {
    root.innerHTML = `<section class="member-lock magazine-member-lock container"><p class="eyebrow">MEMBER ACCESS</p><h1>지금은 글을 열 수 없습니다.</h1><p>${escapeHTML(message)}</p><div class="member-lock__actions"><a class="member-button member-button--inline" href="${escapeHTML(currentReturn)}">다시 시도</a><a class="member-text-link" href="magazine.html">매거진 목록</a></div></section>`;
  };

  const loadScript = (src) => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.body.appendChild(script);
  });

  const loadLegacyArticle = async () => {
    const label=root.querySelector('.portfolio-loading p');
    if(label)label.textContent='글을 불러오고 있습니다.';
    const scripts = [
      'assets/js/magazine-data.js?v=20261229.ai1',
      'assets/js/magazine-articles-1.js',
      'assets/js/magazine-articles-2.js',
      'assets/js/magazine-articles-3.js',
      'assets/js/magazine-articles-4.js',
      'assets/js/magazine-articles-5.js',
      'assets/js/magazine-articles-6.js',
      'assets/js/magazine-articles-7.js',
      'assets/js/magazine-articles-8.js?v=20261229.ai1',
      'assets/js/magazine-hotfix-20260819.js?v=20260819-1',
      'assets/js/magazine-detail.js?v=20261229.reading2'
    ];
    for (const src of scripts) await loadScript(src);
  };

  const loadMigratedArticle = async () => {
    if (!/^(?:article|magazine)-[a-z0-9-]+\.html$/i.test(migratedSource)) throw new Error('Invalid migrated article source.');
    const label=root.querySelector('.portfolio-loading p');
    if(label)label.textContent='글을 불러오고 있습니다.';
    await loadScript('assets/js/source-archive-detail.js?v=20260905-1');
  };

  Promise.all([import('./firebase-client.js'), import(AUTH_SDK)])
    .then(([client, authSdk]) => {
      if (!client.firebaseConfigReady || !client.auth) throw new Error('Firebase Authentication is not ready.');
      authSdk.onAuthStateChanged(client.auth, async (user) => {
        if (!user) {
          showLock();
          return;
        }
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
