import { HOWLIM, VALID_ID, portalKey, cleanProposal, proposalWithDefaults, won, vat } from './proposal-content.js?v=20261229.10';
const id=document.body.dataset.proposalId||new URLSearchParams(location.search).get('id')||'';
const root=document.querySelector('#proposal-root');
const note=document.querySelector('#proposal-notice');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list=values=>values.map(v=>'<li>'+esc(v)+'</li>').join('');
const scheduleItems=values=>values.map(v=>{
  const parts=v.split(' | ');
  return parts.length>=3?`<li class="dated-step"><span class="step-date">${esc(parts[0])}</span><h3>${esc(parts[1])}</h3><p>${esc(parts.slice(2).join(' | '))}</p></li>`:'<li>'+esc(v)+'</li>';
}).join('');
function render(raw){
  const p=cleanProposal(proposalWithDefaults(id,raw));const m=vat(p.amount);
  document.title=p.title+' | 견적 제안 · NINEWORKS';
  root.innerHTML=`<section class="hero"><div class="wrap hero-grid"><div><p class="eyebrow">NINEWORKS PROJECT PROPOSAL</p><h1>${esc(p.title)}</h1><p class="subtitle">${esc(p.subtitle)}</p><h2 class="project">${esc(p.project)}</h2>${!p.inquiry.length&&p.summary?`<p class="summary">${esc(p.summary)}</p>`:''}</div><dl class="facts"><div><dt>의뢰사</dt><dd>${esc(p.client)}</dd></div><div><dt>제안일</dt><dd>${esc(p.date)}</dd></div><div><dt>제안사</dt><dd>NINEWORKS</dd></div><div><dt>예상 기간</dt><dd>${esc(p.weeks)}</dd></div></dl></div></section>${p.inquiry.length?`<section class="wrap part inquiry" id="inquiry"><h2>문의 사항</h2><div class="inquiry-grid">${p.inquiry.map((s,i)=>`<article><h3>${esc(s.title)}</h3>${i===0?s.items.map(v=>'<p>'+esc(v)+'</p>').join(''):'<ul>'+list(s.items)+'</ul>'}</article>`).join('')}</div></section>`:''}${(p.approach.length||(p.inquiry.length&&p.summary))?`<section class="wrap part" id="approach"><h2>제안 방향</h2>${p.inquiry.length&&p.summary?`<p class="summary approach-lead">${esc(p.summary)}</p>`:''}<div class="approach-grid">${p.approach.map(s=>`<article><h3>${esc(s.title)}</h3>${s.items.map(v=>'<p>'+esc(v)+'</p>').join('')}</article>`).join('')}</div></section>`:''}${p.moods.length?`<section class="wrap part moods" id="moods"><h2>${id==='howlim'?'브랜드 주요 키워드 (예상)':'초기 브랜드 무드 제안'}</h2><div class="mood-grid">${p.moods.map(s=>`<article><h3>${esc(s.title)}</h3>${s.items.map(v=>'<p>'+esc(v)+'</p>').join('')}</article>`).join('')}</div>${p.moodNote?`<p class="mood-note">${esc(p.moodNote)}</p>`:''}</section>`:''}<section class="wrap part" id="scope"><h2>업무 범위</h2><div class="scope">${p.sections.map(s=>`<article><h3>${esc(s.title)}</h3><ul>${list(s.items)}</ul></article>`).join('')}</div></section>${p.schedule.length?`<section class="wrap part schedule" id="schedule"><h2>프로젝트 진행 일정</h2><ol class="${p.schedule.every(v=>v.split(' | ').length>=3)?'dated-schedule':''}">${scheduleItems(p.schedule)}</ol><p>예상 진행 기간: ${esc(p.weeks)} · 세부 일정은 오픈 준비 상황과 협의에 맞추어 조정합니다.</p></section>`:''}<section class="wrap part" id="estimate"><h2>통합 견적</h2><div class="estimate"><div class="money"><span>공급가액 (VAT 별도)</span><strong>${won(p.amount)}</strong><dl><div><dt>부가가치세</dt><dd>${won(m)}</dd></div><div><dt>총 계약금액</dt><dd>${won(p.amount+m)}</dd></div></dl></div><div class="payment"><h3>결제 및 진행 조건</h3><p>${esc(p.payment)}</p><p>예상 기간: ${esc(p.weeks)}</p><p>전체 범위에 대한 통합 용역비이며, 항목별 금액을 별도로 구분하지 않습니다.</p></div></div></section><section class="wrap part terms"><h2>견적 조건 및 별도 비용</h2><ul>${list(p.terms)}</ul></section>`;
  note.hidden=true;root.hidden=false;document.querySelector('.print').disabled=false;
  if(id==='howlim')document.dispatchEvent(new CustomEvent('howlim:proposal-ready',{detail:p}));
  const directionLink=document.querySelector('[data-approach-link]');if(directionLink)directionLink.hidden=!(p.approach.length||(p.inquiry.length&&p.summary));
  const inquiryLink=document.querySelector('[data-inquiry-link]');if(inquiryLink)inquiryLink.hidden=!p.inquiry.length;
}
document.querySelector('.print').addEventListener('click',()=>window.print());
if(id==='howlim')render(HOWLIM);
if(!VALID_ID.test(id)){note.hidden=false;note.textContent='제안서 주소를 확인해 주세요.';}
else {
  // A server-backed document listener updates the open client page after a publish.
  // A missing/unpublished document can be denied by the existing portal rules;
  // retry only while the page is visible, so the first publish becomes visible too.
  let unsubscribe=null,retry=null,starting=false,delay=4000,lastData='',lastPublished=false;
  function showMissing(){
    if(id!=='howlim'&&!lastPublished){note.hidden=false;note.textContent='아직 전달되지 않았거나 연결할 수 없는 제안서입니다. 담당자에게 확인해 주세요.';}
  }
  function scheduleRetry(){
    if(document.hidden||retry)return;
    retry=setTimeout(()=>{retry=null;connect()},delay);
    delay=Math.min(delay*2,30000);
  }
  function stop(){
    if(unsubscribe){unsubscribe();unsubscribe=null;}
    if(retry){clearTimeout(retry);retry=null;}
  }
  async function connect(){
    if(starting||unsubscribe||document.hidden)return;
    starting=true;
    try{
      const [{db},{doc,onSnapshot}]=await Promise.all([import('./firebase-client.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')]);
      if(!db)throw new Error('Firebase unavailable');
      unsubscribe=onSnapshot(doc(db,'clientPortals',portalKey(id)),{includeMetadataChanges:true},snapshot=>{
        if(snapshot.metadata.fromCache)return;
        const data=snapshot.data();
        if(data?.enabled===true&&data?.kind==='quoteProposal'&&data?.proposal){
          try{const next=JSON.stringify(cleanProposal(proposalWithDefaults(id,data.proposal)));
            if(next!==lastData){render(data.proposal);lastData=next;}
            lastPublished=true;delay=4000;
          }catch(error){console.warn('Proposal data invalid',error);showMissing();}
        }else{showMissing();}
      },()=>{unsubscribe=null;showMissing();scheduleRetry();});
    }catch{showMissing();scheduleRetry();}
    finally{starting=false;}
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else{delay=4000;connect();}});
  window.addEventListener('online',()=>{stop();delay=4000;connect();});
  connect();
}
