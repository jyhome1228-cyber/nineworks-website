export const SERVICE='FREELANCER PARTNER REGISTRATION';
export const SOURCE='/partner-network.html';
export const VERSION='NINEWORKS PARTNER NETWORK v1';
export const fields=['브랜딩','그래픽·편집 디자인','패키지 디자인','UX/UI·웹 디자인','웹·앱·시스템 개발','3D·렌더링','사진·영상·모션','공간·전시 디자인','AI 콘텐츠·자동화','기획·마케팅','제작·생산','기타'];
export const workTypes=['프리랜서','개인사업자','스튜디오·기업','직장인·프로젝트 단위','기타'];
export const experienceLevels=['1년 미만','1~3년','3~5년','5~10년','10년 이상'];
export const remoteTypes=['원격 협업','대면 협업','원격·대면 모두 가능','협의 필요'];
export const availabilities=['협업 가능','일정 협의 필요','현재 협업 어려움'];
export const reviewLabels={pending:'검토 대기',review:'검토 중',approved:'승인',hold:'보류',legacy:'기존 처리 완료'};
export const collaborationLabels={unknown:'미확인',available:'협업 가능',busy:'프로젝트 진행 중',inactive:'활동 중단'};
export const clip=(v,max)=>String(v??'').trim().slice(0,max);
const oneLine=(v,max)=>clip(v,max).replace(/[\r\n\t]+/g,' ');
const select=(v,list)=>list.includes(v)?v:'';
export function safePortfolio(value){
 const raw=clip(value,500);if(!raw)return '';
 try{const u=new URL(raw);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:''}catch{return ''}
}
export function validate(input){
 const name=clip(input.name,120),email=clip(input.email,240),primary=select(input.primary,fields);
 const skills=[...new Set([primary,...(Array.isArray(input.skills)?input.skills:[])].filter(x=>fields.includes(x)))];
 const portfolio=safePortfolio(input.portfolio);
 const errors=[];
 if(!name)errors.push(['name','이름을 입력해 주세요.']);
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))errors.push(['email','이메일 주소를 확인해 주세요.']);
 if(!select(input.workType,workTypes))errors.push(['workType','활동 형태를 선택해 주세요.']);
 if(!select(input.experience,experienceLevels))errors.push(['experience','경력 구간을 선택해 주세요.']);
 if(!primary)errors.push(['primary','주력 협업 분야를 선택해 주세요.']);
 if(!skills.length)errors.push(['primary','협업 분야를 선택해 주세요.']);
 if(!select(input.mode,remoteTypes))errors.push(['mode','협업 방식을 선택해 주세요.']);
 if(!select(input.availability,availabilities))errors.push(['availability','협업 가능 상태를 선택해 주세요.']);
 if(input.availableFrom&&!/^\d{4}-\d{2}-\d{2}$/.test(input.availableFrom))errors.push(['availableFrom','시작 가능일을 확인해 주세요.']);
 if(input.portfolio&&!portfolio)errors.push(['portfolio','http 또는 https 링크를 입력해 주세요.']);
 if(!clip(input.introduction,3000))errors.push(['introduction','주요 경험과 가능한 업무를 입력해 주세요.']);
 if(input.consent!==true)errors.push(['privacy','개인정보 수집·이용 동의를 확인해 주세요.']);
 return {errors,value:{name,email,primary,skills,portfolio,phone:clip(input.phone,80),company:clip(input.company,200),workType:select(input.workType,workTypes),experience:select(input.experience,experienceLevels),mode:select(input.mode,remoteTypes),region:oneLine(input.region,120),availability:select(input.availability,availabilities),availableFrom:oneLine(input.availableFrom,10),tools:oneLine(input.tools,300),introduction:clip(input.introduction,3000)}}
}
// Field set is intentionally identical to existing Firestore inquiries create rules.
// Store new optional profile attributes in human-readable details to preserve old schema and email format.
export function buildPayload(input,stamp,pageTitle='NINEWORKS PARTNER NETWORK'){
 const {errors,value:v}=validate(input);
 if(errors.length)throw new Error(errors[0][1]);
 const details=[
  ['등록 구분',VERSION],['활동 형태',v.workType],['경력',v.experience],['주력 분야',v.primary],
  ['협업 가능 분야',v.skills.join(' · ')],['협업 방식',v.mode],['활동 지역',v.region||'미입력'],
  ['협업 가능 상태',v.availability],['업무 시작 가능일',v.availableFrom||'협의 필요'],
  ['활용 도구',v.tools||'미입력'],['포트폴리오',v.portfolio||'미입력'],
  ['개인정보 수집·이용','동의'],['경력·협업 가능 업무',v.introduction]
 ].map(([k,val])=>k+': '+val).join('\n');
 return {status:'new',service:SERVICE,source:SOURCE,company:v.company,contactName:v.name,email:v.email,phone:v.phone,projectName:'협력 프리랜서 등록',projectType:v.skills.join(' · ').slice(0,500),message:v.introduction,details:details.slice(0,15000),pageTitle:clip(pageTitle,240),createdAt:stamp};
}
export const isPartner=row=>String(row?.service||'').trim().toUpperCase()===SERVICE;
const clean=v=>String(v??'').trim();
export function readPartner(row){
 const detail=clean(row.details),isNew=detail.startsWith('등록 구분: '+VERSION+'\n');
 const values={};
 // Limit parsing to the labelled header. Freeform application text is not metadata.
 const header=detail.split(/\n경력·협업 가능 업무:/)[0];
 for(const line of header.split('\n')){
  const pos=line.indexOf(': ');if(pos<0)continue;
  const key=line.slice(0,pos).trim();
  if(!Object.hasOwn(values,key))values[key]=line.slice(pos+2).trim();
 }
 const val=(key,fallback='')=>values[key]&&values[key]!=='미입력'?values[key]:fallback;
 const skills=Array.from(new Set((isNew?val('협업 가능 분야',clean(row.projectType)):clean(row.projectType)||val('협업 분야')).split(/\s+·\s+|\s*[,;|]\s*/).map(x=>x.trim()).filter(Boolean)));
 const review=Object.hasOwn(reviewLabels,row.partnerReview)&&row.partnerReview!=='legacy'?row.partnerReview:row.status==='done'?'legacy':row.status==='open'?'review':'pending';
 const collaboration=Object.hasOwn(collaborationLabels,row.partnerCollaboration)?row.partnerCollaboration:'unknown';
 let created=0;
 try{created=row.createdAt?.toMillis?.()||row.createdAt?.toDate?.().getTime()||new Date(row.createdAt||0).getTime()||0}catch{}
 return {id:row.id,name:clean(row.contactName),company:clean(row.company),email:clean(row.email),phone:clean(row.phone),primary:isNew?val('주력 분야',skills[0]||''):skills[0]||'',skills,workType:val('활동 형태'),experience:val('경력'),mode:val('협업 방식',row.meetingAvailable===true?'대면 가능':''),region:clean(row.region)||val('활동 지역'),availableFrom:clean(row.availableFrom)||val('업무 시작 가능일'),availability:val('협업 가능 상태'),tools:val('활용 도구'),portfolio:clean(row.portfolioUrl)||val('포트폴리오'),introduction:clean(row.message),details:detail,source:clean(row.source),created,review,collaboration,note:clean(row.partnerReviewNote),archived:!!row.trashedAt,isNew};
}
export function filterPartners(rows,{review='all',skill='all',experience='all',collaboration='all',source='all',search=''}={}){
 const q=search.trim().toLowerCase();
 return rows.filter(r=>(source==='archived'?r.archived:!r.archived&&(source==='all'||(source==='new'?r.isNew:!r.isNew)))&&(review==='all'||r.review===review)&&(skill==='all'||r.skills.includes(skill))&&(experience==='all'||(r.experience||'미입력')===experience)&&(collaboration==='all'||r.collaboration===collaboration)&&(!q||[r.name,r.company,r.email,r.phone,r.primary,...r.skills,r.region,r.tools,r.portfolio,r.introduction,r.details,r.note].join(' ').toLowerCase().includes(q))).sort((a,b)=>b.created-a.created);
}
