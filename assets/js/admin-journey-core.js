import {eventShape,eventId,serviceNames,sessionMs} from './journey-core.js?v=20261226.journey7';
import {profiles} from './portfolio-taste-profiles.js?v=20261224.report2';
import {kstDay,periodDays} from './admin-insights-core.js?v=20261226.ops5';
const has=(s,k)=>s.kinds.has(k);
const percent=(a,b)=>b>0?100*a/b:null;
const rank=map=>[...map].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
function millis(v){try{return v?.toMillis?.()??(v instanceof Date?v.getTime():Number.NaN)}catch{return NaN}}
export function aggregateJourney(records,period='week',now=new Date()){
 const days=new Set(periodDays(period,now)),sessions=new Map(),seen=new Set(),view=new Map(),likes=new Map(),recommended=new Map(),styles=new Map(),accepted=[];let classifiedLikes=0;
 for(const row of records){
  const event=eventShape(row.kind,row.session,row.work,row.service),stamp=millis(row.createdAt);
  if(!event||!Number.isFinite(stamp)||stamp>now.getTime()+300000||!days.has(kstDay(new Date(stamp))))continue;
  const id=eventId(event);if(seen.has(id))continue;seen.add(id);
  const s=sessions.get(event.session)||{kinds:new Set(),interest:new Set(),success:new Set(),last:0};
  s.kinds.add(event.kind);s.last=Math.max(s.last,stamp);
  if(event.kind==='service_interest'||event.kind==='chat_service')s.interest.add(event.service);
  if(event.kind==='service_success'){s.interest.add(event.service);s.success.add(event.service)}
  sessions.set(event.session,s);
  accepted.push(event);
 }
 for(const event of accepted){
  if(!has(sessions.get(event.session),'visit'))continue;
  const map=event.kind==='portfolio_view'?view:event.kind==='like_add'?likes:event.kind==='recommend_click'?recommended:null;
  if(map)map.set(event.work,(map.get(event.work)||0)+1);
  if(event.kind==='like_add'&&Object.hasOwn(profiles,event.work)){
   const tags=[...new Set(profiles[event.work].styles||[])].filter(v=>typeof v==='string'&&v);
   if(tags.length){classifiedLikes++;for(const tag of tags)styles.set(tag,(styles.get(tag)||0)+1)}
  }
 }
 const rows=[...sessions.values()].filter(s=>has(s,'visit'));
 const count=fn=>rows.filter(fn).length;
 const n=rows.length,detail=count(s=>has(s,'portfolio_view')),liked=count(s=>has(s,'like_add')),reco=count(s=>has(s,'recommend_click'));
 const success=s=>has(s,'contact_success')||has(s,'chat_success');
 const completed=count(success),viewConverted=count(s=>has(s,'portfolio_view')&&success(s)),likeConverted=count(s=>has(s,'like_add')&&success(s));
 const contact=count(s=>has(s,'contact_form')),contactStarted=count(s=>has(s,'contact_form')&&has(s,'contact_started')),contactConverted=count(s=>has(s,'contact_form')&&has(s,'contact_success'));
 const chat=count(s=>has(s,'chat_open')),chatService=count(s=>has(s,'chat_open')&&has(s,'chat_service')),chatForm=count(s=>has(s,'chat_open')&&(has(s,'chat_form')||has(s,'chat_handoff'))),chatDone=count(s=>has(s,'chat_open')&&has(s,'chat_success'));
 const settled=rows.filter(s=>has(s,'chat_open')&&now.getTime()-s.last>=sessionMs);
 const noForm=settled.filter(s=>!has(s,'chat_form')&&!has(s,'chat_handoff')&&!has(s,'chat_success')).length;
 const noSuccess=settled.filter(s=>(has(s,'chat_form')||has(s,'chat_handoff'))&&!has(s,'chat_success')).length;
 const fields=Object.entries(serviceNames).map(([key,label])=>{
  const interest=count(s=>s.interest.has(key)),done=count(s=>s.success.has(key));return {key,label,interest,done,ratio:percent(done,interest)}
 }).filter(x=>x.interest||x.done).sort((a,b)=>b.interest-a.interest||b.done-a.done);
 return {n,detail,liked,reco,completed,conversion:percent(completed,n),viewConverted,likeConverted,contact,contactStarted,contactConverted,chat,chatService,chatForm,chatDone,noForm,noSuccess,settled: settled.length,view:rank(view),likes:rank(likes),recommended:rank(recommended),styles:rank(styles),classifiedLikes,likeRecords:[...likes.values()].reduce((a,n)=>a+n,0),fields};
}
