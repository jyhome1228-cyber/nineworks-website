(() => {
  'use strict';

  if (window.NW_PORTFOLIO_HUB?.version === '1.0.0') return;

  const scriptUrl = document.currentScript?.src || new URL('./portfolio-data-hub.js', document.baseURI).href;
  const legacyBase = new URL('../../../assets/js/', scriptUrl);
  const loadedScripts = new Map();
  const state = {
    status: 'loading',
    loaded: [],
    errors: [],
    startedAt: new Date().toISOString(),
    completedAt: null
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
    steapin: 'works/steapin.js',
    thomastone: 'works/thomastone.js',
    'the-petrichor': 'works/the-petrichor-safe.js',
    'tne-epc': 'works/tne-epc.js'
  };

  const ID_ALIASES = {
    '1616': '1616-brunch-coffee',
    coco: 'cocos-matcha'
  };

  const PROJECT_ALIASES = {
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
    {
      id: 'relim-branding',
      title: 'RE:LIM',
      client: 'RE:LIM / 리림',
      subtitle: 'Outdoor Leisure & Hospitality Brand Identity',
      scope: 'Brand Identity · Visual System · Experience Design',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/1c2d0d8d3c1e6.png',
      detailUrl: 'portfolio-relim-branding.html',
      sourcePath: 'portfolio-relim-branding.html'
    },
    {
      id: 'west-bromwich-albion',
      title: 'West Bromwich Albion',
      client: 'West Bromwich Albion FC / Independent Concept',
      subtitle: 'Heritage Rebranding Concept Proposal · Independent Design Study',
      scope: 'Research · Strategy · Crest Renewal · Secondary Mark · Club Applications',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S202410251a294b3f442b0/6cfe41ee066de.jpg',
      detailUrl: 'portfolio-west-bromwich-albion.html',
      sourcePath: 'portfolio-west-bromwich-albion.html'
    },
    {
      id: 'the-petrichor',
      title: 'THE PETRICHOR',
      client: 'THE PETRICHOR / 더 페트리셔',
      subtitle: 'Skincare Brand Commerce Website, Membership & Content Experience',
      scope: 'Brand Experience · UX/UI · Commerce · Custom Code',
      filters: ['develop', 'website', 'branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/c403d1292f536.png',
      detailUrl: 'portfolio-the-petrichor.html',
      sourcePath: 'portfolio-the-petrichor.html'
    },
    {
      id: 'aesost-branding',
      title: 'AESOST Brand Identity',
      client: 'AESOST / 에이소스트',
      subtitle: 'Brand Identity & Visual System',
      scope: 'Brand Strategy · Identity · Visual System',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/4bbcadd1371fd.jpg',
      detailUrl: 'portfolio-aesost-branding.html',
      sourcePath: 'portfolio-aesost-branding.html'
    },
    {
      id: 'coventry-city-fc',
      title: 'Coventry City FC',
      client: 'Coventry City FC / Independent Concept',
      subtitle: 'Heritage Identity Renewal Proposal',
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
      subtitle: 'Global Scale-Up Hub Brand Identity & Space System',
      scope: 'Brand Identity · Spatial System · Graphic Design',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/d662608497768.jpg',
      detailUrl: 'portfolio-laff.html',
      sourcePath: 'portfolio-laff.html'
    },
    {
      id: 'taepyung-branding',
      title: 'TAEPYUNG PAPER',
      client: 'TAEPYUNG PAPER / 태평제지',
      subtitle: 'Corporate Brand Identity & Application System',
      scope: 'Corporate Identity · Brand System · Production',
      filters: ['branding'],
      thumbnail: 'https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/d462dbeb406c4.jpg',
      detailUrl: 'portfolio-taepyung.html',
      sourcePath: 'portfolio-taepyung.html'
    },
    {
      id: 'tythonic-industries',
      title: 'TYTHONIC INDUSTRIES',
      client: 'TYTHONIC INDUSTRIES / Independent Design Study',
      subtitle: 'Corporate Identity Detail Development',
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
      subtitle: 'Brand Identity & Package Design',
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
      script.src = new URL(path, legacyBase).href;
      script.async = false;
      script.dataset.nwDataHubSource = path;
      script.onload = () => {
        state.loaded.push(path);
        resolve();
      };
      script.onerror = () => {
        state.errors.push(path);
        reject(new Error('Unable to load ' + path));
      };
      document.head.appendChild(script);
    });
    loadedScripts.set(path, promise);
    return promise;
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
    const normalized = normalize(cleaned);
    const detected = CATEGORY_TERMS.filter((group) => group.terms.some((term) => normalized.includes(normalize(term))));
    let term = cleaned;
    detected.forEach((group) => {
      group.terms.slice().sort((a, b) => b.length - a.length).forEach((token) => {
        term = term.replace(new RegExp(token, 'gi'), ' ');
      });
    });
    const countMatch = String(value || '').match(/(\d+)\s*(?:개|건|종)/);
    const limit = Math.max(1, Number(options.limit) || (countMatch ? Number(countMatch[1]) : 100));
    const categories = options.category ? [String(options.category).toLowerCase()] : detected.map((group) => group.key);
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
    if (!value) return '';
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
      if (!source?.id) return;
      const id = canonicalId(source.id);
      const current = map.get(id);
      map.set(id, {
        ...(current || {}),
        ...source,
        id,
        canonicalId: id,
        sourcePath: source.sourcePath || current?.sourcePath || projectSourceFiles.get(id) || 'NW_PORTFOLIO',
        detailSource: source.detailSource || current?.detailSource || DETAIL_FILES[id] || source.detailUrl || (window.NW_IMAGE_ARCHIVE?.w?.[id] ? 'NW_IMAGE_ARCHIVE + NW_SUMMARY_ARCHIVE' : null),
        aliases: [...new Set([...(current?.aliases || []), ...(PROJECT_ALIASES[id] || [])])]
      });
    });
    projectRecords = [...map.values()];
  };

  const getArchiveCollections = () => ({
    visual: Array.isArray(window.NW_PORTFOLIO_ARCHIVE) ? window.NW_PORTFOLIO_ARCHIVE : [],
    detailPages: Array.isArray(window.NW_DETAILPAGE_ARCHIVE) ? window.NW_DETAILPAGE_ARCHIVE : [],
    localBranding: Array.isArray(window.NW_LOCAL_BRANDING_ARCHIVE) ? window.NW_LOCAL_BRANDING_ARCHIVE : [],
    instagram: Array.isArray(window.NW_INSTAGRAM_ARCHIVE) ? window.NW_INSTAGRAM_ARCHIVE : [],
    imageGroups: window.NW_IMAGE_ARCHIVE?.w || {},
    summaries: window.NW_SUMMARY_ARCHIVE || {},
    cases: window.NW_WORKS || {}
  });

  const getStats = () => {
    const collections = getArchiveCollections();
    const imageGroupEntries = Object.entries(collections.imageGroups);
    const imageReferences = imageGroupEntries.reduce((total, entry) => {
      const group = entry[1];
      const sections = Array.isArray(group?.[1]) ? group[1] : [];
      return total + sections.reduce((sum, section) => sum + (Array.isArray(section?.[1]) ? section[1].length : 0), 0);
    }, 0);
    const missingThumbnails = projectRecords.filter((project) => !project.thumbnail && !project.image).map((project) => project.id);
    const duplicateNames = new Map();
    projectRecords.forEach((project) => {
      const key = normalize((project.client || '') + '|' + (project.title || ''));
      if (!duplicateNames.has(key)) duplicateNames.set(key, []);
      duplicateNames.get(key).push(project.id);
    });
    return {
      mainProjects: Array.isArray(window.NW_PORTFOLIO) ? window.NW_PORTFOLIO.length : 0,
      indexedProjects: projectRecords.length,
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
    const projects = projectRecords.filter((project) => projectMatches(project, q) && filterCategory(project)).slice(0, limit);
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
    const project = projectRecords.find((item) => item.id === key);
    if (!project) return null;
    const collections = getArchiveCollections();
    const imageGroup = collections.imageGroups[key];
    return {
      ...project,
      summaryData: collections.summaries[key] || null,
      imageGroup: imageGroup ? {
        thumbnail: resolveImageUrl(imageGroup[0]),
        sections: (imageGroup[1] || []).map((section) => ({
          title: section[0],
          images: (section[1] || []).map(resolveImageUrl)
        }))
      } : null,
      caseData: collections.cases[key] || null,
      relatedVisualArchive: collections.visual.filter((item) => !(item.filters || []).includes('instagram') && relatedMatches(item, project)),
      relatedDetailPages: collections.detailPages.filter((item) => relatedMatches(item, project))
    };
  };

  const loadCase = (id) => {
    const key = canonicalId(id);
    const current = window.NW_WORKS?.[key];
    if (current) return Promise.resolve(current);
    const file = DETAIL_FILES[key];
    if (!file) return Promise.resolve(null);

    const task = singleWorkQueue.then(async () => {
      if (window.NW_WORKS?.[key]) return window.NW_WORKS[key];
      const previous = window.NW_WORK;
      try {
        try { delete window.NW_WORK; } catch (_) { window.NW_WORK = undefined; }
        await loadScript(file);
        const work = window.NW_WORK;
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

  const getProjectBundle = async (id) => {
    await loadCase(id);
    return getProject(id);
  };

  const api = {
    version: '1.0.0',
    state,
    ready: null,
    getStats,
    getCollections: getArchiveCollections,
    getProjects: () => projectRecords,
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
    for (const file of CORE_FILES) {
      try {
        if (/^portfolio-list-[1-5]\.js$/.test(file)) {
          const before = new Set((window.NW_PORTFOLIO || []).map((project) => project?.id).filter(Boolean));
          await loadScript(file);
          (window.NW_PORTFOLIO || []).forEach((project) => {
            if (project?.id && !before.has(project.id) && !projectSourceFiles.has(project.id)) {
              projectSourceFiles.set(project.id, 'assets/js/' + file);
            }
          });
        } else {
          await loadScript(file);
        }
      } catch (_) {
        // Continue loading so the QA page can report partial data and failed sources.
      }
    }
    buildProjectRecords();
    state.status = state.errors.length ? 'partial' : 'ready';
    state.completedAt = new Date().toISOString();
    window.dispatchEvent(new CustomEvent('nw:portfolio-hub-ready', { detail: getStats() }));
    return api;
  })();
})();