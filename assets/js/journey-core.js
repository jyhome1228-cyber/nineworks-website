/* Only fixed action codes, public work IDs and temporary session IDs are accepted. */
export const serviceNames=Object.freeze({
 branding:'브랜딩',company:'컴퍼니 빌드',creation:'서비스 크리에이팅',package:'패키지 디자인',
 detail:'상세페이지 디자인',product:'제품 이미징',web:'웹사이트 구축',sv:'SV 최적화',
 system:'프로그램 및 시스템',editorial:'편집·IR 디자인',content:'콘텐츠 디자인',
 exhibition:'엑시비션 디자인',print:'인쇄·출력 및 제작',ongoing:'운영 및 유지관리',
 consulting:'디자이너 컨설팅',other:'협의 필요'
});
const aliases={strategy:'branding',feedback:'consulting',career:'consulting',coffee:'consulting',course:'consulting',detailpage:'detail',website:'web'};
export const serviceCode=value=>Object.hasOwn(serviceNames,value)?value:Object.hasOwn(aliases,value)?aliases[value]:Object.keys(serviceNames).find(key=>serviceNames[key]===value)||'';
export const kinds=Object.freeze(['visit','portfolio_list','portfolio_view','like_add','recommend_click','contact_intent','contact_form','contact_started','contact_success','chat_open','chat_service','chat_form','chat_handoff','chat_success','service_interest','service_success']);
const workKinds=new Set(['portfolio_view','like_add','recommend_click']);
const svcKinds=new Set(['chat_service','service_interest','service_success']);
export const sessionValid=id=>typeof id==='string'&&/^[a-f0-9]{32}$/.test(id);
export const workValid=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9_-]{0,159}$/.test(id);
export function eventShape(kind,session,work='',service=''){
 if(!kinds.includes(kind)||!sessionValid(session))return null;
 if(workKinds.has(kind)?!workValid(work):work!=='')return null;
 if(svcKinds.has(kind)?!Object.hasOwn(serviceNames,service):service!=='')return null;
 return {kind,session,work,service};
}
export function eventId(event){return [event.session,event.kind,event.work,event.service].join('_')}
export const sessionMs=30*60*1000;
export const maxSessionEvents=80;
export const prefKey='nw.journey.preference.v1';
const dateKey=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
export function dayForTime(ms){return dateKey.format(new Date(ms))}
export function sessionFor(old,now,newId){
 const day=dayForTime(now);
 if(old&&sessionValid(old.id)&&old.day===day&&Number.isFinite(old.at)&&now>=old.at&&now-old.at<sessionMs&&Array.isArray(old.sent))
  return {...old,at:now,sent:old.sent.filter(v=>typeof v==='string').slice(0,maxSessionEvents)};
 return {id:newId(),day,at:now,sent:[]};
}
