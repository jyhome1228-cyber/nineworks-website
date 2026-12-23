/* Published featured work, with three, two or one cards per carousel page. */
(() => {
  'use strict';
  const root = document.querySelector('[data-home-showcase]');
  if (!root) return;
  const originalSlides = [...root.querySelectorAll('[data-showcase-slide]')];
  let slides = [];
  const viewport = root.querySelector('[data-showcase-viewport]');
  const controls = root.querySelector('[data-showcase-controls]');
  const counter = root.querySelector('[data-showcase-counter]');
  const toggle = root.querySelector('[data-showcase-toggle]');
  const progress = root.querySelector('[data-showcase-progress]');
  const status = root.querySelector('[data-showcase-status]');
  if (!viewport || !controls || !counter || !toggle) return;
  const progressTrack = progress?.closest('.nw-showcase-progress-track');
  const originals = new Map(originalSlides.map(slide => [slide.dataset.project, {
    template: slide.cloneNode(true),
    title: slide.dataset.title,
    scope: slide.dataset.scope,
    thumbnail: slide.querySelector('img')?.getAttribute('src') || '',
    imageAlt: slide.querySelector('img')?.getAttribute('alt') || ''
  }]));
  viewport.hidden = true;
  controls.hidden = true;
  if (progressTrack) progressTrack.hidden = true;
  const duration = 5500;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const hoverQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)');
  const mobileQuery = window.matchMedia?.('(max-width: 560px)');
  const tabletQuery = window.matchMedia?.('(max-width: 900px)');
  const pageSize = () => (mobileQuery ? mobileQuery.matches : window.innerWidth <= 560) ? 1 : (tabletQuery ? tabletQuery.matches : window.innerWidth <= 900) ? 2 : 3;
  let perPage = pageSize();
  const pageCount = () => Math.ceil(slides.length / perPage);
  let current = 0;
  let userPaused = Boolean(reduced?.matches);
  let hovered = false;
  let focused = root.contains(document.activeElement);
  let visible = true;
  let running = false;
  let elapsed = 0;
  let started = 0;
  let timer = 0;
  let frame = 0;
  let pointer = null;
  let suppressClickUntil = 0;
  function canPlay() {
    return !viewport.hidden && pageCount() > 1 && !userPaused && !hovered && !focused && visible && !document.hidden;
  }
  function paintProgress() {
    if (!progress) return;
    const value = Math.min(1, (elapsed + (running ? performance.now() - started : 0)) / duration);
    progress.style.transform = 'scaleX(' + value.toFixed(4) + ')';
  }
  function tick() {
    paintProgress();
    if (running) frame = requestAnimationFrame(tick);
  }
  function stopClock() {
    if (running) elapsed = Math.min(duration, elapsed + performance.now() - started);
    running = false;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    timer = frame = 0;
    root.dataset.playing = 'false';
    paintProgress();
  }
  function syncClock() {
    if (!canPlay()) { stopClock(); return; }
    if (running) return;
    running = true;
    started = performance.now();
    root.dataset.playing = 'true';
    timer = setTimeout(() => {
      stopClock();
      show(current + 1, false);
    }, Math.max(1, duration - elapsed));
    frame = requestAnimationFrame(tick);
  }
  function syncToggle() {
    toggle.textContent = userPaused ? '재생' : '정지';
    toggle.setAttribute('aria-label', userPaused ? '대표작 자동 재생 시작' : '대표작 자동 재생 정지');
    toggle.setAttribute('aria-pressed', String(userPaused));
    root.dataset.autoplay = String(!userPaused);
  }
  function show(index, announce = true) {
    stopClock();
    const pages = pageCount();
    if (!pages) {
      current = 0;
      elapsed = 0;
      counter.textContent = '0 / 0';
      counter.setAttribute('aria-label', '표시할 대표작이 없습니다');
      root.dataset.current = '';
      root.dataset.page = '0';
      root.dataset.pageSize = String(perPage);
      controls.hidden = true;
      if (progressTrack) progressTrack.hidden = true;
      if (status) status.textContent = '';
      paintProgress();
      return;
    }
    const focusedCard = document.activeElement?.closest?.('[data-showcase-slide]');
    const focusedIndex = slides.indexOf(focusedCard);
    const focusedOffset = Math.max(0, focusedIndex - current * perPage);
    current = ((index % pages) + pages) % pages;
    const start = current * perPage;
    const end = Math.min(start + perPage, slides.length);
    const nextStart = ((current + 1) % pages) * perPage;
    const nextEnd = Math.min(nextStart + perPage, slides.length);
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex >= start && slideIndex < end;
      const next = slideIndex >= nextStart && slideIndex < nextEnd;
      slide.hidden = !active;
      slide.setAttribute('aria-hidden', String(!active));
      slide.setAttribute('aria-label', (slideIndex + 1) + ' / ' + slides.length + ', ' + slide.dataset.title);
      // Only the current and next groups are requested ahead of navigation.
      const picture = slide.querySelector('img');
      if (picture) {
        picture.setAttribute('fetchpriority', slideIndex === start ? 'high' : active ? 'auto' : 'low');
        picture.setAttribute('loading', active || next ? 'eager' : 'lazy');
      }
    });
    counter.textContent = (current + 1) + ' / ' + pages;
    counter.setAttribute('aria-label', '대표작 ' + (current + 1) + ' / ' + pages + ' 페이지');
    root.dataset.current = slides[start].dataset.project;
    root.dataset.page = String(current + 1);
    root.dataset.pageSize = String(perPage);
    controls.hidden = pages < 2;
    if (progressTrack) progressTrack.hidden = pages < 2;
    if (announce && focusedIndex >= 0 && slides[focusedIndex].hidden) {
      slides[Math.min(start + focusedOffset, end - 1)].querySelector('a')?.focus({ preventScroll: true });
    }
    elapsed = 0;
    paintProgress();
    if (announce && status) status.textContent = slides.slice(start, end).map(slide => slide.dataset.title).join(', ') + ', ' + (current + 1) + ' / ' + pages + ' 페이지';
    syncClock();
  }
  function reflow() {
    const nextSize = pageSize();
    if (nextSize === perPage) return;
    const focusedCard = document.activeElement?.closest?.('[data-showcase-slide]');
    const focusedIndex = slides.indexOf(focusedCard);
    const firstVisible = focusedIndex >= 0 ? focusedIndex : current * perPage;
    perPage = nextSize;
    show(Math.floor(firstVisible / perPage), false);
  }
  mobileQuery?.addEventListener?.('change', reflow);
  tabletQuery?.addEventListener?.('change', reflow);
  window.addEventListener('resize', reflow, { passive: true });
  function attachImageFallback(slide) {
    const picture = slide.querySelector('img');
    const fallback = slide.querySelector('[data-showcase-fallback]');
    if (!picture || !fallback) return;
    function imageError() {
      picture.hidden = true;
      fallback.hidden = false;
      slide.classList.add('has-image-error');
    }
    picture.addEventListener('error', imageError, { once: true });
    if (!picture.getAttribute('src') || (picture.complete && picture.currentSrc && !picture.naturalWidth)) imageError();
  }
  function createSlide(view) {
    const template = originals.get(view.id)?.template || originalSlides[0];
    const slide = template ? template.cloneNode(true) : document.createElement('article');
    if (!template) {
      slide.className = 'nw-showcase-slide';
      slide.dataset.showcaseSlide = '';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', '슬라이드');
      slide.innerHTML = '<a class="nw-showcase-image-link"><img decoding="async"><span class="nw-showcase-fallback" data-showcase-fallback hidden><strong></strong><span></span></span></a><div class="nw-showcase-caption"><h3><a></a></h3><p></p></div>';
    }
    slide.classList.remove('has-image-error');
    slide.dataset.project = view.id;
    slide.dataset.title = view.title;
    slide.dataset.scope = view.scope;
    const href = window.NW_FEATURED_SYNC.detailHref(view.id, 'home');
    slide.querySelectorAll('a').forEach(link => { link.href = href; });
    slide.querySelector('.nw-showcase-image-link').setAttribute('aria-label', view.title + ' 프로젝트 자세히 보기');
    slide.querySelector('.nw-showcase-caption h3 a').textContent = view.title;
    const caption = slide.querySelector('.nw-showcase-caption');
    const scope = caption.querySelector('p');
    scope.className = 'nw-showcase-scope';
    scope.textContent = view.scope;
    scope.hidden = !view.scope;
    const summary = document.createElement('p');
    summary.className = 'nw-showcase-summary';
    summary.textContent = view.lead;
    summary.hidden = !view.lead;
    caption.insertBefore(summary, scope);
    const fallback = slide.querySelector('[data-showcase-fallback]');
    fallback.hidden = true;
    fallback.querySelector('strong').textContent = view.title;
    fallback.querySelector('span').textContent = view.scope;
    const picture = slide.querySelector('img');
    picture.hidden = false;
    picture.alt = view.imageAlt;
    picture.dataset.coverFit = view.coverFit;
    picture.dataset.coverPosition = view.coverPosition;
    if (picture.getAttribute('src') !== view.thumbnail) {
      picture.removeAttribute('width');
      picture.removeAttribute('height');
    }
    if (view.thumbnail) picture.src = view.thumbnail;
    else picture.removeAttribute('src');
    attachImageFallback(slide);
    return slide;
  }
  function renderWorks(works, context) {
    stopClock();
    const active = document.activeElement;
    const focusedCard = active?.closest?.('[data-showcase-slide]');
    const wasCardFocused = !!focusedCard && viewport.contains(focusedCard);
    const wasCaptionFocused = !!active?.closest?.('.nw-showcase-caption');
    const previousStart = current * perPage;
    const previousId = wasCardFocused ? focusedCard.dataset.project : slides[previousStart]?.dataset.project;
    const base = new Map(context.base.map(work => [work.id, work]));
    slides = works.map(work => createSlide(window.NW_FEATURED_SYNC.describe(work, base.get(work.id), originals.get(work.id))));
    viewport.replaceChildren(...slides);
    const preserved = slides.findIndex(slide => slide.dataset.project === previousId);
    const anchorIndex = preserved >= 0 ? preserved : Math.min(previousStart, Math.max(0, slides.length - 1));
    focused = root.contains(document.activeElement);
    show(Math.floor(anchorIndex / perPage), false);
    if (wasCardFocused && slides.length) {
      slides[anchorIndex].querySelector(wasCaptionFocused ? '.nw-showcase-caption a' : '.nw-showcase-image-link')?.focus({ preventScroll: true });
    }
  }
  function suspendWorks() {
    stopClock();
    slides = [];
    viewport.replaceChildren();
    show(0, false);
  }
  root.querySelector('[data-showcase-prev]')?.addEventListener('click', () => show(current - 1));
  root.querySelector('[data-showcase-next]')?.addEventListener('click', () => show(current + 1));
  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    syncToggle();
    syncClock();
  });
  root.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch' || hoverQuery?.matches === false) return;
    hovered = true;
    syncClock();
  });
  root.addEventListener('pointerleave', () => { hovered = false; syncClock(); });
  root.addEventListener('focusin', () => { focused = true; syncClock(); });
  root.addEventListener('focusout', () => {
    queueMicrotask(() => { focused = root.contains(document.activeElement); syncClock(); });
  });
  root.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (viewport.hidden || !pageCount()) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    if (event.key === 'Home') { event.preventDefault(); show(0); }
    if (event.key === 'End') { event.preventDefault(); show(pageCount() - 1); }
  });
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  viewport.addEventListener('pointerup', event => {
    if (!pointer || event.pointerId !== pointer.id) return;
    const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
    pointer = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    event.preventDefault();
    suppressClickUntil = performance.now() + 450;
    show(current + (dx < 0 ? 1 : -1));
  });
  viewport.addEventListener('pointercancel', () => { pointer = null; });
  viewport.addEventListener('click', event => {
    if (performance.now() < suppressClickUntil) { event.preventDefault(); event.stopPropagation(); }
  }, true);
  document.addEventListener('visibilitychange', syncClock);
  reduced?.addEventListener?.('change', event => {
    if (event.matches) userPaused = true;
    syncToggle(); syncClock();
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting !== false;
      syncClock();
    }, { threshold: 0.1 });
    observer.observe(root);
  }
  window.addEventListener('pagehide', stopClock);
  window.addEventListener('pageshow', syncClock);
  root.dataset.enhanced = 'true';
  syncToggle();
  const sync = window.NW_FEATURED_SYNC;
  if (sync?.connect) {
    sync.connect({
      root, target: viewport, flag: 'homeFeatured',
      filter: work => window.nwIsConceptWork?.(work) !== true,
      order: ['hollys', 'wooje-stay', 'fineb', 'centellian-24', 'relim', 'recelleclore'],
      buttonClass: 'nw-showcase-control',
      emptyText: '메인에 소개할 포트폴리오를 준비하고 있습니다.',
      render: renderWorks, suspend: suspendWorks, onState: state => {
        root.classList.toggle('is-loading-empty', state.checking && !(state.available && state.works.length));
        syncClock();
      }
    });
  } else {
    suspendWorks();
    const notice = document.createElement('div');
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.textContent = '포트폴리오 연결을 불러오지 못했습니다. 페이지를 새로고침해 주세요.';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'nw-showcase-control';
    retry.textContent = '다시 불러오기';
    retry.addEventListener('click', () => window.location.reload());
    notice.append(message, retry);
    viewport.before(notice);
  }
})();
