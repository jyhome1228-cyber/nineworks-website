import {onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js';
import {collection,doc,onSnapshot,query,where,updateDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
import {auth,db,firebaseConfigReady} from './firebase-client.js';
import {SERVICE,fields,experienceLevels,reviewLabels,collaborationLabels,readPartner,filterPartners,safePortfolio} from './partner-network-core.js?v=20261226.1';

const root=document.querySelector('#nw-partner-admin');
const admin=()=>auth?.currentUser?.email?.toLowerCase()==='info@9works.kr';
if(root){
 const list=root.querySelector('[data-pn-list]'),status=root.querySelector('[data-pn-list-status]'),dashboard=document.querySelector('[data-pn-dashboard]');
 const filters=Object.fromEntries([...root.querySelectorAll('[data-pn-filter]')].map(el=>[el.dataset.pnFilter,el]));
 const el=(tag,text='',cls='')=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
 const pairs=arr=>arr.map(x=>[x,x]);
 const fill=(select,items)=>{const old=select.value;select.replaceChildren(...items.map(([value,label])=>{const opt=el('option',label);opt.value=value;return opt}));if([...select.options].some(o=>o.value===old))select.value=old};
 const all=[['all','전체']];
 fill(filters.review,[...all,...Object.entries(reviewLabels)]);fill(filters.experience,[...all,...pairs([...experienceLevels,'미입력'])]);fill(filters.collaboration,[...all,...Object.entries(collaborationLabels)]);fill(filters.skill,[...all,...pairs(fields)]);
 let rows=[],unsubscribe=null,ready=false,epoch=0;
 const drafts=new Map(),expanded=new Set(),saving=new Set(),messages=new Map();
 const date=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
 const metric=(key,value)=>root.querySelector('[data-pn-metric="'+key+'"]').textContent=value;
 function count(){
  const active=rows.filter(x=>!x.archived),fmt=n=>n.toLocaleString('ko-KR');
  for(const [k,v] of Object.entries({total:active.length,pending:active.filter(x=>x.review==='pending').length,review:active.filter(x=>x.review==='review').length,approved:active.filter(x=>x.review==='approved').length}))metric(k,ready?fmt(v):'—');
  if(ready&&admin())window.NW_ADMIN_PARTNER_COUNTS={pending:active.filter(x=>x.review==='pending').length};else delete window.NW_ADMIN_PARTNER_COUNTS;window.dispatchEvent(new Event('nw-admin-partner-metrics'));
  if(dashboard)dashboard.textContent=ready?'전체 '+fmt(active.length)+'건 · 검토 대기 '+fmt(active.filter(x=>x.review==='pending').length)+'건':'파트너 등록 기록 연결 중 또는 연결 실패';
 }
 function field(grid,label,value){const div=el('div');div.append(el('dt',label),el('dd',value||'미입력'));grid.append(div)}
 function record(r,duplicates){
  const card=el('article','','pn-admin-record');const details=el('details');details.open=expanded.has(r.id);
  const summary=el('summary');const caption=el('div','','pn-record-caption');caption.append(el('strong',r.name||'이름 미입력'),el('span',r.email||'이메일 미입력'),el('span',r.skills.join(' / ')||'분야 미입력'));
  const meta=el('div','','pn-record-meta');meta.append(el('span',reviewLabels[r.review],'pn-record-tag'),el('span',collaborationLabels[r.collaboration],'pn-record-tag'),el('span',r.isNew?'신규 양식':'기존 등록'),el('span',r.created?date.format(r.created):'일자 미입력'));
  summary.append(caption,meta);details.append(summary);
  const body=el('div','','pn-record-body');const grid=el('dl','','pn-record-grid');
  for(const [label,v] of [['소속',r.company],['연락처',r.phone],['활동 형태',r.workType],['경력',r.experience],['주력 분야',r.primary],['협업 방식',r.mode],['활동 지역',r.region],['신청 시 협업 가능 상태',r.availability],['시작 가능일',r.availableFrom],['활용 도구',r.tools],['원본 접수 경로',r.source],['접수 ID',r.id]])field(grid,label,v);
  const portfolio=el('div');portfolio.append(el('dt','포트폴리오'));const dd=el('dd');const href=safePortfolio(r.portfolio);if(href){const a=el('a','포트폴리오 열기');a.href=href;a.target='_blank';a.rel='noopener noreferrer';dd.append(a)}else dd.textContent=r.portfolio||'미입력';portfolio.append(dd);grid.append(portfolio);body.append(grid);
  if(duplicates>1)body.append(el('p','같은 이메일의 접수 '+duplicates+'건이 있습니다. 기존 데이터는 자동 병합하지 않습니다.','pn-record-note'));
  if(r.introduction)body.append(el('h4','주요 경험 및 협업 가능 업무'),el('p',r.introduction,'pn-record-copy'));
  const original=el('details','','pn-record-original');original.append(el('summary','원본 접수 내용'),el('pre',r.details||'원본 추가 내용 없음'));body.append(original);
  if(r.archived){body.append(el('p','보관된 접수 기록입니다. 이 화면에서는 변경할 수 없습니다.','pn-record-note'))}
  else{
   const form=el('form','','pn-record-edit'),review=el('select'),collab=el('select'),note=el('textarea');note.rows=3;note.maxLength=2000;note.placeholder='검토 결과, 연락 이력, 프로젝트 적합성 등';
   fill(review,Object.entries(reviewLabels).filter(([k])=>k!=='legacy'||r.review==='legacy'));fill(collab,Object.entries(collaborationLabels));
   const d=drafts.get(r.id)||{review:r.review,collaboration:r.collaboration,note:r.note};review.value=d.review;collab.value=d.collaboration;note.value=d.note;
   const label=(t,e)=>{const l=el('label',t);l.append(e);return l};form.append(label('검토 상태',review),label('협업 상태',collab),label('내부 메모',note));
   const footer=el('div','','pn-record-actions'),btn=el('button',saving.has(r.id)?'저장 중…':'변경 사항 저장','nw-admin-button'),msg=el('span',messages.get(r.id)||'');msg.setAttribute('role','status');btn.type='submit';btn.disabled=saving.has(r.id);footer.append(btn,msg);form.append(footer);
   const draft=()=>{drafts.set(r.id,{review:review.value,collaboration:collab.value,note:note.value});messages.delete(r.id);msg.textContent='저장되지 않은 변경 사항'};
   form.addEventListener('input',draft);
   form.addEventListener('submit',async e=>{
    e.preventDefault();if(!admin()||saving.has(r.id)||!ready)return;
    const current=rows.find(x=>x.id===r.id);if(!current||current.archived)return;
    const value={review:review.value,collaboration:collab.value,note:note.value.trim()};if(!Object.hasOwn(reviewLabels,value.review)||!Object.hasOwn(collaborationLabels,value.collaboration))return;
    if(value.review==='legacy'&&current.review!=='legacy')return;
    if(value.review==='approved'&&current.review!=='approved'&&!window.confirm('이 등록 건을 내부 승인 상태로 변경할까요? 회원 권한은 변경되지 않습니다.'))return;
    const patch={partnerCollaboration:value.collaboration,partnerReviewNote:value.note,partnerReviewUpdatedAt:serverTimestamp()};if(value.review!=='legacy')patch.partnerReview=value.review;
    drafts.set(r.id,value);saving.add(r.id);messages.set(r.id,'저장 중…');render();
    const session=epoch;
    try{await updateDoc(doc(db,'inquiries',r.id),patch);if(session!==epoch)return;drafts.delete(r.id);messages.set(r.id,'저장 완료')}
    catch{if(session!==epoch)return;messages.set(r.id,'저장 실패 · 입력 내용 유지')}
    finally{if(session===epoch){saving.delete(r.id);render()}}
   });
   if(saving.has(r.id))for(const c of form.elements)c.disabled=true;
   body.append(form);
  }
  details.append(body);details.addEventListener('toggle',()=>{if(details.open)expanded.add(r.id);else expanded.delete(r.id)});card.append(details);return card;
 }
 function render(){
  if(!ready||!admin())return;
  count();const values=Object.fromEntries(Object.entries(filters).map(([k,e])=>[k,e.value]));const filtered=filterPartners(rows,values);
  status.textContent=filtered.length.toLocaleString('ko-KR')+'건 · 최근 접수순';
  const duplicates=new Map();for(const r of rows){if(r.email){const key=r.email.toLowerCase();duplicates.set(key,(duplicates.get(key)||0)+1)}}
  list.replaceChildren(...filtered.map(r=>record(r,duplicates.get(r.email.toLowerCase())||0)));
  if(!filtered.length)list.append(el('p','조건에 해당하는 파트너 등록 기록이 없습니다.','pn-record-note'));
 }
 function clear(){epoch++;if(unsubscribe)unsubscribe();unsubscribe=null;ready=false;rows=[];drafts.clear();expanded.clear();saving.clear();messages.clear();list.replaceChildren();count();status.textContent='관리자 연결 확인 중'}
 for(const control of Object.values(filters))control.addEventListener(control.type==='search'?'input':'change',render);
 document.addEventListener('click',e=>{const b=e.target.closest('[data-pn-quick-filter]');if(!b||!ready||!admin())return;for(const [key,control] of Object.entries(filters))control.value=key==='search'?'':'all';filters.review.value=b.dataset.pnQuickFilter;render()});
 if(!auth||!db||!firebaseConfigReady){status.textContent='데이터 연결 설정을 확인해 주세요.'}
 else onAuthStateChanged(auth,()=>{
  clear();if(!admin())return;
  status.textContent='파트너 등록 기록 불러오는 중';const session=epoch;
  unsubscribe=onSnapshot(query(collection(db,'inquiries'),where('service','==',SERVICE)),snap=>{
   if(session!==epoch||!admin())return;
   rows=snap.docs.map(s=>readPartner({...s.data(),id:s.id}));ready=true;
   const skillOptions=[...new Set([...fields,...rows.flatMap(r=>r.skills)])];fill(filters.skill,[...all,...pairs(skillOptions)]);fill(filters.experience,[...all,...pairs([...new Set([...experienceLevels,...rows.map(r=>r.experience).filter(Boolean),'미입력'])])]);render();
  },()=>{if(session!==epoch)return;ready=false;rows=[];list.replaceChildren();count();status.textContent='등록 정보를 불러오지 못했습니다. 관리자 권한과 연결을 확인한 후 새로고침해 주세요.'});
 });
}
