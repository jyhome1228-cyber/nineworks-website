/* NINEWORKS unified geometry: individual on-view assembly with static-image fallback. */
(() => {
  'use strict';
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  if (reduced?.matches || typeof IntersectionObserver !== 'function' ||
      typeof fetch !== 'function' || typeof DOMParser !== 'function') return;

  const images = [...document.querySelectorAll('img.nw-field-symbol, img.pg-detail-symbol')];
  if (!images.length) return;
  const sourceCache = new Map();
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

  const reveal = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting || !active) continue;
      reveal.unobserve(target);
      target.classList.add('nw-symbol-visible');
    }
  });

  // Prepare just ahead of the viewport. Late responses keep the static mark
  // rather than restarting an entrance after the visitor has begun reading.
  const prepare = new IntersectionObserver(entries => {
    for (const {target:image, isIntersecting, time} of entries) {
      if (!isIntersecting || !active) continue;
      prepare.unobserve(image);
      readSvg(image.src).then(source => {
        if (!active || !image.isConnected) return;
        if (performance.now() - time > 120 && image.getBoundingClientRect().top < innerHeight) return;
        const node = document.importNode(source, true);
        node.setAttribute('class', image.className);
        node.setAttribute('aria-hidden', 'true');
        node.setAttribute('focusable', 'false');
        node.removeAttribute('role');
        node.removeAttribute('width');
        node.removeAttribute('height');
        node.querySelectorAll('g>path').forEach(path => {
          path.style.setProperty('--nw-symbol-opacity', path.getAttribute('opacity') || '1');
        });
        image.replaceWith(node);
        reveal.observe(node);
      }).catch(() => {
        // The original SVG image is also the loading and failure fallback.
      });
    }
  }, {rootMargin:'180px 0px'});

  images.forEach(image => prepare.observe(image));
  reduced?.addEventListener?.('change', event => {
    if (!event.matches) return;
    active = false;
    prepare.disconnect();
    reveal.disconnect();
    document.querySelectorAll('.nw-symbol-visible').forEach(node => node.classList.remove('nw-symbol-visible'));
  });
})();
