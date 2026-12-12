(() => {
  'use strict';

  const hub = window.NW_PORTFOLIO_HUB;
  if (!hub) return;

  const $ = (selector) => document.querySelector(selector);
  const queryInput = $('#data-hub-query');
  const categoryInput = $('#data-hub-category');
  const projectRoot = $('[data-hub-project-results]');
  const archiveRoot = $('[data-hub-archive-results]');
  const detailRoot = $('[data-hub-detail-content]');
  const selectedRoot = $('[data-hub-selected-list]');
  const selectedIds = new Set();
  let activeProjectId = '';
  let currentResult = null;

  const escapeHTML = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const number = (value) => Number(value || 0).toLocaleString('ko-KR');
  const imageOf = (item) => item?.thumbnail || item?.image || item?.images?.[0] || '';
  const categoryLabel = (filters = []) => (filters || []).map((value) => ({
    branding: '브랜딩',
    package: '패키지',
    develop: '개발',
    website: '웹사이트',
    system: '시스템',
    content: '콘텐츠',
    instagram: '인스타그램',
    editorial: '편집',
    event: '이벤트',
    detailpage: '상세페이지',
    landing: '랜딩',
    ir: 'IR / PPT',
    localbranding: '로컬 브랜딩'
  }[value] || value)).join(' · ');

  const setStatus = () => {
    const status = $('[data-hub-status]');
    const dot = $('[data-hub-status-dot]');
    const partial = hub.state.status === 'partial';
    status.textContent = partial
      ? '일부 원본 파일 연결 확인 필요'
      : '기존 포트폴리오 데이터 연결 완료';
    dot.classList.toggle('is-ready', !partial);
    dot.classList.toggle('is-error', partial);
  };

  const renderStats = () => {
    const stats = hub.getStats();
    Object.entries(stats).forEach(([key, value]) => {
      const target = document.querySelector('[data-stat="' + key + '"]');
      if (target && typeof value === 'number') target.textContent = number(value);
    });
    $('[data-hub-integrity]').innerHTML = [
      ['프로젝트 ID', stats.mainProjects + '개 원본 인덱스', '메인 인덱스에서 읽어온 데이터입니다.'],
      ['통합 검색', stats.indexedProjects + '개 프로젝트', '기존 목록과 별도 상세 프로젝트를 하나의 검색 인덱스로 묶었습니다.'],
      ['이미지 연결', stats.imageArchiveProjects + '개 프로젝트 / ' + number(stats.imageReferences) + '개 참조', '실제 이미지 파일의 HTTP 응답까지 검사한 수치는 아닙니다.'],
      ['설명 데이터', stats.summaries + '개 프로젝트', '프로젝트 리드 문구와 개요 데이터입니다.'],
      ['상세 사례', stats.detailedCases + '개 데이터', '번들 및 별도 상세 데이터 파일을 포함합니다.'],
      ['썸네일 누락', stats.missingThumbnails.length + '개', stats.missingThumbnails.length ? stats.missingThumbnails.join(', ') : '누락 항목이 없습니다.']
    ].map((item) => '<article class="integrity-item ' + (item[0] === '썸네일 누락' && stats.missingThumbnails.length ? 'is-warning' : '') + '"><strong>' + escapeHTML(item[0]) + ' · ' + escapeHTML(item[1]) + '</strong><span>' + escapeHTML(item[2]) + '</span></article>').join('');

    $('[data-hub-sources]').innerHTML = [
      ...stats.loadedSources.map((path) => '<div class="source-row">' + escapeHTML(path) + '</div>'),
      ...stats.failedSources.map((path) => '<div class="source-row is-error">LOAD ERROR · ' + escapeHTML(path) + '</div>')
    ].join('') || '<div class="source-row">연결된 원본 파일이 없습니다.</div>';

    $('[data-hub-project-count]').textContent = number(currentResult?.projects?.length || 0) + '개';
    const archiveCount = ['visualArchive', 'detailPageArchive', 'localBrandingArchive', 'instagramArchive']
      .reduce((sum, key) => sum + (currentResult?.[key]?.length || 0), 0);
    $('[data-hub-archive-count]').textContent = number(archiveCount) + '개';
  };

  const renderSelected = () => {
    const selected = [...selectedIds].map((id) => hub.getProject(id)).filter(Boolean);
    $('[data-hub-selected-count]').textContent = number(selected.length) + ' selected';
    $('[data-hub-selected-label]').textContent = number(selected.length) + '개 선택';
    selectedRoot.innerHTML = selected.length
      ? selected.map((item) => '<span class="selected-chip">' + escapeHTML(item.title) + ' · ' + escapeHTML(item.id) + '</span>').join('')
      : '<span>아직 선택한 프로젝트가 없습니다.</span>';
    $('[data-hub-copy]').disabled = selected.length === 0;
  };

  const renderProjectResults = (projects) => {
    if (!projects.length) {
      projectRoot.innerHTML = '<div class="no-results">조건에 맞는 프로젝트가 없습니다.</div>';
      return;
    }
    projectRoot.innerHTML = projects.map((project) => {
      const image = imageOf(project);
      const active = project.id === activeProjectId ? ' is-active' : '';
      const checked = selectedIds.has(project.id) ? ' checked' : '';
      return '<article class="hub-project-card' + active + '" data-project-card="' + escapeHTML(project.id) + '">' +
        (image
          ? '<div class="hub-project-media"><img src="' + escapeHTML(image) + '" alt="' + escapeHTML(project.title) + '" loading="lazy" decoding="async"></div>'
          : '<div class="hub-project-media is-empty">TEXT-FIRST CASE</div>') +
        '<div class="hub-project-meta"><div class="hub-project-top"><div><h3 class="hub-project-name">' + escapeHTML(project.title) + '</h3><span class="hub-project-client">' + escapeHTML(project.client || '') + '</span></div></div>' +
        '<p class="hub-project-scope">' + escapeHTML(project.scope || project.subtitle || '') + '</p>' +
        '<div class="hub-project-actions"><button type="button" class="hub-project-open" data-open-project="' + escapeHTML(project.id) + '">데이터 상세 보기 ↗</button>' +
        '<label class="hub-project-select"><input type="checkbox" data-select-project="' + escapeHTML(project.id) + '"' + checked + '> 신규 사이트 선택</label></div></div></article>';
    }).join('');

    projectRoot.querySelectorAll('[data-open-project]').forEach((button) => {
      button.addEventListener('click', () => renderProjectDetail(button.dataset.openProject));
    });
    projectRoot.querySelectorAll('[data-select-project]').forEach((input) => {
      input.addEventListener('change', () => {
        if (input.checked) selectedIds.add(input.dataset.selectProject);
        else selectedIds.delete(input.dataset.selectProject);
        renderSelected();
      });
    });
    projectRoot.querySelectorAll('.hub-project-media img').forEach((image) => {
      image.addEventListener('error', () => {
        const media = image.closest('.hub-project-media');
        if (media) {
          media.classList.add('is-empty');
          media.textContent = 'IMAGE LOAD CHECK REQUIRED';
        }
      }, { once: true });
    });
  };

  const renderArchiveResults = (result) => {
    const groups = [
      ['프로젝트 아카이브', result.visualArchive],
      ['상세페이지 아카이브', result.detailPageArchive],
      ['로컬 브랜딩', result.localBrandingArchive],
      ['인스타그램 콘텐츠', result.instagramArchive]
    ];
    const records = groups.flatMap(([label, items]) => (items || []).map((item) => ({ ...item, __collection: label })));
    if (!records.length) {
      archiveRoot.innerHTML = '<div class="no-results">연결된 아카이브 결과가 없습니다.</div>';
      return;
    }
    archiveRoot.innerHTML = records.slice(0, 80).map((item) => {
      const image = imageOf(item);
      return '<article class="archive-card">' +
        (image ? '<img src="' + escapeHTML(image) + '" alt="" loading="lazy">' : '<div class="archive-card-image"></div>') +
        '<div><strong>' + escapeHTML(item.title || item.client || item.id || 'Archive Item') + '</strong>' +
        '<small>' + escapeHTML(item.client || item.subtitle || '') + '</small>' +
        '<span class="archive-type">' + escapeHTML(item.__collection) + (item.filters?.length ? ' · ' + escapeHTML(categoryLabel(item.filters)) : '') + '</span></div></article>';
    }).join('');
    archiveRoot.querySelectorAll('img').forEach((image) => image.addEventListener('error', () => { image.style.visibility = 'hidden'; }, { once: true }));
  };

  const renderProjectDetail = (id) => {
    const project = hub.getProject(id);
    if (!project) return;
    activeProjectId = project.id;
    const images = [];
    if (project.imageGroup?.thumbnail) images.push(project.imageGroup.thumbnail);
    (project.imageGroup?.sections || []).forEach((section) => images.push(...section.images));
    const caseData = project.caseData;
    (caseData?.sections || []).forEach((section) => images.push(...(section.images || [])));
    const uniqueImages = [...new Set(images.filter(Boolean))];
    const summary = project.summaryData || [];
    const description = summary[1] || caseData?.summary || caseData?.lead || project.subtitle || '';
    const source = project.sourcePath || '별도 프로젝트 데이터';
    const relatedCount = (project.relatedVisualArchive?.length || 0) + (project.relatedDetailPages?.length || 0);

    detailRoot.innerHTML =
      (imageOf(project) ? '<img class="detail-cover" src="' + escapeHTML(imageOf(project)) + '" alt="' + escapeHTML(project.title) + '">' : '') +
      '<h3 class="detail-title">' + escapeHTML(project.title) + '</h3>' +
      '<div class="detail-client">' + escapeHTML(project.client || '') + '</div>' +
      '<div class="detail-tags">' + (project.filters || []).map((filter) => '<span>' + escapeHTML(categoryLabel([filter])) + '</span>').join('') + '</div>' +
      '<p class="detail-description">' + escapeHTML(description) + '</p>' +
      '<div class="detail-facts">' +
        '<div class="detail-fact"><span>PROJECT ID</span><span>' + escapeHTML(project.id) + '</span></div>' +
        '<div class="detail-fact"><span>수행 범위</span><span>' + escapeHTML(project.scope || '확인 필요') + '</span></div>' +
        '<div class="detail-fact"><span>원본 경로</span><span>' + escapeHTML(source) + '</span></div>' +
        '<div class="detail-fact"><span>상세 데이터</span><span>' + escapeHTML(project.detailSource || '이미지·요약 아카이브') + '</span></div>' +
        '<div class="detail-fact"><span>연결 아카이브</span><span>' + number(relatedCount) + '개 검색 결과</span></div>' +
        '<div class="detail-fact"><span>이미지 참조</span><span>' + number(uniqueImages.length) + '개</span></div>' +
      '</div>' +
      (uniqueImages.length ? '<div class="detail-image-list">' + uniqueImages.slice(0, 12).map((src) => '<img src="' + escapeHTML(src) + '" alt="" loading="lazy">').join('') + '</div>' : '') +
      '<div class="detail-actions">' +
        (!caseData ? '<button type="button" data-load-case="' + escapeHTML(project.id) + '">상세 원본 데이터 불러오기</button>' : '<button type="button" class="primary" disabled>상세 원본 데이터 연결됨</button>') +
        (project.detailUrl ? '<button type="button" data-open-source="' + escapeHTML(project.detailUrl) + '">기존 상세 페이지 ↗</button>' : '') +
      '</div>' +
      (caseData ? '<div class="detail-fact"><span>상세 구성</span><span>' + number(caseData.sections?.length || 0) + '개 섹션 · ' + number((caseData.sections || []).reduce((sum, section) => sum + (section.images?.length || 0), 0)) + '개 이미지</span></div>' : '');

    detailRoot.querySelector('[data-load-case]')?.addEventListener('click', async (event) => {
      const button = event.currentTarget;
      button.disabled = true;
      button.textContent = '원본 데이터 불러오는 중…';
      try {
        const loaded = await hub.loadCase(project.id);
        if (loaded) renderProjectDetail(project.id);
        else {
          button.textContent = '별도 상세 페이지에서 관리';
          button.disabled = false;
        }
      } catch (_) {
        button.textContent = '원본 연결 확인 필요';
        button.disabled = false;
      }
    });
    detailRoot.querySelector('[data-open-source]')?.addEventListener('click', (event) => {
      const href = event.currentTarget.dataset.openSource;
      if (href) window.open(new URL(href, document.baseURI).href, '_blank', 'noopener');
    });
    detailRoot.querySelectorAll('.detail-image-list img,.detail-cover').forEach((image) => {
      image.addEventListener('error', () => { image.style.display = 'none'; }, { once: true });
    });
    renderProjectResults(currentResult?.projects || []);
  };

  const runSearch = () => {
    const query = queryInput.value.trim();
    const category = categoryInput.value;
    currentResult = hub.search(query, { category, limit: 100 });
    $('[data-hub-query-note]').textContent = query
      ? '검색어: ' + query + (category ? ' · 카테고리: ' + categoryLabel([category]) : '')
      : '전체 프로젝트와 아카이브를 표시합니다.';
    renderProjectResults(currentResult.projects);
    renderArchiveResults(currentResult);
    renderStats();
  };

  $('#data-hub-search-form').addEventListener('submit', (event) => {
    event.preventDefault();
    runSearch();
  });

  $('[data-hub-copy]').addEventListener('click', async () => {
    const ids = [...selectedIds];
    if (!ids.length) return;
    const value = JSON.stringify(ids, null, 2);
    try {
      await navigator.clipboard.writeText(value);
    } catch (_) {
      const area = document.createElement('textarea');
      area.value = value;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    $('[data-hub-copy]').textContent = '프로젝트 ID 복사 완료';
    window.setTimeout(() => { $('[data-hub-copy]').textContent = '선택한 프로젝트 ID 복사'; }, 1500);
  });

  hub.ready.then(() => {
    setStatus();
    renderStats();
    runSearch();
    renderSelected();
    const initial = currentResult?.projects?.find((project) => project.id === 'hollys');
    if (initial) renderProjectDetail(initial.id);
  }).catch(() => {
    $('[data-hub-status]').textContent = '데이터 연결 중 오류가 발생했습니다.';
    $('[data-hub-status-dot]').classList.add('is-error');
  });
})();