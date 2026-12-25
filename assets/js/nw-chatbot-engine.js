export const audiences={business:'사업자·브랜드 담당자',student:'디자인 전공 학생',designer:'현직 디자이너',general:'기타·일반 문의'};
export const services={
 branding:['브랜딩·BI/CI','/branding-design.html','브랜드 전략, 아이덴티티와 시각 체계 구축을 함께 검토합니다.'],
 package:['패키지 디자인','/package-design.html','제품 특성, 판매 채널, 패키지 정보 구조와 제작 사양을 확인합니다.'],
 web:['웹사이트·커머스','/website-development.html','목표 고객, 필요한 기능, 콘텐츠와 운영 범위를 확인합니다.'],
 detail:['상세페이지 디자인','/product-detail-design.html','제품 차별점과 구매 흐름에 맞춰 콘텐츠 구조를 검토합니다.'],
 product:['제품 이미지·시각화','/product-visualization.html','제품의 주요 사용 장면과 이미지 활용 매체를 확인합니다.'],
 company:['컴퍼니 빌드','/company-build-projects.html','사업 모델부터 기업 브랜드, 영업 자료와 운영 기반을 함께 검토합니다.'],
 creation:['서비스 크리에이팅','/service-creation-projects.html','서비스 아이디어, 사용자 이용 흐름, 출시 준비를 검토합니다.'],
 system:['프로그램·시스템','/system-projects.html','업무 흐름, 자동화, 고객 관리 및 관리자 기능의 범위를 확인합니다.'],
 sv:['검색·AI 검색 최적화','/sv-optimization.html','검색 노출과 콘텐츠 구조, 검색엔진 및 AI 검색에서의 발견 가능성을 검토합니다. 노출 순위는 보장하지 않습니다.'],
 editorial:['편집·IR 디자인','/editorial-projects.html','기업 및 제품 소개서, 카탈로그, IR 자료의 정보 구조와 제작 범위를 검토합니다.'],
 content:['콘텐츠 디자인','/content-projects.html','SNS, 광고, 프로모션 등 목적별 콘텐츠 제작 범위를 검토합니다.'],
 exhibition:['엑시비션 디자인','/exhibition-projects.html','전시, 행사 및 공간에 적용할 브랜드 그래픽 범위를 확인합니다.'],
 strategy:['브랜드·사업 컨설팅','/brand-business-consulting.html','현재 사업의 목표, 고객과 브랜드 포지셔닝을 먼저 확인합니다.'],
 feedback:['포트폴리오 피드백','/designer-consulting.html','프로젝트의 문제 정의, 디자인 근거, 결과물 구성과 전달력을 함께 검토하는 무료 이메일 상담입니다.'],
 career:['디자인 커리어 상담','/designer-consulting.html','현재 경험과 고민에 맞춰 성장 방법을 함께 검토하는 무료 이메일 상담입니다.'],
 coffee:['1:1 커피챗','/designer-consulting.html','AI 시대의 디자이너 성장과 실무 고민을 이야기하는 1:1 상담입니다. 일정과 조건은 문의 후 안내합니다.'],
 course:['4주 양성과정','/designer-consulting.html','AI 자립형 올라운더 디자이너 양성과정은 현재 준비 중입니다. 모집 일정은 확정되지 않았습니다.']
};
export function choices(a){return a==='student'||a==='designer'?['feedback','career','coffee','course']:['branding','package','web','detail','product','strategy','company','creation','system','sv','editorial','content','exhibition']}
const servicePatterns=[
 ['feedback',/피드백|포폴|포트폴리오.*(첨삭|검토|상담)/],
 ['coffee',/커피챗|커피 챗/],['course',/4주|양성과정|클래스|교육|커리큘럼/],
 ['career',/커리어|이직|진로|취업/],
 ['sv',/seo|aeo|geo|검색.*(최적화|노출)|sv 최적화/i],
 ['system',/프로그램|시스템|자동화|crm|관리자|예약|앱 개발/i],
 ['company',/컴퍼니 빌드|법인 브랜드|기업 구축/],
 ['creation',/서비스 크리에이팅|서비스 기획/],
 ['editorial',/회사소개서|카탈로그|브로슈어|편집|리플렛|\bir\b|\bppt\b/i],
 ['exhibition',/전시|공간|부스|팝업스토어|엑시비션/],
 ['detail',/상세\s*페이지/],['package',/패키지|포장|용기/],
 ['web',/홈페이지|웹사이트|쇼핑몰|커머스|웹 개발|사이트 리뉴얼/],
 ['product',/렌더링|제품 이미지|촬영|시각화/],['content',/sns|콘텐츠|배너|광고|프로모션/i],
 ['branding',/로고|브랜딩|리브랜딩|브랜드.*(구축|런칭|론칭|리뉴얼|제작|만들)|아이덴티티|\bbi\b|\bci\b/i],
 ['strategy',/전략|컨설팅|사업|창업/]
];
export function detectServices(value){const s=String(value).trim().toLowerCase();return servicePatterns.filter(([,re])=>re.test(s)).map(([key])=>key)}
export function route(value){
 const s=String(value).trim().toLowerCase();
 if(/취향|좋아요|저장한|저장된/.test(s))return 'taste';
 if(/견적|비용|가격|일정|납기|기간|얼마|소요/.test(s))return 'estimate';
 if(/문의 접수|상담 신청|연락|담당자|직접 문의/.test(s))return 'inquiry';
 const matches=detectServices(s);if(matches.includes('feedback'))return 'feedback';
 if(/포트폴리오|작업 사례|레퍼런스/.test(s))return 'portfolio';
 if(matches.length)return matches[0];
 if(/전공|대학생|학생|취업준비|취준/.test(s))return 'student';
 if(/현직|프리랜서|디자이너로|디자인 실무/.test(s))return 'designer';
 if(/포트폴리오|작업 사례|레퍼런스/.test(s))return 'portfolio';
 if(/문의|상담/.test(s))return 'inquiry';
 return 'unknown'
}
export const contactTypes={branding:'브랜딩',package:'패키지 디자인',web:'웹사이트 구축',detail:'상세페이지 디자인',product:'제품 이미징',strategy:'브랜딩',company:'컴퍼니 빌드',creation:'서비스 크리에이팅',system:'프로그램 및 시스템',sv:'SV 최적화',editorial:'편집·IR 디자인',content:'콘텐츠 디자인',exhibition:'엑시비션 디자인',feedback:'디자이너 컨설팅',career:'디자이너 컨설팅',coffee:'디자이너 컨설팅',course:'디자이너 컨설팅'};
export const budgetOptions=['협의 필요','500만원 이하','500만–1,000만원','1,000만–3,000만원','3,000만원 이상'];
export const portfolioLinks={branding:'/selected-works.html',package:'/portfolio.html?filter=package',web:'/portfolio.html?filter=website',detail:'/portfolio.html?filter=detailpage',system:'/portfolio.html?filter=system',editorial:'/portfolio.html?filter=editorial',content:'/portfolio.html?filter=instagram',exhibition:'/portfolio.html?filter=event'};
export const briefKey='nw-assistant-brief-v1';
export function brief({services:keys,notes,budget,deadline}){return {createdAt:Date.now(),types:[...new Set(keys.map(k=>contactTypes[k]).filter(Boolean))],message:notes.join('\n').slice(0,3000),budget:budgetOptions.includes(budget)?budget:'협의 필요',deadline:String(deadline||'').slice(0,10)}}
export function tasteSummary(r){if(!r.total)return '아직 저장된 작업이 없습니다. 포트폴리오에서 좋아요를 누르면 이곳에서도 분석할 수 있습니다.';const axes=Object.values(r.axes).filter(a=>a.rows.length).map(a=>a.title+': '+a.rows.slice(0,2).map(x=>x.name+' ('+x.n+'건)').join(', '));return '저장 '+r.total+'건 · '+r.stage+'\n'+(r.ready?'현재 저장한 작업의 선호 경향입니다.':'아직 표본이 적어 잠정적인 경향입니다.')+'\n'+axes.join('\n')+(r.swatches.length?'\n선호 팔레트: '+r.swatches.slice(0,4).map(x=>x.hex).join(', '):'')}
export function payload({name,email,phone,company,message,audience,service,selected=[],taste,source,pageTitle,stamp,budget,deadline}){
 const clip=(v,n)=>String(v||'').trim().slice(0,n);
 const type=audiences[audience]||audiences.general;
 const labels=[...new Set([service,...selected].map(k=>services[k]?.[0]).filter(Boolean))];
 const label=labels.join(', ')||'일반 문의';
 const body=clip(message,3000);
 const details=['상담 유형: '+type,'관심 분야: '+label,'예상 예산: '+(budgetOptions.includes(budget)?budget:'협의 필요'),'목표 완료일: '+(clip(deadline,10)||'협의 필요'),'문의 내용: '+body];
 if(taste)details.push('공유 동의한 브랜드 취향:\n'+taste);
 return {status:'new',source:clip('CHATBOT '+source,500),service:'CHATBOT',company:clip(company,200),contactName:clip(name,120),email:clip(email,240),phone:clip(phone,80),projectName:clip(label,200),projectType:clip(type+' · '+label,500),message:body,details:clip(details.join('\n'),15000),pageTitle:clip(pageTitle,240),createdAt:stamp};
}
