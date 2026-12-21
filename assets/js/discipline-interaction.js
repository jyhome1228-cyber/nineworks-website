(() => {
'use strict';
const root=document.querySelector('[data-project-guide-index]'),grid=root?.querySelector('.nw-fields-grid');
if(!grid)return;
const data=[
['01 / BRANDING','브랜드의 방향을 정하고, 일관된 아이덴티티를 구축합니다.','시장과 고객, 브랜드의 고유한 가치를 살펴 이름과 시각 언어를 설계합니다.',['브랜드 전략 및 포지셔닝','네이밍 · BI · CI','비주얼 아이덴티티 시스템','브랜드 가이드라인'],'브랜드 전략 · 로고 시스템 · 그래픽 모티프 · 응용 디자인 · 가이드라인','/branding-projects.html'],
['02 / COMPANY BUILD','사업의 시작부터 운영 기반까지 함께 설계합니다.','사업 구조와 고객, 수익 모델을 검토하고 기업이 시장에서 선택될 수 있도록 필요한 기반을 만듭니다.',['사업 모델 및 서비스 구조','기업 브랜드 및 포지셔닝','회사소개서 · 영업 자료','운영 프로세스 및 실행 체계'],'사업 구조 · 기업 아이덴티티 · 영업 자료 · 운영 설계','/company-build-projects.html'],
['03 / SERVICE CREATING','아이디어를 실제 사용 가능한 서비스로 만듭니다.','서비스 목적과 사용 흐름을 정의하고 핵심 기능과 화면, 운영 방식을 설계합니다.',['서비스 및 제품 기획','사용자 여정 · UX 설계','UI 디자인 및 프로토타입','개발 협업 · 출시 준비'],'서비스 기획서 · 사용자 흐름 · UX/UI · 프로토타입','/service-creation-projects.html'],
['04 / PACKAGE DESIGN','제품의 특성과 판매 환경에 맞는 패키지를 설계합니다.','제품의 차별점과 구매 상황, 유통 및 생산 조건을 고려해 구조와 소재, 그래픽부터 인쇄·양산까지 연결합니다.',['패키지 전략 및 구조 설계','패키지 그래픽 · 제품 라벨','소재 · 후가공 · 인쇄 사양','샘플 제작 · 인쇄 · 양산 관리'],'패키지 디자인 · 구조 도면 · 인쇄 데이터 · 제작 사양','/package-projects.html'],
['05 / WEBSITE & COMMERCE','브랜드를 발견하고 문의하고 구매하는 경험을 설계합니다.','정보 구조와 콘텐츠, UX/UI 및 필요한 기능을 하나의 디지털 경험으로 구현합니다.',['기업 · 브랜드 홈페이지','쇼핑몰 및 커머스 구축','랜딩페이지 · 프로모션','반응형 UX/UI · 관리자 기능'],'사이트 구조 · UI 디자인 · 반응형 웹 · 커머스 및 관리자 기능','/website-projects.html'],
['06 / PROGRAM & SYSTEM','반복되는 업무를 정리하고 필요한 기능을 직접 구현합니다.','업무 흐름을 분석해 자동화와 데이터 관리가 필요한 지점을 찾아 실제 사용하는 시스템으로 만듭니다.',['업무 자동화 및 내부 도구','견적 · 예약 · 고객 관리','관리자 및 대시보드','데이터 연동 · AI 활용'],'업무 분석 · 기능 설계 · 웹 애플리케이션 · 관리자 시스템','/system-projects.html'],
['07 / EDITORIAL & IR','복잡한 정보와 사업의 가치를 명확하게 전달합니다.','기업과 제품의 핵심 정보를 이해하고 판단할 수 있도록 정보 구조와 편집 디자인을 설계합니다.',['회사소개서 · 브로슈어','제품 카탈로그 · 리플렛','IR 자료 · 투자 제안서','프레젠테이션 디자인'],'정보 구조 · 편집 디자인 · 인쇄 및 디지털 문서','/editorial-projects.html'],
['08 / CONTENT DESIGN','제품과 브랜드의 강점을 구매로 이어지는 콘텐츠로 만듭니다.','고객의 관심과 구매 판단을 고려해 핵심 메시지, 이미지, 정보와 전환 흐름을 설계합니다.',['상세페이지 기획 및 디자인','SNS · 광고 콘텐츠','배너 · 프로모션 비주얼','제품 이미지 및 콘텐츠 제작'],'콘텐츠 전략 · 상세페이지 · 광고 소재 · SNS 디자인','/content-projects.html'],
['09 / EXHIBITION DESIGN','브랜드의 메시지를 공간과 현장 경험으로 확장합니다.','행사 목적과 공간 특성을 분석해 관람 동선, 그래픽 시스템, 사인과 현장 적용물을 구성합니다.',['전시 · 행사 콘셉트','공간 및 환경 그래픽','팝업 · 부스 디자인','사인 시스템 · 현장 제작'],'공간 콘셉트 · 그래픽 시스템 · 사인 · 제작 적용물','/exhibition-projects.html']
];
const cards=[...grid.querySelectorAll('.nw-field-card')],panel=document.createElement('li');
panel.className='nw-field-detail';panel.id='nw-field-detail';panel.hidden=true;panel.setAttribute('aria-live','polite');panel.setAttribute('role','region');
let active=-1;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
function close(){active=-1;cards.forEach(c=>{c.classList.remove('is-selected');c.querySelector('a')?.setAttribute('aria-expanded','false')});panel.classList.remove('is-open');setTimeout(()=>{if(active<0)panel.hidden=true},220)}
function open(i){
 if(active===i){close();return}
 active=i;cards.forEach((c,n)=>{c.classList.toggle('is-selected',n===i);c.querySelector('a')?.setAttribute('aria-expanded',String(n===i))});
 const d=data[i];panel.replaceChildren();
 const head=el('div','nw-field-detail-head'),copy=el('div','nw-field-detail-copy');
 copy.append(el('p','nw-field-detail-eyebrow',d[0]),el('h3','',d[1]),el('p','nw-field-detail-description',d[2]));
 const x=el('button','nw-field-detail-close','×');x.type='button';x.setAttribute('aria-label','상세 설명 닫기');x.addEventListener('click',close);head.append(copy,x);
 const lower=el('div','nw-field-detail-lower'),scope=el('div',''),output=el('div','');
 scope.append(el('p','nw-field-detail-label','SCOPE OF WORK'));const ul=el('ul','nw-field-detail-list');d[3].forEach(t=>ul.append(el('li','',t)));scope.append(ul);
 output.append(el('p','nw-field-detail-label','KEY OUTPUTS'),el('p','nw-field-detail-output',d[4]));lower.append(scope,output);
 const bottom=el('div','nw-field-detail-bottom');bottom.append(el('span','','NINEWORKS / DISCIPLINES'));const link=el('a','nw-field-detail-link','분야 자세히 보기 ↗');link.href=d[5];bottom.append(link);
 panel.append(head,lower,bottom);panel.hidden=false;
 const columns=innerWidth<=600?1:innerWidth<=900?2:3;
 const rowEnd=Math.min(Math.floor(i/columns)*columns+columns-1,cards.length-1);
 grid.insertBefore(panel,cards[rowEnd].nextSibling);
 requestAnimationFrame(()=>panel.classList.add('is-open'));
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)scrollTo({top:panel.getBoundingClientRect().top+scrollY-100,behavior:'smooth'});
}
cards.forEach((c,i)=>{const a=c.querySelector('a');if(!a)return;a.setAttribute('aria-controls',panel.id);a.setAttribute('aria-expanded','false');a.addEventListener('click',e=>{e.preventDefault();open(i)})});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active>=0)close()});
})();
