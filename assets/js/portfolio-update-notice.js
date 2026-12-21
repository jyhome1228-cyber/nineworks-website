/* Public portfolio update notice. Active only during 1–30 December 2026 in Korea. */
(() => {
  'use strict';
  if (window.__nwPortfolioUpdateNoticeInitialized) return;
  window.__nwPortfolioUpdateNoticeInitialized = true;

  // Notice disabled site-wide at the owner's request. Keep implementation for future reuse.
  const NOTICE_ENABLED = false;
  if (!NOTICE_ENABLED) return;

  const START = Date.parse('2026-12-01T00:00:00+09:00');
  const END = Date.parse('2026-12-31T00:00:00+09:00');
  const SESSION_KEY = 'nw:portfolio-update:202612:seen';
  const DAY_KEY = 'nw:portfolio-update:202612:dismissed-day';
  const DAY_MS = 86400000;
  const kstDay = now => new Date(now + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const inPeriod = now => now >= START && now < END;
  function readStorage(kind, key) {
    try { return window[kind].getItem(key); } catch (_) { return null; }
  }
  function writeStorage(kind, key, value) {
    try { window[kind].setItem(key, value); } catch (_) { /* Closing must work when storage is unavailable. */ }
  }
  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }
  function lockScroll() {
    const body = document.body, html = document.documentElement;
    const x = window.scrollX, y = window.scrollY;
    const bodyProperties = ['position', 'top', 'left', 'right', 'width', 'overflow', 'padding-right'];
    const bodyStyles = bodyProperties.map(name => [name, body.style.getPropertyValue(name), body.style.getPropertyPriority(name)]);
    const htmlStyles = ['overflow', 'scroll-behavior'].map(name => [name, html.style.getPropertyValue(name), html.style.getPropertyPriority(name)]);
    const scrollbar = html.clientWidth ? Math.max(0, window.innerWidth - html.clientWidth) : 0;
    const padding = Number.parseFloat(getComputedStyle(body).paddingRight) || 0;
    html.style.setProperty('overflow', 'hidden');
    body.style.setProperty('position', 'fixed');
    body.style.setProperty('top', -y + 'px');
    body.style.setProperty('left', -x + 'px');
    body.style.setProperty('right', '0');
    body.style.setProperty('width', '100%');
    body.style.setProperty('overflow', 'hidden');
    if (scrollbar) body.style.setProperty('padding-right', padding + scrollbar + 'px');
    return () => {
      bodyStyles.forEach(([name, value, priority]) => value ? body.style.setProperty(name, value, priority) : body.style.removeProperty(name));
      const savedOverflow = htmlStyles.find(([name]) => name === 'overflow');
      savedOverflow[1] ? html.style.setProperty('overflow', savedOverflow[1], savedOverflow[2]) : html.style.removeProperty('overflow');
      html.style.setProperty('scroll-behavior', 'auto');
      window.scrollTo(x, y);
      const savedBehavior = htmlStyles.find(([name]) => name === 'scroll-behavior');
      savedBehavior[1] ? html.style.setProperty('scroll-behavior', savedBehavior[1], savedBehavior[2]) : html.style.removeProperty('scroll-behavior');
    };
  }
  function init() {
    const now = Date.now();
    if (!inPeriod(now)) return;
    let path = location.pathname.toLowerCase();
    try { path = decodeURIComponent(path); } catch (_) { /* Retain the literal path. */ }
    if (/^\/(?:admin[^/]*|renewal[^/]*|proposal[^/]*)(?:\/|$)/.test(path)) return;
    const header = document.querySelector('.nw-header[data-nw-shell]');
    if (!header || !document.body || document.getElementById('nw-portfolio-update-notice')) return;
    if (readStorage('sessionStorage', SESSION_KEY) === '1') return;
    if (readStorage('localStorage', DAY_KEY) === kstDay(now)) return;
    if (document.querySelector('dialog[open]')) return;

    const dialog = element('dialog', 'nw-pu-notice');
    // Older or incomplete dialog implementations must leave the site usable.
    if (typeof dialog.showModal !== 'function') return;
    dialog.id = 'nw-portfolio-update-notice';
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'nw-portfolio-update-title');
    dialog.setAttribute('aria-describedby', 'nw-portfolio-update-period nw-portfolio-update-copy');
    const content = element('div', 'nw-pu-notice__content');
    const title = element('h2', 'nw-pu-notice__title', '포트폴리오 업데이트 안내');
    title.id = 'nw-portfolio-update-title';
    const period = element('p', 'nw-pu-notice__period', '2026.12.01–12.30');
    period.id = 'nw-portfolio-update-period';
    const copy = element('p', 'nw-pu-notice__copy', '더 나은 작업 사례를 소개하기 위해 포트폴리오를 업데이트하고 있습니다. 업데이트 기간에도 사이트 이용과 프로젝트 문의는 가능합니다.');
    copy.id = 'nw-portfolio-update-copy';
    content.append(title, period, copy);
    const actions = element('div', 'nw-pu-notice__actions');
    const today = element('button', 'nw-pu-notice__day', '오늘 하루 보지 않기');
    today.type = 'button';
    today.dataset.noticeDismissToday = '';
    const close = element('button', 'nw-pu-notice__close', '닫기');
    close.type = 'button';
    close.dataset.noticeClose = '';
    actions.append(today, close);
    dialog.append(content, actions);

    // A deferred notice can arrive after a visitor has opened the mobile menu.
    // Release that menu's scroll lock before saving the dialog's prior styles.
    const openMenu = header.querySelector('.nw-menu[aria-expanded="true"]');
    if (openMenu) {
      openMenu.click();
      openMenu.focus({ preventScroll: true });
    }
    const previousFocus = document.activeElement;
    let restoreScroll = () => {};
    let closed = false;
    let expirationTimer = 0;
    function dismiss(hideToday = false, restoreFocus = true) {
      if (closed) return;
      closed = true;
      if (hideToday) writeStorage('localStorage', DAY_KEY, kstDay(Date.now()));
      clearTimeout(expirationTimer);
      document.removeEventListener('focusin', containFocus, true);
      document.removeEventListener('visibilitychange', checkPeriod);
      window.removeEventListener('pagehide', onPageHide);
      if (dialog.open) dialog.close();
      dialog.remove();
      restoreScroll();
      if (restoreFocus) {
        // This notice opens automatically, so there is usually no trigger to restore.
        // Do not force focus onto the home/logo link and draw a spurious frame.
        const hasPrior = previousFocus?.isConnected && previousFocus !== document.body && previousFocus !== document.documentElement;
        const target = hasPrior ? previousFocus : document.querySelector('main');
        if (!hasPrior && target && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target?.focus?.({ preventScroll: true });
      }
    }
    function containFocus(event) {
      if (!closed && dialog.open && !dialog.contains(event.target)) close.focus({ preventScroll: true });
    }
    function checkPeriod() {
      if (!inPeriod(Date.now())) dismiss();
    }
    function onPageHide() { dismiss(false, false); }
    function scheduleExpiration() {
      const remaining = END - Date.now();
      if (remaining <= 0) { dismiss(); return; }
      expirationTimer = setTimeout(() => {
        if (!closed) { checkPeriod(); if (!closed) scheduleExpiration(); }
      }, Math.min(remaining, DAY_MS));
    }
    close.addEventListener('click', () => dismiss());
    today.addEventListener('click', () => dismiss(true));
    dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
    dialog.addEventListener('close', () => dismiss());
    dialog.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.preventDefault(); event.stopPropagation(); dismiss(); return;
      }
      if (event.key !== 'Tab') return;
      if (event.shiftKey && document.activeElement === today) {
        event.preventDefault(); close.focus();
      } else if (!event.shiftKey && document.activeElement === close) {
        event.preventDefault(); today.focus();
      } else if (!dialog.contains(document.activeElement)) {
        event.preventDefault(); (event.shiftKey ? close : today).focus();
      }
    });
    document.body.append(dialog);
    try {
      restoreScroll = lockScroll();
      dialog.showModal();
      writeStorage('sessionStorage', SESSION_KEY, '1');
      document.addEventListener('focusin', containFocus, true);
      document.addEventListener('visibilitychange', checkPeriod);
      window.addEventListener('pagehide', onPageHide);
      close.focus({ preventScroll: true });
      scheduleExpiration();
    } catch (_) {
      dismiss(false, false);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
