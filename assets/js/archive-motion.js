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
  // Only list renderers opt in. Never change the source used for zoom or case studies.
  const cardFiles = new Map([
    ["/assets/images/cfinder/characters-display.webp", "0ab05ba1fbf478"],
    ["/assets/images/fulim/store-interior.webp", "a0dfe02bd3d172"],
    ["/assets/images/pajama-jam/logo-sign.webp", "6a2b07025a46b8"],
    ["/assets/images/privion/radar.webp", "a69b64cf059fb3"],
    ["/assets/images/relim/pool-cafe.webp", "3094d4f91e776a"],
    ["/assets/images/selit/exterior-sign.webp", "fb10025ba6b1e1"],
    ["/assets/images/terracle/portfolio/terracle-09.webp", "18a8b42d6b2c40"],
    ["/assets/images/wooje-stay/lobby.webp", "26f6a5c199e63a"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/027611e1a1daa.png", "c089df32ffd14b"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/0399fe553e244.png", "7ca0aad0634380"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/05a0218f5ff5c.png", "e1ccd7833949e0"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/0780225b22449.png", "d0d0408ba1e5db"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/082e2499b6add.png", "3d305b303ff3c7"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/089fe195a5ec3.png", "908de7cdd2a9ce"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/094c616c0943d.png", "0b4bc7ff1002ca"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/096d20cb241e6.png", "5069d618dd655c"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/11c558bfbf6ab.png", "8c24d5651b81d2"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/16cda1fcae78f.png", "0b9af7e61cd929"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/18d980f1614fa.png", "0efd3fc792fe7a"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/19df01b3003bd.png", "3aacdb7e1d4c12"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/214073ab81ba1.png", "c4a9f8bc436f3f"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/21981b0a5c30b.png", "3210b887aca904"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/34776e47646ad.png", "0e3128e588480e"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/35f7fab73674d.png", "02d5d1121fadd4"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/37e027779cef5.png", "4f4802ab5178c6"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/3ad11424e6677.png", "9dceba0dd2f777"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/3b171e527f0e2.png", "a586bb6eaad079"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/43c7ac1015b2c.png", "fbbd92db69cb73"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/44f015c81f66d.png", "4ff0c405afdae3"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/470ed7d391269.png", "d61fa2743d8489"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/4c61d6753f0e9.png", "08710cf9d4b389"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/4c9ac593c4209.png", "9df9fc82d58ba1"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/502a37fac317b.png", "d33f339d32d7c0"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/507fde3d32eba.png", "338e770c8d367a"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/5141a6fc25a19.png", "3192b496143462"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/5190884f1f758.png", "d83758390e2f80"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/54b3db912601b.png", "317af6e630b729"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/56ab5194ff6b6.png", "0ae14baa5116fb"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/6228dc719b710.png", "4530e2b33acae2"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/661d408f51f05.png", "6d771b182a9c47"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/66c4c57050d01.png", "27018e9dd9e72c"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/7084375b7986a.png", "1e8362751204c0"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/71279b8388ecc.png", "f360e5b5f9d8af"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/7b326d236b1ba.png", "15b16296eba440"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/818cfd5f64563.png", "91328e2cab1681"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/87211d6c2a9fc.png", "7a562bd676da15"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/8f2a2a999d18d.png", "f9b95baf820331"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/95cbed01e9290.png", "abcaf7c351a134"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/a0b3f45f7103d.png", "4987de2f7f528c"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/a306acfdba2b2.png", "8003258ebe9125"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/b63ec05a7c0c0.png", "572eed3d284307"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/bae111df9d7d0.png", "2cb95d9c445956"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/bd7f0703ebd2e.png", "d832cf3d4fa590"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/c09462bd223dd.png", "93079ed486b438"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/c816e41a35c02.png", "1e5f7e6c02660f"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/c93a3446ce7e6.png", "c6713c89250cd1"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d3559db284483.png", "100fa2cf92c442"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d9d41269d7313.jpeg", "68d29d6342d8aa"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/db0f2c503cf0e.jpg", "f20945f90dc3dc"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/e2077cb6c2a5a.png", "acc3f56a93af06"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/ecd36ff1896a8.png", "4eb0fcf6859a65"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/ee20915f90ae8.png", "76f82ffa78d7ae"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/eef218ae49446.png", "0fd85672fb98a9"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/f01251e9c5f71.png", "0762f2a7486ca3"],
    ["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/f55332c1f7952.png", "7f290356d48d17"],
    ["https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/3f0fd784cf0df.png", "328cc18825b04e"],
    ["https://cdn.imweb.me/upload/S20260219b829e728b3f2e/7a86d482ee933.png", "e100275838f4cb"],
    ["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021931-0k8a2922-844a5da7.webp", "48d990d6b8b3f4"]
  ]);
  const originals = new WeakMap();
  document.addEventListener('error', event => {
    const img = event.target;
    const original = originals.get(img);
    if (!original) return;
    originals.delete(img);
    // Keep existing missing-image handlers for a failure of the original itself.
    event.stopImmediatePropagation();
    img.src = original;
  }, true);
  window.nwSetCardImage = (img, src) => {
    const file = cardFiles.get(src);
    if (!file) { img.src = src; return; }
    originals.set(img, src);
    img.addEventListener('load', () => originals.delete(img), {once:true});
    img.src = '/assets/images/cards-v1/' + file + '.webp';
  };
  // Avoid simultaneous animated masks on constrained phones. Keep the existing fade.
  const compact = matchMedia('(max-width: 760px)');
  const constrained = navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 4 ||
    navigator.connection?.saveData;
  // Skip only transient card entrances during a fast fling on a constrained phone.
  // Image fetching, hover previews and slow scroll entrances remain independent.
  let flingUntil = 0;
  if (constrained && main.querySelector('[data-home-branding],.nw-selected-grid,[data-magazine-grid],[data-works-root="index"]')) {
    let y = scrollY, last = performance.now();
    addEventListener('scroll', () => {
      const now = performance.now(), next = scrollY;
      if (compact.matches && Math.abs(next - y) > Math.max(28, Math.min(80, now - last) * 1.15)) {
        flingUntil = now + 135;
      }
      y = next;
      last = now;
    }, {passive:true});
  }
  const queues = new Map();
  function requestImage(img) {
    const src = img.dataset.nwSrc;
    if (!src) return;
    delete img.dataset.nwSrc;
    img.style.removeProperty('visibility');
    window.nwSetCardImage(img,src);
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
      if (performance.now() - started > 600 || performance.now() < flingUntil) return;
      enter(frame,figure || (constrained && compact.matches) ? 'figure' : 'frame',delay);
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
    if (performance.now() < flingUntil) return;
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
