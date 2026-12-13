/* Homepage carousel: the portfolio remains usable before JavaScript loads. */
(() => {
  'use strict';
  const root = document.querySelector('[data-home-showcase]');
  if (!root) return;
  const slides = [...root.querySelectorAll('[data-showcase-slide]')];
  const viewport = root.querySelector('[data-showcase-viewport]');
  const controls = root.querySelector('[data-showcase-controls]');
  const title = root.querySelector('[data-showcase-title]');
  const scope = root.querySelector('[data-showcase-scope]');
  const counter = root.querySelector('[data-showcase-counter]');
  const toggle = root.querySelector('[data-showcase-toggle]');
  const progress = root.querySelector('[data-showcase-progress]');
  const status = root.querySelector('[data-showcase-status]');
  if (!slides.length || !viewport || !controls || !title || !scope || !counter || !toggle) return;
  const duration = 5500;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const hoverQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)');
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
    return slides.length > 1 && !userPaused && !hovered && !focused && visible && !document.hidden;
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
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.hidden = !active;
      slide.setAttribute('aria-hidden', String(!active));
      slide.setAttribute('aria-label', (slideIndex + 1) + ' / ' + slides.length + ', ' + slide.dataset.title);
    });
    const slide = slides[current];
    title.textContent = slide.dataset.title || '';
    title.href = slide.querySelector('a').href;
    scope.textContent = slide.dataset.scope || '';
    counter.textContent = (current + 1) + ' / ' + slides.length;
    root.dataset.current = slide.dataset.project;
    // Warm only the next frame; previously viewed images stay in the browser cache.
    const next = (current + 1) % slides.length;
    slides.forEach((item, itemIndex) => {
      const picture = item.querySelector('img');
      if (!picture) return;
      picture.setAttribute('loading', itemIndex === current || itemIndex === next ? 'eager' : 'lazy');
      picture.setAttribute('fetchpriority', itemIndex === current ? 'high' : 'low');
    });
    elapsed = 0;
    paintProgress();
    if (announce && status) status.textContent = slide.dataset.title + ', ' + (current + 1) + ' / ' + slides.length;
    syncClock();
  }
  slides.forEach(slide => {
    const picture = slide.querySelector('img');
    const fallback = slide.querySelector('[data-showcase-fallback]');
    if (!picture || !fallback) return;
    function imageError() {
      picture.hidden = true;
      fallback.hidden = false;
      slide.classList.add('has-image-error');
    }
    picture.addEventListener('error', imageError, { once: true });
    if (picture.complete && picture.currentSrc && !picture.naturalWidth) imageError();
  });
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
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    if (event.key === 'Home') { event.preventDefault(); show(0); }
    if (event.key === 'End') { event.preventDefault(); show(slides.length - 1); }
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
  controls.hidden = slides.length < 2;
  root.dataset.enhanced = 'true';
  syncToggle();
  show(0, false);
})();
