(() => {
  'use strict';

  if (window.NW_PORTFOLIO_HUB?.version === '2.0.0') return;

  const scriptUrl = document.currentScript?.src || new URL('/assets/js/portfolio-data-hub.js', document.baseURI).href;
  // The original data stays at the public assets path in both preview and live pages.
  const legacyBase = new URL('/assets/js/', scriptUrl);
  const loadedScripts = new Map();
  const buildingSnapshot = window.NW_PORTFOLIO_HUB_BUILD_SNAPSHOT === true;
  let catalog = window.NW_PORTFOLIO_CATALOG;
  let snapshot = null;
  let baseWorks = [];
  let publicWorks = null;
  let detailsPromise = null;
  const state = {
    status: 'loading',
    loaded: [],
    errors: [],
    startedAt: new Date().toISOString(),
    completedAt: null,
    remoteStatus: 'loading',
    remoteError: null,
    source: null
  };

  const CORE_FILES = [
    'portfolio-list-1.js',
    'portfolio-list-2.js',
    'portfolio-list-3.js',
    'portfolio-list-4.js',
    'portfolio-list-5.js',
    'portfolio-taxonomy.js',
    'portfolio-archive-data.js',
    'detailpage-archive-data.js',
    'localbranding-archive-data-20260826.js',
    'instagram-feed-data-1.js',
    'instagram-feed-data-2.js',
    'instagram-feed-data-3.js',
    'instagram-feed-data-4.js',
    'instagram-feed-data-5.js',
    'instagram-feed-data-6.js',
    'works/image-archive-1.js',
    'works/image-archive-2.js',
    'works/image-archive-3.js',
    'works/summary-archive.js',
    'works/works-bundle-1.js',
    'works/works-bundle-2.js',
    'works/works-rem-01.js',
    'works/works-rem-02.js',
    'works/the-petrichor-safe.js'
  ];

  const DETAIL_FILES = {
    cfinder: 'works/cfinder.js',
    pentagon: 'works/pentagon.js',
    '1616-brunch-coffee': 'works/1616.js',
    aesost: 'works/aesost.js',
    'centellian-24': 'works/centellian-24.js',
    chapter: 'works/chapter.js',
    'cocos-matcha': 'works/coco.js',
    fineb: 'works/fineb.js',
    hollys: 'works/hollys.js',
    kekomi: 'works/kekomi.js',
    'nineworks-crm': 'works/nineworks-crm.js',
    ouga: 'works/ouga.js',
    recelleclore: 'works/recelleclore.js',
    relim: 'works/relim.js',
    somsomlike: 'works/somsomlike.js',
    'pajama-jam': 'works/pajama-jam.js',
    steapin: 'works/steapin.js',
    thomastone: 'works/thomastone.js',
    'the-petrichor': 'works/the-petrichor-safe.js',
    'tne-epc': 'works/tne-epc.js'
  };

  const ID_ALIASES = {
    '1616': '1616-brunch-coffee',
    coco: 'cocos-matcha'
  };

  const DEDICATED_CASE_IDS = new Set([
    'relim-branding', 'west-bromwich-albion', 'aesost-branding',
    'coventry-city-fc', 'laff', 'taepyung-branding', 'tythonic-industries',
    'lorve', 'system-taepyung'
  ]);

  const SYSTEM_CASE_SOURCES = {
    'system-relim': {
      id: 'relim',
      labels: ['FAQ & Customer Knowledge', 'Community & Admin', 'Build, Reservation & SEO']
    },
    'system-fineb': {
      id: 'fineb',
      labels: ['Quote System', 'Production Logic', 'Sample System', 'Admin & Operation', 'Build & Delivery']
    }
  };

  const PROJECT_ALIASES = {
    'blackpool-fc':['블랙풀 FC','블랙풀','Blackpool Football Club'],
    'reading-fc':['레딩 FC','리딩 FC','Reading Football Club'],
    hollys: ['할리스', '할리스커피', '할리스 커피', 'hollys coffee'],
    'hollys-coffee': ['할리스', '할리스커피', '할리스 커피'],
    'hollys-coffee-home': ['할리스', '할리스커피', '할리스 홈카페'],
    'cocos-matcha': ['코코스맛차', '코코스 말차', '코코스', 'coco'],
    '1616-brunch-coffee': ['1616', '1616 브런치', '1616 브런치앤커피'],
    'the-petrichor': ['더페트리셔', '더 페트리셔', '페트리셔', 'petrichor'],
    relim: ['리림', 're:lim'],
    'relim-branding': ['리림', 're:lim', '리림 브랜딩'],
    'system-relim': ['리림', 're:lim', '리림 시스템'],
    fineb: ['파인비', 'fine.b'],
    'system-fineb': ['파인비', 'fine.b', '파인비 시스템'],
    'taepyung-branding': ['태평제지', '태평 페이퍼', 'taepyung paper'],
    'system-taepyung': ['태평제지', '태평 페이퍼', '태평제지 시스템'],
    aesost: ['에이소스트', 'aesost'],
    'aesost-branding': ['에이소스트', 'aesost', '에이소스트 브랜딩'],
    laff: ['라프', 'laff 글로벌 스케일업 허브'],
    'coventry-city-fc': ['코벤트리 시티', 'coventry city'],
    'west-bromwich-albion': ['웨스트 브롬위치', '웨스트브롬', 'west brom'],
    lorve: ['로르베', '로르베 브랜드']
  };

  const EXTRA_PROJECTS = [
    {"id":"acliv","title":"ACLIV","client":"ACLIV","subtitle":"일상의 접촉면을 위한 클린 테크 브랜드의 시각 아이덴티티입니다.","scope":"Brand Identity · Visual System · Applications","filters":["branding","content"],"thumbnail":"/assets/images/acliv/card.svg","hoverImage":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/4c61d6753f0e9.png","keywords":["Clean Tech","Protection","Connection"],"canonicalId":"acliv","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"assets/js/acliv-story.js","aliases":["아클리브"],"kind":"project","primaryCategory":"branding","categories":["branding","content"],"featured":false,"homeFeatured":false,"sortOrder":1000,"sidebarOverview":"아클리브는 디스플레이와 공용 접촉면을 위한 보호필름 브랜드입니다.\n곡선과 원형으로 구성된 심볼과 보라색의 시각 언어로 청결과 기술의 인상을 전달합니다.\n제품부터 공간 안내물까지 일관된 브랜드 경험을 구축했습니다.","sidebarExecution":"심볼과 워드마크, 전용 컬러를 중심으로 제품과 공간 그래픽을 구성했습니다.\n원형과 곡선의 구조를 다양한 크기와 배색으로 확장했습니다."},
    {"id":"blackpool-fc","title":"Blackpool FC","client":"Blackpool Football Club / Independent Concept","subtitle":"블랙풀의 해안 도시 헤리티지와 탠저린 아이덴티티를 현대적으로 정리한 독립 리브랜딩 콘셉트 연구입니다.","scope":"Football Club Identity · Independent Concept","year":"2026","filters":["branding"],"thumbnail":"/assets/images/blackpool-fc/cover.svg","keywords":["Blackpool FC","블랙풀 FC","Tangerine","Heritage","Football Club Identity","Crest Renewal"],"canonicalId":"blackpool-fc","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"assets/js/blackpool-story.js","aliases":["블랙풀 FC","블랙풀","Blackpool Football Club"],"kind":"project","primaryCategory":"branding","categories":["branding"],"featured":false,"homeFeatured":false,"sortOrder":1000,"sidebarOverview":"1887년 창단한 블랙풀 FC의 해안 도시 헤리티지를 현대적인 문장과 워드마크로 재해석했습니다.","sidebarExecution":"탠저린·블랙·화이트를 중심으로 시그니처의 다양한 컬러 조합과 유니폼, 경기장, 플래그, 리테일 및 굿즈 콘셉트 목업을 구성했습니다."},
    {"id":"reading-fc","title":"Reading FC","client":"Reading Football Club / Independent Concept","subtitle":"레딩의 도시 상징과 구단 헤리티지를 현대적으로 재구성한 독립 리브랜딩 콘셉트 연구입니다.","scope":"Football Club Identity · Independent Concept","year":"2026","filters":["branding"],"thumbnail":"/assets/images/reading-fc/cover.svg","keywords":["Reading FC","레딩 FC","Maiwand Lion","The Royals","Football Club Identity","Crest Renewal"],"canonicalId":"reading-fc","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"assets/js/reading-story.js","aliases":["레딩 FC","리딩 FC","Reading Football Club"],"kind":"project","primaryCategory":"branding","categories":["branding"],"featured":false,"homeFeatured":false,"sortOrder":1000,"sidebarOverview":"1871년 창단한 레딩 FC의 도시와 구단의 헤리티지를 연구했습니다.\n마이완드 사자, 왕관, 블루·화이트 스트라이프를 새로운 크레스트로 정리했습니다.","sidebarExecution":"네이비·화이트 대표 시그니처와 레드를 보존한 풀컬러 변형을 제안했습니다.\n유니폼, 플래그, 경기장과 굿즈를 위한 콘셉트 목업으로 응용 방향을 탐색했습니다."},
    {"id":"terracle","title":"TERRACLE","client":"Terracle","subtitle":"자원 순환 기술의 흐름과 확장성을 시각화한 기업 아이덴티티 프로젝트입니다.","scope":"Corporate Identity · Visual System · CI Guidelines","keywords":["Terracle","테라클","Circulation","Technology","Light"],"sidebarOverview":"테라클은 폐플라스틱 자원 순환 분야의 기업입니다.\n빛의 확산과 결합에서 출발한 심볼을 중심으로 기술의 흐름을 시각화했습니다.\n로고와 컬러, 타이포그래피, 디지털 응용 기준을 일관된 시스템으로 구축했습니다.","sidebarExecution":"CI 가이드라인을 기반으로 기업 로고와 그래픽 모티브, 색상·서체 기준을 정리했습니다.\n디지털 아이콘과 응용 매체에서도 동일한 브랜드 인상을 유지하도록 설계했습니다.","year":"2025","filters":["branding"],"thumbnail":"/assets/images/terracle/card.svg","hoverImage":"/assets/images/terracle/portfolio/terracle-09.webp","canonicalId":"terracle","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"assets/js/brand-expanded-cases.js","aliases":[],"kind":"project","primaryCategory":"branding","categories":["branding"],"featured":false,"homeFeatured":false,"sortOrder":1000},{"id":"mohb","title":"MOHB","client":"모브","scope":"Brand Identity · Visual System","subtitle":"브랜드 아이덴티티 · 비주얼 시스템","keywords":["MOHB","모브","ROAST & BAKE"],"sidebarOverview":"고성의 로스트 앤 베이크 브랜드 MOHB의 아이덴티티를 디자인했습니다.\n커피와 베이커리, 바다를 마주한 공간을 하나의 브랜드로 정리했습니다.","sidebarExecution":"세리프 로고와 절제된 컬러를 중심으로 시각 체계를 구성했습니다.\n제품 시각물과 공간 그래픽, 인쇄물에 같은 로고와 배치 기준을 적용했습니다.","year":"","filters":["branding","content"],"thumbnail":"/assets/images/mohb/card.svg","canonicalId":"mohb","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"NW_IMAGE_ARCHIVE + NW_SUMMARY_ARCHIVE","aliases":[],"kind":"project","primaryCategory":"branding","categories":["branding","content"],"featured":false,"homeFeatured":false,"sortOrder":1000},{"id":"aromachemi","title":"AROMACHEMI","client":"아로마케미","scope":"Brand Identity · Visual System","subtitle":"브랜드 아이덴티티 · 비주얼 시스템","keywords":["AROMACHEMI","아로마케미","Wordmark","Monogram"],"sidebarOverview":"아로마케미의 워드마크와 모노그램을 중심으로 구성한 브랜드 아이덴티티입니다.","sidebarExecution":"깊은 브라운과 대비되는 밝은 컬러를 사용했습니다.","year":"","filters":["branding"],"thumbnail":"/assets/images/aromachemi/card.svg","canonicalId":"aromachemi","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"assets/js/works-gallery.js","aliases":[],"kind":"project","primaryCategory":"branding","categories":["branding"],"featured":false,"homeFeatured":false,"sortOrder":1000},{"id":"geongangmi","title":"GEONGANGMI","client":"건강미","subtitle":"브랜드 리뉴얼 · 콘텐츠 디자인","scope":"Brand Renewal · Art Direction · Content System","year":"","filters":["branding"],"thumbnail":"/assets/images/geongangmi/card.svg","keywords":["건강미","GEONGANGMI","Spa & Aesthetic"],"canonicalId":"geongangmi","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"assets/js/geongangmi-story.js","aliases":[],"kind":"project","primaryCategory":"branding","categories":["branding"],"featured":false,"homeFeatured":false,"sortOrder":1000,"sidebarOverview":"건강미는 바디 케어와 스파를 전문으로 하는 에스테틱 브랜드입니다.","sidebarExecution":"체중 변화에 집중하던 소개 문구를 회복과 일상적인 관리 중심으로 다듬었습니다.\n사진의 빛과 색, 문장의 길이와 배치를 정해 새 콘텐츠에도 같은 인상이 이어지도록 했습니다."},{"id":"privion","title":"PRIVION","client":"Privion","subtitle":"레이더 장비와 기술 문서, 운송 패키지에 적용한 프리비온 브랜드 아이덴티티.","scope":"Brand Identity · Visual System · Applications","year":"2025","filters":["branding"],"thumbnail":"/assets/images/privion/cover.svg","keywords":["PRIVION","프리비온","RADAR"],"canonicalId":"privion","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"assets/js/privion-story.js","aliases":[],"kind":"project","primaryCategory":"branding","categories":["branding"],"featured":false,"homeFeatured":false,"sortOrder":1000,"sidebarOverview":"레이더와 센싱 기술을 다루는 프리비온의 브랜드 아이덴티티입니다.","sidebarExecution":"심볼과 워드마크, 전용 색상과 서체를 정하고 장비와 문서, 패키지에 적용했습니다."},
    {"id":"selit","title":"SELIT","client":"SELIT","subtitle":"유연한 필기형 로고와 퍼플·라임 컬러로 기술적 신뢰감과 일관된 브랜드 경험을 표현했습니다.","scope":"Brand Identity · Visual System · Motion Identity","year":"2026","filters":["branding"],"thumbnail":"/assets/images/selit/cover.svg","keywords":["SELIT","셀릿","BRAND IDENTITY","MOTION IDENTITY"],"canonicalId":"selit","sourcePath":"assets/js/portfolio-data-hub.js","detailSource":"assets/js/selit-story.js","aliases":[],"kind":"project","primaryCategory":"branding","categories":["branding"],"featured":false,"homeFeatured":false,"sortOrder":1000,"sidebarOverview":"셀릿의 브랜드 아이덴티티와 시각 체계를 정립했습니다.","sidebarExecution":"로고, 컬러, 서체, 아이콘 적용 기준과 모션 아이덴티티를 구성했습니다."},
    {
      "id": "pentagon",
      "title": "PENTAGON",
      "client": "펜타곤",
      "subtitle": "다섯 전문성을 하나의 해결 구조로 연결하는 펜타곤의 브랜드 아이덴티티.",
      "scope": "Brand Identity · Visual System · Motion Identity",
      "filters": [
        "branding"
      ],
      "thumbnail": "/assets/images/pentagon/cover-orange.svg",
      "sortOrder": 0,
      "keywords": [
        "PENTAGON",
        "펜타곤",
        "BRAND IDENTITY",
        "MOTION IDENTITY",
        "ORANGE",
        "YELLOW"
      ],
      "sourcePath": "assets/js/portfolio-data-hub.js",
      "sidebarOverview": "다섯 개의 전문 영역을 하나의 구조로 연결하는 통합 전문 서비스의 브랜드 아이덴티티입니다.",
      "sidebarExecution": "다섯 색채 조각의 유기적인 결합을 중심으로 영문·국문 로고, 색채, 그래픽과 모션을 구성했습니다."
    },
    {
      "id": "cfinder",
      "title": "C-Finder",
      "client": "C-Finder",
      "subtitle": "중·고등학생용 통합 진로검사의 발견 경험을 브랜드 아이덴티티와 모션으로 표현했습니다.",
      "scope": "Brand Identity · Visual System · Motion Identity",
      "filters": [
        "branding"
      ],
      "thumbnail": "/assets/images/cfinder/cover-clean.svg",
      "sortOrder": 0,
      "keywords": [
        "C-FINDER",
        "CFINDER",
        "BRAND IDENTITY",
        "MOTION IDENTITY",
        "BLUE"
      ],
      "sourcePath": "assets/js/portfolio-data-hub.js"
    },
    {
      id: 'relim-branding',
      title: 'RE:LIM 브랜드 아이덴티티',
      client: 'RE:LIM / 리림',
      subtitle: '레저 공간의 경험을 로고와 그래픽, 공간 사인에 적용하는 아이덴티티로 정리했습니다.',
      scope: 'Brand Identity · Visual System · Experience Design',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/1c2d0d8d3c1e6.png',
      detailUrl: 'portfolio-relim-branding.html',
      sourcePath: 'portfolio-relim-branding.html'
    },
    {
      id: 'west-bromwich-albion',
      title: 'West Bromwich Albion 콘셉트',
      client: 'West Bromwich Albion FC / Independent Concept',
      subtitle: '클럽의 기존 상징을 재해석한 독립 리브랜딩 콘셉트 연구입니다.',
      scope: 'Research · Strategy · Crest Renewal · Secondary Mark · Club Applications',
      filters: ['branding'],
      thumbnail: '/assets/images/west-bromwich-albion/cover.svg?v=vector2',
      detailUrl: 'portfolio-west-bromwich-albion.html',
      sourcePath: 'portfolio-west-bromwich-albion.html'
    },
    {
      id: 'the-petrichor',
      title: 'THE PETRICHOR',
      client: 'THE PETRICHOR / 더 페트리셔',
      subtitle: '스킨케어 브랜드의 제품 탐색과 회원·콘텐츠 경험을 연결하는 커머스 웹사이트를 구축했습니다.',
      scope: 'Brand Experience · UX/UI · Commerce · Custom Code',
      filters: ['develop', 'website', 'branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/c403d1292f536.png',
      detailUrl: 'portfolio-the-petrichor.html',
      sourcePath: 'portfolio-the-petrichor.html'
    },
    {
      id: 'aesost-branding',
      title: 'AESOST 브랜드 아이덴티티',
      client: 'AESOST / 에이소스트',
      subtitle: '배움과 관점을 주제로 로고, 컬러와 다양한 매체에 적용할 시각 체계를 디자인했습니다.',
      scope: 'Brand Strategy · Identity · Visual System',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/4bbcadd1371fd.jpg',
      detailUrl: 'portfolio-aesost-branding.html',
      sourcePath: 'portfolio-aesost-branding.html'
    },
    {
      id: 'coventry-city-fc',
      title: 'Coventry City FC 콘셉트',
      client: 'Coventry City FC / Independent Concept',
      subtitle: '도시와 클럽의 상징을 현대적으로 정리한 독립 아이덴티티 콘셉트 연구입니다.',
      scope: 'Football · Heritage · Club Identity',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/577938097e77b.jpg',
      detailUrl: 'portfolio-coventry-city.html',
      sourcePath: 'portfolio-coventry-city.html'
    },
    {
      id: 'laff',
      title: 'LAFF',
      client: 'LAFF Global Scale-Up Hub',
      subtitle: '창업지원 공간의 브랜드 이야기를 네이밍과 아이덴티티, 공간 그래픽으로 연결했습니다.',
      scope: 'Brand Identity · Spatial System · Graphic Design',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/d662608497768.jpg',
      detailUrl: 'portfolio-laff.html',
      sourcePath: 'portfolio-laff.html'
    },
    {
      id: 'taepyung-branding',
      title: 'TAEPYUNG PAPER 기업 브랜딩',
      client: 'TAEPYUNG PAPER / 태평제지',
      subtitle: '제지 기업의 역사와 제조 현장의 인상을 아이덴티티와 응용 디자인으로 정리했습니다.',
      scope: 'Corporate Identity · Brand System · Production',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/d462dbeb406c4.jpg',
      detailUrl: 'portfolio-taepyung.html',
      sourcePath: 'portfolio-taepyung.html'
    },
    {
      id: 'tythonic-industries',
      title: 'TYTHONIC INDUSTRIES 콘셉트',
      client: 'TYTHONIC INDUSTRIES / Independent Design Study',
      subtitle: 'PUBG 세계관의 가상 기업을 대상으로 기업 아이덴티티를 전개한 독립 콘셉트 연구입니다.',
      scope: 'Research · Verbal Identity · Corporate Identity',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/1f033be0b5418.jpg',
      detailUrl: 'portfolio-tythonic-industries.html',
      sourcePath: 'portfolio-tythonic-industries.html'
    },
    {
      id: 'lorve',
      title: 'L’ORVÉ',
      client: 'L’ORVÉ',
      subtitle: '뷰티 브랜드의 로고와 컬러 체계를 정리하고 패키지에 적용했습니다.',
      scope: 'Brand Identity · Package Design',
      filters: ['branding', 'package'],
      detailUrl: 'project-lorve.html',
      sourcePath: 'project-lorve.html'
    }
  ];

  const normalize = (value) => String(value ?? '')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9가-힣]/g, '');

  const escapeHTML = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const loadScript = (path) => {
    if (loadedScripts.has(path)) return loadedScripts.get(path);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const sourceUrl = new URL(path, legacyBase);
      if (sourceUrl.origin === legacyBase.origin && sourceUrl.pathname.startsWith('/assets/js/')) sourceUrl.searchParams.set('v', sourceUrl.searchParams.get('bootVersion') || (sourceUrl.pathname.endsWith('/works/pajama-jam.js') ? '20261220.20' : sourceUrl.pathname.endsWith('/works/somsomlike.js') ? '20261220.17' : sourceUrl.pathname.endsWith('/works/ouga.js') ? '20261220.9' : sourceUrl.pathname.endsWith('/works/pentagon.js') ? '20261221.2' : sourceUrl.pathname.endsWith('/works/cfinder.js') ? '20261220.3' : '20261214.11'));
      script.src = sourceUrl.href;
      script.async = false;
      script.dataset.nwDataHubSource = path;
      let settled = false;
      const finish = (error) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        script.onload = script.onerror = null;
        if (error) {
          if (!state.errors.includes(path)) state.errors.push(path);
          loadedScripts.delete(path);
          script.remove();
          reject(new Error('Unable to load ' + path));
          return;
        }
        state.loaded.push(path);
        state.errors = state.errors.filter((item) => item !== path);
        if (/^portfolio-list-[1-5]\.js$/.test(path)) {
          (window.NW_PORTFOLIO || []).forEach((project) => {
            if (project?.id && !projectSourceFiles.has(project.id)) {
              projectSourceFiles.set(project.id, 'assets/js/' + path);
            }
          });
        }
        resolve();
      };
      const timeout = setTimeout(() => finish(new Error('Script timeout')), 8000);
      script.onload = () => finish();
      script.onerror = () => finish(new Error('Script load error'));
      document.head.appendChild(script);
    });
    loadedScripts.set(path, promise);
    return promise;
  };

  const loadRequired = async (path, usable) => {
    if (usable()) return;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const version = path.includes('snapshot') ? '20261221.blackpool1' : '20261214.12';
        await loadScript(path + '?bootVersion=' + version + (attempt ? '&retry=' + Date.now() : ''));
        if (usable()) { state.errors = state.errors.filter(item => !item.startsWith(path + '?bootVersion=')); return; }
      } catch (_) { /* Retry a missing or interrupted boot dependency. */ }
    }
    throw new Error('Unable to initialize ' + path);
  };

  const canonicalId = (id) => ID_ALIASES[String(id || '').trim().toLowerCase()] || String(id || '').trim().toLowerCase();

  const cleanQuery = (value) => String(value || '')
    .replace(/(가져와|불러와|가져오기|불러오기|찾아줘|찾아|넣어줘|넣어|추가해줘|추가해|보여줘|꺼내줘|프로젝트|포트폴리오|작업물?|디자인|제작|구축)/g, ' ')
    .replace(/\d+\s*(개|건|종)/g, ' ')
    .trim();

  const CATEGORY_TERMS = [
    { key: 'package', terms: ['패키지 디자인', '패키지', '포장', 'package'] },
    { key: 'branding', terms: ['브랜드 아이덴티티', '브랜딩', '브랜드', 'branding'] },
    { key: 'develop', terms: ['프로그램 개발', '프로그램', '개발', 'develop'] },
    { key: 'website', terms: ['웹사이트', '홈페이지', '웹', 'website'] },
    { key: 'system', terms: ['시스템', '관리자', 'crm', 'system'] },
    { key: 'content', terms: ['콘텐츠', '상세 콘텐츠', 'content'] },
    { key: 'instagram', terms: ['인스타그램', '인스타', 'instagram'] },
    { key: 'editorial', terms: ['편집', '인쇄', '출력', '브로셔', '카탈로그', 'editorial'] },
    { key: 'event', terms: ['행사', '이벤트', 'event'] },
    { key: 'detailpage', terms: ['상세페이지', '상세 페이지', 'detail page'] },
    { key: 'ir', terms: ['ir', 'ppt', '제안서', '발표자료'] },
    { key: 'localbranding', terms: ['로컬 브랜딩', '지역 브랜딩', 'local branding'] }
  ];

  const parseSearch = (value, options = {}) => {
    const cleaned = cleanQuery(value);
    let term = cleaned;
    const detected = new Set();
    // Match longer phrases first and keep English category names on word boundaries:
    // searching for a client such as "FIRST" must not become an IR-only search.
    CATEGORY_TERMS.flatMap((group) => group.terms.map((token) => ({ key: group.key, token })))
      .sort((a, b) => b.token.length - a.token.length)
      .forEach(({ key, token }) => {
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*');
      const latin = /^[a-z\s]+$/i.test(token);
      const pattern = new RegExp(latin ? '(^|[^a-z0-9])' + escaped + '(?=$|[^a-z0-9])' : escaped, 'gi');
      if (!pattern.test(term)) return;
      detected.add(key);
      pattern.lastIndex = 0;
      term = term.replace(pattern, latin ? '$1 ' : ' ');
    });
    const countMatch = String(value || '').match(/(\d+)\s*(?:개|건|종)/);
    const limit = Math.max(1, Number(options.limit) || (countMatch ? Number(countMatch[1]) : 100));
    const categories = options.category ? [String(options.category).toLowerCase()] : [...detected];
    return { term: term.trim(), categories: [...new Set(categories)], limit };
  };

  const textFor = (item) => [
    item?.id, item?.title, item?.client, item?.subtitle, item?.scope,
    item?.category, item?.role, item?.lead, item?.summary,
    ...(Array.isArray(item?.filters) ? item.filters : []),
    ...(Array.isArray(item?.keywords) ? item.keywords : [])
  ].filter(Boolean).join(' ');

  let projectRecords = [];
  const projectSourceFiles = new Map();
  let singleWorkQueue = Promise.resolve();

  const projectMatches = (project, query) => {
    const q = normalize(query);
    if (!q) return true;
    const id = canonicalId(project.id);
    const aliases = PROJECT_ALIASES[id] || [];
    return normalize(textFor(project) + ' ' + aliases.join(' ')).includes(q);
  };

  const archiveMatches = (item, query) => normalize(textFor(item)).includes(normalize(cleanQuery(query)));

  const relatedMatches = (item, project) => {
    const haystack = normalize(textFor(item));
    const terms = [project.title, project.client, ...(PROJECT_ALIASES[project.id] || [])].filter(Boolean);
    return terms.some((term) => normalize(term).length > 1 && haystack.includes(normalize(term)));
  };

  const resolveImageUrl = (value) => {
    if (typeof value !== 'string' || !value) return '';
    const archive = window.NW_IMAGE_ARCHIVE;
    if (value.startsWith('@B')) return (archive?.b || '') + value.slice(2);
    if (value.startsWith('@U')) return value.slice(2);
    if (/^https?:\/\//i.test(value)) return value;
    return (archive?.p || '') + value;
  };

  const buildProjectRecords = () => {
    const base = Array.isArray(window.NW_PORTFOLIO) ? window.NW_PORTFOLIO : [];
    const map = new Map();
    [...base, ...EXTRA_PROJECTS].forEach((source) => {
      if (!source?.id || source.id === 'nineworks-crm' || source.private || source.hidden || source.isPrivate) return;
      const id = canonicalId(source.id);
      const current = map.get(id);
      const filters = new Set(source.filters || current?.filters || []);
      // Some legacy list scripts removed Package from brand projects despite an
      // explicit package scope. Restore that facet only in this derived index.
      if (/\bpackag(?:e|ing)\b|패키지/.test(String(source.scope || '').toLowerCase())) filters.add('package');
      map.set(id, {
        ...(current || {}),
        ...source,
        id,
        filters: [...filters],
        canonicalId: id,
        sourcePath: source.sourcePath || current?.sourcePath || projectSourceFiles.get(id) || 'NW_PORTFOLIO',
        detailSource: source.detailSource || current?.detailSource || DETAIL_FILES[id] || source.detailUrl || (window.NW_IMAGE_ARCHIVE?.w?.[id] ? 'NW_IMAGE_ARCHIVE + NW_SUMMARY_ARCHIVE' : null),
        aliases: [...new Set([...(current?.aliases || []), ...(PROJECT_ALIASES[id] || [])])]
      });
    });
    projectRecords = [...map.values()];
  };

  const getArchiveCollections = () => {
    const stored = snapshot?.collections || {};
    const visible = publicWorks === null ? null : new Map(publicWorks.map(work => [work.id, work]));
    const selected = items => (Array.isArray(items) ? items : []).map(item => visible ? visible.get(item.id) : item).filter(Boolean);
    return {
    visual: selected(stored.visual || window.NW_PORTFOLIO_ARCHIVE),
    detailPages: selected(stored.detailPages || window.NW_DETAILPAGE_ARCHIVE),
    localBranding: selected(stored.localBranding || window.NW_LOCAL_BRANDING_ARCHIVE),
    instagram: selected(stored.instagram || window.NW_INSTAGRAM_ARCHIVE),
    imageGroups: window.NW_IMAGE_ARCHIVE?.w || {},
    summaries: window.NW_SUMMARY_ARCHIVE || {},
    cases: window.NW_WORKS || {}
    };
  };
  const getWorks = () => publicWorks || [];
  const getProjects = () => publicWorks === null ? projectRecords : publicWorks.filter(work => work.kind === 'project');

  const getStats = () => {
    const collections = getArchiveCollections();
    const imageGroupEntries = Object.entries(collections.imageGroups);
    const imageReferences = imageGroupEntries.reduce((total, entry) => {
      const group = entry[1];
      const sections = Array.isArray(group?.[1]) ? group[1] : [];
      return total + sections.reduce((sum, section) => sum + (Array.isArray(section?.[1]) ? section[1].length : 0), 0);
    }, 0);
    const projects = getProjects();
    const missingThumbnails = projects.filter((project) => !project.thumbnail && !project.image).map((project) => project.id);
    const duplicateNames = new Map();
    projects.forEach((project) => {
      const key = normalize((project.client || '') + '|' + (project.title || ''));
      if (!duplicateNames.has(key)) duplicateNames.set(key, []);
      duplicateNames.get(key).push(project.id);
    });
    return {
      mainProjects: Array.isArray(window.NW_PORTFOLIO) ? window.NW_PORTFOLIO.length : 0,
      indexedProjects: projects.length,
      publicWorks: getWorks().length,
      visualArchive: collections.visual.filter((item) => !(item.filters || []).includes('instagram')).length,
      detailPageArchive: collections.detailPages.length,
      localBrandingArchive: collections.localBranding.length,
      instagramGroups: collections.instagram.length,
      instagramImages: collections.instagram.reduce((sum, item) => sum + (item.images?.length || 0), 0),
      imageArchiveProjects: imageGroupEntries.length,
      imageReferences,
      summaries: Object.keys(collections.summaries).length,
      detailedCases: Object.keys(collections.cases).length,
      missingThumbnails,
      duplicateClientTitle: [...duplicateNames.entries()].filter((entry) => entry[1].length > 1).map((entry) => ({ key: entry[0], ids: entry[1] })),
      loadedSources: [...state.loaded],
      failedSources: [...state.errors]
    };
  };

  const search = (query = '', options = {}) => {
    const parsed = parseSearch(query, options);
    const q = parsed.term;
    const categories = parsed.categories;
    const limit = parsed.limit;
    const filterCategory = (item) => !categories.length || (Array.isArray(item.filters) && categories.some((category) => item.filters.includes(category)));
    const projects = getProjects().filter((project) => projectMatches(project, q) && filterCategory(project)).slice(0, limit);
    const collections = getArchiveCollections();
    const matches = (items) => items.filter((item) => archiveMatches(item, q) && filterCategory(item)).slice(0, limit);
    return {
      query: String(query || '').trim(),
      normalizedQuery: q,
      categories,
      projects,
      visualArchive: matches(collections.visual.filter((item) => !(item.filters || []).includes('instagram'))),
      detailPageArchive: matches(collections.detailPages),
      localBrandingArchive: matches(collections.localBranding),
      instagramArchive: matches(collections.instagram)
    };
  };

  const getClient = async (query) => {
    await ensureLegacyDetails();
    const result = search(query);
    await Promise.all(result.projects.map((project) => loadCase(project.id)));
    const projectIds = new Set(result.projects.map((project) => project.id));
    const collections = getArchiveCollections();
    const imageGroups = {};
    const summaries = {};
    const cases = {};
    projectIds.forEach((id) => {
      const group = collections.imageGroups[id];
      if (group) imageGroups[id] = {
        thumbnail: resolveImageUrl(group[0]),
        sections: (group[1] || []).map((section) => ({
          title: section[0],
          images: (section[1] || []).map(resolveImageUrl)
        }))
      };
      if (collections.summaries[id]) summaries[id] = collections.summaries[id];
      if (collections.cases[id]) cases[id] = collections.cases[id];
    });
    return { ...result, imageGroups, summaries, cases };
  };

  const getProject = (id) => {
    const key = canonicalId(id);
    const project = getWorks().find((item) => item.id === key) || (buildingSnapshot ? projectRecords.find((item) => item.id === key) : null);
    if (!project) return null;
    const collections = getArchiveCollections();
    const keepLegacy = !project.cmsData || project.cmsData.preserveLegacyContent === true;
    const imageGroup = keepLegacy ? collections.imageGroups[key] : null;
    const originalCase = collections.cases[key] || null;
    let caseData = originalCase;
    if (project.cmsData) {
      caseData = { ...(keepLegacy ? originalCase : {}), ...project, ...project.cmsData, id: key };
      if (keepLegacy && Array.isArray(originalCase?.sections) && originalCase.sections.length) caseData.sections = originalCase.sections;
      else caseData.sections = Array.isArray(project.cmsData.sections) ? project.cmsData.sections : [];
    }
    return {
      ...project,
      summaryData: keepLegacy ? collections.summaries[key] || null : null,
      imageGroup: imageGroup ? {
        thumbnail: resolveImageUrl(imageGroup[0]),
        sections: (imageGroup[1] || []).map((section) => ({
          title: section[0],
          images: (section[1] || []).map(resolveImageUrl)
        }))
      } : null,
      caseData,
      hasAuthoredCaseImages: Array.isArray(originalCase?.sections) && originalCase.sections.some(section => Array.isArray(section?.images) && section.images.some(image => typeof image === 'string' ? image.trim() : image?.src || image?.url)),
      relatedVisualArchive: collections.visual.filter((item) => !(item.filters || []).includes('instagram') && relatedMatches(item, project)),
      relatedDetailPages: collections.detailPages.filter((item) => relatedMatches(item, project))
    };
  };

  const loadLegacyCase = (id) => {
    const key = canonicalId(id);
    if (key === 'nineworks-crm') return Promise.resolve(null);
    const current = window.NW_WORKS?.[key];
    if (current) return Promise.resolve(current);
    if (DEDICATED_CASE_IDS.has(key)) {
      return loadScript(new URL('./portfolio-dedicated-cases.js?v=20261214.11', scriptUrl).href)
        .then(() => window.NW_WORKS?.[key] || null);
    }
    const systemSource = SYSTEM_CASE_SOURCES[key];
    if (systemSource) {
      return loadCase(systemSource.id).then((source) => {
        if (!source) return null;
        const project = getProjects().find((item) => item.id === key) || {};
        const sections = (source.sections || []).filter((section) => systemSource.labels.includes(section.label));
        window.NW_WORKS = window.NW_WORKS || {};
        window.NW_WORKS[key] = {
          ...source,
          ...project,
          id: key,
          relatedProjectId: systemSource.id,
          thumbnail: '',
          category: '업무 시스템',
          sections
        };
        return window.NW_WORKS[key];
      });
    }
    const file = DETAIL_FILES[key];
    if (!file) return Promise.resolve(null);

    const task = singleWorkQueue.then(async () => {
      if (window.NW_WORKS?.[key]) return window.NW_WORKS[key];
      const previous = window.NW_WORK;
      try {
        try { delete window.NW_WORK; } catch (_) { window.NW_WORK = undefined; }
        await loadScript(file);
        const work = window.NW_WORKS?.[key] || window.NW_WORK;
        if (!work) return null;
        window.NW_WORKS = window.NW_WORKS || {};
        window.NW_WORKS[key] = { ...work, id: key, legacyId: work.id !== key ? work.id : undefined };
        return window.NW_WORKS[key];
      } finally {
        if (typeof previous === 'undefined') {
          try { delete window.NW_WORK; } catch (_) { window.NW_WORK = undefined; }
        } else {
          window.NW_WORK = previous;
        }
      }
    });
    singleWorkQueue = task.catch(() => null);
    return task;
  };

  const ensureLegacyDetails = () => {
    if (!detailsPromise) detailsPromise = Promise.allSettled(CORE_FILES.slice(15).map(loadScript));
    return detailsPromise;
  };
  const loadCase = async (id) => {
    await ensureLegacyDetails();
    return loadLegacyCase(id);
  };

  const getProjectBundle = async (id) => {
    await api.publicReady;
    const project = getWorks().find(work => work.id === canonicalId(id));
    if (!project) return null;
    if (project.kind === 'project' && (!project.cmsData || project.cmsData.preserveLegacyContent === true)) await loadCase(id);
    return getProject(id);
  };

  const applyPublic = result => {
    publicWorks = result.status === 'unavailable' ? [] : catalog.mergePublic(baseWorks, result.records);
    state.remoteStatus = result.status;
    state.remoteError = result.error || null;
    state.status = result.status === 'unavailable' ? 'unavailable' : result.status === 'cached' || state.errors.length ? 'partial' : 'ready';
    state.completedAt = new Date().toISOString();
    window.dispatchEvent(new CustomEvent('nw:portfolio-hub-updated', { detail: { ...result, count: publicWorks.length } }));
    return api;
  };
  const refreshPublic = options => {
    state.remoteStatus = 'loading';
    api.publicReady = catalog.loadPublicRecords(options).then(applyPublic);
    return api.publicReady;
  };

  const api = {
    version: '2.0.0',
    state,
    ready: null,
    publicReady: null,
    getStats,
    getCollections: getArchiveCollections,
    getProjects,
    getWorks,
    retryPublic: () => refreshPublic({ retry: true }),
    search,
    getClient,
    getProject,
    getProjectBundle,
    loadCase,
    resolveImageUrl,
    canonicalId
  };

  window.NW_PORTFOLIO_HUB = api;

  api.ready = (async () => {
    if (!catalog) {
      await loadRequired('portfolio-catalog.js', () => window.NW_PORTFOLIO_CATALOG);
      catalog = window.NW_PORTFOLIO_CATALOG;
    }
    if (!catalog) throw new Error('Portfolio catalog is unavailable');
    if (buildingSnapshot) {
      await Promise.allSettled(CORE_FILES.map(loadScript));
      buildProjectRecords();
      // The build adapter excludes the live getWorks shortcut before the base exists.
      baseWorks = catalog.fromHub({ getProjects: () => projectRecords, getCollections: getArchiveCollections });
      publicWorks = baseWorks;
      state.status = state.errors.length ? 'partial' : 'ready';
      state.remoteStatus = 'build';
      state.source = 'legacy';
      api.publicReady = Promise.resolve(api);
    } else {
      if (!window.NW_PORTFOLIO_CATALOG_SNAPSHOT || !Array.isArray(window.NW_PORTFOLIO_CATALOG_SNAPSHOT.projects)) await loadRequired('portfolio-catalog-snapshot.js', () => Array.isArray(window.NW_PORTFOLIO_CATALOG_SNAPSHOT?.projects));
      snapshot = window.NW_PORTFOLIO_CATALOG_SNAPSHOT;
      if (!snapshot || !Array.isArray(snapshot.projects)) throw new Error('Portfolio snapshot is unavailable');
      baseWorks = catalog.getSnapshotWorks();
      projectRecords = baseWorks.filter(work => work.kind === 'project');
      state.source = 'snapshot';
      const cached = catalog.getCachedPublicRecords();
      if (cached) applyPublic({ ...cached, status: 'cached', error: null });
      const reading = refreshPublic();
      // A verified public cache can paint immediately. First visits must confirm
      // the visibility overlay before displaying any previously published work.
      if (!cached) await reading;
    }
    state.completedAt = new Date().toISOString();
    window.dispatchEvent(new CustomEvent('nw:portfolio-hub-ready', { detail: getStats() }));
    return api;
  })();
})();
