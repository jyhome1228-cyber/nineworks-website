import { HOWLIM, VALID_ID, portalKey, cleanProposal, won, vat } from './proposal-content.js';
const id=document.body.dataset.proposalId||new URLSearchParams(location.search).get('id')||'';
const root=document.querySelector('#proposal-root');
const note=document.querySelector('#proposal-notice');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list=values=>values.map(v=>'<li>'+esc(v)+'</li>').join('');
function render(raw){
  const p=cleanProposal(raw);const m=vat(p.amount);
  document.title=p.title+' | 견적 제안 · NINEWORKS';
  root.innerHTML=`<section class="hero"><div class="wrap hero-grid"><div><p class="eyebrow">NINEWORKS PROJECT PROPOSAL</p><h1>${esc(p.title)}</h1><p class="subtitle">${esc(p.subtitle)}</p><h2 class="project">${esc(p.project)}</h2><p class="summary">${esc(p.summary)}</p></div><dl class="facts"><div><dt>의뢰사</dt><dd>${esc(p.client)}</dd></div><div><dt>제안일</dt><dd>${esc(p.date)}</dd></div><div><dt>제안사</dt><dd>NINEWORKS</dd></div><div><dt>예상 기간</dt><dd>${esc(p.weeks)}</dd></div></dl></div></section><section class="wrap part" id="scope"><h2>업무 범위</h2><div class="scope">${p.sections.map(s=>`<article><h3>${esc(s.title)}</h3><ul>${list(s.items)}</ul></article>`).join('')}</div></section>${p.schedule.length?`<section class="wrap part schedule" id="schedule"><h2>프로젝트 진행 순서</h2><ol>${list(p.schedule)}</ol><p>예상 진행 기간: ${esc(p.weeks)} · 세부 일정은 착수 후 협의해 확정합니다.</p></section>`:''}<section class="wrap part" id="estimate"><h2>통합 견적</h2><div class="estimate"><div class="money"><span>공급가액 (VAT 별도)</span><strong>${won(p.amount)}</strong><dl><div><dt>부가가치세</dt><dd>${won(m)}</dd></div><div><dt>총 계약금액</dt><dd>${won(p.amount+m)}</dd></div></dl></div><div class="payment"><h3>결제 및 진행 조건</h3><p>${esc(p.payment)}</p><p>예상 기간: ${esc(p.weeks)}</p><p>전체 범위에 대한 통합 용역비이며, 항목별 금액을 별도로 구분하지 않습니다.</p></div></div></section><section class="wrap part terms"><h2>견적 조건 및 별도 비용</h2><ul>${list(p.terms)}</ul></section>`;
  note.hidden=true;root.hidden=false;document.querySelector('.print').disabled=false;
}
document.querySelector('.print').addEventListener('click',()=>window.print());
if(id==='howlim')render(HOWLIM);
if(!VALID_ID.test(id)){note.hidden=false;note.textContent='제안서 주소를 확인해 주세요.';}
else{
  (async()=>{
    try{
      const [{db},{doc,getDocFromServer}]=await Promise.all([import('./firebase-client.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')]);
      if(!db)throw new Error('Firebase unavailable');
      const snapshot=await Promise.race([getDocFromServer(doc(db,'clientPortals',portalKey(id))),new Promise((_,reject)=>setTimeout(()=>reject(new Error('timeout')),7000))]);
      const data=snapshot.data();
      if(data?.enabled===true&&data?.kind==='quoteProposal'&&data?.proposal){render(data.proposal);}
      else if(id!=='howlim'){note.textContent='아직 전달되지 않은 제안서입니다. 담당자에게 확인해 주세요.';}
    }catch{if(id!=='howlim'){note.textContent='제안서를 불러올 수 없습니다. 주소 또는 연결 상태를 확인해 주세요.';}}
  })();
}
