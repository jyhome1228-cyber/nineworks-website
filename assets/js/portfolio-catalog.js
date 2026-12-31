/* Shared public/admin portfolio vocabulary and data adapters. No database writes. */
(() => {
  'use strict';
  if (window.NW_PORTFOLIO_CATALOG?.version === '1.0.0') return;
  const scriptUrl = document.currentScript?.src || new URL('/assets/js/portfolio-catalog.js', document.baseURI).href;
  const categories = [
    { id: 'branding', label: '브랜딩', description: '브랜드 전략과 아이덴티티, 일관된 시각 체계를 만듭니다.' },
    { id: 'package', label: '패키지 디자인', description: '제품의 특성과 사용 경험을 포장과 패키지에 담습니다.' },
    { id: 'detailpage', label: '상세페이지 디자인', description: '제품 정보를 읽기 쉽게 구성하고 구매에 필요한 내용을 전달합니다.' },
    { id: 'website', label: '웹사이트·UX/UI', description: '웹사이트와 커머스의 화면, 흐름, 사용자 경험을 설계합니다.' },
    { id: 'system', label: '프로그램·시스템', description: '실제 운영 업무에 맞춰 프로그램과 관리 기능을 구축합니다.' },
    { id: 'content', label: '제품·브랜드 비주얼', description: '제품과 브랜드를 보여주는 이미지와 시각 콘텐츠를 만듭니다.' },
    { id: 'editorial', label: '편집디자인', description: '정보의 순서와 읽는 흐름을 정리한 인쇄물과 편집물을 만듭니다.' },
    { id: 'instagram', label: 'SNS 콘텐츠', description: '채널의 목적과 브랜드에 맞는 소셜 콘텐츠를 구성합니다.' },
    { id: 'ir', label: 'IR·PPT', description: '사업과 제안의 핵심을 이해하기 쉬운 발표 자료로 정리합니다.' },
    { id: 'event', label: '이벤트 디자인', description: '행사와 캠페인의 주제를 다양한 접점에 일관되게 전달합니다.' },
    { id: 'localbranding', label: '로컬 브랜딩', description: '지역과 공간이 가진 이야기를 시각 언어로 정리합니다.' }
  ];
  const labels = Object.fromEntries(categories.map(item => [item.id, item.label]));
  const featuredIds = ['hollys', 'wooje-stay', 'recelleclore', 'fineb', 'centellian-24', 'ouga', 'relim', 'kekomi', 'gong-cha', 'myungwon-museum'];
  const homeIds = ['hollys', 'wooje-stay', 'fineb', 'centellian-24', 'relim', 'recelleclore'];
  const idAliases = { '1616': '1616-brunch-coffee', coco: 'cocos-matcha' };
  const categoryAliases = { develop: 'website', visual: 'content' };
  const editableFields = ['title', 'client', 'year', 'subtitle', 'primaryCategory', 'categories', 'filters', 'scope', 'sidebarOverview', 'sidebarExecution', 'lead', 'summary', 'thumbnail', 'images', 'liveUrl', 'notice', 'keywords', 'featured', 'homeFeatured', 'sortOrder', 'sections', 'preserveLegacyContent'];
  const array = value => Array.isArray(value) ? value : [];
  const string = value => typeof value === 'string' ? value.trim() : '';
  const own = (value, key) => Object.prototype.hasOwnProperty.call(value || {}, key);
  const canonicalId = value => {
    const id = string(value).toLowerCase();
    return idAliases[id] || id;
  };
  const categoryId = value => {
    const id = categoryAliases[string(value).toLowerCase()] || string(value).toLowerCase();
    return own(labels, id) ? id : '';
  };
  const isSafeId = id => /^[a-z0-9][a-z0-9_-]{0,159}$/.test(id) && id !== 'nineworks-crm';
  const safeImage = value => {
    const src = string(typeof value === 'string' ? value : value?.src || value?.url);
    if (!src) return null;
    try {
      if (!/^https?:$/.test(new URL(src, document.baseURI).protocol)) return null;
      return typeof value === 'string' ? src : { src, alt: string(value.alt) };
    } catch (_) { return null; }
  };
  const normalizeWork = (source = {}) => {
    const id = canonicalId(source.workId || source.id);
    const rawCategories = [...array(source.filters), ...array(source.categories)];
    const selected = [...new Set(rawCategories.map(categoryId).filter(Boolean))];
    const primaryCategory = categoryId(source.primaryCategory) || selected[0] || '';
    if (primaryCategory && !selected.includes(primaryCategory)) selected.unshift(primaryCategory);
    const featured = typeof source.featured === 'boolean' ? source.featured : featuredIds.includes(id);
    const homeFeatured = typeof source.homeFeatured === 'boolean' ? source.homeFeatured : homeIds.includes(id);
    const result = {
      ...source,
      id,
      canonicalId: id,
      title: own(source, 'title') ? string(source.title) : string(source.client) || id,
      primaryCategory,
      categories: selected,
      filters: selected,
      featured,
      homeFeatured,
      sortOrder: source.sortOrder != null && source.sortOrder !== '' && Number.isFinite(Number(source.sortOrder)) ? Number(source.sortOrder) : 1000,
      kind: source.kind === 'archive' ? 'archive' : 'project'
    };
    if (own(source, 'images')) result.images = array(source.images).map(safeImage).filter(Boolean);
    if (own(source, 'keywords')) result.keywords = array(source.keywords).map(string).filter(Boolean);
    return result;
  };
  const permittedBase = work => work && isSafeId(canonicalId(work.id || work.workId)) && !work.private && !work.isPrivate && !work.hidden;
  const fromHub = hub => {
    if (!hub) return [];
    if (typeof hub.getWorks === 'function') return hub.getWorks().filter(permittedBase).map(normalizeWork);
    const collections = hub.getCollections?.() || {};
    const projects = array(hub.getProjects?.()).map(work => ({ ...work, kind: 'project' }));
    const archives = [
      ...array(collections.visual).filter(work => !array(work.filters).includes('instagram')),
      ...array(collections.detailPages), ...array(collections.localBranding), ...array(collections.instagram)
    ].map(work => ({ ...work, kind: 'archive' }));
    return [...new Map([...projects, ...archives].filter(permittedBase).map(work => {
      const normalized = normalizeWork(work);
      return [normalized.id, normalized];
    })).values()];
  };
  const getSnapshotWorks = () => {
    const snapshot = window.NW_PORTFOLIO_CATALOG_SNAPSHOT || {};
    const mixedSocial = [
  {
    "id": "s2h-social-01",
    "title": "강금옥 쭈꾸미",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-01-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-01-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-01-01.webp",
      "/assets/images/s2h-social/s2h-social-01-02.webp",
      "/assets/images/s2h-social/s2h-social-01-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "강금옥 쭈꾸미",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -500,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-01",
    "title": "The Petrichor 바디케어",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-01-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-01-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-01-01.webp",
      "/assets/images/aimingj-social/aimingj-social-01-02.webp",
      "/assets/images/aimingj-social/aimingj-social-01-03.webp",
      "/assets/images/aimingj-social/aimingj-social-01-04.webp",
      "/assets/images/aimingj-social/aimingj-social-01-05.webp",
      "/assets/images/aimingj-social/aimingj-social-01-06.webp",
      "/assets/images/aimingj-social/aimingj-social-01-07.webp",
      "/assets/images/aimingj-social/aimingj-social-01-08.webp",
      "/assets/images/aimingj-social/aimingj-social-01-09.webp",
      "/assets/images/aimingj-social/aimingj-social-01-10.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "The Petrichor 바디케어 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -599,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-20",
    "title": "압토솔 선크림 3종",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-20-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-20-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-20-01.webp",
      "/assets/images/s2h-social/s2h-social-20-02.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "압토솔 선크림 3종 - 3",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -481,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-10",
    "title": "마이해빗 프리미엄 효소습관",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-10-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-10-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-10-01.webp",
      "/assets/images/aimingj-social/aimingj-social-10-02.webp",
      "/assets/images/aimingj-social/aimingj-social-10-03.webp",
      "/assets/images/aimingj-social/aimingj-social-10-04.webp",
      "/assets/images/aimingj-social/aimingj-social-10-05.webp",
      "/assets/images/aimingj-social/aimingj-social-10-06.webp",
      "/assets/images/aimingj-social/aimingj-social-10-07.webp",
      "/assets/images/aimingj-social/aimingj-social-10-08.webp",
      "/assets/images/aimingj-social/aimingj-social-10-09.webp",
      "/assets/images/aimingj-social/aimingj-social-10-10.webp",
      "/assets/images/aimingj-social/aimingj-social-10-11.webp",
      "/assets/images/aimingj-social/aimingj-social-10-13.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "마이해빗 프리미엄 효소습관 - 4차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -590,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-09",
    "title": "몽비오스 가습히터",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-09-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-09-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-09-01.webp",
      "/assets/images/s2h-social/s2h-social-09-02.webp",
      "/assets/images/s2h-social/s2h-social-09-03.webp",
      "/assets/images/s2h-social/s2h-social-09-04.webp",
      "/assets/images/s2h-social/s2h-social-09-05.webp",
      "/assets/images/s2h-social/s2h-social-09-06.webp",
      "/assets/images/s2h-social/s2h-social-09-07.webp",
      "/assets/images/s2h-social/s2h-social-09-08.webp",
      "/assets/images/s2h-social/s2h-social-09-09.webp",
      "/assets/images/s2h-social/s2h-social-09-10.webp",
      "/assets/images/s2h-social/s2h-social-09-11.webp",
      "/assets/images/s2h-social/s2h-social-09-12.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "몽비오스 가습히터",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -492,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-02",
    "title": "닥터풀리 블루베리 퓨어",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-02-02.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-02-02.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-02-02.webp",
      "/assets/images/aimingj-social/aimingj-social-02-03.webp",
      "/assets/images/aimingj-social/aimingj-social-02-04.webp",
      "/assets/images/aimingj-social/aimingj-social-02-05.webp",
      "/assets/images/aimingj-social/aimingj-social-02-06.webp",
      "/assets/images/aimingj-social/aimingj-social-02-07.webp",
      "/assets/images/aimingj-social/aimingj-social-02-08.webp",
      "/assets/images/aimingj-social/aimingj-social-02-09.webp",
      "/assets/images/aimingj-social/aimingj-social-02-10.webp",
      "/assets/images/aimingj-social/aimingj-social-02-11.webp",
      "/assets/images/aimingj-social/aimingj-social-02-12.webp",
      "/assets/images/aimingj-social/aimingj-social-02-13.webp",
      "/assets/images/aimingj-social/aimingj-social-02-14.webp",
      "/assets/images/aimingj-social/aimingj-social-02-15.webp",
      "/assets/images/aimingj-social/aimingj-social-02-16.webp",
      "/assets/images/aimingj-social/aimingj-social-02-17.webp",
      "/assets/images/aimingj-social/aimingj-social-02-18.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "닥터풀리 블루베리 퓨어 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -598,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-03",
    "title": "김미떡",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-03-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-03-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-03-01.webp",
      "/assets/images/s2h-social/s2h-social-03-02.webp",
      "/assets/images/s2h-social/s2h-social-03-03.webp",
      "/assets/images/s2h-social/s2h-social-03-04.webp",
      "/assets/images/s2h-social/s2h-social-03-05.webp",
      "/assets/images/s2h-social/s2h-social-03-06.webp",
      "/assets/images/s2h-social/s2h-social-03-07.webp",
      "/assets/images/s2h-social/s2h-social-03-08.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "김미떡",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -498,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-11",
    "title": "명장 김치찌개와 김치찜",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-11-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-11-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-11-01.webp",
      "/assets/images/aimingj-social/aimingj-social-11-02.webp",
      "/assets/images/aimingj-social/aimingj-social-11-03.webp",
      "/assets/images/aimingj-social/aimingj-social-11-04.webp",
      "/assets/images/aimingj-social/aimingj-social-11-05.webp",
      "/assets/images/aimingj-social/aimingj-social-11-06.webp",
      "/assets/images/aimingj-social/aimingj-social-11-07.webp",
      "/assets/images/aimingj-social/aimingj-social-11-08.webp",
      "/assets/images/aimingj-social/aimingj-social-11-09.webp",
      "/assets/images/aimingj-social/aimingj-social-11-10.webp",
      "/assets/images/aimingj-social/aimingj-social-11-11.webp",
      "/assets/images/aimingj-social/aimingj-social-11-12.webp",
      "/assets/images/aimingj-social/aimingj-social-11-13.webp",
      "/assets/images/aimingj-social/aimingj-social-11-14.webp",
      "/assets/images/aimingj-social/aimingj-social-11-15.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "명장 김치찌개와 김치찜 - 3차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -589,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-15",
    "title": "보로탈코",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-15-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-15-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-15-01.webp",
      "/assets/images/s2h-social/s2h-social-15-02.webp",
      "/assets/images/s2h-social/s2h-social-15-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "보로탈코",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -486,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-04",
    "title": "데일리해빗 알파CD 올리브오일",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-04-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-04-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-04-01.webp",
      "/assets/images/aimingj-social/aimingj-social-04-02.webp",
      "/assets/images/aimingj-social/aimingj-social-04-03.webp",
      "/assets/images/aimingj-social/aimingj-social-04-04.webp",
      "/assets/images/aimingj-social/aimingj-social-04-05.webp",
      "/assets/images/aimingj-social/aimingj-social-04-06.webp",
      "/assets/images/aimingj-social/aimingj-social-04-07.webp",
      "/assets/images/aimingj-social/aimingj-social-04-08.webp",
      "/assets/images/aimingj-social/aimingj-social-04-09.webp",
      "/assets/images/aimingj-social/aimingj-social-04-10.webp",
      "/assets/images/aimingj-social/aimingj-social-04-11.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "데일리해빗 알파CD 올리브오일",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -596,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-05",
    "title": "디마레 EMS",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-05-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-05-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-05-01.webp",
      "/assets/images/s2h-social/s2h-social-05-02.webp",
      "/assets/images/s2h-social/s2h-social-05-03.webp",
      "/assets/images/s2h-social/s2h-social-05-04.webp",
      "/assets/images/s2h-social/s2h-social-05-05.webp",
      "/assets/images/s2h-social/s2h-social-05-06.webp",
      "/assets/images/s2h-social/s2h-social-05-07.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "디마레 EMS",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -496,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-08",
    "title": "따수온열팩",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-08-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-08-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-08-01.webp",
      "/assets/images/aimingj-social/aimingj-social-08-02.webp",
      "/assets/images/aimingj-social/aimingj-social-08-03.webp",
      "/assets/images/aimingj-social/aimingj-social-08-04.webp",
      "/assets/images/aimingj-social/aimingj-social-08-05.webp",
      "/assets/images/aimingj-social/aimingj-social-08-06.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "따수온열팩",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -592,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-17",
    "title": "블루지",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-17-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-17-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-17-01.webp",
      "/assets/images/s2h-social/s2h-social-17-02.webp",
      "/assets/images/s2h-social/s2h-social-17-03.webp",
      "/assets/images/s2h-social/s2h-social-17-04.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "블루지",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -484,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-16",
    "title": "어그 신발",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-16-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-16-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-16-01.webp",
      "/assets/images/aimingj-social/aimingj-social-16-02.webp",
      "/assets/images/aimingj-social/aimingj-social-16-03.webp",
      "/assets/images/aimingj-social/aimingj-social-16-04.webp",
      "/assets/images/aimingj-social/aimingj-social-16-05.webp",
      "/assets/images/aimingj-social/aimingj-social-16-06.webp",
      "/assets/images/aimingj-social/aimingj-social-16-07.webp",
      "/assets/images/aimingj-social/aimingj-social-16-08.webp",
      "/assets/images/aimingj-social/aimingj-social-16-09.webp",
      "/assets/images/aimingj-social/aimingj-social-16-10.webp",
      "/assets/images/aimingj-social/aimingj-social-16-11.webp",
      "/assets/images/aimingj-social/aimingj-social-16-12.webp",
      "/assets/images/aimingj-social/aimingj-social-16-13.webp",
      "/assets/images/aimingj-social/aimingj-social-16-14.webp",
      "/assets/images/aimingj-social/aimingj-social-16-15.webp",
      "/assets/images/aimingj-social/aimingj-social-16-16.webp",
      "/assets/images/aimingj-social/aimingj-social-16-17.webp",
      "/assets/images/aimingj-social/aimingj-social-16-18.webp",
      "/assets/images/aimingj-social/aimingj-social-16-19.webp",
      "/assets/images/aimingj-social/aimingj-social-16-20.webp",
      "/assets/images/aimingj-social/aimingj-social-16-21.webp",
      "/assets/images/aimingj-social/aimingj-social-16-22.webp",
      "/assets/images/aimingj-social/aimingj-social-16-23.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "어그 신발 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -584,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-23",
    "title": "이노메랑 보풀제거기",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-23-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-23-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-23-01.webp",
      "/assets/images/s2h-social/s2h-social-23-02.webp",
      "/assets/images/s2h-social/s2h-social-23-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "이노메랑 보풀제거기",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -478,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-12",
    "title": "모찌당 과일모찌",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-12-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-12-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-12-01.webp",
      "/assets/images/aimingj-social/aimingj-social-12-02.webp",
      "/assets/images/aimingj-social/aimingj-social-12-03.webp",
      "/assets/images/aimingj-social/aimingj-social-12-04.webp",
      "/assets/images/aimingj-social/aimingj-social-12-05.webp",
      "/assets/images/aimingj-social/aimingj-social-12-06.webp",
      "/assets/images/aimingj-social/aimingj-social-12-07.webp",
      "/assets/images/aimingj-social/aimingj-social-12-08.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "모찌당 과일모찌 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -588,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-08",
    "title": "먹태",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-08-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-08-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-08-01.webp",
      "/assets/images/s2h-social/s2h-social-08-02.webp",
      "/assets/images/s2h-social/s2h-social-08-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "먹태",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -493,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-18",
    "title": "오드벨 콜라겐 마스크 - 블랙프라이데이",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-18-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-18-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-18-01.webp",
      "/assets/images/aimingj-social/aimingj-social-18-02.webp",
      "/assets/images/aimingj-social/aimingj-social-18-03.webp",
      "/assets/images/aimingj-social/aimingj-social-18-04.webp",
      "/assets/images/aimingj-social/aimingj-social-18-05.webp",
      "/assets/images/aimingj-social/aimingj-social-18-06.webp",
      "/assets/images/aimingj-social/aimingj-social-18-07.webp",
      "/assets/images/aimingj-social/aimingj-social-18-08.webp",
      "/assets/images/aimingj-social/aimingj-social-18-09.webp",
      "/assets/images/aimingj-social/aimingj-social-18-10.webp",
      "/assets/images/aimingj-social/aimingj-social-18-11.webp",
      "/assets/images/aimingj-social/aimingj-social-18-12.webp",
      "/assets/images/aimingj-social/aimingj-social-18-13.webp",
      "/assets/images/aimingj-social/aimingj-social-18-14.webp",
      "/assets/images/aimingj-social/aimingj-social-18-15.webp",
      "/assets/images/aimingj-social/aimingj-social-18-16.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "오드벨 콜라겐 마스크 - 블랙프라이데이",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -582,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-11",
    "title": "바른 호떡",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-11-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-11-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-11-01.webp",
      "/assets/images/s2h-social/s2h-social-11-02.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "바른 호떡",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -490,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-20",
    "title": "유한양행 여주 리버플러스",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-20-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-20-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-20-01.webp",
      "/assets/images/aimingj-social/aimingj-social-20-02.webp",
      "/assets/images/aimingj-social/aimingj-social-20-03.webp",
      "/assets/images/aimingj-social/aimingj-social-20-04.webp",
      "/assets/images/aimingj-social/aimingj-social-20-05.webp",
      "/assets/images/aimingj-social/aimingj-social-20-06.webp",
      "/assets/images/aimingj-social/aimingj-social-20-07.webp",
      "/assets/images/aimingj-social/aimingj-social-20-08.webp",
      "/assets/images/aimingj-social/aimingj-social-20-09.webp",
      "/assets/images/aimingj-social/aimingj-social-20-10.webp",
      "/assets/images/aimingj-social/aimingj-social-20-11.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "유한양행 여주 리버플러스",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -580,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-14",
    "title": "보국",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-14-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-14-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-14-01.webp",
      "/assets/images/s2h-social/s2h-social-14-02.webp",
      "/assets/images/s2h-social/s2h-social-14-03.webp",
      "/assets/images/s2h-social/s2h-social-14-04.webp",
      "/assets/images/s2h-social/s2h-social-14-05.webp",
      "/assets/images/s2h-social/s2h-social-14-06.webp",
      "/assets/images/s2h-social/s2h-social-14-07.webp",
      "/assets/images/s2h-social/s2h-social-14-08.webp",
      "/assets/images/s2h-social/s2h-social-14-09.webp",
      "/assets/images/s2h-social/s2h-social-14-10.webp",
      "/assets/images/s2h-social/s2h-social-14-11.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "보국",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -487,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-03",
    "title": "더블컷 에스 - 연말 세일",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-03-04.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-03-04.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-03-04.webp",
      "/assets/images/aimingj-social/aimingj-social-03-05.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "더블컷 에스 - 연말 세일",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -597,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-25",
    "title": "짜지요",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-25-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-25-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-25-01.webp",
      "/assets/images/s2h-social/s2h-social-25-02.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "짜지요",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -476,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-14",
    "title": "아스크라 CJ 방송 혜택",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-14-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-14-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-14-01.webp",
      "/assets/images/aimingj-social/aimingj-social-14-02.webp",
      "/assets/images/aimingj-social/aimingj-social-14-03.webp",
      "/assets/images/aimingj-social/aimingj-social-14-04.webp",
      "/assets/images/aimingj-social/aimingj-social-14-05.webp",
      "/assets/images/aimingj-social/aimingj-social-14-06.webp",
      "/assets/images/aimingj-social/aimingj-social-14-07.webp",
      "/assets/images/aimingj-social/aimingj-social-14-08.webp",
      "/assets/images/aimingj-social/aimingj-social-14-09.webp",
      "/assets/images/aimingj-social/aimingj-social-14-10.webp",
      "/assets/images/aimingj-social/aimingj-social-14-11.webp",
      "/assets/images/aimingj-social/aimingj-social-14-12.webp",
      "/assets/images/aimingj-social/aimingj-social-14-13.webp",
      "/assets/images/aimingj-social/aimingj-social-14-14.webp",
      "/assets/images/aimingj-social/aimingj-social-14-15.webp",
      "/assets/images/aimingj-social/aimingj-social-14-16.webp",
      "/assets/images/aimingj-social/aimingj-social-14-17.webp",
      "/assets/images/aimingj-social/aimingj-social-14-18.webp",
      "/assets/images/aimingj-social/aimingj-social-14-19.webp",
      "/assets/images/aimingj-social/aimingj-social-14-20.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "아스크라 CJ 방송 혜택 - 6차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -586,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-18",
    "title": "아소부",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-18-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-18-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-18-01.webp",
      "/assets/images/s2h-social/s2h-social-18-02.webp",
      "/assets/images/s2h-social/s2h-social-18-03.webp",
      "/assets/images/s2h-social/s2h-social-18-04.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "아소부",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -483,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-09",
    "title": "라클리어 효소클렌저",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-09-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-09-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-09-01.webp",
      "/assets/images/aimingj-social/aimingj-social-09-02.webp",
      "/assets/images/aimingj-social/aimingj-social-09-03.webp",
      "/assets/images/aimingj-social/aimingj-social-09-04.webp",
      "/assets/images/aimingj-social/aimingj-social-09-05.webp",
      "/assets/images/aimingj-social/aimingj-social-09-06.webp",
      "/assets/images/aimingj-social/aimingj-social-09-07.webp",
      "/assets/images/aimingj-social/aimingj-social-09-08.webp",
      "/assets/images/aimingj-social/aimingj-social-09-09.webp",
      "/assets/images/aimingj-social/aimingj-social-09-10.webp",
      "/assets/images/aimingj-social/aimingj-social-09-11.webp",
      "/assets/images/aimingj-social/aimingj-social-09-12.webp",
      "/assets/images/aimingj-social/aimingj-social-09-13.webp",
      "/assets/images/aimingj-social/aimingj-social-09-14.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "라클리어 효소클렌저 - 4차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -591,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-02",
    "title": "굿오일",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-02-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-02-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-02-01.webp",
      "/assets/images/s2h-social/s2h-social-02-02.webp",
      "/assets/images/s2h-social/s2h-social-02-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "굿오일",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -499,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-17",
    "title": "엘레나 듀얼 유산균",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-17-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-17-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-17-01.webp",
      "/assets/images/aimingj-social/aimingj-social-17-02.webp",
      "/assets/images/aimingj-social/aimingj-social-17-03.webp",
      "/assets/images/aimingj-social/aimingj-social-17-04.webp",
      "/assets/images/aimingj-social/aimingj-social-17-05.webp",
      "/assets/images/aimingj-social/aimingj-social-17-06.webp",
      "/assets/images/aimingj-social/aimingj-social-17-07.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "엘레나 듀얼 유산균",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -583,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-06",
    "title": "리투삭스",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-06-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-06-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-06-01.webp",
      "/assets/images/s2h-social/s2h-social-06-02.webp",
      "/assets/images/s2h-social/s2h-social-06-03.webp",
      "/assets/images/s2h-social/s2h-social-06-04.webp",
      "/assets/images/s2h-social/s2h-social-06-05.webp",
      "/assets/images/s2h-social/s2h-social-06-06.webp",
      "/assets/images/s2h-social/s2h-social-06-07.webp",
      "/assets/images/s2h-social/s2h-social-06-08.webp",
      "/assets/images/s2h-social/s2h-social-06-09.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "리투삭스",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -495,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-05",
    "title": "데일리해빗 올리브오일과 피츠 알파CD",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-05-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-05-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-05-01.webp",
      "/assets/images/aimingj-social/aimingj-social-05-02.webp",
      "/assets/images/aimingj-social/aimingj-social-05-03.webp",
      "/assets/images/aimingj-social/aimingj-social-05-04.webp",
      "/assets/images/aimingj-social/aimingj-social-05-05.webp",
      "/assets/images/aimingj-social/aimingj-social-05-06.webp",
      "/assets/images/aimingj-social/aimingj-social-05-07.webp",
      "/assets/images/aimingj-social/aimingj-social-05-08.webp",
      "/assets/images/aimingj-social/aimingj-social-05-09.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "데일리해빗 올리브오일과 피츠 알파CD - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -595,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-21",
    "title": "엑소메라",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-21-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-21-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-21-01.webp",
      "/assets/images/s2h-social/s2h-social-21-02.webp",
      "/assets/images/s2h-social/s2h-social-21-03.webp",
      "/assets/images/s2h-social/s2h-social-21-04.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "엑소메라",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -480,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-21",
    "title": "찐마라탕",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-21-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-21-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-21-01.webp",
      "/assets/images/aimingj-social/aimingj-social-21-02.webp",
      "/assets/images/aimingj-social/aimingj-social-21-03.webp",
      "/assets/images/aimingj-social/aimingj-social-21-04.webp",
      "/assets/images/aimingj-social/aimingj-social-21-05.webp",
      "/assets/images/aimingj-social/aimingj-social-21-06.webp",
      "/assets/images/aimingj-social/aimingj-social-21-07.webp",
      "/assets/images/aimingj-social/aimingj-social-21-08.webp",
      "/assets/images/aimingj-social/aimingj-social-21-09.webp",
      "/assets/images/aimingj-social/aimingj-social-21-10.webp",
      "/assets/images/aimingj-social/aimingj-social-21-11.webp",
      "/assets/images/aimingj-social/aimingj-social-21-12.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "찐마라탕",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -579,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-04",
    "title": "늘안암 한우미역국",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-04-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-04-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-04-01.webp",
      "/assets/images/s2h-social/s2h-social-04-02.webp",
      "/assets/images/s2h-social/s2h-social-04-03.webp",
      "/assets/images/s2h-social/s2h-social-04-04.webp",
      "/assets/images/s2h-social/s2h-social-04-05.webp",
      "/assets/images/s2h-social/s2h-social-04-06.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "늘안암 한우미역국",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -497,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-23",
    "title": "퓨어랩스 다이어트 밸런스 모로오렌지",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-23-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-23-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-23-01.webp",
      "/assets/images/aimingj-social/aimingj-social-23-02.webp",
      "/assets/images/aimingj-social/aimingj-social-23-03.webp",
      "/assets/images/aimingj-social/aimingj-social-23-04.webp",
      "/assets/images/aimingj-social/aimingj-social-23-05.webp",
      "/assets/images/aimingj-social/aimingj-social-23-06.webp",
      "/assets/images/aimingj-social/aimingj-social-23-07.webp",
      "/assets/images/aimingj-social/aimingj-social-23-08.webp",
      "/assets/images/aimingj-social/aimingj-social-23-09.webp",
      "/assets/images/aimingj-social/aimingj-social-23-10.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "퓨어랩스 다이어트 밸런스 모로오렌지 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -577,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-30",
    "title": "피타니 케일",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-30-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-30-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-30-01.webp",
      "/assets/images/s2h-social/s2h-social-30-02.webp",
      "/assets/images/s2h-social/s2h-social-30-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "피타니 케일",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -471,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-19",
    "title": "윗클 세정티슈와 청소포",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-19-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-19-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-19-01.webp",
      "/assets/images/aimingj-social/aimingj-social-19-02.webp",
      "/assets/images/aimingj-social/aimingj-social-19-03.webp",
      "/assets/images/aimingj-social/aimingj-social-19-04.webp",
      "/assets/images/aimingj-social/aimingj-social-19-05.webp",
      "/assets/images/aimingj-social/aimingj-social-19-06.webp",
      "/assets/images/aimingj-social/aimingj-social-19-07.webp",
      "/assets/images/aimingj-social/aimingj-social-19-08.webp",
      "/assets/images/aimingj-social/aimingj-social-19-09.webp",
      "/assets/images/aimingj-social/aimingj-social-19-10.webp",
      "/assets/images/aimingj-social/aimingj-social-19-11.webp",
      "/assets/images/aimingj-social/aimingj-social-19-12.webp",
      "/assets/images/aimingj-social/aimingj-social-19-13.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "윗클 세정티슈와 청소포 - 1차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -581,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-10",
    "title": "미민장갑",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-10-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-10-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-10-01.webp",
      "/assets/images/s2h-social/s2h-social-10-02.webp",
      "/assets/images/s2h-social/s2h-social-10-03.webp",
      "/assets/images/s2h-social/s2h-social-10-04.webp",
      "/assets/images/s2h-social/s2h-social-10-05.webp",
      "/assets/images/s2h-social/s2h-social-10-06.webp",
      "/assets/images/s2h-social/s2h-social-10-07.webp",
      "/assets/images/s2h-social/s2h-social-10-08.webp",
      "/assets/images/s2h-social/s2h-social-10-09.webp",
      "/assets/images/s2h-social/s2h-social-10-10.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "미민장갑",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -491,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-06",
    "title": "데일리해빗 피츠 알파CD - 9월",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-06-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-06-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-06-01.webp",
      "/assets/images/aimingj-social/aimingj-social-06-02.webp",
      "/assets/images/aimingj-social/aimingj-social-06-03.webp",
      "/assets/images/aimingj-social/aimingj-social-06-04.webp",
      "/assets/images/aimingj-social/aimingj-social-06-05.webp",
      "/assets/images/aimingj-social/aimingj-social-06-06.webp",
      "/assets/images/aimingj-social/aimingj-social-06-07.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "데일리해빗 피츠 알파CD - 9월",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -594,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-07",
    "title": "리플로우",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-07-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-07-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-07-01.webp",
      "/assets/images/s2h-social/s2h-social-07-02.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "리플로우",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -494,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-15",
    "title": "아스크라 유기농 올리브오일",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-15-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-15-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-15-01.webp",
      "/assets/images/aimingj-social/aimingj-social-15-02.webp",
      "/assets/images/aimingj-social/aimingj-social-15-03.webp",
      "/assets/images/aimingj-social/aimingj-social-15-04.webp",
      "/assets/images/aimingj-social/aimingj-social-15-05.webp",
      "/assets/images/aimingj-social/aimingj-social-15-06.webp",
      "/assets/images/aimingj-social/aimingj-social-15-07.webp",
      "/assets/images/aimingj-social/aimingj-social-15-08.webp",
      "/assets/images/aimingj-social/aimingj-social-15-09.webp",
      "/assets/images/aimingj-social/aimingj-social-15-10.webp",
      "/assets/images/aimingj-social/aimingj-social-15-11.webp",
      "/assets/images/aimingj-social/aimingj-social-15-12.webp",
      "/assets/images/aimingj-social/aimingj-social-15-13.webp",
      "/assets/images/aimingj-social/aimingj-social-15-14.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "아스크라 유기농 올리브오일 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -585,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-28",
    "title": "파마셀",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-28-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-28-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-28-01.webp",
      "/assets/images/s2h-social/s2h-social-28-02.webp",
      "/assets/images/s2h-social/s2h-social-28-03.webp",
      "/assets/images/s2h-social/s2h-social-28-04.webp",
      "/assets/images/s2h-social/s2h-social-28-05.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "파마셀",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -473,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-07",
    "title": "드시모네 유산균",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-07-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-07-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-07-01.webp",
      "/assets/images/aimingj-social/aimingj-social-07-02.webp",
      "/assets/images/aimingj-social/aimingj-social-07-03.webp",
      "/assets/images/aimingj-social/aimingj-social-07-04.webp",
      "/assets/images/aimingj-social/aimingj-social-07-05.webp",
      "/assets/images/aimingj-social/aimingj-social-07-06.webp",
      "/assets/images/aimingj-social/aimingj-social-07-07.webp",
      "/assets/images/aimingj-social/aimingj-social-07-08.webp",
      "/assets/images/aimingj-social/aimingj-social-07-09.webp",
      "/assets/images/aimingj-social/aimingj-social-07-10.webp",
      "/assets/images/aimingj-social/aimingj-social-07-11.webp",
      "/assets/images/aimingj-social/aimingj-social-07-12.webp",
      "/assets/images/aimingj-social/aimingj-social-07-13.webp",
      "/assets/images/aimingj-social/aimingj-social-07-14.webp",
      "/assets/images/aimingj-social/aimingj-social-07-15.webp",
      "/assets/images/aimingj-social/aimingj-social-07-16.webp",
      "/assets/images/aimingj-social/aimingj-social-07-17.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "드시모네 유산균 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -593,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-16",
    "title": "뷰티풀컷",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-16-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-16-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-16-01.webp",
      "/assets/images/s2h-social/s2h-social-16-02.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "뷰티풀컷",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -485,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-22",
    "title": "청하단 프리미엄",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-22-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-22-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-22-01.webp",
      "/assets/images/aimingj-social/aimingj-social-22-02.webp",
      "/assets/images/aimingj-social/aimingj-social-22-03.webp",
      "/assets/images/aimingj-social/aimingj-social-22-04.webp",
      "/assets/images/aimingj-social/aimingj-social-22-05.webp",
      "/assets/images/aimingj-social/aimingj-social-22-06.webp",
      "/assets/images/aimingj-social/aimingj-social-22-07.webp",
      "/assets/images/aimingj-social/aimingj-social-22-08.webp",
      "/assets/images/aimingj-social/aimingj-social-22-09.webp",
      "/assets/images/aimingj-social/aimingj-social-22-10.webp",
      "/assets/images/aimingj-social/aimingj-social-22-11.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "청하단 프리미엄 - 3차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -578,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-24",
    "title": "진저샷",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-24-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-24-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-24-01.webp",
      "/assets/images/s2h-social/s2h-social-24-02.webp",
      "/assets/images/s2h-social/s2h-social-24-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "진저샷",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -477,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-24",
    "title": "피토페시아 헤어케어",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-24-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-24-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-24-01.webp",
      "/assets/images/aimingj-social/aimingj-social-24-02.webp",
      "/assets/images/aimingj-social/aimingj-social-24-03.webp",
      "/assets/images/aimingj-social/aimingj-social-24-04.webp",
      "/assets/images/aimingj-social/aimingj-social-24-05.webp",
      "/assets/images/aimingj-social/aimingj-social-24-06.webp",
      "/assets/images/aimingj-social/aimingj-social-24-07.webp",
      "/assets/images/aimingj-social/aimingj-social-24-08.webp",
      "/assets/images/aimingj-social/aimingj-social-24-09.webp",
      "/assets/images/aimingj-social/aimingj-social-24-10.webp",
      "/assets/images/aimingj-social/aimingj-social-24-11.webp",
      "/assets/images/aimingj-social/aimingj-social-24-12.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "피토페시아 헤어케어 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -576,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-13",
    "title": "바첸",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-13-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-13-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-13-01.webp",
      "/assets/images/s2h-social/s2h-social-13-02.webp",
      "/assets/images/s2h-social/s2h-social-13-03.webp",
      "/assets/images/s2h-social/s2h-social-13-04.webp",
      "/assets/images/s2h-social/s2h-social-13-05.webp",
      "/assets/images/s2h-social/s2h-social-13-06.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "바첸",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -488,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "aimingj-social-13",
    "title": "스파톤 애플 철분",
    "client": "아밍제이",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/aimingj-social/aimingj-social-13-01.webp",
    "image": "/assets/images/aimingj-social/aimingj-social-13-01.webp",
    "images": [
      "/assets/images/aimingj-social/aimingj-social-13-01.webp",
      "/assets/images/aimingj-social/aimingj-social-13-02.webp",
      "/assets/images/aimingj-social/aimingj-social-13-03.webp",
      "/assets/images/aimingj-social/aimingj-social-13-04.webp",
      "/assets/images/aimingj-social/aimingj-social-13-05.webp",
      "/assets/images/aimingj-social/aimingj-social-13-06.webp",
      "/assets/images/aimingj-social/aimingj-social-13-07.webp",
      "/assets/images/aimingj-social/aimingj-social-13-08.webp",
      "/assets/images/aimingj-social/aimingj-social-13-09.webp",
      "/assets/images/aimingj-social/aimingj-social-13-10.webp",
      "/assets/images/aimingj-social/aimingj-social-13-11.webp",
      "/assets/images/aimingj-social/aimingj-social-13-12.webp",
      "/assets/images/aimingj-social/aimingj-social-13-13.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "스파톤 애플 철분 - 2차",
      "아밍제이",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -587,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-19",
    "title": "아이연츄",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-19-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-19-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-19-01.webp",
      "/assets/images/s2h-social/s2h-social-19-02.webp",
      "/assets/images/s2h-social/s2h-social-19-03.webp",
      "/assets/images/s2h-social/s2h-social-19-04.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "아이연츄",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -482,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-12",
    "title": "바사삭먹태",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-12-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-12-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-12-01.webp",
      "/assets/images/s2h-social/s2h-social-12-02.webp",
      "/assets/images/s2h-social/s2h-social-12-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "바사삭먹태",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -489,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-29",
    "title": "피타니 리포멜팅 화이트C",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-29-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-29-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-29-01.webp",
      "/assets/images/s2h-social/s2h-social-29-02.webp",
      "/assets/images/s2h-social/s2h-social-29-03.webp",
      "/assets/images/s2h-social/s2h-social-29-04.webp",
      "/assets/images/s2h-social/s2h-social-29-05.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "피타니 리포멜팅 화이트C - 2",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -472,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-22",
    "title": "역전 쭈꾸미",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-22-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-22-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-22-01.webp",
      "/assets/images/s2h-social/s2h-social-22-02.webp",
      "/assets/images/s2h-social/s2h-social-22-03.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "역전 쭈꾸미",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -479,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-26",
    "title": "큐메디온",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-26-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-26-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-26-01.webp",
      "/assets/images/s2h-social/s2h-social-26-02.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "큐메디온",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -475,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-27",
    "title": "토마데이",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-27-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-27-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-27-01.webp",
      "/assets/images/s2h-social/s2h-social-27-02.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "토마데이",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -474,
    "sourcePath": "assets/js/portfolio-catalog.js"
  },
  {
    "id": "s2h-social-31",
    "title": "홍익쭈꾸미 닭갈비 떡볶이 이벤트",
    "client": "S2H",
    "filters": [
      "instagram"
    ],
    "kind": "archive",
    "thumbnail": "/assets/images/s2h-social/s2h-social-31-01.webp",
    "image": "/assets/images/s2h-social/s2h-social-31-01.webp",
    "images": [
      "/assets/images/s2h-social/s2h-social-31-01.webp",
      "/assets/images/s2h-social/s2h-social-31-02.webp",
      "/assets/images/s2h-social/s2h-social-31-03.webp",
      "/assets/images/s2h-social/s2h-social-31-04.webp"
    ],
    "scope": "SNS 콘텐츠 디자인",
    "subtitle": "",
    "keywords": [
      "홍익쭈꾸미 닭갈비 떡볶이 이벤트",
      "S2H",
      "인스타그램",
      "배너"
    ],
    "sortOrder": -470,
    "sourcePath": "assets/js/portfolio-catalog.js"
  }
];
    // Interleave previous archive projects without changing their underlying assets.
    const priorSocial = [...array(snapshot.collections?.instagram)];
    const orderedSocial = [];
    mixedSocial.forEach((item,i)=>{orderedSocial.push(item);if((i+1)%3===0 && priorSocial.length)orderedSocial.push(priorSocial.shift());});
    orderedSocial.push(...priorSocial);
    const collections = { ...(snapshot.collections || {}), instagram: orderedSocial.map((item,i)=>({...item,sortOrder:-900+i})) };
    return fromHub({ getProjects: () => array(snapshot.projects), getCollections: () => collections });
  };
  const recordId = record => canonicalId(record?.workId || record?.id || string(record?.docId).replace(/^(?:work|draft|visibility)--/, ''));
  const publicRecord = record => record?.published === true && ['work', 'visibility'].includes(record.recordType) && !string(record.docId).startsWith('draft--') && isSafeId(recordId(record));
  const publicRecords = records => array(records).filter(publicRecord).map(record => {
    // Even a malformed published document must never put private content in a
    // browser cache. Retain only its visibility decision to block an old copy.
    if (record.recordType === 'work' && (record.private || record.isPrivate || record.hidden)) {
      return { recordType: 'visibility', published: true, workId: recordId(record), hidden: true };
    }
    if (record.recordType === 'visibility') return { recordType: 'visibility', published: true, docId: record.docId, workId: recordId(record), hidden: record.hidden === true, updatedAt: record.updatedAt || null };
    return { ...contentFields(record), id: recordId(record), docId: record.docId, recordType: 'work', published: true, updatedAt: record.updatedAt || null };
  });
  const contentFields = record => {
    const result = {};
    editableFields.forEach(key => { if (own(record, key)) result[key] = record[key]; });
    // filters is the stored canonical category list. Avoid inheriting a legacy
    // categories array when an editor intentionally replaces the categories.
    if (own(record, 'filters') && !own(record, 'categories')) result.categories = record.filters;
    if (own(record, 'categories') && !own(record, 'filters')) result.filters = record.categories;
    if ((own(record, 'filters') || own(record, 'categories')) && !own(record, 'primaryCategory')) result.primaryCategory = '';
    return result;
  };
  const mergePublic = (base, records) => {
    const map = new Map(array(base).filter(permittedBase).map(source => {
      const work = normalizeWork(source);
      return [work.id, work];
    }));
    const hidden = new Set();
    publicRecords(records).forEach(record => {
      const id = recordId(record);
      if (record.recordType === 'visibility') {
        if (record.hidden === true) hidden.add(id);
        return;
      }
      const previous = map.get(id);
      if (record.private || record.isPrivate || record.hidden) { hidden.add(id); return; }
      const cmsData = contentFields(record);
      map.set(id, normalizeWork({ ...previous, ...cmsData, id, workId: id, source: 'cms', cmsData, isLegacy: !!previous, published: true, kind: previous?.kind || 'project' }));
    });
    hidden.forEach(id => map.delete(id));
    // Selected legacy branding projects retired here; keep independent package archive entries and source assets intact.
    for (const id of ["cafood","demassia","doctor-tips","gong-cha","helibean","hollys-coffee-home","jadam","kidsten"]) map.delete(id);
    for (const id of ["healthd","steapin"]) {
      const work = map.get(id);
      if (work) map.set(id, { ...work, primaryCategory:'package', categories:['package'], filters:['package'], featured:false, homeFeatured:false });
    }
    return [...map.values()];
  };
  const mergeAdmin = (base, records) => {
    const original = new Map(array(base).filter(work => work && isSafeId(canonicalId(work.id || work.workId)) && !work.private && !work.isPrivate).map(work => {
      const normalized = normalizeWork(work);
      return [normalized.id, normalized];
    }));
    const groups = new Map([...original.keys()].map(id => [id, {}]));
    array(records).forEach(record => {
      const id = recordId(record);
      if (!isSafeId(id) || !['work', 'draft', 'visibility'].includes(record?.recordType)) return;
      if (!groups.has(id)) groups.set(id, {});
      groups.get(id)[record.recordType] = record;
    });
    return [...groups].map(([id, group]) => {
      const legacy = original.get(id);
      const publishedRecord = group.work?.published === true ? group.work : null;
      const draftRecord = group.draft || null;
      const visibilityRecord = group.visibility || null;
      const hidden = visibilityRecord?.hidden === true;
      const published = !hidden && (!!legacy || !!publishedRecord);
      return {
        ...normalizeWork({ ...legacy, ...contentFields(publishedRecord), ...contentFields(draftRecord), id, workId: id, kind: legacy?.kind || 'project' }),
        isLegacy: !!legacy, published, hidden,
        status: hidden ? 'hidden' : published ? 'published' : 'draft',
        hasDraft: !!draftRecord && draftRecord.draftStatus !== 'synced', hasPublishedRecord: !!publishedRecord,
        draftRecord, publishedRecord, visibilityRecord
      };
    });
  };
  const CACHE_KEY = 'nw:portfolio-public:v1';
  let memoryCache;
  const getCachedPublicRecords = () => {
    if (memoryCache) return memoryCache;
    try {
      const cached = JSON.parse(window.localStorage?.getItem(CACHE_KEY) || 'null');
      if (!cached || !Array.isArray(cached.records) || typeof cached.updatedAt !== 'string') return null;
      memoryCache = { records: publicRecords(cached.records), updatedAt: cached.updatedAt };
      return memoryCache;
    } catch (_) { return null; }
  };
  const remember = records => {
    memoryCache = { records: publicRecords(records), updatedAt: new Date().toISOString() };
    try { window.localStorage?.setItem(CACHE_KEY, JSON.stringify(memoryCache)); } catch (_) { /* Private browsing and full storage still work in memory. */ }
    return memoryCache;
  };
  const withTimeout = (task, milliseconds, abort) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => { abort?.(); reject(new Error('공개 목록 연결 시간이 초과되었습니다.')); }, milliseconds);
    Promise.resolve(task).then(value => { clearTimeout(timer); resolve(value); }, error => { clearTimeout(timer); reject(error); });
  });
  let storePromise, publicPromise;
  const loadStore = () => {
    if (!storePromise) storePromise = import(new URL('./portfolio-public-store.js', scriptUrl).href).catch(error => { storePromise = null; throw error; });
    return storePromise;
  };
  const loadPublicRecords = (options = {}) => {
    if (publicPromise && !options.retry) return publicPromise;
    publicPromise = (async () => {
      let failure;
      const limit = Math.min(8000, Math.max(100, Number(options.timeoutMs) || 8000));
      let deadline = Date.now() + limit;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const milliseconds = Math.max(1, deadline - Date.now());
          const controller = typeof AbortController === 'function' ? new AbortController() : null;
          const records = await withTimeout((async () => {
            const store = await loadStore();
            return store.loadPublishedRecords({ signal: controller?.signal });
          })(), milliseconds, () => controller?.abort());
          const cached = remember(records);
          const result = { ...cached, status: 'ready', error: null };
          window.dispatchEvent(new CustomEvent('nw:portfolio-public-updated', { detail: result }));
          return result;
        } catch (error) { failure = error; }
        if (Date.now() >= deadline) {
          // On a cold home or Concept visit the first attempt can exhaust the entire budget.
          // Give the existing second attempt its own window only if no public cache can be used.
          if (attempt || options.retry || options.timeoutMs || !document.querySelector('[data-home-branding],body.nw-concept-page') || getCachedPublicRecords()) break;
          deadline = Date.now() + limit;
        }
      }
      const cached = getCachedPublicRecords();
      const result = { records: cached?.records || [], updatedAt: cached?.updatedAt || null, status: cached ? 'cached' : 'unavailable', error: failure?.message || '공개 목록 연결을 확인해 주세요.' };
      window.dispatchEvent(new CustomEvent('nw:portfolio-public-updated', { detail: result }));
      return result;
    })();
    return publicPromise;
  };
  window.NW_PORTFOLIO_CATALOG = {
    version: '1.0.0', categories, labels, featuredIds, homeIds,
    canonicalId, categoryId, normalizeWork, fromHub, getSnapshotWorks,
    mergePublic, mergeAdmin, getCachedPublicRecords, loadPublicRecords
  };
})();
