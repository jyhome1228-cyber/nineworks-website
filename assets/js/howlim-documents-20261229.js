// HOWLIM document actions use the same sanitized proposal data rendered on screen.
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const amount=v=>Number(v).toLocaleString('ko-KR')+'원';
const pair=(label,value)=>`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`;
export function quotationMarkup(p){
  const supply=Number(p.amount),tax=Math.round(supply*.1);
  const scope=p.sections.map(s=>s.title).join(' · ');
  return `<article class="howlim-quotation">
  <header class="howlim-quotation-head"><h1>견적서</h1><img src="/assets/nineworks-renewal-logo.svg" alt="NINEWORKS"></header>
  <div class="howlim-quotation-meta">
    <dl>${pair('수신',p.client)}${pair('프로젝트',p.project)}${pair('견적일',p.date)}${pair('예상 기간',p.weeks)}</dl>
    <dl>${pair('공급자','나인웍스 / 박재영')}${pair('사업자번호','728-35-00866')}${pair('소재지','인천광역시 검단구 원당대로 1039, 9층 916호 (원당동, 태경타워)')}${pair('연락처','info@9works.kr')}</dl>
  </div>
  <table class="howlim-quotation-table"><thead><tr><th scope="col">품목 및 용역 범위</th><th scope="col">공급가액</th></tr></thead><tbody><tr><td><strong>${esc(p.project)}</strong><p>${esc(scope)}</p></td><td>${amount(supply)}</td></tr></tbody></table>
  <dl class="howlim-quotation-totals">${pair('공급가액',amount(supply))}${pair('부가가치세 (10%)',amount(tax))}<div class="grand"><dt>총 견적금액</dt><dd>${amount(supply+tax)}</dd></div></dl>
  <section class="howlim-quotation-conditions"><h2>결제 및 진행 조건</h2><p>${esc(p.payment)}</p><p>예상 기간: ${esc(p.weeks)}</p><p>전체 범위에 대한 통합 용역비이며, 세부 업무 범위 및 별도 비용은 프로젝트 제안서의 조건을 기준으로 합니다.</p></section>
  <footer class="howlim-quotation-foot">NINEWORKS · info@9works.kr</footer></article>`;
}
const setup=()=>{
  const docs=document.querySelector('#documents');
  const dialog=document.querySelector('#howlim-quote-dialog');
  const preview=document.querySelector('#howlim-quote-preview');
  const copy=document.querySelector('#howlim-quote-print-copy');
  if(!docs||!dialog||!preview||!copy)return;
  let originalTitle=null;
  const clear=()=>{delete document.body.dataset.howlimPrint;if(originalTitle!==null){document.title=originalTitle;originalTitle=null;}};
  const printQuote=()=>{
    if(dialog.open)dialog.close();
    originalTitle=document.title;
    document.title='하울림 견적서 - NINEWORKS';
    document.body.dataset.howlimPrint='quote';
    try{window.print();}catch(error){clear();throw error;}
  };
  const printProposal=()=>{clear();window.print();};
  // Registration precedes the proposal module import: initial seed and later snapshots both update the quote.
  document.addEventListener('howlim:proposal-ready',event=>{
    const html=quotationMarkup(event.detail);
    preview.innerHTML=html;copy.innerHTML=html;docs.hidden=false;
  });
  docs.querySelector('[data-howlim-quote-open]').addEventListener('click',()=>{clear();if(!dialog.open)dialog.showModal();});
  docs.querySelector('[data-howlim-proposal-print]').addEventListener('click',printProposal);
  dialog.querySelector('[data-howlim-quote-close]').addEventListener('click',()=>dialog.close());
  dialog.querySelector('[data-howlim-quote-print]').addEventListener('click',printQuote);
  document.querySelector('.print')?.addEventListener('click',clear,{capture:true});
  window.addEventListener('afterprint',clear);
};
setup();
