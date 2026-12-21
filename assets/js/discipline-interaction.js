/* NINEWORKS Disciplines — clean inline expansion */
(() => {
  'use strict';
  const root=document.querySelector('[data-project-guide-index]');
  const grid=root?.querySelector('.nw-fields-grid');
  if(!root||!grid)return;
  const details={
    branding:{eyebrow:'01 / BRANDING',title:'브랜드의 방향을 정하고, 일관된 아이덴티티를 구축합니다.',body:'시장과 고객, 브랜드가 가진 고유한 가치를 살펴 이름과 시각 언어를 설계합니다. 전략부터 실제 적용까지 하나의 기준으로 연결합니다.',scope:['브랜드 전략 및 포지셔닝','네이밍 · BI · CI','비주얼 아이덴티티 시스템','브랜드 가이드라인'],outputs:'브랜드 전략 · 로고 시스템 · 그래픽 모티프 · 응용 디자인 · 가이드라인'},
    company:{eyebrow:'02 / COMPANY BUILD',title:'사업의 시작부터 운영 기반까지 함께 설계합니다.',body:'사업의 구조와 고객, 수익 모델을 검토하고 기업이 시장에서 설명되고 선택될 수 있도록 필요한 기반을 만듭니다.',scope:['사업 모델 및 서비스 구조','기업 브랜드 및 포지셔닝','회사소개서 · 영업 자료','운영 프로세스 및 실행 체계'],outputs:'사업 구조 · 기업 아이덴티티 · 영업 자료 · 운영 설계'},
    service:{eyebrow:'03 / SERVICE CREATING',title:'아이디어를 실제 사용 가능한 서비스로 만듭니다.',body:'사용자와 서비스의 목적을 정의하고 핵심 기능, 이용 흐름, 화면과 운영 방식을 설계해 출시 가능한 형태로 연결합니다.',scope:['서비스 및 제품 기획','사용자 여정 · UX 설계','UI 디자인 및 프로토타입','개발 협업 · 출시 준비'],outputs:'서비스 기획서 · 사용자 흐름 · UX/UI · 프로토타입'},
    package:{eyebrow:'04 / PACKAGE DESIGN',title:'제품의 특성과 판매 환경에 맞는 패키지를 설계합니다.',body:'제품의 차별점과 구매 상황, 유통 및 생산 조건을 함께 고려합니다. 그래픽뿐 아니라 구조와 소재, 샘플 확인부터 인쇄·양산까지 연결합니다.',scope:['패키지 전략 및 구조 설계','패키지 그래픽 · 제품 라벨','소재 · 후가공 · 인쇄 사양','샘플 제작 · 인쇄 · 양산 관리'],outputs:'패키지 디자인 · 구조 도면 · 인쇄 데이터 · 샘플 및 양산 사양'},
    website:{eyebrow:'05 / WEBSITE & COMMERCE',title:'브랜드를 발견하고 문의하고 구매하는 경험을 설계합니다.',body:'브랜드와 고객의 접점을 분석해 정보 구조, 콘텐츠, UX/UI와 필요한 기능을 하나의 디지털 경험으로 구현합니다.',scope:['기업 · 브랜드 홈페이지','쇼핑몰 및 커머스 구축','랜딩페이지 · 프로모션','반응형 UX/UI · 관리자 기능'],outputs:'사이트 구조 · UI 디자인 · 반응형 웹 · 커머스 및 관리자 기능'},
    system:{eyebrow:'06 / PROGRAM & SYSTEM',title:'반복되는 업무를 정리하고 필요한 기능을 직접 구현합니다.',body:'실제 업무 흐름을 분석해 자동화와 데이터 관리가 필요한 지점을 찾고, 현장에서 사용할 수 있는 프로그램과 관리 시스템으로 만듭니다.',scope:['업무 자동화 및 내부 도구','견적 · 예약 · 고객 관리','관리자 및 대시보드','데이터 연동 · AI 활용'],outputs:'업무 분석 · 기능 설계 · 웹 애플리케이션 · 관리자 시스템'},
    editorial:{eyebrow:'07 / EDITORIAL & IR',title:'복잡한 정보와 사업의 가치를 명확하게 전달합니다.',body:'기업과 제품의 핵심 정보를 독자가 이해하고 판단할 수 있도록 정보 구조와 편집 디자인을 설계합니다.',scope:['회사소개서 · 브로슈어','제품 카탈로그 · 리플렛','IR 자료 · 투자 제안서','프레젠테이션 디자인'],outputs:'정보 구조 · 편집 디자인 · 인쇄 및 디지털 문서'},
    content:{eyebrow:'08 / CONTENT DESIGN',title:'제품과 브랜드의 강점을 구매로 이어지는 콘텐츠로 만듭니다.',body:'고객의 관심과 구매 판단 과정을 고려해 핵심 메시지, 이미지, 정보와 전환 흐름을 설계합니다.',scope:['상세페이지 기획 및 디자인','SNS · 광고 콘텐츠','배너 · 프로모션 비주얼','제품 이미지 및 콘텐츠 제작'],outputs:'콘텐츠 전략 · 상세페이지 · 광고 소재 · SNS 디자인'},
    exhibition:{eyebrow:'09 / EXHIBITION DESIGN',title:'브랜드의 메시지를 공간과 현장 경험으로 확장합니다.',body:'행사 목적과 공간 특성을 분석해 관람 동선, 그래픽 시스템, 사인과 현장 적용물을 일관된 경험으로 구성합니다.',scope:['전시 · 행사 콘셉트','공간 및 환경 그래픽','팝업 · 부스 디자인','사인 시스템 · 현장 제작'],outputs:'공간 콘셉트 · 그래픽 시스템 · 사인 · 제작 적용물'}
  };
  const keys=['branding','company','service','package','website','system','editorial','content','exhibition'];
  const panel=document.createElement('section');
  panel.className='nw-field-detail';
  panel.hidden=true;
  panel.id='nw-field-detail';
  panel.setAttribute('aria-live','polite');
  grid.closest('section')?.append(panel);
  let active=-1;
  function render(index){
    const card=grid.children[index];
    const key=keys[index],data=details[key],link=card.querySelector('a')?.getAttribute('href')||'/projects.html';
    panel.innerHTML='';
    const top=document.createElement('div');top.className='nw-field-detail-top';
    const copy=document.createElement('div');copy.className='nw-field-detail-copy';
    const eyebrow=document.createElement('p');eyebrow.className='nw-field-detail-eyebrow';eyebrow.textContent=data.eyebrow;
    const heading=document.createElement('h3');heading.textContent=data.title;
    const body=document.createElement('p');body.className='nw-field-detail-body';body.textContent=data.body;
    copy.append(eyebrow,heading,body);
    const close=document.createElement('button');close.type='button';close.className='nw-field-detail-close';close.setAttribute('aria-label','상세 영역 닫기');close.textContent='×';
    top.append(copy,close);
    const lower=document.createElement('div');lower.className='nw-field-detail-lower';
    const scope=document.createElement('div');scope.className='nw-field-detail-scope';
    const label=document.createElement('p');label.className='nw-field-detail-label';label.textContent='SCOPE OF WORK';
    const list=document.createElement('ul');data.scope.forEach(item=>{const li=document.createElement('li');li.textContent=item;list.append(li)});
    scope.append(label,list);
    const outputs=document.createElement('div');outputs.className='nw-field-detail-outputs';
    const outLabel=document.createElement('p');outLabel.className='nw-field-detail-label';outLabel.textContent='KEY OUTPUTS';
    const outText=document.createElement('p');outText.textContent=data.outputs;
    outputs.append(outLabel,outText);
    lower.append(scope,outputs);
    const bottom=document.createElement('div');bottom.className='nw-field-detail-bottom';
    const note=document.createElement('span');note.textContent='NINEWORKS  /  STRATEGY × DESIGN × EXECUTION';
    const cta=document.createElement('a');cta.className='nw-field-detail-cta';cta.href=link;cta.textContent='분야 자세히 보기 ↗';
    bottom.append(note,cta);
    panel.append(top,lower,bottom);
    close.addEventListener('click',()=>select(-1));
    panel.hidden=false;
    panel.classList.remove('is-visible');
    requestAnimationFrame(()=>requestAnimationFrame(()=>panel.classList.add('is-visible')));
  }
  function select(index){
    if(index===active){index=-1}
    [...grid.children].forEach((card,i)=>{
      const a=card.querySelector('a');
      card.classList.toggle('is-selected',i===index);
      a?.setAttribute('aria-expanded',String(i===index));
      a?.setAttribute('aria-controls','nw-field-detail');
    });
    active=index;
    if(index<0){
      panel.classList.remove('is-visible');
      window.setTimeout(()=>{if(active<0)panel.hidden=true},280);
      return;
    }
    render(index);
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!reduce){
      const y=panel.getBoundingClientRect().top+window.scrollY-100;
      window.scrollTo({top:y,behavior:'smooth'});
    }
  }
  [...grid.children].forEach((card,index)=>{
    const a=card.querySelector('a');
    if(!a)return;
    a.setAttribute('aria-expanded','false');
    a.setAttribute('aria-controls','nw-field-detail');
    a.addEventListener('click',event=>{
      event.preventDefault();
      select(index);
    });
    a.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&active>=0){event.preventDefault();select(-1)}
    });
  });
})();
