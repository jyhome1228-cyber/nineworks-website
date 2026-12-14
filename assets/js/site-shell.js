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
  const backdrop = document.createElement('div');
  backdrop.className = 'nw-nav-backdrop';
  backdrop.hidden = true;
  backdrop.setAttribute('aria-hidden', 'true');
  header.append(backdrop);
  let restoreMenuScroll = null;
  function lockMenuScroll() {
    const elements = [document.documentElement, document.body];
    const previous = elements.map(element => [element, element.style.getPropertyValue('overflow'), element.style.getPropertyPriority('overflow')]);
    elements.forEach(element => element.style.setProperty('overflow', 'hidden'));
    return () => previous.forEach(([element, value, priority]) => {
      if (value) element.style.setProperty('overflow', value, priority);
      else element.style.removeProperty('overflow');
    });
  }
  function closeNav(restoreFocus = false) {
    nav.classList.remove('open');
    header.classList.remove('has-open-menu');
    backdrop.hidden = true;
    restoreMenuScroll?.();
    restoreMenuScroll = null;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
    if (restoreFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    if (nav.classList.contains('open')) { closeNav(); return; }
    if (desktop.matches || document.querySelector('dialog[open]')) return;
    nav.classList.add('open');
    header.classList.add('has-open-menu');
    backdrop.hidden = false;
    restoreMenuScroll = lockMenuScroll();
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
  });
  backdrop.addEventListener('click', () => closeNav(true));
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
  window.addEventListener('pagehide', () => closeNav());
  window.addEventListener('pageshow', event => { if (event.persisted) closeNav(); });
  let current = location.pathname === '/index.html' ? '/' : location.pathname;
  if (current === '/portfolio-detail.html') {
    const origin = new URLSearchParams(location.search).get('from');
    current = origin === 'selected' || origin === 'home' ? '/selected-works.html'
      : origin === 'projects' ? '/projects.html' : origin === 'about' ? '/about.html' : origin === 'lab' ? '/lab.html' : '/portfolio.html';
  } else if (current.startsWith('/news-') || current.startsWith('/news/')) current = '/news.html';
  else if (['/performance.html', '/recruit.html'].includes(current)) current = '/about.html';
  else if (['/services.html', '/branding-projects.html', '/company-build-projects.html', '/service-creation-projects.html', '/website-projects.html', '/system-projects.html', '/package-projects.html', '/editorial-projects.html', '/content-projects.html', '/exhibition-projects.html', '/ongoing-projects.html'].includes(current)) current = '/projects.html';
  nav.querySelectorAll('a.nw-nav-top').forEach(anchor => {
    const active = new URL(anchor.href).pathname === current;
    anchor.classList.toggle('is-current', active);
    if (active) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  document.querySelectorAll('.pg-media img, .nw-company-case-media img').forEach(image => {
    const media = image.parentElement;
    let placeholder;
    function showFallback() {
      if (!placeholder) {
        placeholder = document.createElement('span');
        placeholder.className = 'nw-media-placeholder';
        placeholder.textContent = image.alt || '프로젝트 이미지';
        media.append(placeholder);
      }
      media.classList.add('nw-media-missing');
    }
    image.addEventListener('error', showFallback);
    image.addEventListener('load', () => {
      if (!image.naturalWidth) return;
      media.classList.remove('nw-media-missing');
      placeholder?.remove();
      placeholder = null;
    });
    if (image.complete && image.getAttribute('src') && !image.naturalWidth) showFallback();
  });
  header.classList.add('is-ready');
})();
