(() => {
'use strict';
const root=document.querySelector('[data-project-guide-index]'),grid=root?.querySelector('.nw-fields-grid');
if(!grid)return;
const data=[
['BRANDING','브랜드의 방향을 정하고, 일관된 아이덴티티를 구축합니다.','시장과 고객, 브랜드의 고유한 가치를 살펴 이름과 시각 언어를 설계합니다.',['브랜드 전략 및 포지셔닝','네이밍 · BI · CI','비주얼 아이덴티티 시스템','브랜드 가이드라인'],'브랜드 전략 · 로고 시스템 · 그래픽 모티프 · 응용 디자인 · 가이드라인'],
['COMPANY BUILD','사업의 시작부터 운영 기반까지 함께 설계합니다.','사업 구조와 고객, 수익 모델을 검토하고 기업이 시장에서 선택될 수 있도록 필요한 기반을 만듭니다.',['사업 모델 및 서비스 구조','기업 브랜드 및 포지셔닝','회사소개서 · 영업 자료','운영 프로세스 및 실행 체계'],'사업 구조 · 기업 아이덴티티 · 영업 자료 · 운영 설계'],
['SERVICE CREATING','아이디어를 실제 사용 가능한 서비스로 만듭니다.','서비스 목적과 사용 흐름을 정의하고 핵심 기능과 화면, 운영 방식을 설계합니다.',['서비스 및 제품 기획','사용자 여정 · UX 설계','UI 디자인 및 프로토타입','개발 협업 · 출시 준비'],'서비스 기획서 · 사용자 흐름 · UX/UI · 프로토타입'],
['PACKAGE DESIGN','제품의 특성과 판매 환경에 맞는 패키지를 설계합니다.','제품의 차별점과 구매 상황, 유통 및 생산 조건을 고려해 구조와 소재, 그래픽부터 인쇄·양산까지 연결합니다.',['패키지 전략 및 구조 설계','패키지 그래픽 · 제품 라벨','소재 · 후가공 · 인쇄 사양','샘플 제작 · 인쇄 · 양산 관리'],'패키지 디자인 · 구조 도면 · 인쇄 데이터 · 제작 사양'],
['WEBSITE & COMMERCE','브랜드를 발견하고 문의하고 구매하는 경험을 설계합니다.','정보 구조와 콘텐츠, UX/UI 및 필요한 기능을 하나의 디지털 경험으로 구현합니다.',['기업 · 브랜드 홈페이지','쇼핑몰 및 커머스 구축','랜딩페이지 · 프로모션','반응형 UX/UI · 관리자 기능'],'사이트 구조 · UI 디자인 · 반응형 웹 · 커머스 및 관리자 기능'],
['PROGRAM & SYSTEM','반복되는 업무를 정리하고 필요한 기능을 직접 구현합니다.','업무 흐름을 분석해 자동화와 데이터 관리가 필요한 지점을 찾아 실제 사용하는 시스템으로 만듭니다.',['업무 자동화 및 내부 도구','견적 · 예약 · 고객 관리','관리자 및 대시보드','데이터 연동 · AI 활용'],'업무 분석 · 기능 설계 · 웹 애플리케이션 · 관리자 시스템'],
['EDITORIAL & IR','복잡한 정보와 사업의 가치를 명확하게 전달합니다.','기업과 제품의 핵심 정보를 이해하고 판단할 수 있도록 정보 구조와 편집 디자인을 설계합니다.',['회사소개서 · 브로슈어','제품 카탈로그 · 리플렛','IR 자료 · 투자 제안서','프레젠테이션 디자인'],'정보 구조 · 편집 디자인 · 인쇄 및 디지털 문서'],
['CONTENT DESIGN','제품과 브랜드의 강점을 구매로 이어지는 콘텐츠로 만듭니다.','고객의 관심과 구매 판단을 고려해 핵심 메시지, 이미지, 정보와 전환 흐름을 설계합니다.',['상세페이지 기획 및 디자인','SNS · 광고 콘텐츠','배너 · 프로모션 비주얼','제품 이미지 및 콘텐츠 제작'],'콘텐츠 전략 · 상세페이지 · 광고 소재 · SNS 디자인'],
['EXHIBITION DESIGN','브랜드의 메시지를 공간과 현장 경험으로 확장합니다.','행사 목적과 공간 특성을 분석해 관람 동선, 그래픽 시스템, 사인과 현장 적용물을 구성합니다.',['전시 · 행사 콘셉트','공간 및 환경 그래픽','팝업 · 부스 디자인','사인 시스템 · 현장 제작'],'공간 콘셉트 · 그래픽 시스템 · 사인 · 제작 적용물']
];
const cards = [...grid.querySelectorAll('.nw-field-card')];
const panel = document.createElement('li');
panel.className = 'nw-field-detail';
panel.id = 'nw-field-detail';
panel.hidden = true;
panel.tabIndex = -1;
panel.setAttribute('role', 'region');
panel.setAttribute('aria-labelledby', 'nw-field-heading');
grid.append(panel);
let active = -1;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let transition = null;

// A single reusable panel can be retargeted before the previous gesture finishes.
function stopTransition() {
  if (!transition) return;
  transition.onfinish = null;
  transition.cancel();
  transition = null;
  panel.classList.remove('is-changing');
}

function resizePanel(opening) {
  const height = panel.getBoundingClientRect().height;
  stopTransition();
  if (reduced.matches || !panel.animate || !height) {
    panel.hidden = !opening;
    return;
  }

  panel.classList.add('is-changing');
  const collapsed = {height:'0px', opacity:0};
  const expanded = {height:height + 'px', opacity:1};
  transition = panel.animate(opening ? [collapsed, expanded] : [expanded, collapsed], {
    duration: opening ? 340 : 220,
    easing: opening ? 'cubic-bezier(.22,1,.36,1)' : 'cubic-bezier(.4,0,.3,1)',
    fill:'both'
  });
  transition.onfinish = () => {
    panel.hidden = !opening;
    stopTransition();
  };
}
reduced.addEventListener?.('change', () => { if (reduced.matches) transition?.finish(); });

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function placePanel() {
  if (active < 0) return;
  // Read the actual grid tracks, including the one-column phone layout.
  const columns = getComputedStyle(grid).gridTemplateColumns.trim().split(/\s+/).length;
  const rowEnd = Math.min((Math.floor(active / columns) + 1) * columns, cards.length) - 1;
  if (panel.previousElementSibling === cards[rowEnd]) return;
  const focused = panel.contains(document.activeElement) ? document.activeElement : null;
  cards[rowEnd].after(panel);
  focused?.focus({ preventScroll: true });
}

function close(restoreFocus = true) {
  if (active < 0) return;
  const card = cards[active];
  const trigger = card.querySelector('a');
  active = -1;
  card.classList.remove('is-selected');
  trigger.setAttribute('aria-expanded', 'false');
  panel.classList.remove('is-open');
  panel.inert = true;
  if (restoreFocus) {
    resizePanel(false);
    trigger.focus({ preventScroll: true });
    // 'nearest' alone can leave the opening scroll running if Escape is pressed early.
    window.scrollTo({ top:window.scrollY, behavior:'instant' });
    card.scrollIntoView({ block: 'nearest' });
  } else {
    stopTransition();
    panel.hidden = true;
  }
}

function open(i) {
  if (active === i) return close();
  close(false);
  stopTransition();
  active = i;
  const trigger = cards[i].querySelector('a');
  const name = cards[i].querySelector('.nw-field-title').textContent;
  cards[i].classList.add('is-selected');
  trigger.setAttribute('aria-expanded', 'true');
  const [label, title, description, items, deliverables] = data[i];
  const head = el('div', 'nw-field-detail-head');
  const copy = el('div', 'nw-field-detail-copy');
  const heading = el('h3', '', title);
  heading.id = 'nw-field-heading';
  copy.append(el('p', 'nw-field-detail-eyebrow', label), heading, el('p', 'nw-field-detail-description', description));
  const dismiss = el('button', 'nw-field-detail-close', '×');
  dismiss.type = 'button';
  dismiss.setAttribute('aria-label', name + ' 설명 닫기');
  dismiss.addEventListener('click', () => close());
  head.append(copy, dismiss);

  const lower = el('div', 'nw-field-detail-lower');
  const scope = el('div');
  const list = el('ul', 'nw-field-detail-list');
  items.forEach(item => list.append(el('li', '', item)));
  scope.append(el('p', 'nw-field-detail-label', '주요 작업'), list);
  const output = el('div');
  output.append(el('p', 'nw-field-detail-label', '결과물'), el('p', 'nw-field-detail-output', deliverables));
  lower.append(scope, output);

  const bottom = el('div', 'nw-field-detail-bottom');
  const link = el('a', 'nw-field-detail-link', name + ' 진행 방식 보기');
  link.href = trigger.href;
  bottom.append(link);
  const content = el('div', 'nw-field-detail-content');
  content.append(head, lower, bottom);
  panel.replaceChildren(content);
  placePanel();
  panel.hidden = false;
  panel.inert = false;
  panel.classList.add('is-open');
  panel.focus({ preventScroll: true });
  // The shared header sets scroll-padding and the user's motion preference.
  panel.scrollIntoView({ block: 'start' });
  resizePanel(true);
}

cards.forEach((card, i) => {
  const link = card.querySelector('a');
  if (!link || !data[i]) return;
  link.setAttribute('aria-controls', panel.id);
  link.setAttribute('aria-expanded', 'false');
  link.setAttribute('role', 'button');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    open(i);
  });
  link.addEventListener('keydown', event => {
    if (event.key !== ' ') return;
    event.preventDefault();
    if (!event.repeat) open(i);
  });
});
grid.addEventListener('keydown', event => {
  if (event.key === 'Escape' && active >= 0) close();
});
if ('ResizeObserver' in window) new ResizeObserver(placePanel).observe(grid);
else window.addEventListener('resize', placePanel);
})();
