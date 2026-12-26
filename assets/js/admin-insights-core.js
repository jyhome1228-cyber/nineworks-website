/* Read-only aggregation of existing admin records. No Firebase operations here. */
const origin='https://9works.kr';
const canonicalHost=new Set(['9works.kr','www.9works.kr']);
const keyFormat=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
export function kstDay(value){
 let d;try{d=value?.toDate?.()??(typeof value?.toMillis==='function'?new Date(value.toMillis()):value instanceof Date?value:value?new Date(value):null)}catch{return ''}
 if(!d||!Number.isFinite(d.getTime()))return '';
 const parts=Object.fromEntries(keyFormat.formatToParts(d).filter(p=>p.type!=='literal').map(p=>[p.type,p.value]));
 return parts.year+'-'+parts.month+'-'+parts.day;
}
export function periodDays(period, now=new Date()){
 const end=kstDay(now);if(!end)return [];
 const [y,m,d]=end.split('-').map(Number),today=Date.UTC(y,m-1,d);
 const count=period==='month'?d:period==='today'?1:period==='week'?7:30;
 return Array.from({length:count},(_,i)=>new Date(today-(count-1-i)*86400000).toISOString().slice(0,10));
}
const clean=v=>typeof v==='string'?v.trim():'';
const norm=v=>clean(v).toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
const knownFields=['브랜딩','컴퍼니 빌드','서비스 크리에이팅','패키지 디자인','상세페이지 디자인','제품 이미징','웹사이트 구축','SV 최적화','프로그램 및 시스템','편집·IR 디자인','콘텐츠 디자인','엑시비션 디자인','인쇄·출력 및 제작','운영 및 유지관리','디자이너 컨설팅','협의 필요'];
const alias=new Map(knownFields.map(v=>[norm(v),v]));
for(const [k,v] of Object.entries({branding:'브랜딩',brandidentity:'브랜딩',패키지:'패키지 디자인',package:'패키지 디자인',packagedesign:'패키지 디자인',상세페이지:'상세페이지 디자인',detailpage:'상세페이지 디자인',website:'웹사이트 구축',웹사이트제작:'웹사이트 구축',web:'웹사이트 구축',system:'프로그램 및 시스템',editorial:'편집·IR 디자인',ir:'편집·IR 디자인',content:'콘텐츠 디자인',visual:'제품 이미징',seo:'SV 최적화',컨설팅:'디자이너 컨설팅'}))alias.set(norm(k),v);
export function interestFields(value){
 const parts=(Array.isArray(value)?value:clean(value).split(/[,;\n]+/)).map(clean).filter(Boolean);
 if(!parts.length)return ['미분류'];
 return [...new Set(parts.map(s=>alias.get(norm(s))||'기타 입력'))];
}
function siteURL(value){
 const s=clean(value);if(!s||(!s.startsWith('/')&&!/^https?:\/\//i.test(s)))return null;
 try{const u=new URL(s,origin);return ['http:','https:'].includes(u.protocol)&&canonicalHost.has(u.hostname)&&!u.username&&!u.password?u:null}catch{return null}
}
const validId=id=>/^[a-z0-9][a-z0-9_-]{0,159}$/i.test(id||'');
function fromURL(u,context=false){
 if(!u)return '';
 if(context&&/^\/contact(?:\.html|\/)?$/.test(u.pathname)){const id=u.searchParams.get('work');return validId(id)?id:''}
 if(/^\/portfolio-detail(?:\.html|\/)?$/.test(u.pathname)){const id=u.searchParams.get('work');return validId(id)?id:''}
 if(/^\/portfolio(?:\.html|\/)?$/.test(u.pathname)){for(const k of ['package','preview','local']){const id=u.searchParams.get(k);if(validId(id))return id}}
 return '';
}
export function portfolioReferences(item){
 const ids=new Set(),source=fromURL(siteURL(item.source),true);
 if(source)ids.add(source);
 const detail=clean(item.details).split(/\r?\n/).filter(s=>/^\s*(?:참고\s*링크|reference)\s*:/i.test(s));
 for(const line of detail){const urls=line.slice(line.indexOf(':')+1).match(/https?:\/\/[^\s,<>]+/gi)||[];for(const value of urls){const id=fromURL(siteURL(value));if(id)ids.add(id)}}
 for(const value of [item.reference]){const id=fromURL(siteURL(value));if(id)ids.add(id)}
 return [...ids];
}
export function channelFor(item,service){
 const source=clean(item.source);
 if(/^ADMIN\s*(?:\/|$)/i.test(source))return 'manual';
 if(service==='CHATBOT'||/^CHATBOT(?:\s|\/|$)/i.test(source))return 'chatbot';
 return siteURL(source)?'website':'other';
}
export function insightRecord(item,status,service){
 return {day:kstDay(item.createdAt),status,channel:channelFor(item,service),fields:interestFields(item.projectType),references:portfolioReferences(item)};
}
const increment=(map,key)=>map.set(key,(map.get(key)||0)+1);
const ranked=map=>[...map].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ko'));
export function summarize(records,days=null){
 const wanted=days===null?null:new Set(days),selected=records.filter(r=>!wanted||wanted.has(r.day));
 const channels={website:0,chatbot:0,manual:0,other:0},statuses={new:0,open:0,done:0};
 const fields=new Map(),references=new Map();let linked=0;
 for(const r of selected){
  if(Object.hasOwn(channels,r.channel))channels[r.channel]++;
  if(Object.hasOwn(statuses,r.status))statuses[r.status]++;
  for(const field of new Set(r.fields))increment(fields,field);
  for(const ref of new Set(r.references))increment(references,ref);
  if(r.references.length)linked++;
 }
 return {total:selected.length,channels,statuses,fields:ranked(fields),references:ranked(references),linked,undated:records.filter(r=>!r.day).length};
}
