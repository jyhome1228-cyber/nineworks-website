/* Public pages share one entry rhythm. Each node starts visible, even without JS.
   The about film, case-study narrative and interactive controls own their motion. */
(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;
  const restored = location.hash || performance.getEntriesByType('navigation')[0]?.type === 'back_forward' ||
    document.getElementById('nw-return-curtain');
  if (restored) document.documentElement.classList.add('nw-restored');
  if (main.hasAttribute('data-nw-about-film') || !window.IntersectionObserver || !window.MutationObserver) return;
  // Keep original files and reserved card geometry. Give covers a head start over previews.
  const queues = new Map();
  function requestImage(img) {
    const src = img.dataset.nwSrc;
    if (!src) return;
    delete img.dataset.nwSrc;
    img.style.removeProperty('visibility');
    img.src = src;
  }
  window.nwLoadNear = (img, src, preview = false) => {
    if (!src) return;
    if (preview) img.fetchPriority = 'low';
    img.removeAttribute('src');
    img.dataset.nwSrc = src;
    img.style.visibility = 'hidden';
    if (!queues.has(preview)) {
      queues.set(preview, new IntersectionObserver((entries, io) => {
        for (const {target,isIntersecting} of entries) {
          if (!isIntersecting || !target.isConnected) continue;
          io.unobserve(target);
          requestImage(target);
        }
      }, {rootMargin:preview ? '120px 0px' : '480px 0px'}));
    }
    queues.get(preview).observe(img);
  };
  window.addEventListener('beforeprint', () => main.querySelectorAll('img[data-nw-src]').forEach(img => {
    queues.forEach(io => io.unobserve(img));
    img.loading = 'eager';
    requestImage(img);
  }));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const step = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nw-step')) || 72;
  const active = new Set();
  const watched = new WeakSet();
  const observed = new Set();
  const played = new Set();
  const grids = '.nw-home-project,.nw-selected-card,.nw-work-card,.nw-magazine-card';
  const pictures = '.nw-home-project-image,.nw-selected-media,.nw-work-thumbnail,.nw-magazine-card-media';
  const captions = '.nw-home-project-meta,.nw-selected-copy,.nw-work-card-meta';
  const groups = [
    '.nw-home-practice-head','.nw-home-inquiry','.nw-field-card','.nw-ability-entry',
    '.nw-ability-card','.nw-ability-process > h2','.pg-index-note','.pg-section-heading',
    '.pg-fit-grid > article','.pg-case','.pg-qa-grid > article','.pg-contact','.nw-selected-next-inner',
    '.nw-development-archive .nw-selected-card-link','.nd-section-head','.nd-section-body',
    '.nw-inquiry-guide','.nw-form-intro','.dc-section > h2','.dc-grid > article','.dc-bottom > div',
    '.pf-section__title','.recruit-grid > h2','.growth-list > div',
    '.portfolio-scroll-section__head'
  ].join(',');
  const selector = [grids,groups,'.nw-work-figure'].join(',');
  const dynamic = main.matches('[data-magazine-detail-root],[data-local-branding-detail-root]') ||
    main.querySelector('[data-home-branding],.nw-selected-grid,.nw-work-grid,[data-magazine-grid]') ||
    document.body.matches('.nw-work-page,.nw-works-page');
  const clear = el => {
    if (!active.delete(el)) return;
    el.removeAttribute('data-nw-enter');
    el.style.removeProperty('--nw-lag');
  };
  const settle = e => {
    if (active.has(e.target) && /^nw-(type-rise|copy-rise|link-in|frame-in|ink-in)$/.test(e.animationName)) clear(e.target);
  };
  main.addEventListener('animationend',settle);
  main.addEventListener('animationcancel',settle);
  function cancel() { active.forEach(clear); }
  addEventListener('pagehide',cancel);
  document.addEventListener('visibilitychange',() => { if (document.hidden) cancel(); });
  reduce.addEventListener?.('change',cancel);
  main.addEventListener('focusin',e => {
    const block = e.target.closest(selector);
    if (block) active.forEach(el => { if (block.contains(el)) clear(el); });
  });
  function enter(el,kind,delay) {
    if (!el || el.hidden || el.contains(document.activeElement) || active.has(el)) return;
    active.add(el);
    el.style.setProperty('--nw-lag',Math.round(delay)+'ms');
    el.dataset.nwEnter = kind;
  }
  function showCopy(group,delay) {
    const title = group.matches('h2') ? group : group.querySelector('h2,h3,.nw-field-title,.nd-statement');
    if (!title) return;
    enter(title,'title',delay);
    if (group.matches('.nw-home-practice-head')) {
      enter(group.nextElementSibling,'copy',delay+step);
    } else {
      const copy = group.querySelectorAll('p:not(.nd-statement)');
      copy.forEach((el,i) => enter(el,'copy',delay+Math.min(2,i+1)*step));
    }
  }
  function showMedia(frame,delay) {
    if (!frame || frame.closest('.nw-work-hero')) return;
    const img = frame.querySelector('img');
    if (!img) return;
    const started = performance.now();
    const figure = frame.matches('.nw-work-figure');
    function ready() {
      frame.removeAttribute('data-nw-wait');
      img.removeEventListener('load',ready);
      img.removeEventListener('error',ready);
      if (!img.naturalWidth || !frame.isConnected || reduce.matches || document.hidden ||
          document.getElementById('nw-brand-entry') || frame.closest('a:focus-visible')) return;
      // A slow response must not restart a stagger after the visitor has moved on.
      if (performance.now() - started > 600) return;
      enter(frame,figure ? 'figure' : 'frame',delay);
    }
    if (img.complete && !img.dataset.nwSrc) ready();
    else {
      frame.setAttribute('data-nw-wait','');
      img.addEventListener('load',ready);
      img.addEventListener('error',ready);
    }
  }
  function showCard(card,delay) {
    // Rebuilding the grid while typing into search must not flash the same results.
    const key = card.id || card.querySelector('a')?.href;
    if (key && played.has(key)) return;
    if (key) played.add(key);
    showMedia(card.querySelector(pictures),delay);
    const copy = card.querySelector(captions) || card;
    const title = copy.querySelector('h2,h3');
    enter(title,'caption',delay+step*2);
    enter(copy.querySelector('p'),'caption',delay+step*3);
  }

  let restoring = Boolean(restored);
  if (restoring) {
    const resume = () => requestAnimationFrame(() => requestAnimationFrame(() => { restoring=false; }));
    if (document.readyState==='complete') resume();
    else addEventListener('pageshow',resume,{once:true});
  }
  function reveal(el,delay) {
    if (restoring || reduce.matches || !el.isConnected || document.hidden ||
        el.contains(document.activeElement) || document.getElementById('nw-return-curtain')) return;
    if (el.matches(grids)) showCard(el,delay);
    else if (el.matches('.nw-work-figure')) showMedia(el,delay);
    else showCopy(el,delay);
  }
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      observed.delete(target);
      reveal(target,Math.min(3,order++)*step);
    }
  }, {rootMargin:'0px 0px 20px'});
  function collect(node,list) {
    if (node.nodeType !== 1) return;
    if (node.matches(selector)) list.push(node);
    list.push(...node.querySelectorAll(selector));
  }
  // The first static viewport already has CSS entrances. Never hide painted text again.
  // Batch geometry reads before starting any animations on newly inserted cards.
  function register(list,initial) {
    const entering=[], deferred=[];
    for (const el of list) {
      if (watched.has(el) || !el.isConnected || el.closest('dialog,.nw-field-detail,[data-nw-about-film]')) continue;
      watched.add(el);
      // Let the observer handle long tails without measuring every card on each filter.
      if (!initial && list.length > 16 && deferred.length >= 6 && el.matches(grids)) {
        deferred.push(el);
        continue;
      }
      const box=el.getBoundingClientRect();
      if (!box.height || box.top>=innerHeight || box.bottom<=0) deferred.push(el);
      else if (!initial || opening) entering.push(el);
    }
    deferred.forEach(el => {
      if (initial && el.matches(groups)) el.classList.add('nw-scroll-entry');
      observed.add(el);
      observer.observe(el);
    });
    entering.forEach((el,i) => reveal(el,Math.min(i,3)*step));
  }
  function start() {
    register(main.querySelectorAll(selector),true);
    if (!dynamic) return;
    new MutationObserver(records => {
      const list=[];
      for (const record of records) record.addedNodes.forEach(node => collect(node,list));
      if (records.some(record => record.removedNodes.length)) {
        for (const record of records) for (const node of record.removedNodes) {
          if (!queues.size || node.nodeType !== 1 || node.isConnected) continue;
          const images = node.matches('img[data-nw-src]') ? [node] : node.querySelectorAll('img[data-nw-src]');
          images.forEach(img => queues.forEach(io => io.unobserve(img)));
        }
        observed.forEach(el => { if (!el.isConnected) { observer.unobserve(el); observed.delete(el); } });
        if (active.size) active.forEach(el => { if (!el.isConnected) clear(el); });
      }
      if (list.length) register(list,false);
    }).observe(main,{childList:true,subtree:true});
  }

  // On the first home visit, follow the opening curtain or its skip action, whichever occurs first.
  const opening = document.getElementById('nw-opening');
  if (!opening) { start(); return; }
  let started = false;
  function begin() {
    if (started) return;
    started = true;
    removed.disconnect();
    opening.removeEventListener('animationstart',leaving);
    start();
  }
  function leaving(e) {
    if (e.animationName === 'nwo-out') setTimeout(begin,145);
  }
  const removed = new MutationObserver(() => { if (!opening.isConnected) begin(); });
  removed.observe(document.body,{childList:true});
  opening.addEventListener('animationstart',leaving);
})();
