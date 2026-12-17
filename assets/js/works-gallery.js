/* Public portfolio UI. Source records remain unchanged. */
(() => {
  'use strict';
  const root = document.querySelector('[data-works-root]');
  if (!root) return;
  const initialView = root.cloneNode(true);
  const hub = window.NW_PORTFOLIO_HUB;
  let catalog = window.NW_PORTFOLIO_CATALOG;
  const INDEX_PATH = '/portfolio.html';
  const DETAIL_PATH = '/portfolio-detail.html';
  const projectGuides = {
    branding: { href: '/branding-projects.html', title: '브랜드 구축·리브랜딩' },
    website: { href: '/website-projects.html', title: '웹사이트·커머스' },
    system: { href: '/system-projects.html', title: '업무 시스템' },
    package: { href: '/package-projects.html', title: '패키지·제품 출시' },
    operation: { href: '/ongoing-projects.html', title: '브랜드·디지털 지속 운영' }
  };
  const PAGE_SIZE = 24;
  // Package portfolio renewal: one cover per project; append alternate visuals to photos.
  // Descriptive names are provisional where an exact brand name is not yet supplied.
  const packageCDN = 'https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/';
  const packageProjects = [
  {
    "id": "hollys",
    "title": "할리스 바닐라 딜라이트 스틱",
    "photos": [
      "20261217-145412-0c667113-fff5-4ae2-bfc2-46101cba24a0-edb58f88.webp"
    ],
    "notionPage": "22b9f7193b9d83de852881e90e073e27",
    "keywords": [
      "HOLLYS",
      "Vanilla Delight",
      "Stick Coffee",
      "할리스"
    ],
    "details": {
      "brand": "HOLLYS | 할리스",
      "product": "바닐라 딜라이트 스틱",
      "material": "종이 판지 · 스틱 필름",
      "finish": "무광 라미네이팅",
      "form": "B형 단상자 · 삼면접착",
      "description": [
        "바닐라의 부드러운 풍미를 따뜻한 골드 컬러로 표현했습니다.",
        "브랜드 로고와 제품명을 중심으로 간결한 전면 정보 위계를 구성했습니다.",
        "단상자와 개별 스틱에 동일한 컬러 체계를 적용해 일관성을 높였습니다.",
        "절제된 그래픽으로 커피 제품의 일상적이면서 정제된 인상을 전달합니다."
      ],
      "print": "4도 (CMYK)"
    }
  },
  {
    "id": "package-hollys-vanilla-tumbler",
    "title": "할리스 바닐라 딜라이트 텀블러 기프트",
    "photos": [
      "20261217-145416-f2a1b395-2f3f-45a1-9416-af1516e5542c-c3144df6.webp"
    ],
    "notionPage": "be99f7193b9d83c2aaff815250157f3b",
    "keywords": [
      "HOLLYS",
      "Vanilla Delight",
      "Tumbler Gift",
      "할리스"
    ],
    "details": {
      "brand": "HOLLYS | 할리스",
      "product": "바닐라 딜라이트 텀블러 기프트",
      "material": "종이 판지",
      "finish": "무광 라미네이팅",
      "form": "B형 기프트 단상자 · 삼면접착",
      "description": [
        "바닐라 딜라이트의 골드 컬러를 선물 세트까지 확장한 디자인입니다.",
        "전면을 제품 정보와 텀블러 이미지의 두 영역으로 나누어 구성했습니다.",
        "대표 제품명과 증정품 정보를 구분해 구매 시 구성을 쉽게 파악하도록 했습니다.",
        "따뜻한 컬러와 스테인리스 텀블러의 대비로 실용적이며 정돈된 선물 이미지를 표현했습니다."
      ],
      "print": "4도 (CMYK)"
    }
  },
  {
    "id": "package-pump-care-20261217",
    "title": "JEWOOD 핸드 클렌저",
    "photos": [
      "20261217-145413-04bcad16-6bcd-4dcd-b032-036d4ace2aa2-22184cdf.webp"
    ],
    "details": {
      "brand": "JEWOOD",
      "product": "핸드 클렌저",
      "material": "펌프형 용기",
      "finish": "무광 표면 표현",
      "form": "펌프 디스펜서형 보틀",
      "description": [
        "차콜 계열 컬러를 중심으로 정제된 제품 인상을 구성했습니다.",
        "용기의 세로 비례에 맞춰 로고와 제품 정보를 중앙에 정렬했습니다.",
        "밝은 타이포그래피와 어두운 용기의 대비를 통해 정보 가독성을 확보했습니다.",
        "같은 디자인 체계를 적용해 제품군이 하나의 라인으로 인식되도록 구성했습니다."
      ],
      "print": "1도 (밝은 별색 기준)"
    },
    "notionPage": "7fb9f7193b9d82babd8f01acbd0ff087",
    "keywords": [
      "JEWOOD",
      "Hand Cleanser",
      "제우드"
    ]
  },
  {
    "id": "package-stick-20261217",
    "title": "아메리카노 스틱 커피",
    "photos": [
      "20261217-145414-8fb504d9-622f-4efe-ba22-06aff73039b5-7bc52395.webp"
    ],
    "details": {
      "brand": "확인 중",
      "product": "아메리카노 스틱 커피",
      "material": "종이 판지 · 스틱 필름",
      "finish": "무광 라미네이팅",
      "form": "B형 단상자 · 삼면접착",
      "description": [
        "다채로운 컬러와 유기적인 그래픽으로 제품의 개성을 강조했습니다.",
        "복합적인 형태와 패턴을 활용해 진열 환경에서 시선을 끄는 구성을 구현했습니다.",
        "제품명과 핵심 정보가 그래픽 속에서도 구별될 수 있도록 영역을 나누었습니다.",
        "단상자와 스틱 포장에 공통 그래픽을 적용해 전체적인 시각적 연결성을 높였습니다."
      ],
      "print": "4도 (CMYK)"
    }
  },
  {
    "id": "package-drink-20261217",
    "title": "헬씨드 캔위드 균형영양식",
    "photos": [
      "20261217-145414-9a1603ba-5040-4cd6-9949-9a2b30ce197f-2a0ac75b.webp"
    ],
    "notionPage": "aef9f7193b9d837183ed0130870497ec",
    "keywords": [
      "HEALTHD",
      "헬씨드",
      "캔위드"
    ],
    "details": {
      "brand": "헬씨드",
      "product": "캔위드 균형영양식",
      "material": "종이 기반 복합 카톤 원단",
      "finish": "인쇄 표면 처리",
      "form": "스크루 캡 카톤팩",
      "description": [
        "블루와 화이트 컬러의 대비로 균형영양식의 명료하고 신뢰감 있는 인상을 구성했습니다.",
        "제품명을 전면에서 가장 잘 인지할 수 있도록 정보 위계를 설정했습니다.",
        "그래픽 요소를 활용해 기능성과 시각적인 차별성을 함께 표현했습니다.",
        "동일한 디자인 체계를 적용해 제품군의 일관된 인상을 유지했습니다."
      ],
      "print": "2도 (블루·블랙 계열 기준)"
    }
  },
  {
    "id": "gong-cha",
    "title": "공차 우유 앙빵",
    "photos": [
      "20261217-145415-image-ec5eafed.webp"
    ],
    "notionPage": "6dd9f7193b9d83abb1bb01d908e63e1c",
    "keywords": [
      "GONG CHA",
      "Bread",
      "공차"
    ],
    "details": {
      "brand": "GONG CHA | 공차",
      "product": "우유 앙빵",
      "material": "종이 판지",
      "finish": "무광 라미네이팅",
      "form": "B형 단상자 · 삼면접착",
      "description": [
        "아이보리 컬러를 중심으로 제품의 부드럽고 달콤한 인상을 표현했습니다.",
        "제품별 컬러 포인트와 실제 제품 이미지를 활용해 맛을 직관적으로 구분했습니다.",
        "공차의 브랜드 로고와 제품명에 일관된 정보 위계를 적용했습니다.",
        "여러 제품을 함께 진열했을 때 통일된 브랜드 라인업으로 인식되도록 구성했습니다."
      ],
      "print": "4도 (CMYK)"
    }
  },
  {
    "id": "package-cold-brew-20261217",
    "title": "할리스 콜드브루 & 디카페인",
    "photos": [
      "20261217-145415-acd1300d-afc1-453a-b94b-1bc7c4d72fc3-fcb5d95e.webp"
    ],
    "notionPage": "03d9f7193b9d8295aa28814451eca00d",
    "keywords": [
      "HOLLYS",
      "Cold Brew",
      "Decaf",
      "할리스"
    ],
    "details": {
      "brand": "HOLLYS | 할리스",
      "product": "콜드브루 & 디카페인",
      "material": "앰버 컬러 보틀 · 라벨 원단",
      "finish": "무광 라벨 표현",
      "form": "스크루 캡 보틀 · 랩어라운드 라벨",
      "description": [
        "앰버 컬러 용기와 네이비 라벨을 조합해 차분하고 깊이 있는 커피의 인상을 표현했습니다.",
        "브랜드 로고와 제품명을 중심으로 라벨의 전면 정보를 구성했습니다.",
        "용기와 라벨의 명도 대비로 제품의 정돈된 인상을 강조했습니다.",
        "제품별 변형이 가능하도록 공통 레이아웃과 시각 체계를 유지했습니다."
      ],
      "print": "4도 (CMYK)"
    }
  },
  {
    "id": "hollys-coffee-home",
    "title": "할리스 커피 홈카페",
    "photos": [
      "20261217-145416-e60e2892-4403-43ea-9193-f393f96ec3bf-1ceae240.webp"
    ],
    "notionPage": "9629f7193b9d82c2b55801ae2dbf7dc9",
    "keywords": [
      "HOLLYS",
      "Home Café Edition",
      "할리스"
    ],
    "details": {
      "brand": "HOLLYS | 할리스",
      "product": "커피 홈카페",
      "material": "종이 판지",
      "finish": "무광 라미네이팅",
      "form": "가로형 기프트 단상자 · 삼면접착",
      "description": [
        "블랙과 밝은 뉴트럴 컬러를 대비시켜 차분한 홈카페 선물 이미지를 구현했습니다.",
        "기하학적 그래픽을 활용해 선물 패키지의 시각적인 개성을 강조했습니다.",
        "전면의 브랜드 정보는 절제된 크기로 배치해 전체 그래픽과 균형을 맞췄습니다.",
        "일상에서 즐기는 커피 경험을 정제된 선물 패키지의 이미지로 연결했습니다."
      ],
      "print": "4도 (CMYK)"
    }
  },
  {
    "id": "package-shortbread-20261217",
    "title": "제때 쇼트 브레드 쿠키",
    "photos": [
      "20261217-145417-f88f0dd1-96b4-4a34-b1f2-3dc4a2d27691-af900511.webp"
    ],
    "notionPage": "72f9f7193b9d8325bf1381f72afc8b07",
    "keywords": [
      "ZETTE",
      "Shortbread Cookies",
      "제때"
    ],
    "details": {
      "brand": "제때 | ZETTE",
      "product": "쇼트 브레드 쿠키",
      "material": "종이 판지",
      "finish": "무광 라미네이팅",
      "form": "B형 단상자 · 삼면접착",
      "description": [
        "크림색 바탕과 따뜻한 오렌지 컬러로 구운 쿠키의 풍미를 시각화했습니다.",
        "제품명에 명확한 글자 위계를 적용해 진열 환경에서도 쉽게 인식되도록 구성했습니다.",
        "제품 정보와 그래픽을 간결하게 배치해 담백한 베이커리 이미지를 전달했습니다.",
        "공통 레이아웃을 기반으로 제품군의 확장과 구분이 가능한 패키지 체계를 구성했습니다."
      ],
      "print": "2도 (오렌지·다크 컬러 기준)"
    }
  },
  {
    "id": "package-purple-20261217",
    "title": "뷰티 패키지",
    "photos": [
      "20261217-145417-fbcdb85a-4eba-47ff-9124-50a3fdb15c38-1-b8f97b85.webp"
    ],
    "details": {
      "brand": "확인 중",
      "product": "뷰티 제품",
      "material": "종이 판지",
      "finish": "무광 라미네이팅",
      "form": "B형 세로 단상자 · 삼면접착",
      "description": [
        "퍼플 컬러를 메인으로 사용해 차분하면서도 감각적인 뷰티 제품 이미지를 구성했습니다.",
        "유려한 곡선 그래픽을 적용해 단상자의 세로형 비례를 강조했습니다.",
        "밝은 컬러의 타이포그래피를 사용해 패키지의 정제된 정보 위계를 유지했습니다.",
        "큰 제품과 작은 제품에 공통 디자인 체계를 적용해 라인업의 시각적 통일성을 높였습니다."
      ],
      "print": "1도 (퍼플 별색 기준)"
    }
  }
];
  function packagePortfolio(records) {
    const base = new Map(records.map(p => [p.id,p]));
    const curated = packageProjects.map((project, index) => {
      const original = base.get(project.id);
      const photos = project.photos.map(file => packageCDN + file);
      return { ...original, id: project.id, title: project.title, client: original?.client || '',
        keywords: [...new Set([...list(original?.keywords),...list(project.keywords)])],
        primaryCategory: original?.primaryCategory || 'package', filters: [...new Set([...list(original?.filters),'package'])],
        categories: [...new Set([...list(original?.categories),'package'])], kind: 'project',
        subtitle: '', scope: '패키지 디자인', thumbnail: photos[0], packageGallery: photos, packageDetails: project.details || null,
        packageOnly: !original, sortOrder: -100 + index };
    });
    const curatedIds = new Set(curated.map(p => p.id));
    // The rebuilt package selection is authoritative on the public index.
    // Preserve legacy multi-category projects under their other fields, without
    // exposing their retired package classification in the All view.
    const remaining = records.filter(p => !curatedIds.has(p.id)).flatMap(p => {
      const tags = [...new Set([p.primaryCategory, ...list(p.filters), ...list(p.categories)].filter(Boolean))];
      if (!tags.includes('package')) return [p];
      const activeTags = tags.filter(tag => tag !== 'package');
      if (!activeTags.length) return [];
      return [{ ...p, primaryCategory: p.primaryCategory === 'package' ? activeTags[0] : p.primaryCategory,
        filters: list(p.filters).filter(tag => tag !== 'package'), categories: list(p.categories).filter(tag => tag !== 'package') }];
    });
    return [...curated, ...remaining];
  }
  const presentationCovers = {
    'recelleclore': 'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/a08094c7ef94e.png'
  };
  const labels = { all: '전체 작업', ...(catalog?.labels || {}) };
  const featuredIds = catalog?.featuredIds || [];
  const featured = new Map(featuredIds.map((id, index) => [id, index]));
  // Temporary portfolio renewal hold: preserve source/CMS data and direct detail URLs.
  const isWebsiteWork = work => [work?.primaryCategory, ...(Array.isArray(work?.categories) ? work.categories : []), ...(Array.isArray(work?.filters) ? work.filters : [])].some(category => category === 'website' || category === 'develop');
  const allowed = p => p && p.id && p.id !== 'nineworks-crm' && !p.private && !p.hidden && !p.isPrivate;
  const list = value => Array.isArray(value) ? value : [];
  const text = value => typeof value === 'string' ? value.trim() : '';
  const norm = value => String(value || '').normalize('NFKC').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9가-힣]/g, '');
  function el(tag, cls, value) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value != null && value !== '') node.textContent = String(value);
    return node;
  }
  function safeUrl(value) {
    try {
      if (!text(value)) return '';
      const address = new URL(value, location.origin + '/');
      return /^https?:$/.test(address.protocol) ? address.href : '';
    } catch (_) { return ''; }
  }
  function link(label, href, cls = 'nw-link') {
    const anchor = el('a', cls, label);
    anchor.href = href;
    return anchor;
  }
  function button(label, cls, handler) {
    const node = el('button', cls, label);
    node.type = 'button';
    if (handler) node.addEventListener('click', handler);
    return node;
  }
  function image(src, alt, loading = 'lazy') {
    const node = el('img');
    node.alt = alt;
    node.loading = loading;
    node.decoding = 'async';
    if (src) node.src = src;
    return node;
  }
  const imageSource = value => typeof value === 'string' ? value : value?.src || value?.url;
  const coverSource = p => list(p.packageGallery)[0] || (p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, 'thumbnail') ? p.cmsData.thumbnail : presentationCovers[p.id] || p.thumbnail || p.image || imageSource(list(p.images)[0]));
  const imageUrl = p => safeUrl(coverSource(p));
  const visibleFilters = p => [...new Set([p.primaryCategory, ...list(p.filters)])].filter(key => labels[key] && key !== 'all');
  const categoryText = p => visibleFilters(p).slice(0, 3).map(key => labels[key]).join(' · ');
  function contextParams() {
    const current = new URLSearchParams(location.search), result = new URLSearchParams();
    ['filter', 'q', 'page'].forEach(key => { if (current.get(key)) result.set(key, current.get(key)); });
    if (['home', 'selected', 'projects', 'about', 'lab'].includes(current.get('from'))) result.set('from', current.get('from'));
    if (result.get('from') === 'projects' && Object.prototype.hasOwnProperty.call(projectGuides, current.get('type'))) result.set('type', current.get('type'));
    return result;
  }
  function detailHref(p) {
    const params = contextParams();
    params.set('work', p.id);
    return DETAIL_PATH + '?' + params.toString();
  }
  function backHref(id) {
    const params = contextParams();
    if (params.get('from') === 'home') return '/';
    if (params.get('from') === 'about') return '/about.html';
    if (params.get('from') === 'lab') return '/lab.html';
    if (params.get('from') === 'selected') return '/selected-works.html' + (id ? '#work-' + encodeURIComponent(id) : '');
    if (params.get('from') === 'projects') return projectGuides[params.get('type')]?.href || '/projects.html';
    return INDEX_PATH + (params.toString() ? '?' + params.toString() : '') + (id ? '#work-' + encodeURIComponent(id) : '');
  }
  function backLabel(full = false) {
    const params = contextParams();
    const source = params.get('from');
    const guide = source === 'projects' && Object.prototype.hasOwnProperty.call(projectGuides, params.get('type')) ? projectGuides[params.get('type')] : null;
    if (guide) return guide.title + (full ? ' 안내로 돌아가기' : ' 안내');
    const names = {home: ['메인', '메인으로 돌아가기'], selected: ['메이저 포트폴리오', '메이저 포트폴리오로 돌아가기'], projects: ['프로젝트 안내', '프로젝트 안내로 돌아가기'], about: ['나인웍스 소개', '나인웍스 소개로 돌아가기'], lab: ['NINEWORKS LAB', 'NINEWORKS LAB으로 돌아가기']};
    return (names[source] || ['서브 포트폴리오', '서브 포트폴리오로 돌아가기'])[full ? 1 : 0];
  }
  function contactHref(project) {
    const params = new URLSearchParams();
    const context = contextParams();
    const categories = { branding: 'branding', localbranding: 'branding', package: 'package', detailpage: 'detailpage', content: 'visual', website: 'website', system: 'system' };
    const type = context.get('type') || categories[project.primaryCategory];
    if (type) params.set('projectType', type);
    params.set('work', project.id);
    return '/contact.html?' + params.toString();
  }
  function externalLink(label, href, cls = 'nw-link') {
    const anchor = link(label, href, cls);
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label', label + ' (새 창)');
    return anchor;
  }
  let indexController = null, detailViewer = null, started = false, painting = false, paintAgain = false, hubRevision = 0;
  function disposeViewer() {
    if (!detailViewer) return false;
    const hadFocus = detailViewer.destroy();
    detailViewer = null;
    return hadFocus;
  }
  function failure(message) {
    let restoreFocus = root.contains(document.activeElement);
    restoreFocus = disposeViewer() || restoreFocus;
    indexController?.destroy();
    indexController = null;
    if (root.dataset.worksRoot === 'detail') resetDetailMeta();
    const box = el('div', 'nw-work-connection-error');
    box.setAttribute('role', 'alert');
    const retry = button('다시 불러오기', 'nw-work-more', async () => {
      retry.disabled = true; retry.textContent = '연결 확인 중';
      try {
        if (hub?.retryPublic && hub.state.source === 'snapshot') { await hub.retryPublic(); await showCurrent(); }
        else location.reload();
      } catch (_) { failure('작업 목록에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.'); }
      finally { retry.disabled = false; retry.textContent = '다시 불러오기'; }
    });
    box.append(el('h2', '', '작업 목록에 연결하지 못했습니다.'), el('p', '', message), retry);
    root.replaceChildren(box);
    root.setAttribute('aria-busy', 'false');
    if (restoreFocus) retry.focus({ preventScroll: true });
  }
  if (!hub) { failure('프로젝트 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'); return; }
  function collection() {
    if (typeof hub.getWorks === 'function') return hub.getWorks().filter(allowed);
    const collections = hub.getCollections();
    const projects = hub.getProjects().filter(allowed).map(p => ({ ...p, kind: 'project' }));
    const archives = [
      ...list(collections.visual).filter(p => !list(p.filters).includes('instagram')),
      ...list(collections.detailPages), ...list(collections.localBranding), ...list(collections.instagram)
    ].filter(allowed).map(p => ({ ...p, kind: 'archive' }));
    return [...new Map([...projects, ...archives].map(p => [p.id, p])).values()];
  }
  function orderItems(items) {
    return items.map((p, index) => ({ p, index })).sort((a, b) => {
      const ar = a.p.featured ? (featured.get(a.p.id) ?? 1000) : 2000;
      const br = b.p.featured ? (featured.get(b.p.id) ?? 1000) : 2000;
      return (a.p.sortOrder || 0) - (b.p.sortOrder || 0) || ar - br || (a.p.kind === b.p.kind ? 0 : a.p.kind === 'project' ? -1 : 1) || a.index - b.index;
    }).map(entry => entry.p);
  }
  function card(p, index, openPackage) {
    const article = el('article', 'nw-card nw-work-card');
    article.id = 'work-' + p.id;
    const packageMode = Boolean(openPackage && (p.packageGallery || visibleFilters(p).includes('package')));
    const anchor = link('', p.packageOnly ? imageUrl(p) : detailHref(p), 'nw-work-card-link');
    anchor.dataset.workId = p.id;
    if (packageMode) {
      article.classList.add('nw-package-card');
      anchor.setAttribute('aria-haspopup','dialog');
      anchor.setAttribute('aria-label', p.title + ' 이미지 확대 보기');
      anchor.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (openPackage(p, anchor)) event.preventDefault();
      });
    } else anchor.addEventListener('click', () => { anchor.href = detailHref(p); });
    const media = el('div', 'nw-image nw-work-thumbnail');
    const filters = visibleFilters(p), src = imageUrl(p);
    if (filters.includes('detailpage')) media.classList.add('is-detail-preview');
    else if (p.kind === 'archive') media.classList.add('is-contained');
    else if (filters.includes('website')) media.classList.add('is-web-preview');
    if (filters.includes('instagram')) media.classList.add('is-social-preview');
    function fallback() {
      media.classList.add('is-text');
      const copy = el('div', 'nw-work-text');
      copy.append(el('span', 'nw-work-text-category', categoryText(p)), el('strong', '', p.title));
      if (p.systemCard && list(p.features).length) {
        const features = el('ul');
        p.features.slice(0, 3).forEach(value => features.append(el('li', '', value)));
        copy.append(features);
      } else if (p.subtitle) copy.append(el('p', '', p.subtitle));
      media.replaceChildren(copy);
    }
    if (src) {
      const picture = image(src, p.title, index < 3 ? 'eager' : 'lazy');
      picture.width = 800;
      picture.height = 600;
      picture.addEventListener('error', fallback, { once: true });
      media.append(picture);
    } else fallback();
    const meta = el('div', 'nw-card-meta nw-work-card-meta');
    meta.append(el('h3', '', p.title));
    if (p.subtitle && !packageMode) meta.append(el('p', 'nw-work-card-description', p.subtitle));
    if (packageMode) meta.append(el('p', 'nw-work-card-category', '패키지 디자인'));
    else if (categoryText(p)) meta.append(el('p', 'nw-work-card-category', categoryText(p)));
    anchor.append(media, meta);
    article.append(anchor);
    return article;
  }
  function renderIndex(items) {
    const tabs = root.querySelector('[data-work-filters]');
    const input = root.querySelector('[data-work-search]');
    const grid = root.querySelector('[data-work-grid]');
    const count = root.querySelector('[data-work-count]');
    const more = root.querySelector('[data-work-more]');
    const pagination = more?.closest('.nw-work-pagination');
    const reset = root.querySelector('[data-work-reset]');
    const clear = root.querySelector('[data-work-clear]');
    const explanation = el('p', 'nw-work-category-description');
    explanation.setAttribute('aria-live', 'polite');
    tabs.after(explanation);
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', '수행 분야');
    let category = 'all', page = 1, filtered = [], debounce, anchorFrame = 0, waitingModal = null, composing = false, disposed = false;
    let records = [], renewalRecords = [], searchIndex = new Map(), packageLightbox = null;
    function openPackage(p, anchor) {
      const urls = list(p.packageGallery).length ? p.packageGallery : [imageUrl(p)];
      const entries = urls.map((url,index) => ({src:safeUrl(url),alt:p.title + (urls.length > 1 ? ' · ' + (index+1) + ' / ' + urls.length : '')})).filter(entry => entry.src);
      if (!entries.length) return false;
      packageLightbox ||= viewer(true);
      return packageLightbox.openSet(anchor, entries, p.packageDetails);
    }
    function indexRecords(next) {
      records = orderItems(next.filter(p => !isWebsiteWork(p)));
      renewalRecords = orderItems(packagePortfolio(records));
      searchIndex = new Map([...records,...renewalRecords].map(p => [p.id, norm([
        p.id, p.title, p.client, p.subtitle, p.scope, categoryText(p),
        ...list(p.aliases), ...list(p.keywords), ...list(p.filters)
      ].filter(Boolean).join(' '))]));
    }
    indexRecords(items);
    function readState() {
      const params = new URLSearchParams(location.search);
      const requested = catalog?.categoryId(params.get('filter')) || params.get('filter');
      category = Object.prototype.hasOwnProperty.call(labels, requested) ? requested : 'all';
      input.value = params.get('q') || '';
      page = Math.max(1, Math.min(100, Number.parseInt(params.get('page'), 10) || 1));
    }
    function updateUrl(push = false) {
      const address = new URL(location.href);
      address.hash = '';
      category === 'all' ? address.searchParams.delete('filter') : address.searchParams.set('filter', category);
      input.value.trim() ? address.searchParams.set('q', input.value.trim()) : address.searchParams.delete('q');
      page > 1 ? address.searchParams.set('page', String(page)) : address.searchParams.delete('page');
      history[push ? 'pushState' : 'replaceState'](null, '', address.href);
    }
    function matchesCategory(p) {
      if (category === 'package') return list(p.packageGallery).length > 0;
      return category === 'all' || list(p.filters).includes(category);
    }
    function render(append = false, moveFocus = false) {
      if (disposed) return;
      const previousCount = grid.children.length;
      const focusedCard = document.activeElement?.closest?.('[data-work-id]');
      const focusedId = focusedCard && grid.contains(focusedCard) ? focusedCard.dataset.workId : '';
      const focusedIndex = focusedId ? [...grid.querySelectorAll('[data-work-id]')].indexOf(focusedCard) : -1;
      const query = input.value.trim(), wholeQuery = norm(query);
      const words = query.split(/\s+/).map(norm).filter(Boolean);
      const matchingQuery = (category === 'all' || category === 'package' ? renewalRecords : records).filter(p => {
        if (!words.length) return true;
        const haystack = norm([searchIndex.get(p.id), p.title, p.client, p.subtitle, p.scope, ...list(p.keywords)].filter(Boolean).join(' '));
        return haystack.includes(wholeQuery) || words.every(word => haystack.includes(word));
      });
      filtered = matchingQuery.filter(matchesCategory);
      const maxPage = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      page = Math.min(page, maxPage);
      const end = Math.min(page * PAGE_SIZE, filtered.length);
      tabs.querySelectorAll('button').forEach(tab => {
        const key = tab.dataset.filter;
        tab.setAttribute('aria-pressed', String(key === category));
        tab.setAttribute('aria-label', labels[key]);
      });
      explanation.textContent = catalog?.categories.find(item => item.id === category)?.description || '분야를 선택하거나 브랜드명으로 필요한 작업을 찾아보세요.';
      grid.dataset.category = category;
      count.textContent = query ? '“' + query + '” 검색 결과' : '';
      count.hidden = !query;
      count.parentElement.hidden = category === 'all' && !query;
      const fragment = document.createDocumentFragment();
      const start = append ? previousCount : 0;
      filtered.slice(start, end).forEach((p, index) => fragment.append(card(p, start + index, category === 'package' || p.packageGallery ? openPackage : null)));
      if (!filtered.length) {
        const empty = el('div', 'nw-work-empty');
        empty.setAttribute('role', 'status');
        empty.append(el('h2', '', '검색 결과가 없습니다.'), el('p', '', '브랜드명이나 다른 분야로 다시 찾아보세요.'), button('검색 조건 초기화', 'nw-work-reset', resetAll));
        fragment.append(empty);
      }
      append ? grid.append(fragment) : grid.replaceChildren(fragment);
      if (append) grid.querySelectorAll('[data-work-id]:not([aria-haspopup])').forEach(anchor => { anchor.href = detailHref({ id: anchor.dataset.workId }); });
      more.hidden = end >= filtered.length;
      if (pagination) pagination.hidden = more.hidden;
      more.textContent = '프로젝트 더 보기';
      if (reset) reset.hidden = category === 'all' && !query;
      if (clear) clear.hidden = !query;
      root.setAttribute('aria-busy', 'false');
      if ((moveFocus || (more.hidden && document.activeElement === more)) && grid.children[previousCount]) {
        grid.children[previousCount].querySelector('a')?.focus({ preventScroll: true });
      } else if (!append && focusedId) {
        const anchors = [...grid.querySelectorAll('[data-work-id]')];
        const target = anchors.find(anchor => anchor.dataset.workId === focusedId) || anchors[Math.min(focusedIndex, anchors.length - 1)] || grid.querySelector('button');
        target?.focus({ preventScroll: true });
      }
    }
    function resetAll() {
      clearTimeout(debounce);
      category = 'all'; input.value = ''; page = 1;
      updateUrl(); render(); input.focus({ preventScroll: true });
    }
    Object.entries(labels).forEach(([key, label]) => {
      const tab = button(label, 'nw-work-filter', () => {
        clearTimeout(debounce); category = key; page = 1; updateUrl(); render();
      });
      tab.dataset.filter = key;
      tabs.append(tab);
    });
    function scheduleSearch() {
      clearTimeout(debounce);
      debounce = setTimeout(() => { page = 1; updateUrl(); render(); }, 160);
    }
    input.addEventListener('compositionstart', () => { composing = true; clearTimeout(debounce); });
    input.addEventListener('compositionend', () => { composing = false; scheduleSearch(); });
    input.addEventListener('input', event => {
      if (composing || event.isComposing) return;
      scheduleSearch();
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !composing && !event.isComposing && event.keyCode !== 229) { event.preventDefault(); clearTimeout(debounce); page = 1; updateUrl(); render(); }
    });
    clear?.addEventListener('click', () => { clearTimeout(debounce); input.value = ''; page = 1; updateUrl(); render(); input.focus(); });
    reset?.addEventListener('click', resetAll);
    more.addEventListener('click', event => { page++; updateUrl(); render(true, event.detail === 0); });
    const onPopState = () => { clearTimeout(debounce); readState(); render(); restoreAnchor(); };
    window.addEventListener('popstate', onPopState);
    function afterModalClose() { waitingModal = null; restoreAnchor(); }
    function restoreAnchor() {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
      if (!id.startsWith('work-')) return;
      cancelAnimationFrame(anchorFrame);
      anchorFrame = requestAnimationFrame(() => {
        if (disposed) return;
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
        const target = document.getElementById(id);
        target?.scrollIntoView({ block: 'center', behavior: 'instant' });
        target?.querySelector('a')?.focus({ preventScroll: true });
      });
    }
    readState(); render(); restoreAnchor();
    return {
      update(next) { indexRecords(next); if (!composing) render(); },
      destroy() { disposed = true; packageLightbox?.destroy(); clearTimeout(debounce); cancelAnimationFrame(anchorFrame); waitingModal?.removeEventListener('close', afterModalClose); window.removeEventListener('popstate', onPopState); }
    };
  }
  function appendCopy(parent, value, cls = '') {
    if (!text(value)) return;
    value.split(/\n\s*\n/).filter(text).forEach(paragraph => parent.append(el('p', cls, paragraph)));
  }
  function completeSummary(value) {
    const copy = text(value);
    if (!copy || /[.!?。][”’"']?$/.test(copy)) return copy;
    const endings = [...copy.matchAll(/[.!?。](?:[”’"'])?(?=\s|$)/g)];
    if (!endings.length) return copy.length < 100 ? copy : '';
    const last = endings[endings.length - 1];
    return copy.slice(0, last.index + last[0].length);
  }
  function viewer(packageMode = false) {
    const entries = [];
    const dialog = el('dialog', 'nw-work-viewer');
    dialog.setAttribute('aria-label', '프로젝트 이미지 확대 보기');
    if (packageMode) {
      dialog.classList.add('nw-package-viewer');
      dialog.tabIndex = -1;
      dialog.setAttribute('aria-description','팝업 바깥을 누르거나 ESC 키를 눌러 닫을 수 있습니다.');
    }
    const toolbar = el('div', 'nw-work-viewer-toolbar');
    const caption = el('p', 'nw-work-viewer-caption', '이미지 확대');
    const open = externalLink('원본 보기', '#', 'nw-work-viewer-original');
    const close = button('닫기', 'nw-work-viewer-close', () => { if (dialog.open) dialog.close(); });
    toolbar.append(caption, open, close);
    const stage = el('div', 'nw-work-viewer-stage');
    stage.tabIndex = 0;
    stage.setAttribute('role', 'region');
    stage.setAttribute('aria-label', '확대 이미지');
    const loading = el('p', 'nw-work-viewer-loading', '이미지를 불러오는 중입니다.'); loading.hidden = true;
    loading.setAttribute('role', 'status');
    const error = el('p', 'nw-work-viewer-error', packageMode ? '이미지를 불러오지 못했습니다. 팝업을 닫고 다시 열어 주세요.' : '이미지를 불러오지 못했습니다. 원본 보기를 이용해 주세요.'); error.hidden = true;
    error.setAttribute('role', 'status');
    stage.append(loading, error);
    let current = 0, picture = null, opener = null, disposed = false;
    let rollingTimer = 0, rollingPaused = false;
    function stopRolling() { if (rollingTimer) clearInterval(rollingTimer); rollingTimer = 0; }
    function startRolling() {
      stopRolling();
      if (!packageMode || rollingPaused || !dialog.open || entries.length < 2) return;
      rollingTimer = setInterval(() => { if (dialog.open && !document.hidden) show(current + 1); }, 5000);
    }
    function show(index) {
      if (!entries.length || disposed) return;
      current = (index + entries.length) % entries.length;
      const entry = entries[current];
      const nextPicture = image(entry.src, entry.alt, 'eager');
      nextPicture.hidden = true;
      const settle = failed => {
        if (picture !== nextPicture || disposed) return;
        loading.hidden = true;
        error.hidden = !failed;
        picture.hidden = failed;
        stage.setAttribute('aria-busy', 'false');
      };
      nextPicture.addEventListener('load', () => settle(false), { once: true });
      nextPicture.addEventListener('error', () => settle(true), { once: true });
      picture?.remove();
      picture = nextPicture;
      error.hidden = true; loading.hidden = false;
      stage.setAttribute('aria-busy', 'true');
      stage.prepend(picture);
      stage.scrollTop = 0; stage.scrollLeft = 0;
      caption.textContent = entry.alt || '이미지 확대';
      open.href = entry.src;
      controls.hidden = entries.length < 2;
      if (packageMode) counter.textContent = (current + 1) + ' / ' + entries.length;
      if (picture.complete && picture.naturalWidth > 0) settle(false);
    }
    const previous = button(packageMode ? '‹' : '이전 이미지', 'nw-work-viewer-prev', () => { show(current - 1); startRolling(); });
    const next = button(packageMode ? '›' : '다음 이미지', 'nw-work-viewer-next', () => { show(current + 1); startRolling(); });
    previous.setAttribute('aria-label','이전 이미지'); next.setAttribute('aria-label','다음 이미지');
    const controls = el('div', 'nw-work-viewer-controls');
    const counter = el('span','nw-package-slide-counter');
    counter.setAttribute('aria-live','off');
    const toggleRolling = button('정지','nw-package-slide-toggle',() => {
      rollingPaused = !rollingPaused;
      toggleRolling.textContent = rollingPaused ? '재생' : '정지';
      toggleRolling.setAttribute('aria-label',rollingPaused ? '자동 롤링 시작' : '자동 롤링 정지');
      startRolling();
    });
    if (packageMode) controls.append(previous,counter,next,toggleRolling);
    else controls.append(previous,next);
    const info = el('section','nw-package-info');
    if (packageMode) {
      const content = el('div','nw-package-content');
      const mediaColumn = el('div','nw-package-media-column');
      mediaColumn.append(stage, controls);
      content.append(mediaColumn, info);
      dialog.append(content);
    } else dialog.append(toolbar, stage, controls);
    function renderPackageInfo(details) {
      info.replaceChildren();
      if (!details) { info.hidden = true; return; }
      info.hidden = false;
      info.append(el('p','nw-package-brand',details.brand),el('h2','nw-package-product',details.product));
      const facts = el('dl','nw-package-facts');
      [['패키지 구조',details.form],['패키지 소재',details.material],['인쇄 도수',details.print],['후가공',details.finish]].forEach(([label,value]) => {
        const row = el('div','nw-package-fact');
        row.append(el('dt','',label),el('dd','',value || '확인 중'));
        facts.append(row);
      });
      const specs = el('div','nw-package-specs');
      specs.append(facts,el('p','nw-package-spec-note','인쇄 도수는 디자인 기준 권장 사양이며 지기구조는 실제 칼선 기준으로 확정합니다.'));
      const story = el('section','nw-package-story');
      story.append(el('h3','','디자인 설명'));
      story.append(el('p','',list(details.description).join(' ')));
      const detailsGrid = el('div','nw-package-detail-grid');
      detailsGrid.append(specs,story); info.append(detailsGrid);
    }
    dialog.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (entries.length > 1 && event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); startRolling(); }
      if (entries.length > 1 && event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); startRolling(); }
      if (event.key === 'Tab') {
        const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')].filter(node => !node.closest('[hidden]'));
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      if (packageMode) {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom) return;
      }
      dialog.close();
    });
    dialog.addEventListener('cancel', event => { event.preventDefault(); if (dialog.open) dialog.close(); });
    const releaseScroll = () => {
      if (!document.querySelector('.nw-work-viewer[open]')) document.documentElement.classList.remove('nw-image-viewer-open');
    };
    dialog.addEventListener('close', () => {
      stopRolling(); releaseScroll();
      if (!disposed && opener?.isConnected) opener.focus({ preventScroll: true });
      opener = null;
    });
    document.body.append(dialog);
    return {
      openSet(anchor, items, details) {
        if (disposed || !items.length || typeof dialog.showModal !== 'function') return false;
        try { if (!dialog.open) dialog.showModal(); } catch (_) { return false; }
        entries.splice(0, entries.length, ...items);
        if (packageMode) renderPackageInfo(details);
        rollingPaused = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        toggleRolling.textContent = rollingPaused ? '재생' : '정지';
        toggleRolling.setAttribute('aria-label',rollingPaused ? '자동 롤링 시작' : '자동 롤링 정지');
        opener = anchor; show(0); startRolling();
        document.documentElement.classList.add('nw-image-viewer-open');
        (packageMode ? dialog : close).focus({ preventScroll:true });
        return true;
      },
      add(anchor, src, alt) {
        const index = entries.push({ src, alt }) - 1;
        anchor.addEventListener('click', event => {
          if (disposed || anchor.dataset.imageUnavailable || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
          try { if (!dialog.open) dialog.showModal(); } catch (_) { return; }
          event.preventDefault(); opener = anchor; show(index);
          document.documentElement.classList.add('nw-image-viewer-open');
          close.focus({ preventScroll: true });
        });
      },
      destroy() {
        const hadFocus = dialog.contains(document.activeElement);
        disposed = true; opener = null; stopRolling();
        if (dialog.open) dialog.close();
        dialog.remove(); releaseScroll();
        return hadFocus;
      }
    };
  }
  function appendImages(parent, values, title, seen, lightbox, layout = '') {
    const images = el('div', 'nw-work-media' + (layout ? ' ' + layout : ''));
    list(values).forEach(value => {
      const src = safeUrl(typeof value === 'string' ? value : value?.src || value?.url);
      if (!src || seen.has(src)) return;
      seen.add(src);
      const figure = el('figure', 'nw-work-figure');
      figure.setAttribute('aria-busy', 'true');
      const anchor = externalLink('', src, 'nw-work-image-open');
      const alt = text(value?.alt) || title + ' 프로젝트 이미지';
      anchor.setAttribute('aria-label', title + ' 이미지 확대 보기');
      const picture = image(src, alt);
      picture.addEventListener('load', () => { figure.classList.add('is-loaded'); figure.setAttribute('aria-busy', 'false'); }, { once: true });
      picture.addEventListener('error', () => {
        figure.classList.add('has-image-error');
        figure.setAttribute('aria-busy', 'false');
        anchor.dataset.imageUnavailable = 'true';
        anchor.setAttribute('aria-label', title + ' 원본 이미지 보기 (새 창)');
        anchor.replaceChildren(el('span', '', '이미지를 불러오지 못했습니다.'), el('span', 'nw-work-image-retry', '원본 이미지 확인'));
      }, { once: true });
      anchor.append(picture); lightbox.add(anchor, src, alt); figure.append(anchor); images.append(figure);
    });
    if (images.childElementCount) parent.append(images);
  }
  function setMeta(attribute, name, value) {
    let node = document.head.querySelector('meta[' + attribute + '="' + name + '"]');
    if (!node) { node = el('meta'); node.setAttribute(attribute, name); document.head.append(node); }
    node.setAttribute('content', value || '');
  }
  function resetDetailMeta() {
    document.title = '포트폴리오 상세 | NINEWORKS';
    const description = '나인웍스의 프로젝트와 디자인 결과물을 살펴보세요.';
    const canonical = location.origin + DETAIL_PATH;
    const preview = location.origin + '/assets/kakao-preview.png';
    setMeta('name', 'robots', 'noindex,follow');
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', document.title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', preview);
    setMeta('name', 'twitter:title', document.title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', preview);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
  }
  function projectFacts(p, data) {
    const facts = el('dl', 'nw-work-facts');
    const rows = [['클라이언트', data.client], ['수행 분야', categoryText(p)], ['수행 범위', data.scope], ['진행 연도', String(data.year || '')]];
    if (data.role && norm(data.role) !== norm(data.scope)) rows.push(['담당 업무', data.role]);
    rows.forEach(([label, value]) => {
      if (!text(value)) return;
      const row = el('div', 'nw-work-fact');
      if (label === '수행 범위' || label === '담당 업무') row.classList.add('is-wide');
      row.append(el('dt', '', label), el('dd', '', value)); facts.append(row);
    });
    return facts;
  }
  function developContent(develop) {
    if (!develop || typeof develop !== 'object') return null;
    const section = el('section', 'nw-work-implementation');
    section.id = 'project-implementation';
    section.append(el('h2', '', '구현 내용'));
    const summary = el('div', 'nw-work-implementation-summary');
    list(develop.stats).forEach(item => {
      const article = el('article', 'nw-work-spec');
      article.append(el('h3', '', item.value || item.label)); appendCopy(article, item.copy); summary.append(article);
    });
    if (summary.childElementCount) section.append(summary);
    const groups = [
      ['planning', '기획과 사용자 경험'], ['architecture', '서비스 구조'],
      ['dataFlow', '업무와 데이터 흐름'], ['sitemap', '메뉴와 기능 구성'],
      ['stack', '사용 기술']
    ];
    groups.forEach(([key, label]) => {
      const entries = list(develop[key]);
      if (!entries.length) return;
      const details = el('details', 'nw-work-implementation-group');
      details.append(el('summary', '', label));
      const body = el('div', 'nw-work-implementation-body');
      appendCopy(body, develop[key + 'Copy'], 'nw-work-implementation-intro');
      const rows = el('div', 'nw-work-implementation-rows');
      entries.forEach(item => {
        const row = el('article', 'nw-work-implementation-row');
        row.append(el('h3', '', item.title || item.label)); appendCopy(row, item.copy || item.value);
        if (list(item.items).length) { const items = el('ul'); item.items.forEach(value => items.append(el('li', '', value))); row.append(items); }
        rows.append(row);
      });
      body.append(rows); details.append(body); section.append(details);
    });
    return section.childElementCount > 1 ? section : null;
  }
  async function renderDetail(items, revision) {
    const key = hub.canonicalId(new URLSearchParams(location.search).get('work') || '');
    const p = items.find(item => item.id === key);
    if (!p) {
      let restoreFocus = root.contains(document.activeElement);
      restoreFocus = disposeViewer() || restoreFocus;
      resetDetailMeta();
      root.replaceChildren(el('h1', '', '프로젝트를 찾을 수 없습니다.'), el('p', '', '주소를 확인하거나 전체 작업에서 다시 선택해 주세요.'), link('서브 포트폴리오 보기', INDEX_PATH));
      if (restoreFocus) { const heading = root.querySelector('h1'); heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
      root.setAttribute('aria-busy', 'false'); return true;
    }
    let bundle = null;
    if (p.kind === 'project' || p.cmsData) {
      try { bundle = await hub.getProjectBundle(p.id); } catch (_) { bundle = hub.getProject(p.id); }
    }
    // A visibility or content refresh can finish while the case images load.
    // Re-read the current public collection before committing an older case.
    if (revision !== hubRevision || hub.state.remoteStatus === 'unavailable') return false;
    const restoreFocus = disposeViewer();
    const work = bundle?.caseData || {}, data = { ...p, ...work }, seen = new Set(), lightbox = viewer();
    detailViewer = lightbox;
    // Sidebar summaries supplement the original case copy; CMS edits keep priority.
    ['title', 'subtitle'].forEach(key => {
      if ((p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, key)) || text(p[key])) data[key] = p[key];
    });
    const hasCMSField = key => p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, key);
    const lead = hasCMSField('lead') ? text(p.cmsData.lead) : text(work.lead) || text(bundle?.summaryData?.[0]);
    const summary = hasCMSField('summary') ? text(p.cmsData.summary) : completeSummary(work.summary) || completeSummary(bundle?.summaryData?.[1]);
    const sidebarOverview = hasCMSField('sidebarOverview') ? text(p.cmsData.sidebarOverview) : text(p.sidebarOverview);
    const sidebarExecution = hasCMSField('sidebarExecution') ? text(p.cmsData.sidebarExecution) : text(p.sidebarExecution);
    document.title = data.title + ' | NINEWORKS';
    const description = (sidebarOverview || lead || text(p.subtitle) || categoryText(p)).replace(/\s+/g, ' ');
    const canonical = location.origin + DETAIL_PATH + '?work=' + encodeURIComponent(p.id);
    const previewImage = imageUrl(data) || location.origin + '/assets/kakao-preview.png';
    setMeta('name', 'robots', 'index,follow');
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', document.title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', previewImage);
    setMeta('property', 'og:type', 'article');
    setMeta('name', 'twitter:title', document.title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', previewImage);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    const top = el('nav', 'nw-work-back', null); top.setAttribute('aria-label', '포트폴리오 이동');
    top.append(link(backLabel(), backHref(p.id)), link('프로젝트 문의', contactHref(p)));
    const intro = el('header', 'nw-work-intro');
    intro.append(el('p', 'nw-work-category', categoryText(p)), el('h1', '', data.title));
    appendCopy(intro, data.subtitle, 'nw-work-subtitle');
    if (text(data.notice)) appendCopy(intro, data.notice, 'nw-work-notice');
    intro.append(projectFacts(p, data));
    const live = safeUrl(data.liveUrl);
    if (live) intro.append(externalLink('사이트 살펴보기', live));
    const story = el('div', 'nw-work-story');
    const overview = el('section', 'nw-work-overview'); overview.id = 'project-overview';
    if (lead || summary || list(p.features).length) {
      overview.append(el('h2', '', '프로젝트 개요'));
      appendCopy(overview, lead, 'nw-work-lead');
      if (summary && norm(summary) !== norm(lead)) appendCopy(overview, summary, 'nw-work-summary');
      if (list(p.features).length) {
        const features = el('ul', 'nw-work-features'); p.features.forEach(value => features.append(el('li', '', value))); overview.append(features);
      }
    }
    const hero = p.cmsData ? imageUrl(data) : safeUrl(presentationCovers[p.id] || work.thumbnail || p.thumbnail || p.image || bundle?.imageGroup?.thumbnail);
    if (hero && p.kind === 'project' && (!p.systemCard || p.cmsData)) {
      const heroBlock = el('div', 'nw-work-hero');
      appendImages(heroBlock, [hero], data.title, seen, lightbox);
      heroBlock.querySelector('img')?.setAttribute('loading', 'eager');
      story.append(heroBlock);
    }
    if (overview.childElementCount) story.append(overview);
    const sections = hasCMSField('sections') ? list(p.cmsData.sections) : list(work.sections);
    const legacyImageSections = hasCMSField('sections') && p.cmsData.preserveLegacyContent === true ? list(work.sections) : [];
    const projectSections = el('div', 'nw-work-project-sections'); projectSections.id = 'project-content';
    sections.forEach(source => {
      if (!source || typeof source !== 'object') return;
      const block = el('section', 'nw-work-chapter');
      const copy = el('div', 'nw-work-chapter-copy');
      if (source.label && norm(source.label) !== norm(source.title)) copy.append(el('p', 'nw-work-chapter-label', source.label));
      if (source.title || source.label) copy.append(el('h2', '', source.title || source.label));
      appendCopy(copy, source.subtitle, 'nw-work-chapter-subtitle');
      if (list(source.blocks).length) {
        source.blocks.forEach(item => {
          if (!item || typeof item !== 'object') return;
          if (item.type === 'heading') {
            if (text(item.text)) copy.append(el('h3', 'nw-work-chapter-subheading', item.text));
          } else if (item.type === 'list') {
            const points = el('ul', 'nw-work-chapter-points');
            list(item.items).forEach(value => { if (text(value)) points.append(el('li', '', value)); });
            if (points.childElementCount) copy.append(points);
          } else {
            appendCopy(copy, item.text);
          }
        });
      } else {
        list(source.paragraphs).forEach(value => appendCopy(copy, value));
      }
      if (copy.childElementCount) block.append(copy);
      appendImages(block, source.images, data.title, seen, lightbox);
      if (block.childElementCount) projectSections.append(block);
    });
    // Explicit editor sections own their copy; preserved legacy sections supply images only.
    legacyImageSections.forEach(source => {
      const block = el('section', 'nw-work-chapter');
      appendImages(block, source?.images, data.title, seen, lightbox);
      if (block.childElementCount) projectSections.append(block);
    });
    // A case can describe a different scope from the old image archive (e.g. web / branding).
    // Use archived image groups only when a case has no authored images.
    const hasCaseImages = [...sections, ...legacyImageSections].some(source => list(source?.images).some(value => safeUrl(typeof value === 'string' ? value : value?.src || value?.url)));
    const preserveArchiveImages = hasCMSField('sections') && p.cmsData.preserveLegacyContent === true && bundle?.hasAuthoredCaseImages === false;
    if ((!hasCaseImages || preserveArchiveImages) && !p.systemCard && (!p.cmsData || p.cmsData.preserveLegacyContent === true)) list(bundle?.imageGroup?.sections).forEach(source => {
      const block = el('section', 'nw-work-chapter');
      appendImages(block, source.images, data.title, seen, lightbox);
      if (block.childElementCount) { if (source.title) block.prepend(el('h2', 'nw-work-archive-heading', source.title)); projectSections.append(block); }
    });
    if (p.kind === 'archive' || (p.cmsData && list(data.images).length)) {
      const block = el('section', 'nw-work-chapter nw-work-archive');
      const mode = list(p.filters).includes('instagram') ? 'is-feed' : list(p.filters).includes('detailpage') ? 'is-long' : 'is-archive';
      block.append(el('h2', 'nw-work-results-heading', '디자인 결과물'));
      appendImages(block, list(data.images).length ? data.images : [data.image || data.thumbnail], data.title, seen, lightbox, mode);
      if (block.querySelector('.nw-work-media')) projectSections.append(block);
    }
    if (projectSections.childElementCount) story.append(projectSections);
    const implementation = developContent(work.develop);
    if (implementation) story.append(implementation);
    const navigation = el('nav', 'nw-work-outline'); navigation.setAttribute('aria-label', '프로젝트 내용');
    const appendSidebarSummary = (label, copy, target) => {
      const section = el('section', 'nw-work-sidebar-section');
      const heading = el('h2');
      if (target) heading.append(link(label, target, ''));
      else heading.textContent = label;
      section.append(heading);
      appendCopy(section, copy, 'nw-work-sidebar-copy');
      navigation.append(section);
    };
    if (sidebarOverview || overview.childElementCount) appendSidebarSummary('프로젝트 개요', sidebarOverview, overview.childElementCount ? '#project-overview' : null);
    if (sidebarExecution || projectSections.childElementCount) appendSidebarSummary('디자인과 수행 내용', sidebarExecution, projectSections.childElementCount ? '#project-content' : null);
    if (implementation) navigation.append(link('구현 내용', '#project-implementation', ''));
    const related = el('section', 'nw-work-related'); related.id = 'related-works';
    const relatedHead = el('div', 'nw-work-related-heading');
    relatedHead.append(el('h2', '', '함께 살펴볼 작업'), link('전체 작업', INDEX_PATH)); related.append(relatedHead);
    const matching = items.filter(item => item.id !== p.id && !isWebsiteWork(item)).map((item, index) => ({ item, index, score:
      (norm(item.client || item.title) === norm(p.client || p.title) ? 10 : 0) +
      list(item.filters).filter(filter => visibleFilters(p).includes(filter)).length * 2 + (item.kind === p.kind ? 1 : 0)
    })).filter(entry => entry.score > 1).sort((a, b) => b.score - a.score || a.index - b.index).slice(0, 3);
    const grid = el('div', 'nw-grid nw-work-grid'); matching.forEach(({ item }, index) => grid.append(card(item, index)));
    if (grid.childElementCount) { related.append(grid); navigation.append(link('관련 작업', '#related-works', '')); } else related.hidden = true;
    [overview, projectSections, implementation, related].filter(Boolean).forEach(section => { section.tabIndex = -1; });
    const end = el('section', 'nw-work-next-step');
    end.append(el('h2', '', '함께 만들 프로젝트가 있으신가요?'), el('p', '', '필요한 디자인과 제작 범위를 함께 정리해 드립니다.'), link('프로젝트 문의', contactHref(p)), link(backLabel(true), backHref(p.id)));
    const layout = el('div', 'nw-work-layout');
    const sidebar = el('aside', 'nw-work-sidebar');
    sidebar.setAttribute('aria-label', '프로젝트 정보');
    const sidebarInner = el('div', 'nw-work-sidebar-inner');
    sidebarInner.append(top, intro);
    if (navigation.childElementCount) sidebarInner.append(navigation);
    sidebar.append(sidebarInner);
    layout.append(sidebar, story);
    root.replaceChildren(layout, related, end); root.setAttribute('aria-busy', 'false');
    if (restoreFocus) { const heading = intro.querySelector('h1'); heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    return true;
  }
  function updateStatus() {
    let status = root.querySelector('[data-work-status]');
    if (!status) { status = el('div', 'nw-work-status'); status.dataset.workStatus = ''; status.setAttribute('role', 'status'); root.prepend(status); }
    status.replaceChildren();
    const syncing = hub.state.remoteStatus === 'loading';
    const cached = hub.state.remoteStatus === 'cached';
    const partial = hub.state.errors?.length > 0;
    status.hidden = !syncing && !cached && !partial;
    if (status.hidden) return;
    status.append(el('span', '', syncing ? '최근 확인한 작업을 표시하고 있습니다. 최신 목록을 확인 중입니다.' : cached ? '최근 확인한 작업을 표시하고 있습니다. 최신 목록에 연결하지 못했습니다.' : '일부 상세 자료를 불러오지 못했습니다. 다시 확인해 주세요.'));
    if (!syncing && (cached || partial)) status.append(button('다시 확인', 'nw-work-reset', async event => {
      const retry = event.currentTarget;
      retry.disabled = true;
      try {
        // Failed legacy script loads are memoized by the hub, so a page reload
        // is the available recovery path for missing case material.
        if (partial && !cached) { location.reload(); return; }
        await hub.retryPublic();
        await showCurrent();
      } catch (_) {
        status.replaceChildren(el('span', '', '연결을 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.'), retry);
      } finally { retry.disabled = false; }
    }));
  }
  async function showCurrent() {
    paintAgain = true;
    if (painting) return;
    painting = true;
    started = true;
    try {
      do {
        const restoreFocus = root.contains(document.activeElement);
        catalog = window.NW_PORTFOLIO_CATALOG;
        if (catalog) Object.assign(labels, catalog.labels);
        if (root.dataset.worksRoot === 'detail') await hub.publicReady;
        paintAgain = false;
        if (hub.state.remoteStatus === 'unavailable') {
          failure('공개된 작업 목록을 확인할 수 없습니다. 연결을 확인한 뒤 다시 불러와 주세요.');
          continue;
        }
        const revision = hubRevision, items = collection();
        if (root.dataset.worksRoot === 'detail') {
          if (!await renderDetail(items, revision)) { paintAgain = true; continue; }
        } else if (indexController) indexController.update(items);
        else {
          if (!root.querySelector('[data-work-filters]')) root.replaceChildren(...Array.from(initialView.childNodes).map(node => node.cloneNode(true)));
          indexController = renderIndex(items);
        }
        updateStatus();
        if (restoreFocus && [document.body, document.documentElement].includes(document.activeElement)) {
          const destination = root.querySelector('h1, [data-work-search]');
          if (destination?.tagName === 'H1') destination.tabIndex = -1;
          destination?.focus({ preventScroll: true });
        }
      } while (paintAgain);
    } finally { painting = false; }
  }
  root.setAttribute('aria-busy', 'true');
  window.addEventListener('nw:portfolio-hub-updated', () => {
    hubRevision++;
    if (started) showCurrent().catch(() => failure('프로젝트 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'));
  });
  hub.ready.then(showCurrent).catch(() => failure('프로젝트 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'));
})();
