/* NINEWORKS unified geometry: individual on-view assembly with static-image fallback. */
(() => {
  'use strict';
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (reduced?.matches || typeof IntersectionObserver !== 'function' ||
      typeof fetch !== 'function' || typeof DOMParser !== 'function') return;

  const images = [...document.querySelectorAll('img.nw-field-symbol, img.pg-detail-symbol')];
  if (!images.length) return;
  const sourceCache = new Map();
  const inflight = new Set();
  const completed = new WeakSet();
  let active = true;

  const readSvg = url => {
    if (!sourceCache.has(url)) {
      sourceCache.set(url, fetch(url)
        .then(response => {
          if (!response.ok) throw Error('SVG unavailable');
          return response.text();
        })
        .then(source => {
          const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
          if (doc.documentElement.localName !== 'svg' || doc.querySelector('parsererror')) {
            throw Error('Invalid SVG');
          }
          return doc.documentElement;
        }));
    }
    return sourceCache.get(url);
  };

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const image = entry.target;
      observer.unobserve(image);
      if (completed.has(image) || inflight.has(image)) continue;
      inflight.add(image);
      readSvg(image.src).then(source => {
        if (!active || !image.isConnected) return;
        const node = document.importNode(source, true);
        node.setAttribute('class', image.className);
        node.setAttribute('aria-hidden', 'true');
        node.setAttribute('focusable', 'false');
        node.removeAttribute('role');
        node.removeAttribute('width');
        node.removeAttribute('height');
        const container = image.closest('.nw-field-card, .pg-detail-copy');
        if (!container) return;
        // Preserve the native opacity of each facet during and after the assembly.
        node.querySelectorAll('g>path').forEach(path => {
          path.style.setProperty('--nw-symbol-opacity', path.getAttribute('opacity') || '1');
        });
        container.classList.add('nw-symbol-assembling');
        image.replaceWith(node);
        // Two animation frames allow the initial composition pose to paint.
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (!active || !container.isConnected) {
            container.classList.remove('nw-symbol-assembling');
            return;
          }
          container.classList.add('nw-symbol-visible');
        }));
        completed.add(image);
      }).catch(() => {
        // Keep the untouched static SVG image when loading or parsing fails.
      }).finally(() => inflight.delete(image));
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -18px 0px' });

  images.forEach(image => observer.observe(image));
  reduced?.addEventListener?.('change', event => {
    if (!event.matches) return;
    active = false;
    observer.disconnect();
    document.querySelectorAll('.nw-symbol-assembling').forEach(container => {
      container.classList.remove('nw-symbol-assembling', 'nw-symbol-visible');
    });
  });
})();
