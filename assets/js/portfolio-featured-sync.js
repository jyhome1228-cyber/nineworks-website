/* Shared read-only connection and presentation for the two curated work lists. */
(() => {
  'use strict';
  const text = value => typeof value === 'string' ? value.trim() : Array.isArray(value) ? value.filter(Boolean).join(' · ') : '';
  // Temporary portfolio renewal hold: preserve source/CMS data and direct detail URLs.
  const isWebsiteWork = work => [work?.primaryCategory, ...(Array.isArray(work?.categories) ? work.categories : []), ...(Array.isArray(work?.filters) ? work.filters : [])].some(category => category === 'website' || category === 'develop');
  const own = (value, key) => Object.prototype.hasOwnProperty.call(value || {}, key);
  const same = (a, b) => JSON.stringify(a ?? '') === JSON.stringify(b ?? '');
  const safeImage = value => {
    const src = text(typeof value === 'string' ? value : value?.src || value?.url);
    if (!src) return '';
    try { return /^https?:$/.test(new URL(src, document.baseURI).protocol) ? src : ''; }
    catch (_) { return ''; }
  };
  const thumbnail = work => safeImage(work?.thumbnail) || safeImage(work?.image) || safeImage(work?.images?.[0]);
  const detailHref = (id, from) => '/portfolio-detail.html?work=' + encodeURIComponent(id) + '&from=' + encodeURIComponent(from);
  const describe = (work, base, curated = {}) => {
    const edits = work.cmsData || {};
    const changed = (...fields) => fields.some(key => own(edits, key) && !same(work[key], base?.[key]));
    const labels = window.NW_PORTFOLIO_CATALOG?.labels || {};
    const categoryIds = work.categories || work.filters || [];
    const categories = categoryIds.map(id => labels[id]).filter(Boolean).join(' · ');
    const title = (!curated.title || changed('title')) ? text(work.title) || work.id : curated.title;
    const scope = (!curated.scope || changed('scope')) ? text(work.scope) || categories : curated.scope;
    const field = (!curated.field || changed('primaryCategory', 'categories', 'filters')) ? categories || text(work.subtitle) || scope : curated.field;
    // A published introduction is authoritative, including an intentionally empty one.
    const lead = own(edits, 'lead') ? text(edits.lead) : curated.lead || text(work.subtitle) || text(work.lead) || text(work.summary);
    const changedImage = changed('thumbnail', 'image', 'images');
    const image = (!curated.thumbnail || changedImage) ? thumbnail(work) : curated.thumbnail;
    const imageAlt = (!curated.imageAlt || changedImage || changed('title')) ? title + ' 프로젝트 이미지' : curated.imageAlt;
    const coverFit = work.kind === 'archive' || categoryIds.some(id => ['editorial', 'instagram'].includes(id)) ? 'contain' : 'cover';
    const coverPosition = coverFit === 'cover' && categoryIds.some(id => ['website', 'detailpage'].includes(id)) ? 'top' : 'center';
    return { id: work.id, title, scope, field, lead, thumbnail: image, imageAlt, coverFit, coverPosition };
  };
  function connect(options) {
    const { root, target, flag, order = [], render, suspend = () => {}, filter = null } = options;
    if (!root || !target || typeof render !== 'function') return null;
    const notice = document.createElement('div');
    notice.className = 'nw-featured-notice';
    notice.dataset.featuredNotice = '';
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.setAttribute('aria-live', 'polite');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = options.buttonClass || 'nw-featured-retry';
    retry.dataset.featuredRetry = '';
    retry.textContent = '다시 불러오기';
    notice.append(message, retry);
    target.before(notice);
    let pending = false;
    let latest = null;
    let renderKey = null;
    let generation = 0;
    const rank = new Map(order.map((id, index) => [id, index]));
    const getApi = () => window.NW_PORTFOLIO_CATALOG;
    const usableApi = api => api && typeof api.getSnapshotWorks === 'function' && typeof api.mergePublic === 'function' && typeof api.loadPublicRecords === 'function';
    const failResult = error => {
      let cached;
      try { cached = getApi()?.getCachedPublicRecords?.(); } catch (_) { /* A blocked cache is treated as unavailable. */ }
      return { records: cached?.records || [], status: cached ? 'cached' : 'unavailable', error: error?.message || '', updatedAt: cached?.updatedAt || null };
    };
    function apply(result, checking = false) {
      const api = getApi();
      const trusted = usableApi(api) && ['ready', 'cached'].includes(result?.status) && Array.isArray(result.records);
      const active = document.activeElement;
      const hadFocus = target.contains(active);
      let works = [], base = [], available = trusted;
      if (trusted) {
        try {
          base = api.getSnapshotWorks();
          works = api.mergePublic(base, result.records).filter(work => work[flag] === true && !isWebsiteWork(work) && (typeof filter !== 'function' || filter(work)));
          const sourceOrder = new Map(works.map((work, index) => [work.id, index]));
          const number = value => Number.isFinite(Number(value)) && value !== '' && value != null ? Number(value) : 1000;
          works.sort((a, b) => number(a.sortOrder) - number(b.sortOrder)
            || (rank.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (rank.get(b.id) ?? Number.MAX_SAFE_INTEGER)
            || sourceOrder.get(a.id) - sourceOrder.get(b.id));
        } catch (_) { available = false; }
      }
      const state = checking ? 'loading' : available ? result.status : 'unavailable';
      root.dataset.catalogState = state;
      root.setAttribute('aria-busy', String(checking));
      retry.hidden = checking || (available && result.status === 'ready');
      retry.disabled = checking;
      retry.textContent = checking ? '불러오는 중' : '다시 불러오기';
      notice.hidden = available && works.length > 0 && result.status === 'ready' && !checking;
      if (checking) {
        message.textContent = available ? '최근 확인한 포트폴리오를 표시하고 있습니다. 최신 공개 상태를 확인하는 중입니다.' : '포트폴리오를 불러오고 있습니다.';
      } else if (!available) {
        message.textContent = '포트폴리오의 공개 상태를 확인하지 못했습니다. 다시 불러와 주세요.';
      } else if (result.status === 'cached') {
        message.textContent = works.length ? '최신 공개 상태를 확인하지 못해 최근 확인한 포트폴리오를 표시하고 있습니다.' : '최근 확인한 목록에 표시할 작업이 없습니다. 최신 공개 상태를 다시 확인해 주세요.';
      } else {
        message.textContent = options.emptyText || '선정된 포트폴리오를 준비하고 있습니다.';
      }
      target.hidden = !available || works.length === 0;
      if (!available) {
        renderKey = null;
        suspend();
      } else {
        // The shared reader emits an event and resolves the same request. Do not
        // rebuild cards or restart a carousel merely because both arrived.
        const nextKey = JSON.stringify(works.map(work => [work.id, work.title, work.client, work.subtitle, work.scope, work.lead, work.summary, work.thumbnail, work.image, work.images, work.primaryCategory, work.categories, work.sortOrder, work.cmsData]));
        if (renderKey !== nextKey) {
          render(works, { base, api, status: result.status });
          renderKey = nextKey;
        }
      }
      if (hadFocus && target.hidden) {
        const destination = retry.hidden ? notice : retry;
        if (destination === notice) notice.tabIndex = -1;
        destination.focus({ preventScroll: true });
      }
      options.onState?.({ available, works, checking, status: state });
    }
    function receive(result) {
      if (!result || !['ready', 'cached', 'unavailable'].includes(result.status)) return;
      latest = result;
      apply(result, false);
    }
    function refresh(force = false) {
      if (pending) return;
      const api = getApi();
      if (!usableApi(api)) {
        receive({ records: [], status: 'unavailable' });
        if (force) window.location.reload();
        return;
      }
      pending = true;
      const request = ++generation;
      apply(latest, true);
      Promise.resolve().then(() => api.loadPublicRecords({ retry: force })).then(receive, error => receive(failResult(error))).finally(() => {
        if (request !== generation) return;
        pending = false;
      });
    }
    retry.addEventListener('click', () => refresh(true));
    window.addEventListener('nw:portfolio-public-updated', event => receive(event.detail));
    window.addEventListener('pageshow', event => { if (event.persisted) refresh(true); });
    try {
      const cached = getApi()?.getCachedPublicRecords?.();
      if (cached) latest = { ...cached, status: 'cached' };
    } catch (_) { /* The public query can still succeed when storage is blocked. */ }
    // No static work is revealed before a cached or current visibility decision.
    target.hidden = true;
    apply(latest, true);
    refresh();
    return { refresh: () => refresh(true) };
  }
  window.NW_FEATURED_SYNC = { connect, describe, safeImage, thumbnail, detailHref };
})();
