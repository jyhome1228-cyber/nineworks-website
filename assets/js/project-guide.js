/* Keep old project-section bookmarks connected to their independent guides. */
(() => {
  'use strict';
  if (!document.querySelector('[data-project-guide-index]')) return;
  const routes = Object.freeze({
    brand: '/branding-projects.html',
    branding: '/branding-projects.html',
    company: '/company-build-projects.html',
    service: '/service-creation-projects.html',
    editorial: '/editorial-projects.html',
    content: '/content-projects.html',
    exhibition: '/exhibition-projects.html',
    website: '/website-projects.html',
    system: '/system-projects.html',
    product: '/package-projects.html',
    package: '/package-projects.html',
    operation: '/ongoing-projects.html'
  });
  function routeBookmark() {
    let section;
    try { section = decodeURIComponent(location.hash.slice(1)).toLowerCase(); } catch (_) { return; }
    if (!Object.prototype.hasOwnProperty.call(routes, section)) return;
    const target = new URL(routes[section], location.origin);
    target.search = location.search;
    location.replace(target.href);
  }
  routeBookmark();
  window.addEventListener('hashchange', routeBookmark);
})();
