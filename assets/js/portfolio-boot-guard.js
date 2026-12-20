/* Keep an interrupted main bundle from leaving the initial loading message forever. */
(() => {
  'use strict';
  const check = () => {
    const root = document.querySelector('[data-works-root]');
    if (!root || root.getAttribute('aria-busy') !== 'true') return;
    let status = root.querySelector('[data-work-status]');
    if (!status) { status = document.createElement('div'); status.className = 'nw-work-status'; status.dataset.workStatus = ''; root.append(status); }
    const message = document.createElement('p'); message.textContent = '작업 목록 연결이 지연되고 있습니다. 다시 불러오기를 눌러 주세요.';
    const fresh = () => { const url = new URL(location.href); url.searchParams.set('nw_load_retry', String(Date.now())); location.replace(url.href); };
    if (!window.NW_PORTFOLIO_HUB && !new URL(location.href).searchParams.has('nw_load_retry')) { fresh(); return; }
    const retry = document.createElement('button'); retry.type = 'button'; retry.className = 'nw-work-more'; retry.textContent = '다시 불러오기'; retry.addEventListener('click', fresh);
    status.replaceChildren(message, retry); status.hidden = false; status.setAttribute('role', 'status');
    root.setAttribute('aria-busy', 'false');
  };
  setTimeout(check, 22000);
})();
