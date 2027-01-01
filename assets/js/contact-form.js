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
  const editor = form.querySelector('[data-contact-editor]');
  const success = form.querySelector('[data-contact-success]');
  const errorSummary = form.querySelector('[data-contact-errors]');
  const errorList = form.querySelector('[data-contact-error-list]');
  const requirements = form.querySelector('[name="requirements"]');
  const counter = form.querySelector('[data-contact-character-count]');
  const validationTargets = Array.from(form.querySelectorAll('input[name], select[name], textarea[name]'))
    .filter(input => input.name !== 'projectType' || input === choices[0]);
  const draftFields = Array.from(form.querySelectorAll('input[name], select[name], textarea[name]'))
    .filter(input => input.name !== 'privacy');
  const options = form.querySelector('#contactOptions');
  const toggle = form.querySelector('.nw-options-toggle');
  const compact = matchMedia('(max-width: 900px)');
  function expandOptions(open) {
    if (!options || !toggle) return;
    toggle.hidden = !compact.matches;
    options.hidden = compact.matches && !open;
    toggle.setAttribute('aria-expanded', String(!options.hidden));
  }
  function syncOptions() {
    expandOptions([...options.querySelectorAll('input, textarea, select')].some(field =>
      field.matches('select') ? field.selectedIndex > 0 : !!field.value));
  }
  if (options && toggle) {
    toggle.addEventListener('click', () => expandOptions(options.hidden));
    // Keep visible fields accessible when rotating a phone or resizing the window.
    const revealOptions = () => expandOptions(true);
    if (compact.addEventListener) compact.addEventListener('change', revealOptions);
    else compact.addListener(revealOptions);
  }
  const fieldErrors = new Map();
  const originalDescriptions = new WeakMap();
  let pending = false;
  let submitted = false;
  let assistantSource = false;
  let firebasePromise = null;
  let validationAttempted = false;
  let draftBaseline = '';
  let dirty = false;
  let lockedControls = [];

  const labels = {
    company: '회사·브랜드명', name: '담당자명', email: '이메일', phone: '연락처',
    projectName: '프로젝트명', projectType: '필요한 작업', requirements: '요청 내용',
    situation: '프로젝트 배경 및 현재 상황', reference: '참고 링크', budget: '예상 예산',
    status: '현재 진행 상태', startDate: '작업 시작 희망일', endDate: '목표 완료일'
  };

  function applyProjectContext() {
    const presets = {
      branding: { title: '브랜딩', values: ['브랜딩'] },
      'designer-consulting': { title: '디자이너 컨설팅', values: ['디자이너 컨설팅'] },
      company: { title: '컴퍼니 빌드', values: ['컴퍼니 빌드'] },
      service: { title: '서비스 크리에이팅', values: ['서비스 크리에이팅'] },
      website: { title: '웹사이트·커머스', values: ['웹사이트 구축'] },
      system: { title: '프로그램·시스템', values: ['프로그램 및 시스템'] },
      package: { title: '패키지 디자인', values: ['패키지 디자인'] },
      editorial: { title: '편집·IR 디자인', values: ['편집·IR 디자인'] },
      content: { title: '콘텐츠 디자인', values: ['콘텐츠 디자인'] },
      exhibition: { title: '엑시비션 디자인', values: ['엑시비션 디자인'] },
      operation: { title: '브랜드·디지털 지속 운영', values: ['운영 및 유지관리'] },
      print: { title: '인쇄·출력 및 제작', values: ['인쇄·출력 및 제작'] },
      sv: { title: 'SV 최적화', values: ['SV 최적화'] },
      detailpage: { title: '상세페이지 디자인', values: ['상세페이지 디자인'] },
      visual: { title: '제품·브랜드 비주얼', values: ['제품 이미징'] }
    };
    const params = new URLSearchParams(location.search);
    const selectedCodes = [...new Set(params.getAll('projectType'))];
    const selectedPresets = selectedCodes.filter(code => Object.prototype.hasOwnProperty.call(presets, code)).map(code => presets[code]);
    const preset = selectedPresets.length ? { title: selectedPresets.map(item => item.title).join(' · '), values: [...new Set(selectedPresets.flatMap(item => item.values))] } : null;
    const work = params.get('work') || '';
    const validWork = /^[a-z0-9][a-z0-9_-]{0,159}$/i.test(work);
    const fromRecommendation = validWork && Boolean(preset) && params.get('recommend') === 'match9' && ['likes','field','related'].includes(params.get('basis'));
    const box = form.querySelector('[data-contact-context]');
    if (!box || (!preset && !validWork)) return;
    const chosen = [];
    if (preset && !choices.some(input => input.checked)) {
      choices.forEach(input => {
        if (preset.values.includes(input.value)) { input.checked = true; chosen.push(input); }
      });
    }
    const reference = form.querySelector('[name="reference"]');
    const viewerRoutes = {package:['package','package'],detailpage:['detailpage','preview'],localbranding:['localbranding','local'],instagram:['instagram','preview']};
    const mode=params.get('view');const viewer=Object.hasOwn(viewerRoutes,mode)?viewerRoutes[mode]:null;
    const workUrl = validWork ? (viewer ? 'https://9works.kr/portfolio.html?' + new URLSearchParams({filter:viewer[0],[viewer[1]]:work}) : 'https://9works.kr/portfolio-detail.html?work=' + encodeURIComponent(work)) : '';
    const referenceApplied = Boolean(workUrl && reference && !reference.value.trim());
    if (referenceApplied) reference.value = workUrl;
    if (!chosen.length && !referenceApplied) return;
    const adjustedChoices = new Set();
    chosen.forEach(input => input.addEventListener('change', () => adjustedChoices.add(input), { once: true }));
    box.querySelector('[data-contact-context-message]').textContent = (fromRecommendation ? '추천 사례에서 선택한 문의입니다. ' : '') + (chosen.length ? preset.title + ' 분야를 미리 선택했습니다. ' : '') + (referenceApplied ? '살펴보신 포트폴리오를 참고 링크에 넣었습니다. ' : '') + '필요한 내용에 맞게 바꾸실 수 있습니다.';
    box.hidden = false;
    form.addEventListener('reset', () => {
      box.hidden = true;
      if(fromRecommendation){const address = new URL(location.href);for(const key of ['projectType','work','view','recommend','basis'])address.searchParams.delete(key);history.replaceState(null,'',address.href);}
    });
    box.querySelector('[data-contact-context-clear]').addEventListener('click', () => {
      chosen.forEach(input => { if (!adjustedChoices.has(input)) input.checked = false; });
      if (referenceApplied && reference.value === workUrl) reference.value = '';
      box.hidden = true;
      const address = new URL(location.href);
      address.searchParams.delete('projectType'); address.searchParams.delete('work'); address.searchParams.delete('view'); address.searchParams.delete('recommend'); address.searchParams.delete('basis');
      history.replaceState(null, '', address.href);
      syncChoiceValidity();
      updateDraftProtection();
      if (validationAttempted) validateForm();
      form.querySelector('#contactFormHint')?.focus({ preventScroll: true });
    });
    syncChoiceValidity();
  }

  // Carry an explicitly shared consultation brief within this tab. No identity or
  // taste fields are transferred and the brief is consumed immediately.
  function applyAssistantBrief() {
    if (new URLSearchParams(location.search).get('assistant') !== '1') return;
    let data;
    try {
      const raw = sessionStorage.getItem('nw-assistant-brief-v1');
      sessionStorage.removeItem('nw-assistant-brief-v1');
      data = raw ? JSON.parse(raw) : null;
    } catch { return; }
    if (!data || !Number.isFinite(data.createdAt) || Date.now()-data.createdAt > 30*60*1000 || data.createdAt > Date.now()+10000 || !Array.isArray(data.types)) return;
    assistantSource = true;
    form.dataset.journeyAssistant='1';
    const applied = [];
    const chosen = choices.filter(input => !input.checked && data.types.includes(input.value));
    if (!choices.some(input=>input.checked)) {
      (chosen.length ? chosen : choices.filter(input=>input.value==='협의 필요')).forEach(input=>{
        input.checked=true;
        applied.push([input,true]);
      });
    }
    const set = (name,value) => {
      const field=form.elements.namedItem(name);
      if (!field || typeof value!=='string' || !value.trim() || (field.value && field.value!=='협의 필요')) return;
      const previous=field.value;
      field.value=value;
      if (field.value===value && previous!==value) applied.push([field,value,previous]);
    };
    set('requirements',typeof data.message==='string'?data.message.slice(0,3000):'');
    set('budget',typeof data.budget==='string'?data.budget:'');
    set('endDate',/^\d{4}-\d{2}-\d{2}$/.test(data.deadline||'')?data.deadline:'');
    const box=form.querySelector('[data-contact-context]');
    if (box) {
      box.hidden=false;
      box.querySelector('[data-contact-context-message]').textContent='챗봇에서 선택한 업무와 상담 내용을 가져왔습니다. 확인·수정 후 개인정보 수집에 동의하고 접수해 주세요.';
      box.querySelector('[data-contact-context-clear]').addEventListener('click',()=>{
        for(const [field,value,previous] of applied){
          if(field.type==='checkbox'&&field.checked===value)field.checked=false;
          else if(field.type!=='checkbox'&&field.value===value)field.value=previous||'';
        }
        box.hidden = true;
        syncChoiceValidity();
        syncDateValidity();
        updateCounter();
        updateDraftProtection();
        if (validationAttempted) validateForm();
        form.querySelector('#contactFormHint')?.focus({ preventScroll: true });
      },{once:true});
      form.addEventListener('reset',()=>{box.hidden=true;});
    }
  }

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
    if (start.value) end.min = start.value;
    else end.removeAttribute('min');
    end.setCustomValidity(start.value && end.value && end.value < start.value
      ? '목표 완료일을 작업 시작 희망일 이후로 선택해 주세요.' : '');
  }

  function focusElement(element) {
    element?.focus({ preventScroll: true });
    const block = element === errorSummary || element === success ? 'start' : 'center';
    element?.scrollIntoView?.({ block, behavior: 'instant' });
  }

  function draftSignature() {
    return JSON.stringify(draftFields.map(input => input.type === 'checkbox'
      ? (input.checked ? input.value : '') : input.value));
  }

  function preventDraftLoss(event) {
    if (!dirty || submitted) return;
    event.preventDefault();
    event.returnValue = '';
  }

  function setDirty(value) {
    if (dirty === value) return;
    dirty = value;
    if (dirty) window.addEventListener('beforeunload', preventDraftLoss);
    else window.removeEventListener('beforeunload', preventDraftLoss);
  }

  function updateDraftProtection() {
    const hasContent = draftFields.some(input => {
      if (input.type === 'checkbox') return input.checked;
      if (input.tagName === 'SELECT') return input.selectedIndex > 0;
      return Boolean(input.value.trim());
    });
    setDirty(!submitted && hasContent && draftSignature() !== draftBaseline);
  }

  function updateCounter() {
    if (counter) counter.textContent = requirements.value.length.toLocaleString('ko-KR')
      + ' / ' + requirements.maxLength.toLocaleString('ko-KR');
  }

  function validationMessage(input) {
    if (input.name === 'projectType') return choices.some(choice => choice.checked)
      ? '' : '필요한 작업을 한 개 이상 선택해 주세요.';
    if (input.name === 'privacy') return input.checked ? '' : '개인정보 수집·이용 동의 여부를 확인해 주세요.';
    if (input.required && !input.value.trim()) {
      if (input.name === 'email') return '회신받으실 이메일 주소를 입력해 주세요.';
      if (input.name === 'company') return '회사·브랜드명 또는 개인 이름을 입력해 주세요.';
      if (input.name === 'name') return '담당자 이름을 입력해 주세요.';
      return (labels[input.name] || '필수 항목') + '을 입력해 주세요.';
    }
    if (input.type === 'email' && input.validity.typeMismatch) return '회신받으실 이메일 주소를 정확하게 입력해 주세요.';
    if (input === end && start.value && end.value && end.value < start.value) return '목표 완료일은 작업 시작 희망일 이후로 선택해 주세요.';
    if (input.maxLength > 0 && input.value.length > input.maxLength) return (labels[input.name] || '입력 내용') + '은 ' + input.maxLength.toLocaleString('ko-KR') + '자 이내로 작성해 주세요.';
    if (!input.validity.valid) return (labels[input.name] || '입력 내용') + '의 형식을 확인해 주세요.';
    return '';
  }

  function showFieldError(input, message) {
    let error = fieldErrors.get(input);
    if (!error && message) {
      error = document.createElement('p');
      error.className = 'nw-field-error';
      error.id = input.id + '-error';
      if (input.name === 'projectType') input.closest('fieldset').append(error);
      else if (input.name === 'privacy') input.closest('label').insertAdjacentElement('afterend', error);
      else input.insertAdjacentElement('afterend', error);
      fieldErrors.set(input, error);
    }
    if (!error) return;
    error.textContent = message;
    error.hidden = !message;
    const targets = input.name === 'projectType' ? [input.closest('fieldset'), ...choices] : [input];
    targets.forEach(target => {
      if (!originalDescriptions.has(target)) originalDescriptions.set(target, target.getAttribute('aria-describedby') || '');
      const original = originalDescriptions.get(target);
      const describedBy = [original, message ? error.id : ''].filter(Boolean).join(' ');
      if (describedBy) target.setAttribute('aria-describedby', describedBy);
      else target.removeAttribute('aria-describedby');
      if (message) target.setAttribute('aria-invalid', 'true');
      else target.removeAttribute('aria-invalid');
    });
  }

  function clearValidation() {
    validationAttempted = false;
    validationTargets.forEach(input => {
      input.setCustomValidity('');
      showFieldError(input, '');
    });
    errorSummary.hidden = true;
    errorList.replaceChildren();
  }

  function validateForm() {
    validationTargets.forEach(input => input.setCustomValidity(''));
    syncChoiceValidity();
    syncDateValidity();
    const errors = validationTargets.map(input => ({ input, message: validationMessage(input) }))
      .filter(error => error.message);
    if (options?.hidden && errors.some(({input}) => options.contains(input))) expandOptions(true);
    const byInput = new Map(errors.map(error => [error.input, error.message]));
    validationTargets.forEach(input => showFieldError(input, byInput.get(input) || ''));
    errorList.replaceChildren();
    errors.forEach(({ input, message }) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + input.id;
      link.textContent = message;
      item.append(link);
      errorList.append(item);
    });
    errorSummary.hidden = errors.length === 0;
    return errors.length === 0;
  }

  function setBusy(value) {
    if (value) {
      lockedControls = Array.from(editor.querySelectorAll('input, select, textarea, button'))
        .map(control => ({ control, disabled: control.disabled }));
      lockedControls.forEach(({ control }) => { control.disabled = true; });
      form.setAttribute('aria-busy', 'true');
    } else {
      lockedControls.forEach(({ control, disabled }) => { control.disabled = disabled; });
      lockedControls = [];
      form.removeAttribute('aria-busy');
    }
  }

  function showSuccess(fd) {
    success.querySelector('[data-contact-success-company]').textContent = String(fd.get('company') || '').trim();
    success.querySelector('[data-contact-success-types]').textContent = fd.getAll('projectType').join(', ');
    success.querySelector('[data-contact-success-email]').textContent = String(fd.get('email') || '').trim();
    editor.hidden = true;
    success.hidden = false;
    focusElement(success);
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
      source: assistantSource ? 'CHATBOT /contact.html' : `${location.pathname}${location.search}`.slice(0, 500),
      service: assistantSource ? 'CHATBOT' : 'CONTACT',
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
    validationAttempted = true;
    if (!validateForm()) {
      feedback('');
      focusElement(errorSummary);
      return;
    }
    if (navigator.onLine === false) {
      feedback('인터넷 연결을 확인한 후 다시 접수해 주세요. 입력 내용은 그대로 유지됩니다.', 'error');
      focusElement(status);
      return;
    }
    const fd = new FormData(form);
    try {
      window.nwJourney?.track('contact_form');
      window.nwJourney?.track('contact_started');
      window.nwJourney?.services('service_interest',fd.getAll('projectType'));
    } catch (_) { /* measurement must never block an inquiry */ }
    pending = true;
    setBusy(true);
    button.textContent = '접수 중…';
    feedback('문의 내용을 접수하고 있습니다. 잠시 기다려 주세요.', 'loading');
    const slowNotice = window.setTimeout(() => {
      if (pending) feedback('접수 결과를 확인하는 데 시간이 걸리고 있습니다. 중복 접수를 피하려면 이 화면에서 결과를 기다려 주세요.', 'loading');
    }, 12000);
    try {
      const { db, collection, addDoc, serverTimestamp } = await getFirebase();
      await addDoc(collection(db, 'inquiries'), makePayload(fd, serverTimestamp));
      try {
        window.nwJourney?.track('contact_success');
        if (assistantSource) window.nwJourney?.track('chat_success');
        window.nwJourney?.services('service_success',fd.getAll('projectType'));
      } catch (_) { /* inquiry already saved; analytics is optional */ }
      submitted = true;
      setDirty(false);
      form.reset();
      button.textContent = '접수 완료';
      feedback('');
      showSuccess(fd);
    } catch (error) {
      console.error('[NINEWORKS] inquiry submission failed', error?.code || error?.message || 'unknown');
      button.textContent = '다시 접수하기';
      feedback('접수하지 못했습니다. 입력 내용은 유지되어 있으니 다시 접수하거나 info@9works.kr로 문의해 주세요.', 'error');
      focusElement(status);
    } finally {
      window.clearTimeout(slowNotice);
      pending = false;
      setBusy(false);
      button.disabled = submitted;
    }
  });

  function handleEdit(event) {
    if (pending || submitted) return;
    if (typeof event.target.setCustomValidity === 'function') event.target.setCustomValidity('');
    if (event.target.name === 'projectType') syncChoiceValidity();
    if (event.target === start || event.target === end) syncDateValidity();
    updateCounter();
    updateDraftProtection();
    if (validationAttempted) validateForm();
  }
  form.addEventListener('input', handleEdit);
  form.addEventListener('change', handleEdit);
  form.addEventListener('reset', () => {
    setDirty(false);
    clearValidation();
    queueMicrotask(() => {
      syncChoiceValidity();
      syncDateValidity();
      updateCounter();
      draftBaseline = draftSignature();
    });
  });
  errorList.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    const input = document.getElementById(link.getAttribute('href').slice(1));
    if (input && form.contains(input)) {
      event.preventDefault();
      if (options?.contains(input)) expandOptions(true);
      focusElement(input);
    }
  });
  form.querySelector('[data-contact-new]').addEventListener('click', () => {
    if (pending) return;
    submitted = false;
    assistantSource = false;
    form.reset();
    if (options) syncOptions();
    success.hidden = true;
    editor.hidden = false;
    button.disabled = false;
    button.textContent = '문의 접수하기';
    feedback('');
    const address = new URL(location.href);
    address.searchParams.delete('projectType');
    address.searchParams.delete('work');
    address.searchParams.delete('view');
    address.searchParams.delete('assistant');
    history.replaceState(null, '', address.href);
    focusElement(form.querySelector('[name="company"]'));
  });
  form.noValidate = true;
  applyProjectContext();
  applyAssistantBrief();
  if (options) syncOptions();
  syncChoiceValidity();
  syncDateValidity();
  updateCounter();
  draftBaseline = draftSignature();
  button.disabled = false;
})();

