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
    return fromHub({ getProjects: () => array(snapshot.projects), getCollections: () => snapshot.collections || {} });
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
      const deadline = Date.now() + Math.min(8000, Math.max(100, Number(options.timeoutMs) || 8000));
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
        if (Date.now() >= deadline) break;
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
