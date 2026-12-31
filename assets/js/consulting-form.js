(() => {
  const form = document.getElementById('dc-form');
  if (!form) return;
  const fields = form.elements;
  const program = fields.program;
  const group = form.querySelector('fieldset');
  const submit = form.querySelector('button');
  const status = form.querySelector('[role=status]');
  const hint = document.getElementById('dc-hint');
  const hints = {
    review: '희망 직무와 피드백이 필요한 부분을 적어 주세요.',
    career: '현재 상황과 고민 중인 선택지, 가장 궁금한 점을 적어 주세요.',
    coffee: '나누고 싶은 실무 고민과 가능한 날짜를 2~3개 적어 주세요.'
  };
  function update() {
    hint.textContent = hints[program.value];
    submit.textContent = program.value === 'coffee' ? '커피챗 신청하기' : '상담 신청하기';
  }
  function feedback(text) {
    status.textContent = text;
    status.focus();
  }
  program.addEventListener('change', update);
  document.querySelectorAll('[data-apply]').forEach(link => {
    link.addEventListener('click', event => {
      if (group.disabled || event.ctrlKey || event.metaKey || event.shiftKey) return;
      program.value = link.dataset.apply;
      update();
      document.getElementById('dc-heading').focus({preventScroll:true});
    });
  });
  for (const input of [fields.applicant,fields.message,fields.link]) {
    input.addEventListener('input', () => {
      const text = input.value.trim();
      const invalid = input === fields.link ? text && !/^https?:\/\//i.test(text) : !text;
      input.setCustomValidity(invalid ? (input === fields.link ? 'https:// 또는 http://로 시작하는 링크를 입력해 주세요.' : '공백 외에 내용을 입력해 주세요.') : '');
    });
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (group.disabled || !form.reportValidity()) return;
    if (!navigator.onLine) return feedback('인터넷 연결을 확인한 뒤 다시 신청해 주세요. 입력 내용은 유지됩니다.');
    const projectName = program.selectedOptions[0].textContent;
    const contactName = fields.applicant.value.trim();
    const email = fields.email.value.trim();
    const message = fields.message.value.trim();
    const link = fields.link.value.trim();
    if (!contactName || !message) return feedback('이름과 상담 내용을 입력해 주세요.');
    const details = ['프로그램: '+projectName,'이름: '+contactName,'이메일: '+email,link && '자료 링크: '+link,'상담 내용: '+message].filter(Boolean).join('\n');
    group.disabled = true;
    status.textContent = '신청을 접수하고 있습니다.';
    const timer = setTimeout(() => feedback('서버 확인이 지연되고 있습니다. 중복 신청을 피하려면 이 화면에서 잠시 기다려 주세요.'), 12000);
    try {
      const [{db}, {addDoc, collection, serverTimestamp}] = await Promise.all([
        import('/assets/js/firebase-client.js'),
        import('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')
      ]);
      await addDoc(collection(db,'inquiries'), {
        status:'new', source:location.pathname, service:'DESIGNER CONSULTING',
        company:'', contactName, email, phone:'', projectName, projectType:projectName,
        message, details, pageTitle:document.title, createdAt:serverTimestamp()
      });
      form.reset();
      group.hidden = true;
      feedback(projectName+' 신청이 접수되었습니다. 입력하신 이메일로 연락드리겠습니다.');
    } catch {
      group.disabled = false;
      feedback('접수하지 못했습니다. 입력 내용을 유지했으니 다시 시도하거나 info@9works.kr로 보내 주세요.');
    } finally {
      clearTimeout(timer);
    }
  });
  update();
  status.textContent = '';
  submit.disabled = false;
})();
