export const audiences={business:'사업자·브랜드 담당자',student:'디자인 전공 학생',designer:'현직 디자이너',general:'기타·일반 문의'};
export const services={
 branding:['브랜딩·BI/CI','/branding-design.html','브랜드 전략, 아이덴티티와 시각 체계 구축을 함께 검토합니다.'],
 package:['패키지 디자인','/package-design.html','제품 특성, 판매 채널, 패키지 정보 구조와 제작 사양을 확인합니다.'],
 web:['웹사이트·커머스','/website-development.html','목표 고객, 필요한 기능, 콘텐츠와 운영 범위를 확인합니다.'],
 detail:['상세페이지 디자인','/product-detail-design.html','제품 차별점과 구매 흐름에 맞춰 콘텐츠 구조를 검토합니다.'],
 product:['제품 이미지·시각화','/product-visualization.html','제품의 주요 사용 장면과 이미지 활용 매체를 확인합니다.'],
 strategy:['브랜드·사업 컨설팅','/brand-business-consulting.html','현재 사업의 목표, 고객과 브랜드 포지셔닝을 먼저 확인합니다.'],
 feedback:['포트폴리오 피드백','/designer-consulting.html','프로젝트의 문제 정의, 디자인 근거, 결과물 구성과 전달력을 함께 검토하는 무료 이메일 상담입니다.'],
 career:['디자인 커리어 상담','/designer-consulting.html','현재 경험과 고민에 맞춰 성장 방법을 함께 검토하는 무료 이메일 상담입니다.'],
 coffee:['1:1 커피챗','/designer-consulting.html','AI 시대의 디자이너 성장과 실무 고민을 이야기하는 1:1 상담입니다. 일정과 조건은 문의 후 안내합니다.'],
 course:['4주 양성과정','/designer-consulting.html','AI 자립형 올라운더 디자이너 양성과정은 현재 준비 중입니다. 모집 일정은 확정되지 않았습니다.']
};
export function choices(a){return a==='student'||a==='designer'?['feedback','career','coffee','course']:['branding','package','web','detail','product','strategy']}
export function route(value){const s=String(value).trim().toLowerCase();if(/취향|좋아요|저장한|저장된/.test(s))return 'taste';if(/전공|대학생|학생|취업준비|취준/.test(s))return 'student';if(/현직|프리랜서|디자이너로|디자인 실무/.test(s))return 'designer';if(/피드백|포폴|포트폴리오.*(첨삭|검토|상담)/.test(s))return 'feedback';if(/커피챗|커피 챗/.test(s))return 'coffee';if(/4주|양성과정|클래스|교육|커리큘럼/.test(s))return 'course';if(/커리어|취업|이직|성장|진로/.test(s))return 'career';if(/견적|비용|가격|일정|납기|기간/.test(s))return 'estimate';if(/문의|상담 신청|연락|담당자/.test(s))return 'inquiry';if(/상세페이지|상세 페이지/.test(s))return 'detail';if(/패키지|포장|용기/.test(s))return 'package';if(/홈페이지|웹사이트|쇼핑몰|커머스|웹 개발/.test(s))return 'web';if(/렌더링|이미지|촬영|시각화/.test(s))return 'product';if(/로고|브랜딩|리브랜딩|아이덴티티|\bbi\b|\bci\b/.test(s))return 'branding';if(/전략|컨설팅|사업|창업/.test(s))return 'strategy';if(/포트폴리오|작업 사례|레퍼런스/.test(s))return 'portfolio';return 'unknown'}
export function tasteSummary(r){if(!r.total)return '아직 저장된 작업이 없습니다. 포트폴리오에서 좋아요를 누르면 이곳에서도 분석할 수 있습니다.';const axes=Object.values(r.axes).filter(a=>a.rows.length).map(a=>a.title+': '+a.rows.slice(0,2).map(x=>x.name+' ('+x.n+'건)').join(', '));return '저장 '+r.total+'건 · '+r.stage+'\n'+(r.ready?'현재 저장한 작업의 선호 경향입니다.':'아직 표본이 적어 잠정적인 경향입니다.')+'\n'+axes.join('\n')+(r.swatches.length?'\n선호 팔레트: '+r.swatches.slice(0,4).map(x=>x.hex).join(', '):'')}
export function payload({name,email,phone,company,message,audience,service,taste,source,pageTitle,stamp}){const clip=(v,n)=>String(v||'').trim().slice(0,n);const type=audiences[audience]||audiences.general;const label=services[service]?.[0]||'일반 문의';const body=clip(message,3000);return {status:'new',source:clip('CHATBOT '+source,500),service:'CHATBOT',company:clip(company,200),contactName:clip(name,120),email:clip(email,240),phone:clip(phone,80),projectName:label,projectType:type+' · '+label,message:body,details:clip('상담 유형: '+type+'\n관심 분야: '+label+'\n문의 내용: '+body+(taste?'\n공유 동의한 브랜드 취향:\n'+taste:''),15000),pageTitle:clip(pageTitle,240),createdAt:stamp};}
