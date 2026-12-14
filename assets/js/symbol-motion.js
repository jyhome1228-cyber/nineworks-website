/* Build each symbol in place, once, with a safe static-image fallback. */
(() => {
  'use strict';
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (reduced?.matches || typeof IntersectionObserver !== 'function' || typeof fetch !== 'function') return;
  const images = [...document.querySelectorAll('img.nw-field-symbol, img.pg-detail-symbol')];
  if (!images.length) return;
  const sourceCache = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('nw-symbol-visible');
      observer.unobserve(entry.target);
    }
  }, {threshold:.12, rootMargin:'0px 0px -24px 0px'});
  function getSvg(url) {
    if (!sourceCache.has(url)) sourceCache.set(url, fetch(url)
      .then(response => { if (!response.ok) throw Error('Symbol unavailable'); return response.text(); })
      .then(source => {
        const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
        const svg = doc.documentElement;
        if (svg.localName !== 'svg' || doc.querySelector('parsererror')) throw Error('Invalid SVG');
        return svg;
      }));
    return sourceCache.get(url);
  }
  let alive = true;
  reduced?.addEventListener?.('change', event => {
    if (!event.matches) return;
    alive = false;
    document.documentElement.classList.remove('nw-symbol-motion-ready');
    observer.disconnect();
  });
  Promise.all(images.map(async image => {
    try {
      const source = await getSvg(image.src);
      if (!alive || !image.isConnected) return;
      const graphic = document.importNode(source, true);
      graphic.setAttribute('class', image.className);
      graphic.setAttribute('aria-hidden','true');
      graphic.setAttribute('focusable','false');
      graphic.removeAttribute('role');
      graphic.removeAttribute('width');
      graphic.removeAttribute('height');
      image.replaceWith(graphic);
      return graphic.closest('.nw-field-card, .pg-detail-copy');
    } catch (_) { return null; } // Preserve original image when SVG fetch or parsing fails.
  })).then(nodes => {
    if (!alive) return;
    const targets = [...new Set(nodes.filter(Boolean))];
    if (!targets.length) return;
    for (const node of targets) observer.observe(node);
    document.documentElement.classList.add('nw-symbol-motion-ready');
  });
})();
