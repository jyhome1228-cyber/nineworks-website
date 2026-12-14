/* Recruitment presentation only. Application storage remains in application.js. */
(() => {
  'use strict';
  if (!document.body.classList.contains('nw-recruit-page')) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const panel = document.getElementById('applicationSection');
  const revealButton = document.getElementById('showApplication');
  const form = document.getElementById('applicationForm');
  const submit = document.getElementById('applySubmit');
  const status = document.getElementById('applyStatus');
  const applicationModule = document.getElementById('recruitApplicationModule');
  let applicationReady = false;
  let applicationFailed = false;

  const showApplication = (moveFocus = false) => {
    if (!panel) return;
    panel.hidden = false;
    revealButton?.setAttribute('aria-expanded', 'true');
    panel.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
    if (moveFocus) document.getElementById('appName')?.focus({ preventScroll: true });
  };
  revealButton?.addEventListener('click', () => showApplication(true));
  const followApplicationHash = () => {
    if (location.hash === '#apply' || location.hash === '#applicationSection') showApplication();
  };
  followApplicationHash();
  window.addEventListener('hashchange', followApplicationHash);

  // A blocked or slow external module must not turn the form into a native
  // navigation containing personal information. The email link stays usable.
  const connectionMessage = () => {
    if (status) status.textContent = '온라인 지원서를 불러오지 못했습니다. info@9works.kr로 지원서와 포트폴리오를 보내주세요.';
    form?.setAttribute('aria-busy', 'false');
    if (submit) submit.textContent = '온라인 지원 연결 대기';
  };
  const ready = () => {
    applicationReady = true;
    form?.setAttribute('aria-busy', 'false');
    if (submit) {
      submit.disabled = false;
      submit.textContent = '지원서 제출하기';
    }
    if (status) status.textContent = '';
  };
  form?.addEventListener('submit', event => {
    // The existing submit handler still receives the event once ready.
    // Native navigation is never an application submission path.
    event.preventDefault();
    if (applicationReady) return;
    event.stopImmediatePropagation();
    connectionMessage();
  }, true);
  applicationModule?.addEventListener('load', ready, { once: true });
  applicationModule?.addEventListener('error', () => {
    applicationFailed = true;
    connectionMessage();
  }, { once: true });
  if (applicationModule?.dataset.loaded === 'true') ready();
  window.setTimeout(() => {
    if (applicationReady || applicationFailed || !status) return;
    status.textContent = '온라인 지원서를 불러오는 데 시간이 걸리고 있습니다. info@9works.kr로도 지원할 수 있습니다.';
  }, 12000);

  // Real, dated recruitment figures retain their count and chart motion.
  // Values remain readable before enhancement and when motion is reduced.
  const countTargets = [...document.querySelectorAll('.recruit-stat-value[data-count]')];
  const donut = document.querySelector('.recruit-donut');
  const animateCount = element => {
    if (element.dataset.animated || reduced.matches) return;
    element.dataset.animated = '1';
    const original = element.textContent;
    const target = Number(element.dataset.count);
    if (!Number.isFinite(target)) return;
    const started = performance.now();
    const frame = now => {
      const progress = reduced.matches ? 1 : Math.min(1, (now - started) / 1350);
      element.textContent = progress === 1 ? original : Math.round(target * (1 - Math.pow(1 - progress, 3))).toLocaleString('ko-KR');
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  const animateDonut = () => {
    if (!donut || donut.dataset.animated || reduced.matches) return;
    donut.dataset.animated = '1';
    const started = performance.now();
    const frame = now => {
      const progress = reduced.matches ? 1 : Math.min(1, (now - started) / 1150);
      const fill = 28.9474 * (1 - Math.pow(1 - progress, 3));
      donut.style.setProperty('--donut-fill', fill.toFixed(3) + '%');
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  if (!reduced.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.target === donut) animateDonut();
        else animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.35 });
    countTargets.forEach(element => observer.observe(element));
    if (donut) observer.observe(donut);
  }
})();
