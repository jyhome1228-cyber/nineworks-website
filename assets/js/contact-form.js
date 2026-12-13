/* Public inquiry form. Keeps the existing inquiries collection and admin schema. */
(() => {
  'use strict';
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const button = form.querySelector('#contactSubmit');
  const status = form.querySelector('#contactStatus');
  const choices = Array.from(form.querySelectorAll('[name="projectType"]'));
  const start = form.querySelector('[name="startDate"]');
  const end = form.querySelector('[name="endDate"]');
  let pending = false;
  let submitted = false;
  let firebasePromise = null;

  const labels = {
    company: '회사·브랜드명', name: '담당자명', email: '이메일', phone: '연락처',
    projectName: '프로젝트명', projectType: '필요한 작업', requirements: '요청 내용',
    situation: '프로젝트 배경 및 현재 상황', reference: '참고 링크', budget: '예상 예산',
    status: '현재 진행 상태', startDate: '작업 시작 희망일', endDate: '목표 완료일'
  };

  function feedback(message, state = '') {
    status.textContent = message;
    status.dataset.state = state;
    status.setAttribute('aria-live', state === 'error' ? 'assertive' : 'polite');
  }

  function syncChoiceValidity() {
    const chosen = choices.some(input => input.checked);
    choices[0]?.setCustomValidity(chosen ? '' : '필요한 작업을 한 개 이상 선택해 주세요.');
  }

  function syncDateValidity() {
    end.setCustomValidity(start.value && end.value && end.value < start.value
      ? '목표 완료일을 작업 시작 희망일 이후로 선택해 주세요.' : '');
  }

  function getFirebase() {
    if (!firebasePromise) {
      firebasePromise = Promise.all([
        import('/assets/js/firebase-client.js'),
        import('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')
      ]).then(([client, sdk]) => {
        if (!client.firebaseConfigReady || client.firebaseInitError || !client.db) {
          throw new Error('inquiry-service-unavailable');
        }
        return { db: client.db, ...sdk };
      }).catch(error => {
        firebasePromise = null;
        throw error;
      });
    }
    return firebasePromise;
  }

  function makePayload(fd, serverTimestamp) {
    const read = (key, max) => String(fd.get(key) || '').trim().slice(0, max);
    const selected = fd.getAll('projectType').map(value => String(value).trim()).filter(Boolean);
    const grouped = new Map();
    for (const [key, raw] of fd.entries()) {
      if (key === 'privacy') continue;
      const value = String(raw || '').trim();
      if (!value) continue;
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key).push(value);
    }
    const details = [...grouped].map(([key, values]) => `${labels[key] || key}: ${values.join(', ')}`).join('\n').slice(0, 15000);
    return {
      status: 'new',
      source: `${location.pathname}${location.search}`.slice(0, 500),
      service: 'CONTACT',
      company: read('company', 200),
      contactName: read('name', 120),
      email: read('email', 240),
      phone: read('phone', 80),
      projectName: read('projectName', 200),
      projectType: selected.join(', ').slice(0, 500),
      message: read('requirements', 3000),
      details,
      pageTitle: document.title.slice(0, 240),
      createdAt: serverTimestamp()
    };
  }

  // Install the submit handler before enabling the button, including when an SDK fails.
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || submitted) return;
    for (const input of form.querySelectorAll('input[required]:not([type="checkbox"]), textarea[required]')) {
      input.setCustomValidity(input.value.trim() ? '' : '필수 항목을 작성해 주세요.');
    }
    syncChoiceValidity();
    syncDateValidity();
    if (!form.reportValidity()) {
      feedback('필수 항목과 입력 형식을 확인해 주세요.', 'error');
      return;
    }
    if (navigator.onLine === false) {
      feedback('인터넷 연결을 확인한 후 다시 접수해 주세요. 입력 내용은 그대로 유지됩니다.', 'error');
      return;
    }
    const fd = new FormData(form);
    pending = true;
    form.setAttribute('aria-busy', 'true');
    button.disabled = true;
    button.textContent = '접수 중…';
    feedback('문의 내용을 접수하고 있습니다. 잠시 기다려 주세요.', 'loading');
    const slowNotice = window.setTimeout(() => {
      if (pending) feedback('연결이 지연되고 있습니다. 페이지를 닫지 말고 잠시 기다려 주세요.', 'loading');
    }, 12000);
    try {
      const { db, collection, addDoc, serverTimestamp } = await getFirebase();
      await addDoc(collection(db, 'inquiries'), makePayload(fd, serverTimestamp));
      submitted = true;
      form.reset();
      button.textContent = '접수 완료';
      feedback('문의가 접수되었습니다. 확인 후 영업일 기준 2–3일 이내 연락드리겠습니다.', 'success');
    } catch (error) {
      console.error('[NINEWORKS] inquiry submission failed', error?.code || error?.message || 'unknown');
      button.textContent = '다시 접수하기';
      feedback('접수하지 못했습니다. 입력 내용은 유지되어 있으니 다시 접수하거나 info@9works.kr로 문의해 주세요.', 'error');
    } finally {
      window.clearTimeout(slowNotice);
      pending = false;
      form.removeAttribute('aria-busy');
      button.disabled = submitted;
    }
  });

  form.addEventListener('input', event => {
    if (typeof event.target.setCustomValidity === 'function') event.target.setCustomValidity('');
    if (event.target.name === 'projectType') syncChoiceValidity();
    if (event.target === start || event.target === end) syncDateValidity();
    if (submitted) {
      submitted = false;
      button.disabled = false;
      button.textContent = '문의 접수하기';
      feedback('');
    }
  });
  form.addEventListener('change', event => {
    if (event.target.name === 'projectType') syncChoiceValidity();
    if (event.target === start || event.target === end) syncDateValidity();
  });
  form.noValidate = true;
  button.disabled = false;
})();
