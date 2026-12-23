/* Portfolio editor: authenticated writes, private drafts, explicit publication. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const form = $('pa-work-form');
  if (!form) return;
  const state = { store: null, catalog: null, base: [], records: [], works: [], user: null, connected: false, editing: null, images: [], dirty: false, busy: false, page: 1, generation: 0 };
  const PAGE_SIZE = 24;
  let statsModule, statsPromise;
  async function openStats(){
    if(!state.user)return;
    try{
      statsPromise ||= import('/assets/js/admin-portfolio-stats.js?v=20261223.concept1');
      statsModule=await statsPromise;
      if(!state.user)return;
      statsModule.init();statsModule.setProjects(state.works,window.nwPackages||[]);
      if(state.connected)await statsModule.refresh();
    }catch(error){statsPromise=null;message('pa-stats-message','통계 관리에 연결하지 못했습니다. 다시 탭을 선택해 주세요.','error');}
  }
  const array = value => Array.isArray(value) ? value : [];
  const clean = value => typeof value === 'string' ? value.trim() : '';
  const text = value => String(value ?? '');
  function node(tag, className, value) { const item = document.createElement(tag); if (className) item.className = className; if (value != null) item.textContent = text(value); return item; }
  function button(label, handler, cls = 'pa-button') { const item = node('button', cls, label); item.type = 'button'; if (handler) item.addEventListener('click', handler); return item; }
  function message(id, value, kind = '') { const box = $(id); box.textContent = value; box.classList.toggle('is-error', kind === 'error'); box.classList.toggle('is-success', kind === 'success'); }
  function safeURL(value) {
    if (!clean(value)) return '';
    const source = clean(value);
    if (/[\u0000-\u0020\u007f\\]/.test(source) || (!/^https?:\/\//i.test(source) && !/^\/(?!\/)/.test(source))) return '';
    try { const url = new URL(source, location.origin); return /^https?:$/.test(url.protocol) && !url.username && !url.password ? url.href : ''; } catch (_) { return ''; }
  }
  function imageURL(value) { const source = clean(value); return /^https:\/\//i.test(source) || /^\/(?!\/)/.test(source) ? safeURL(source) : ''; }
  function currentOperation(generation, id) { return generation === state.generation && Boolean(state.user) && state.editing?.id === id; }
  function bounded(promise, ms = 15000) {
    let timer;
    return Promise.race([promise, new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('연결 시간이 길어지고 있습니다. 잠시 후 다시 시도해 주세요.')), ms); })]).finally(() => clearTimeout(timer));
  }
  function labelFor(id) { return state.catalog.labels[id] || id; }
  function categoriesOf(work) { return array(work.filters || work.categories).filter(id => state.catalog.labels[id]); }
  function isPublic(work) { return work.status === 'published' && !work.hidden; }
  function markDirty(value = true) { state.dirty = value; $('pa-dirty-state').textContent = value ? '저장하지 않은 변경사항' : '저장 완료'; }
  function lock(value) {
    state.busy = value;
    form.querySelectorAll('input,select,textarea,button').forEach(control => { control.disabled = value; });
    $('pa-back').disabled = value;
    $('pa-new').disabled = value || !state.connected;
    $('pa-signout').disabled = value;
    if (!value) { syncCategoryChecks(); syncImageControls(); }
  }
  function safeLeave() { return !state.busy && (!state.dirty || window.confirm('저장하지 않은 변경사항이 있습니다. 저장하지 않고 이동할까요?')); }
  function field(name) { return form.elements.namedItem(name); }
  function addImage(source, alt = '') {
    const src = safeURL(typeof source === 'string' ? source : source?.src || source?.url);
    if (!src || state.images.some(item => item.src === src)) return;
    state.images.push({ src, alt: clean(alt || source?.alt) });
  }
  function renderCover() {
    const box = $('pa-cover-preview'), src = safeURL(field('thumbnail').value);
    box.replaceChildren();
    if (!src) { box.append(node('span', '', '대표 이미지')); return; }
    const image = node('img'); image.src = src; image.alt = clean(field('title').value) || '대표 이미지';
    image.addEventListener('error', () => box.replaceChildren(node('span', '', '이미지 주소를 확인해 주세요.')), { once: true }); box.append(image);
  }
  function renderImages() {
    const list = $('pa-images'); list.replaceChildren();
    $('pa-image-count').textContent = state.images.length + '개 이미지';
    state.images.forEach((item, index) => {
      const row = node('div', 'pa-image-row');
      const image = node('img'); image.src = item.src; image.alt = item.alt || (index + 1) + '번째 상세 이미지'; image.loading = 'lazy';
      image.addEventListener('error', () => { image.hidden = true; }, { once: true });
      const label = node('label', '', (index + 1) + '번째 이미지 설명');
      const input = node('input'); input.type = 'text'; input.maxLength = 300; input.value = item.alt; input.placeholder = '이미지의 내용을 설명해 주세요.';
      input.addEventListener('input', () => { state.images[index].alt = input.value; markDirty(); }); label.append(input);
      const actions = node('div', 'pa-image-actions');
      const up = button('위로', () => { if (index < 1) return; [state.images[index - 1], state.images[index]] = [state.images[index], state.images[index - 1]]; markDirty(); renderImages(); }); up.dataset.imageMove = 'up'; up.disabled = state.busy || index === 0;
      const down = button('아래로', () => { if (index >= state.images.length - 1) return; [state.images[index + 1], state.images[index]] = [state.images[index], state.images[index + 1]]; markDirty(); renderImages(); }); down.dataset.imageMove = 'down'; down.disabled = state.busy || index === state.images.length - 1;
      const remove = button('제외', () => { state.images.splice(index, 1); markDirty(); renderImages(); }); remove.setAttribute('aria-label', (index + 1) + '번째 이미지 제외');
      actions.append(up, down, remove); row.append(image, label, actions); list.append(row);
    });
  }
  function syncImageControls() {
    const rows = [...$('pa-images').querySelectorAll('.pa-image-row')];
    rows.forEach((row, index) => {
      row.querySelector('[data-image-move="up"]').disabled = state.busy || index === 0;
      row.querySelector('[data-image-move="down"]').disabled = state.busy || index === rows.length - 1;
    });
  }
  function syncCategoryChecks() {
    const primary = field('primaryCategory').value;
    $('pa-extra-categories').querySelectorAll('input').forEach(input => {
      if (input.value === primary) { input.checked = true; input.disabled = true; }
      else input.disabled = state.busy;
    });
  }
  function hydrateTaxonomy() {
    state.catalog.categories.forEach(category => {
      const option = node('option', '', category.label); option.value = category.id;
      field('primaryCategory').append(option);
      $('pa-category-filter').append(option.cloneNode(true));
      const label = node('label', 'pa-check'); const input = node('input'); input.type = 'checkbox'; input.name = 'category'; input.value = category.id; label.append(input, document.createTextNode(category.label)); $('pa-extra-categories').append(label);
    });
  }
  function renderGuide() {
    const guide = $('pa-category-guide'); guide.replaceChildren();
    state.catalog.categories.forEach(category => {
      const card = node('article', 'pa-category-card');
      const count = state.works.filter(work => categoriesOf(work).includes(category.id)).length;
      card.append(node('h3', '', category.label), node('p', '', category.description || ''), node('span', '', count + '개 작업 · 추가 분야 포함')); guide.append(card);
    });
  }
  function renderSummary() {
    $('pa-summary').replaceChildren();
    const values = [['전체 작업', state.works.length], ['공개 중', state.works.filter(isPublic).length], ['임시저장', state.works.filter(work => work.hasDraft).length], ['비공개', state.works.filter(work => work.hidden || work.status === 'hidden').length]];
    values.forEach(([label, number]) => { const box = node('article', 'pa-stat'); box.append(node('span', '', label), node('strong', '', number)); $('pa-summary').append(box); });
  }
  function renderList() {
    const query = $('pa-search').value.trim().toLocaleLowerCase('ko-KR');
    const category = $('pa-category-filter').value, status = $('pa-state-filter').value;
    const items = state.works.filter(work => {
      if (query && ![work.title, work.client, work.subtitle, ...array(work.keywords)].join(' ').toLocaleLowerCase('ko-KR').includes(query)) return false;
      if (category !== 'all' && !categoriesOf(work).includes(category)) return false;
      if (status === 'published') return isPublic(work);
      if (status === 'draft') return work.hasDraft;
      if (status === 'hidden') return work.hidden || work.status === 'hidden';
      if (status === 'legacy') return work.isLegacy;
      if (status === 'featured') return work.featured;
      if (status === 'home') return work.homeFeatured;
      return true;
    });
    const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE)); state.page = Math.max(1, Math.min(state.page, pages));
    $('pa-count').textContent = items.length + '개 작업'; $('pa-page-count').textContent = state.page + ' / ' + pages;
    $('pa-prev').disabled = state.page <= 1; $('pa-next').disabled = state.page >= pages;
    const body = $('pa-list'); body.replaceChildren();
    items.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE).forEach(work => {
      const row = node('tr'); const titleCell = node('td'); const project = node('div', 'pa-row-project'); const src = safeURL(work.thumbnail || work.image);
      let image;
      if (src) { image = node('img', 'pa-row-image'); image.src = src; image.alt = ''; image.loading = 'lazy'; image.addEventListener('error', () => { image.hidden = true; }, { once: true }); }
      else image = node('span', 'pa-row-image pa-row-placeholder', 'NINEWORKS');
      const titles = node('div'); titles.append(node('span', 'pa-row-title', work.title || '제목 없는 작업'), node('span', 'pa-row-client', work.client || '')); project.append(image, titles); titleCell.append(project);
      const categoryCell = node('td', 'pa-category-cell', categoriesOf(work).map(labelFor).join(' · '));
      const statusCell = node('td'); statusCell.append(node('span', 'pa-badge' + (isPublic(work) ? ' is-live' : ''), isPublic(work) ? '공개' : work.hidden ? '비공개' : '미게시'));
      if (work.hasDraft) statusCell.append(node('span', 'pa-badge is-draft', '초안'));
      const featuredCell = node('td'); if (work.featured) featuredCell.append(node('span', 'pa-badge', '메이저')); if (work.homeFeatured) featuredCell.append(node('span', 'pa-badge', '메인')); if (!featuredCell.childElementCount) featuredCell.textContent = '서브';
      const action = node('td'); const edit = button('수정', () => openEditor(work), 'pa-text-button'); edit.setAttribute('aria-label', (work.title || '제목 없는 작업') + ' 수정'); action.append(edit);
      row.append(titleCell, categoryCell, statusCell, featuredCell, action); body.append(row);
    });
    if (!items.length) { const row = node('tr'); const cell = node('td', '', '해당 조건의 작업이 없습니다.'); cell.colSpan = 5; row.append(cell); body.append(row); }
  }
  function mergeData() { state.works = state.catalog.mergeAdmin(state.base, state.records); renderSummary(); renderGuide(); renderList(); statsModule?.setProjects(state.works,window.nwPackages||[]); if(!$('pa-stats-panel').hidden)void openStats(); }
  async function loadData() {
    const generation = state.generation;
    state.connected = false; $('pa-new').disabled = true; $('pa-reload').disabled = true;
    message('pa-page-message', '기존 작업과 저장한 포트폴리오를 불러오고 있습니다.');
    try {
      const records = await bounded(state.store.loadAdminRecords());
      if (generation !== state.generation || !state.user) return;
      state.records = records; state.connected = true; mergeData();
      message('pa-page-message', '기존 작업과 관리자 저장 자료를 연결했습니다.');
    } catch (error) { if (generation === state.generation) message('pa-page-message', '관리 자료를 연결하지 못했습니다. 새로고침으로 다시 연결해 주세요. ' + error.message, 'error'); }
    finally { if (generation === state.generation) { $('pa-reload').disabled = false; $('pa-new').disabled = !state.connected; } }
  }
  function uniqueId() { const random = window.crypto?.randomUUID?.().replace(/-/g, '').slice(0, 10) || Math.random().toString(36).slice(2, 12); return 'work-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + random; }
  let legacyHubPromise;
  function loadLegacyHub() {
    if (window.NW_PORTFOLIO_HUB) return Promise.resolve(window.NW_PORTFOLIO_HUB);
    if (legacyHubPromise) return legacyHubPromise;
    legacyHubPromise = bounded(new Promise((resolve, reject) => {
      const script = document.createElement('script'); script.src = '/assets/js/portfolio-data-hub.js?v=20261214.12';
      script.onload = () => window.NW_PORTFOLIO_HUB ? resolve(window.NW_PORTFOLIO_HUB) : reject(new Error('기존 상세 자료를 불러오지 못했습니다.'));
      script.onerror = () => reject(new Error('기존 상세 자료를 불러오지 못했습니다.')); document.head.append(script);
    }), 10000).catch(error => { legacyHubPromise = null; throw error; });
    return legacyHubPromise;
  }
  async function openEditor(record) {
    if (!state.connected) { message('pa-page-message', '관리 자료를 연결한 뒤 수정할 수 있습니다. 새로고침을 눌러 주세요.', 'error'); return; }
    if (!safeLeave()) return;
    const editing = record ? { ...record } : { id: uniqueId(), title: '', filters: [], primaryCategory: '', featured: false, homeFeatured: false, sortOrder: 1000, preserveLegacyContent: false, status: 'draft' };
    state.editing = editing; state.images = []; markDirty(false); form.reset();
    $('pa-library').hidden = true; $('pa-editor').hidden = false; $('pa-new').hidden = true;
    $('pa-editor-title').textContent = record ? '포트폴리오 수정' : '새 포트폴리오';
    $('pa-editor-state').textContent = record ? (isPublic(record) ? '현재 공개 중' : record.hidden ? '현재 비공개' : '아직 게시하지 않은 작업') + (record.hasDraft ? ' · 저장한 초안 불러옴' : '') : '미게시 작업';
    message('pa-save-message', ''); message('pa-upload-message', '');
    const values = ['title', 'client', 'year', 'subtitle', 'primaryCategory', 'scope', 'thumbnail', 'sidebarOverview', 'sidebarExecution', 'lead', 'summary', 'notice', 'liveUrl'];
    values.forEach(name => { field(name).value = text(editing[name]); });
    field('keywords').value = array(editing.keywords).join(', ');
    field('sortOrder').value = Number.isFinite(Number(editing.sortOrder)) ? Number(editing.sortOrder) : 1000;
    field('featured').checked = Boolean(editing.featured); field('homeFeatured').checked = Boolean(editing.homeFeatured);
    field('preserveLegacyContent').checked = editing.isLegacy ? editing.preserveLegacyContent !== false : false;
    $('pa-legacy-option').hidden = !editing.isLegacy;
    $('pa-extra-categories').querySelectorAll('input').forEach(input => { input.checked = categoriesOf(editing).includes(input.value); }); syncCategoryChecks();
    array(editing.images).forEach(image => addImage(image)); renderCover(); renderImages();
    $('pa-hide-work').hidden = !record || !isPublic(record);
    $('pa-publish').textContent = record && isPublic(record) ? '수정 내용 게시' : '공개하기';
    $('pa-view-public').hidden = !record || !isPublic(record); $('pa-view-public').href = '/portfolio-detail.html?work=' + encodeURIComponent(editing.id);
    $('pa-dirty-state').textContent = record ? '저장된 내용' : '새 작업';
    window.scrollTo({ top: 0, behavior: 'instant' }); field('title').focus({ preventScroll: true });
    // Fill existing authored copy without publishing or replacing the original case.
    if (record?.isLegacy && record.kind === 'project') {
      const generation = state.generation;
      lock(true); message('pa-save-message', '기존 상세 내용을 불러오고 있습니다.');
      try {
        const hub = await loadLegacyHub(); await bounded(hub.ready, 10000);
        const bundle = await bounded(hub.getProjectBundle(record.id), 12000);
        if (generation !== state.generation || state.editing !== editing) return;
        const authored = bundle?.caseData || {};
        const hasOverride = name => [record.draftRecord, record.publishedRecord].some(source => Object.prototype.hasOwnProperty.call(source || {}, name));
        ['lead', 'summary', 'notice', 'scope', 'liveUrl', 'year'].forEach(name => {
          if (['lead', 'summary'].includes(name) && Object.prototype.hasOwnProperty.call(editing, name)) return;
          if (!hasOverride(name) && authored[name] != null) field(name).value = text(authored[name]);
        });
        if (!field('lead').value && !Object.prototype.hasOwnProperty.call(editing, 'lead') && !hasOverride('lead')) field('lead').value = text(bundle?.summaryData?.[0]);
        if (!field('summary').value && !Object.prototype.hasOwnProperty.call(editing, 'summary') && !hasOverride('summary')) field('summary').value = text(bundle?.summaryData?.[1]);
        message('pa-save-message', '기존 상세 내용을 불러왔습니다. 왼쪽 요약과 오른쪽 본문을 각각 수정할 수 있습니다.');
      } catch (_) { if (generation === state.generation && state.editing === editing) message('pa-save-message', '기존 상세 내용 연결이 지연됩니다. 원본 상세 유지 옵션을 켜 두면 기존 구성은 유지됩니다.'); }
      finally { if (generation === state.generation && state.editing === editing) lock(false); }
    }
  }
  function collect() {
    const primary = field('primaryCategory').value;
    const filters = [...new Set([primary, ...[...$('pa-extra-categories').querySelectorAll('input:checked')].map(input => input.value)].filter(Boolean))];
    const result = { ...state.editing, filters, categories: filters, primaryCategory: primary, images: state.images.map(item => ({ ...item })) };
    ['title', 'client', 'year', 'subtitle', 'scope', 'thumbnail', 'sidebarOverview', 'sidebarExecution', 'lead', 'summary', 'notice', 'liveUrl'].forEach(name => { result[name] = field(name).value.trim(); });
    result.keywords = field('keywords').value.split(',').map(clean).filter(Boolean);
    result.featured = field('featured').checked; result.homeFeatured = field('homeFeatured').checked;
    result.sortOrder = Number(field('sortOrder').value) || 0;
    result.preserveLegacyContent = Boolean(state.editing?.isLegacy && field('preserveLegacyContent').checked);
    return result;
  }
  function check(publish) {
    if (state.busy || !state.user || !state.connected || !state.editing) return false;
    if (navigator.onLine === false) { message('pa-save-message', '인터넷 연결이 끊어져 저장을 시작하지 않았습니다. 입력 내용은 유지됩니다. 연결 후 다시 시도해 주세요.', 'error'); return false; }
    if (publish && !form.reportValidity()) return false;
    const year = field('year').value.trim();
    if (year && (!/^\d{4}$/.test(year) || Number(year) < 1900 || Number(year) > 2100)) { message('pa-save-message', '진행 연도는 네 자리 숫자로 입력해 주세요.', 'error'); field('year').focus(); return false; }
    if (field('thumbnail').value.trim() && !imageURL(field('thumbnail').value)) { message('pa-save-message', '대표 이미지는 https 주소 또는 /로 시작하는 사이트 경로로 입력해 주세요.', 'error'); field('thumbnail').focus(); return false; }
    if (field('liveUrl').value.trim() && !safeURL(field('liveUrl').value)) { message('pa-save-message', '프로젝트 사이트는 http 또는 https 주소로 입력해 주세요.', 'error'); field('liveUrl').focus(); return false; }
    if (publish && !imageURL(field('thumbnail').value)) { message('pa-save-message', '공개할 대표 이미지를 등록해 주세요.', 'error'); field('thumbnail').focus(); return false; }
    return true;
  }
  async function save(mode) {
    if (!check(mode === 'publish')) return;
    const work = collect(), generation = state.generation; lock(true);
    let acknowledged = false;
    const waiting = () => { if (currentOperation(generation, work.id) && !acknowledged) message('pa-save-message', '서버 응답을 기다리고 있습니다. 저장 완료는 아직 확인되지 않았습니다. 인터넷 연결을 확인해 주세요. 연결이 복구되면 결과를 이어서 확인합니다.'); };
    const timer = setTimeout(waiting, 15000);
    window.addEventListener('offline', waiting);
    message('pa-save-message', mode === 'draft' ? '임시저장하고 있습니다.' : mode === 'publish' ? '공개 내용을 저장하고 있습니다.' : '비공개로 전환하고 있습니다.');
    try {
      // Await the actual server acknowledgement. Never report a queued/offline write as saved.
      await state.store[mode === 'draft' ? 'saveDraft' : mode === 'publish' ? 'publishWork' : 'unpublishWork'](work);
      if (!currentOperation(generation, work.id)) return;
      acknowledged = true; clearTimeout(timer);
      markDirty(false);
      message('pa-save-message', '서버에 저장했습니다. 작업 목록을 확인하고 있습니다.');
      const records = await bounded(state.store.loadAdminRecords());
      if (!currentOperation(generation, work.id)) return;
      state.records = records; mergeData();
      const updated = state.works.find(item => item.id === work.id); if (updated) state.editing = updated;
      const live = updated && isPublic(updated);
      $('pa-editor-state').textContent = live ? '현재 공개 중' : updated?.hidden ? '현재 비공개' : '현재 미게시';
      $('pa-hide-work').hidden = !live; $('pa-view-public').hidden = !live;
      $('pa-view-public').href = '/portfolio-detail.html?work=' + encodeURIComponent(work.id);
      $('pa-publish').textContent = live ? '수정 내용 게시' : '공개하기';
      message('pa-save-message', mode === 'draft' ? '임시저장했습니다. 현재 공개된 내용은 그대로 유지됩니다.' : mode === 'publish' ? '게시했습니다. 포트폴리오 목록과 상세, 선택한 노출 위치에 반영됩니다.' : '비공개로 전환했습니다. 초안은 관리자에서 다시 열 수 있습니다.', 'success');
    } catch (error) { if (currentOperation(generation, work.id)) message('pa-save-message', (acknowledged ? '서버 저장은 완료했지만 목록을 다시 불러오지 못했습니다. 작업 목록에서 새로고침해 주세요. ' : '저장 결과를 확인하지 못했습니다. 입력 내용은 화면에 유지됩니다. ') + error.message, 'error'); }
    finally { clearTimeout(timer); window.removeEventListener('offline', waiting); if (currentOperation(generation, work.id)) lock(false); }
  }
  async function upload(files, cover) {
    if (state.busy || !state.user || !state.editing || !state.connected || !files.length) return;
    if (navigator.onLine === false) { message('pa-upload-message', '인터넷 연결이 끊어져 업로드를 시작하지 않았습니다. 연결 후 다시 시도해 주세요.', 'error'); return; }
    const selected = cover ? [...files].slice(0, 1) : [...files];
    if (selected.length > 30 || (!cover && state.images.length + selected.length > 120)) { message('pa-upload-message', '한 번에 30개, 작업당 상세 이미지 120개까지 등록할 수 있습니다.', 'error'); return; }
    const id = state.editing.id, generation = state.generation; lock(true);
    try {
      for (let i = 0; i < selected.length; i++) {
        const file = selected[i];
        message('pa-upload-message', (i + 1) + ' / ' + selected.length + ' 업로드 중');
        const uploaded = await state.store.uploadPortfolioImage(file, id, percent => { if (currentOperation(generation, id)) message('pa-upload-message', (i + 1) + ' / ' + selected.length + ' 업로드 중 · ' + Math.round(percent) + '%'); });
        if (!currentOperation(generation, id)) return;
        if (cover) { field('thumbnail').value = uploaded.url; renderCover(); }
        else addImage(uploaded.url, file.name.replace(/\.[^.]+$/, ''));
        markDirty();
      }
      renderImages(); message('pa-upload-message', '이미지를 올렸습니다. 임시저장 또는 공개하기로 작업에 반영해 주세요.', 'success');
    } catch (error) { if (currentOperation(generation, id)) { renderImages(); message('pa-upload-message', '이미지 업로드를 완료하지 못했습니다. ' + error.message, 'error'); } }
    finally { if (currentOperation(generation, id)) { $('pa-cover-upload').value = ''; $('pa-gallery-upload').value = ''; lock(false); } }
  }
  function preview() {
    if (state.busy || !state.user || !state.editing) return;
    const work = collect(), container = $('pa-preview-content'); container.replaceChildren();
    container.append(node('p', '', work.filters.map(labelFor).join(' · ')), node('h3', '', work.title || '제목 없는 작업'));
    if (work.subtitle) container.append(node('p', '', work.subtitle));
    const columns = node('div', 'pa-fields'), sidebar = node('section'), detail = node('section');
    sidebar.setAttribute('aria-label', '왼쪽 요약'); detail.setAttribute('aria-label', '오른쪽 상세 내용');
    sidebar.append(node('p', 'pa-help', '왼쪽 요약')); detail.append(node('p', 'pa-help', '오른쪽 상세 내용'));
    if (work.sidebarOverview) sidebar.append(node('h4', '', '프로젝트 개요'), node('p', '', work.sidebarOverview));
    if (work.sidebarExecution) sidebar.append(node('h4', '', '디자인과 수행 내용'), node('p', '', work.sidebarExecution));
    columns.append(sidebar, detail); container.append(columns);
    const image = (src, alt) => { const url = safeURL(src); if (!url) return; const item = node('img'); item.src = url; item.alt = alt || work.title; item.loading = 'lazy'; detail.append(item); };
    image(work.thumbnail, work.title);
    if (work.lead) detail.append(node('h4', '', '프로젝트 소개'), node('p', '', work.lead));
    if (work.summary) detail.append(node('h4', '', '수행 내용'), node('p', '', work.summary));
    if (work.notice) detail.append(node('p', '', work.notice));
    work.images.forEach(item => image(item.src, item.alt));
    if (work.preserveLegacyContent) detail.append(node('p', 'pa-help', '게시 시 기존 상세 설명과 이미지도 함께 표시됩니다.'));
    $('pa-preview-dialog').showModal();
  }
  async function boot() {
    $('pa-boot-retry').hidden = true;
    try {
      state.catalog = window.NW_PORTFOLIO_CATALOG;
      if (!state.catalog || !window.NW_PORTFOLIO_CATALOG_SNAPSHOT) throw new Error('포트폴리오 분류 자료를 불러오지 못했습니다.');
      state.base = state.catalog.getSnapshotWorks(); hydrateTaxonomy();
      state.store = await bounded(import('/assets/js/portfolio-store.js?v=20261214.12'), 15000);
      $('pa-login').disabled = false; message('pa-auth-message', '');
      state.store.watchAuth((user, authError) => {
        state.generation++;
        if (!state.store.isPortfolioAdmin(user)) {
          state.user = null; state.connected = false; state.records = []; state.works = []; state.editing = null; state.images = []; state.dirty = false; state.page = 1;
          statsModule?.reset();
          $('pa-shell').hidden = true; $('pa-auth').hidden = false; $('pa-library').hidden = false; $('pa-editor').hidden = true; $('pa-new').hidden = false;
          $('pa-list').replaceChildren(); $('pa-summary').replaceChildren(); $('pa-category-guide').replaceChildren(); form.reset(); $('pa-password').value = '';
          $('pa-count').textContent = ''; $('pa-page-count').textContent = ''; $('pa-editor-state').textContent = '';
          $('pa-editor-title').textContent = '새 포트폴리오'; $('pa-dirty-state').textContent = '저장 전';
          $('pa-search').value = ''; $('pa-category-filter').value = 'all'; $('pa-state-filter').value = 'all';
          $('pa-hide-work').hidden = true; $('pa-view-public').hidden = true; $('pa-view-public').removeAttribute('href'); $('pa-publish').textContent = '공개하기';
          renderCover(); renderImages(); lock(false);
          message('pa-save-message', ''); message('pa-upload-message', ''); message('pa-page-message', '');
          if ($('pa-preview-dialog').open) $('pa-preview-dialog').close(); $('pa-preview-content').replaceChildren();
          message('pa-auth-message', authError ? '로그인 상태를 확인하지 못했습니다. 다시 로그인해 주세요.' : user ? '허용된 관리자 계정으로 로그인해 주세요.' : '', authError || user ? 'error' : ''); return;
        }
        state.user = user; $('pa-password').value = ''; $('pa-auth').hidden = true; $('pa-shell').hidden = false; loadData();
      });
    } catch (error) { message('pa-auth-message', '관리자 연결을 완료하지 못했습니다. ' + error.message, 'error'); $('pa-boot-retry').hidden = false; }
  }
  $('pa-login-form').addEventListener('submit', async event => {
    event.preventDefault(); if (!state.store) return;
    $('pa-login').disabled = true; message('pa-auth-message', '로그인하고 있습니다.');
    try { await state.store.login($('pa-email').value.trim(), $('pa-password').value); message('pa-auth-message', ''); }
    catch (_) { message('pa-auth-message', '로그인하지 못했습니다. 관리자 계정과 비밀번호를 확인해 주세요.', 'error'); }
    finally { $('pa-login').disabled = false; }
  });
  $('pa-signout').addEventListener('click', async () => { if (!safeLeave()) return; try { await state.store.logout(); } catch (_) { message('pa-page-message', '로그아웃하지 못했습니다. 다시 시도해 주세요.', 'error'); } });
  $('pa-boot-retry').addEventListener('click', () => location.reload());
  $('pa-new').addEventListener('click', () => openEditor(null));
  $('pa-back').addEventListener('click', () => { if (!safeLeave()) return; state.editing = null; state.dirty = false; $('pa-editor').hidden = true; $('pa-library').hidden = false; $('pa-new').hidden = false; renderList(); $('pa-search').focus(); });
  $('pa-reload').addEventListener('click', loadData);
  ['pa-search', 'pa-category-filter', 'pa-state-filter'].forEach(id => $(id).addEventListener(id === 'pa-search' ? 'input' : 'change', () => { state.page = 1; renderList(); }));
  $('pa-prev').addEventListener('click', () => { state.page--; renderList(); }); $('pa-next').addEventListener('click', () => { state.page++; renderList(); });
  document.querySelectorAll('[data-pa-tab]').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('[data-pa-tab]').forEach(item => item.setAttribute('aria-pressed', String(item === tab)));
    $('pa-works-panel').hidden = tab.dataset.paTab !== 'works'; $('pa-categories-panel').hidden = tab.dataset.paTab !== 'categories'; $('pa-stats-panel').hidden = tab.dataset.paTab !== 'stats';
    if(tab.dataset.paTab==='stats'){history.replaceState(null,'','#stats');void openStats();}
    else if(location.hash==='#stats')history.replaceState(null,'',location.pathname+location.search);
  }));
  if(location.hash==='#stats')document.querySelector('[data-pa-tab="stats"]')?.click();
  form.addEventListener('input', event => { markDirty(); if (event.target.name === 'thumbnail') renderCover(); });
  form.addEventListener('change', () => markDirty());
  field('primaryCategory').addEventListener('change', syncCategoryChecks);
  form.addEventListener('submit', event => { event.preventDefault(); save('publish'); });
  $('pa-save-draft').addEventListener('click', () => save('draft'));
  $('pa-hide-work').addEventListener('click', () => save('hide'));
  $('pa-cover-upload').addEventListener('change', event => upload(event.target.files, true));
  $('pa-gallery-upload').addEventListener('change', event => upload(event.target.files, false));
  $('pa-add-urls').addEventListener('click', () => {
    const urls = $('pa-image-urls').value.split(/\r?\n/).map(clean).filter(Boolean);
    if (urls.some(url => !imageURL(url))) { message('pa-upload-message', '이미지는 https 주소 또는 /로 시작하는 사이트 경로로 입력해 주세요.', 'error'); return; }
    if (state.images.length + urls.length > 120) { message('pa-upload-message', '작업당 상세 이미지는 120개까지 등록할 수 있습니다.', 'error'); return; }
    urls.forEach(url => addImage(url)); $('pa-image-urls').value = ''; markDirty(); renderImages();
  });
  $('pa-preview').addEventListener('click', preview);
  $('pa-preview-close').addEventListener('click', () => $('pa-preview-dialog').close());
  $('pa-preview-dialog').addEventListener('click', event => { if (event.target === $('pa-preview-dialog')) $('pa-preview-dialog').close(); });
  window.addEventListener('beforeunload', event => { if (state.dirty || state.busy) { event.preventDefault(); event.returnValue = ''; } });
  document.querySelectorAll('.pa-sidebar a').forEach(link => link.addEventListener('click', event => { if (!link.target && !safeLeave()) event.preventDefault(); }));
  boot();
})();
