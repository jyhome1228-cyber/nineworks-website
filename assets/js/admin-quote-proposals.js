import {auth,db} from './firebase-client.js';
import {onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js';
import {collection,doc,getDocFromServer,getDocsFromServer,setDoc,writeBatch,serverTimestamp} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
import {HOWLIM,VALID_ID,portalKey,quotePath,scopeToText,textToScope,cleanProposal,publicProposalRecord,proposalWithDefaults,won,vat} from './proposal-content.js?v=20261229.10';
const el=document.querySelector('[data-admin-panel=proposals]');
const statuses={ready:'제안 준비',sent:'전달 완료',review:'검토 중',won:'수주 확정',closed:'종료',archived:'보관'};
const legacy=['airrex','brownrice','daz','iskey','lumiel','migung365','myv','orientgroup','rpbio','s2h','welcare'];
const titles={migung365:'미궁365',myv:'MyV',orientgroup:'ORIENT GROUP'};
const seed={id:'howlim',kind:'managed',title:HOWLIM.title,client:HOWLIM.client,status:'ready',owner:'NINEWORKS',proposal:HOWLIM,url:quotePath('howlim')};
const fallback=()=>[seed,...legacy.map(id=>({id,kind:'linked',title:titles[id]||id.toUpperCase(),url:'/proposal/'+id+'/',status:'ready'}))];
let records=fallback(),selected='howlim',admin=false,connected=false,dirty=false,busy=false,serial=0;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL=v=>{if(!String(v??'').trim())return '';try{const u=new URL(v,location.origin);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
const $=s=>el.querySelector(s);
el.classList.add('nwq');
el.innerHTML=`<div class="q-top"><h2>견적 및 제안서</h2><div class="q-actions"><button type="button" data-action="reload">새로고침</button><button type="button" data-action="link">기존 링크 등록</button><button type="button" class="q-primary" data-action="new">+ 새 제안서</button></div></div><p class="q-status" role="status" data-q-status>관리자 연결 확인 중</p><div class="q-workspace"><aside class="q-rail"><div class="q-filters"><input type="search" aria-label="제안서 검색" placeholder="브랜드·고객 검색" data-search><select aria-label="제안 상태 필터" data-filter><option value="">모든 상태</option>${Object.entries(statuses).map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')}</select><span class="q-help" data-count></span></div><div class="q-list"></div></aside><section class="q-editor"></section></div>`;
function status(message,error=false){$('[data-q-status]').textContent=message;$('[data-q-status]').dataset.error=String(error)}
function controls(){el.querySelectorAll('[data-action=new],[data-action=link],[data-action=save],[data-action=publish],[data-action=draft]').forEach(b=>b.disabled=!admin||!connected||busy)}
function list(){
 const q=$('[data-search]').value.trim().toLowerCase(),f=$('[data-filter]').value;
 const items=records.filter(r=>(!f||r.status===f)&&(!q||[r.title,r.client,r.id,r.owner].join(' ').toLowerCase().includes(q)));
 $('[data-count]').textContent=items.length+'건';
 $('.q-list').innerHTML=items.map(r=>`<button type="button" data-id="${esc(r.id)}" aria-pressed="${selected===r.id}"><b>${esc(r.title||r.id)}</b><span>${esc(statuses[r.status]||statuses.ready)}${r.kind==='managed'&&r.proposal?' · '+won(r.proposal.amount):''}</span></button>`).join('')||'<p class="q-empty">조건에 맞는 제안서가 없습니다.</p>';
}
function render(){
 list();const r=records.find(x=>x.id===selected);const panel=$('.q-editor');
 if(!r){panel.innerHTML='<p class="q-empty">제안서를 선택해 주세요.</p>';return}
 const managed=r.kind==='managed',p=proposalWithDefaults(r.id,r.proposal||{}),url=managed?quotePath(r.id):r.url;
 panel.innerHTML=`<form data-q-form><h3>${esc(r.title||'새 제안서')}</h3><div class="q-actions">${url&&safeURL(url)?`<a class="q-button" href="${esc(safeURL(url))}" target="_blank" rel="noopener">고객 화면 열기</a><button type="button" data-action="copy">링크 복사</button>`:''}</div><p class="q-link">${esc(safeURL(url)||'')}</p><p class="q-help">${managed?(r.publishedAt?'저장 및 고객 화면 반영을 누르면 전달용 링크도 갱신됩니다. 내부 메모는 비공개입니다.':r.id==='howlim'?'초기 하울림 제안서가 링크로 제공됩니다. 저장 및 고객 화면 반영을 누르면 수정본이 전달됩니다.':'저장 및 고객 화면 반영 전까지 새 링크는 열리지 않습니다.'):'기존 외부 제안서 링크와 내부 진행 정보를 관리합니다.'}</p>
 <div class="q-grid"><label>제안서명<input name="title" required maxlength="150" value="${esc(r.title)}"></label><label>고객사<input name="client" maxlength="150" value="${esc(r.client)}"></label><label>상태<select name="status">${Object.entries(statuses).map(([k,v])=>`<option value="${k}" ${r.status===k?'selected':''}>${v}</option>`).join('')}</select></label><label>담당자<input name="owner" value="${esc(r.owner)}"></label><label>전달일<input name="sentDate" type="date" value="${esc(r.sentDate)}"></label>${managed?'<label>제안일<input name="date" type="date" required value="'+esc(p.date)+'"></label>':'<label>제안서 URL<input name="url" required value="'+esc(r.url)+'"></label>'}</div>
 ${managed?`<div class="q-section">고객 전달용 내용</div><label>프로젝트명<input name="project" required value="${esc(p.project)}"></label><label>영문 설명<input name="subtitle" value="${esc(p.subtitle)}"></label><label>문의 사항 (## 제목, 아래 줄에 내용을 작성)<textarea name="inquiry" rows="8">${esc(scopeToText(p.inquiry))}</textarea></label><label>제안 개요<textarea name="summary" rows="4">${esc(p.summary)}</textarea></label><label>제안 방향 (## 제목, 아래 줄에 설명을 작성)<textarea name="approach" rows="6">${esc(scopeToText(p.approach))}</textarea></label><label>${r.id==='howlim'?'브랜드 주요 키워드':'초기 브랜드 무드 제안'} (## 제목, 아래 줄에 설명을 작성)<textarea name="moods" rows="9">${esc(scopeToText(p.moods))}</textarea></label><label>${r.id==='howlim'?'키워드 제안 안내':'브랜드 무드 제안 안내'}<textarea name="moodNote" rows="3">${esc(p.moodNote)}</textarea></label><label>업무 범위 (## 제목, 아래 줄에 업무를 한 줄씩 작성)<textarea name="scope" rows="15" required>${esc(scopeToText(p.sections))}</textarea></label><div class="q-grid"><label>공급가액 (원)<input name="amount" type="number" min="0" max="10000000000" step="1" required value="${esc(p.amount??0)}"></label><label>예상 진행 기간<input name="weeks" value="${esc(p.weeks)}"></label></div><p class="q-total" data-q-total></p><label>결제 조건<input name="payment" value="${esc(p.payment)}"></label><label>프로젝트 진행 일정 (한 줄에 하나 · 날짜 | 제목 | 설명 형식 지원)<textarea name="schedule" rows="9">${esc((p.schedule||[]).join('\n'))}</textarea></label><label>견적 조건 및 별도 비용 (한 줄에 하나)<textarea name="terms" rows="6">${esc((p.terms||[]).join('\n'))}</textarea></label>`:`<label>업무 범위<textarea name="workScope" rows="6">${esc(r.workScope)}</textarea></label>`}
 <div class="q-section">내부 관리 · 고객 화면 비공개</div><label>내부 메모<textarea name="memo" rows="4" placeholder="견적 회신, 미팅 내용, 후속 연락">${esc(r.memo)}</textarea></label><div class="q-actions">${managed?'<button type="button" data-action="draft">초안만 저장</button><button type="submit" class="q-primary" data-action="publish">저장 및 고객 화면 반영</button>':'<button type="submit" class="q-primary" data-action="save">저장</button>'}</div></form>`;
 dirty=false;total();controls();
}
function total(){const input=$('[name=amount]'),out=$('[data-q-total]');if(input&&out){const n=Number(input.value);out.textContent=Number.isSafeInteger(n)&&n>=0?'VAT '+won(vat(n))+' · 합계 '+won(n+vat(n)):'금액을 확인해 주세요.'}}
function allowLeave(){return !dirty||confirm('저장하지 않은 변경사항이 있습니다. 이동할까요?')}
function merge(docs){const m=new Map(fallback().map(r=>[r.id,r]));for(const r of docs){const old=m.get(r.id)||{};m.set(r.id,{...old,...r,kind:r.kind||old.kind||'linked',title:r.title||old.title||r.id,status:r.status||old.status||'ready',url:r.url||old.url||''})}return [...m.values()]}
async function reload(){if(!admin||!db)return;const token=++serial;connected=false;controls();status('제안서 목록 연결 중');try{
 const snap=await getDocsFromServer(collection(db,'proposalRegistry'));if(token!==serial||!admin)return;
 records=merge(snap.docs.map(d=>({...d.data(),id:d.id})));connected=true;status('제안서 관리 연결됨');render();
 }catch(e){if(token!==serial||!admin)return;connected=false;status('관리 정보에 연결하지 못했습니다. 로그인 또는 Firebase 권한을 확인한 뒤 새로고침해 주세요.',true);controls();console.warn(e)}}
function today(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul'}).format(new Date())}
function create(kind){if(!connected||!allowLeave())return;const title=prompt('제안서명 또는 브랜드명');if(!title?.trim())return;let id;
 if(kind==='managed'){id=prompt('공유 주소에 사용할 영문 ID (예: my-brand)');if(!id||!VALID_ID.test(id)||records.some(x=>x.id===id)){status('중복되지 않은 영문 소문자·숫자·하이픈 ID를 입력해 주세요.',true);return}}
 else{id='manual-'+(crypto.randomUUID?crypto.randomUUID():Date.now())}
 let url=kind==='managed'?quotePath(id):prompt('기존 제안서 주소');if(!url||!safeURL(url)){status('정상적인 URL을 입력해 주세요.',true);return}
 const r={id,title:title.trim(),client:title.trim(),kind,status:'ready',owner:'NINEWORKS',url,...(kind==='managed'?{proposal:{title:title.trim(),client:title.trim(),project:'통합 제안',date:today(),amount:0,weeks:'',sections:[],terms:[],schedule:[],payment:'계약금 40% / 중도금 30% / 잔금 30%'}}:{})};records.unshift(r);selected=id;render();dirty=true;status('새 제안서 초안입니다. 저장 후 관리 목록에 등록됩니다.')}
async function save(publish=false){
 if(!admin||!connected||busy)return;const r=records.find(x=>x.id===selected),f=$('[data-q-form]');if(!r||!f||!f.reportValidity())return;
 const form=Object.fromEntries(new FormData(f));const managed=r.kind==='managed';let proposal;
 if(managed){try{proposal=cleanProposal({...form,inquiry:textToScope(form.inquiry),approach:textToScope(form.approach),moods:textToScope(form.moods),sections:textToScope(form.scope),terms:form.terms.split(/\r?\n/),schedule:form.schedule.split(/\r?\n/)});if(!proposal.sections.length)throw new Error('업무 범위를 입력하세요.');}catch(e){status(e.message,true);return}}
 const url=managed?quotePath(r.id):safeURL(form.url);if(!url){status('링크를 확인해 주세요.',true);return}
 if(publish&&(!managed||!confirm('고객 전달용 화면에 현재 내용을 반영할까요? 내부 메모는 공개되지 않습니다.')))return;
 const patch={kind:r.kind,title:form.title,client:form.client,status:form.status,owner:form.owner,sentDate:form.sentDate,memo:form.memo,url,updatedAt:serverTimestamp(),...(managed?{proposal,workScope:form.scope}:{workScope:form.workScope})};
 const token=serial;busy=true;controls();status('저장 중');let verified=true;
 try{
  const privateRef=doc(db,'proposalRegistry',r.id);
  if(publish){
    const publicRef=doc(db,'clientPortals',portalKey(r.id));
    const batch=writeBatch(db);batch.set(privateRef,{...patch,publishedAt:serverTimestamp()},{merge:true});
    batch.set(publicRef,publicProposalRecord(proposal,serverTimestamp()));
    await batch.commit();
    // Read back the server snapshot to avoid showing a success state for unverified public data.
    try{const snapshot=await getDocFromServer(publicRef);const data=snapshot.data();verified=data?.enabled===true&&data?.kind==='quoteProposal'&&JSON.stringify(cleanProposal(data.proposal))===JSON.stringify(proposal)}catch{verified=false}
  }
  else await setDoc(privateRef,patch,{merge:true});
  if(token!==serial||!admin)return;
  Object.assign(r,patch,{...(publish?{publishedAt:new Date()}:{} )});dirty=false;list();status(publish?(verified?'저장 완료 · 고객 전달본 서버 확인 완료':'저장 완료 · 고객 전달본 확인이 지연되고 있습니다. 링크에서 확인해 주세요.'):'내부 초안 저장 완료',publish&&!verified);if(publish)render();
 }catch(e){if(token===serial&&admin)status('저장 실패: Firebase 권한 및 네트워크를 확인해 주세요.',true);console.warn(e)}finally{busy=false;controls()}
}
el.addEventListener('input',e=>{if(e.target.matches('[data-search]'))list();else if(e.target.closest('[data-q-form]')){dirty=true;total()}});
el.addEventListener('change',e=>{if(e.target.matches('[data-filter]'))list();else if(e.target.closest('[data-q-form]'))dirty=true});
el.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||busy)return;if(b.dataset.id){if(b.dataset.id!==selected&&allowLeave()){selected=b.dataset.id;render()}return}
 switch(b.dataset.action){case 'reload':if(allowLeave())reload();break;case 'new':create('managed');break;case 'link':create('linked');break;case 'draft':save(false);break;case 'copy':{const r=records.find(x=>x.id===selected);const u=safeURL(r.kind==='managed'?quotePath(r.id):r.url);try{await navigator.clipboard.writeText(u);status('링크 복사 완료')}catch{prompt('링크를 복사하세요.',u)}break}}
});
el.addEventListener('submit',e=>{if(e.target.matches('[data-q-form]')){e.preventDefault();save(records.find(x=>x.id===selected)?.kind==='managed')}});
window.addEventListener('beforeunload',e=>{if(dirty&&admin){e.preventDefault();e.returnValue=''}});
render();
if(auth&&db)onAuthStateChanged(auth,user=>{admin=user?.email?.toLowerCase()==='info@9works.kr';connected=false;serial++;if(admin)reload();else{records=fallback();selected='howlim';status('관리자 로그인 필요');render();controls()}});
else status('Firebase 연결 설정을 확인해 주세요.',true);

