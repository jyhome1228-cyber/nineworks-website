/* Shared navigation for the public, independent pages. */
(() => {
  'use strict';
  const header = document.querySelector('.nw-header[data-nw-shell]');
  if (!header) return;
  const toggle = header.querySelector('.nw-menu');
  const nav = header.querySelector('.nw-nav');
  if (!toggle || !nav) return;
  const homeSections = {
    '#about': '/about.html', '#business': '/projects.html', '#services': '/projects.html',
    '#projects': '/selected-works.html', '#research': '/lab.html', '#contact': '/contact.html'
  };
  function followOldHomeSection() {
    if (!['/', '/index.html'].includes(location.pathname)) return;
    const destination = homeSections[location.hash];
    if (destination) location.replace(destination + location.search);
  }
  followOldHomeSection();
  window.addEventListener('hashchange', followOldHomeSection);
  const desktop = matchMedia('(min-width: 901px)');
  function closeNav(restoreFocus = false) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
    if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    if (nav.classList.contains('open')) { closeNav(); return; }
    nav.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
  });
  nav.querySelectorAll('a').forEach(anchor => anchor.addEventListener('click', () => closeNav()));
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target)) closeNav();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      event.preventDefault(); closeNav(true);
    }
  });
  header.addEventListener('focusout', event => {
    if (!header.contains(event.relatedTarget)) closeNav();
  });
  desktop.addEventListener?.('change', () => closeNav());
  let current = location.pathname === '/index.html' ? '/' : location.pathname;
  if (current === '/portfolio-detail.html') {
    const origin = new URLSearchParams(location.search).get('from');
    current = origin === 'selected' || origin === 'home' ? '/selected-works.html'
      : origin === 'projects' ? '/projects.html' : origin === 'about' ? '/about.html' : origin === 'lab' ? '/lab.html' : '/portfolio.html';
  } else if (current.startsWith('/news-') || current.startsWith('/news/')) current = '/news.html';
  else if (['/performance.html', '/recruit.html'].includes(current)) current = '/about.html';
  else if (['/services.html', '/branding-projects.html', '/website-projects.html', '/system-projects.html', '/package-projects.html', '/ongoing-projects.html'].includes(current)) current = '/projects.html';
  nav.querySelectorAll('a.nw-nav-top').forEach(anchor => {
    const active = new URL(anchor.href).pathname === current;
    anchor.classList.toggle('is-current', active);
    if (active) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  header.classList.add('is-ready');
})();
