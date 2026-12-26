import {STAGES,STAGE_LABEL,salesState,dueState,summary,matchesSales,todayKST,salesFingerprint,validateSales} from './admin-sales-core.js?v=20261227.sales8';
const $=(selector,root=document)=>root.querySelector(selector);
const escape=(value='')=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[char]));
const DASH=[['active','영업 진행'],['urgent','후속 연락 필요'],['won','계약 확정'],['lost','미계약 종료']];
const STAGE_OPTIONS=[...STAGES,['unrecorded','미기록']];
const tile=(key,label,value,kind,active=false,disabled=false)=>`<button type="button" data-sales-${kind}="${key}" aria-pressed="${active}" ${disabled?'disabled':''}><span>${label}</span><strong>${value}</strong></button>`;
export function salesRow(item){
  const state=salesState(item),due=dueState(item),label=STAGE_LABEL[state.stage];
  const date=state.nextFollowUp&&!['won','lost'].includes(state.stage)&&!state.legacyClosed?state.nextFollowUp:'';
  const dueText=due==='overdue'?'기한 초과 · ':due==='today'?'오늘 · ':'';
  return `<div class="nw-sales-row"><div class="nw-sales-row-info"><strong>${label}${state.explicit?'':state.stage==='received'?' (접수 기준)':''}</strong>${date?`<span class="nw-sales-${due}">${dueText}${escape(date)}</span>`:'<span>후속 연락 미설정</span>'}</div><button type="button" data-sales-edit="${escape(item.id)}">영업 기록</button></div>`;
}
export function createSalesUI({getItems,isReady,rerender,openInquiry,save}){
  let stage='all',due='all',dialog,context=null,ready=false,activeOnly=false;
  const stageSelect=$('[data-sales-stage-filter]'),dueSelect=$('[data-sales-due-filter]');
  if(stageSelect)stageSelect.insertAdjacentHTML('beforeend',STAGE_OPTIONS.map(([key,label])=>`<option value="${key}">${label}</option>`).join('')+'<option value="active">영업 진행 전체</option>');
  function setFilters(nextStage='all',nextDue='all',dashboard=false){
    stage=nextStage==='active'?'all':nextStage;activeOnly=nextStage==='active';due=nextDue;
    if(dashboard)openInquiry();
    rerender();
  }
  function reset(){stage='all';due='all';activeOnly=false;}
  function matches(item){
    return (!activeOnly||['received','contacted','consultation','proposal','negotiation'].includes(salesState(item).stage))&&matchesSales(item,stage,due);
  }
  function sort(items){
    if(due==='all')return items;
    return [...items].sort((a,b)=>salesState(a).nextFollowUp.localeCompare(salesState(b).nextFollowUp));
  }
  function paint(items=null,message='문의 기록 연결 중'){
    ready=Array.isArray(items);const stats=ready?summary(items):null;
    const d=$('[data-sales-dashboard-grid]'),g=$('[data-sales-stage-grid]');
    if(d)d.innerHTML=DASH.map(([key,label])=>tile(key,label,stats?(key==='active'?stats.active:key==='urgent'?stats.due.overdue+stats.due.today:stats.stages[key]):'—','dashboard-filter',false,!ready)).join('');
    if(g)g.innerHTML=STAGE_OPTIONS.map(([key,label])=>tile(key,label,stats?stats.stages[key]:'—','tile',stage===key&&!activeOnly,!ready)).join('');
    const rate=$('[data-sales-rate]'),notice=$('[data-sales-notice]');
    if(rate)rate.textContent=stats?`명시적으로 확정한 결과 기준 계약 성사율 ${stats.rate===null?'—':stats.rate+'%'} (계약 ${stats.stages.won}건 / 종료 결과 ${stats.stages.won+stats.stages.lost}건) · 보류 ${stats.stages.hold}건 · 단계 미기록 ${stats.stages.unrecorded}건`:message;
    if(notice)notice.textContent=stats?`후속 연락: 기한 초과 ${stats.due.overdue}건 · 오늘 ${stats.due.today}건 · 예정 ${stats.due.upcoming}건. 기존 완료 문의는 계약 성과로 자동 집계하지 않습니다.`:message;
    if(stageSelect){stageSelect.disabled=!ready;stageSelect.value=activeOnly?'active':stage;}
    if(dueSelect){dueSelect.disabled=!ready;dueSelect.value=due;}
    const clear=$('[data-sales-clear]');if(clear)clear.disabled=!ready;
    if(!ready){reset();if(dialog?.open)dialog.close();context=null;}
  }
  function ensureDialog(){
    if(dialog)return;
    dialog=document.createElement('dialog');dialog.className='nw-sales-dialog';dialog.setAttribute('aria-labelledby','nw-sales-title');
    dialog.innerHTML=`<div class="nw-sales-head"><h2 id="nw-sales-title">영업 기록</h2><small data-sales-company></small></div><p class="nw-sales-note">내부 관리용 기록입니다. 기존 문의 처리 상태, 고객 메시지, 계약서 자체는 변경하지 않습니다.</p><form><label>영업 단계<select name="stage" required><option value="">단계 선택</option>${STAGES.map(([key,label])=>`<option value="${key}">${label}</option>`).join('')}</select></label><label>다음 연락 예정일 (한국 시간)<input type="date" name="nextFollowUp" min="1900-01-01" max="9999-12-31"></label><p class="nw-sales-note">계약 확정·미계약 종료 시 예정일을 비워 주세요.</p><label>내부 메모 / 다음 할 일<textarea name="memo" rows="4" maxlength="1000" placeholder="예: 미팅 일정 확인, 제안 후 회신 요청"></textarea></label><p role="status" data-sales-dialog-status></p><div class="nw-sales-actions"><button type="button" data-sales-cancel>닫기</button><button type="submit">저장</button></div></form>`;
    document.body.appendChild(dialog);
    const form=$('form',dialog),note=$('[data-sales-dialog-status]',dialog),button=$('button[type=submit]',dialog);
    dialog.addEventListener('cancel',e=>{if(button.disabled)e.preventDefault();});
    dialog.addEventListener('close',()=>{context=null;form.reset();note.textContent='';});
    $('[data-sales-cancel]',dialog).addEventListener('click',()=>{if(!button.disabled)dialog.close();});
    form.addEventListener('submit',async e=>{
      e.preventDefault();if(!context||!isReady()||button.disabled)return;
      const editing=context;
      let value;try{value=validateSales(Object.fromEntries(new FormData(form)));}catch(error){note.textContent=error.message;return;}
      note.textContent='저장 중';button.disabled=true;
      try{
        await save(editing,value);
        if(context===editing&&dialog.open)dialog.close();
      }catch(error){
        if(context===editing&&dialog.open)note.textContent=error?.code==='sales-conflict'?'다른 변경이 감지되었습니다. 닫은 후 문의를 다시 열어 주세요.':'저장하지 못했습니다. 입력 내용은 유지됩니다. 다시 시도해 주세요.';
      }finally{button.disabled=false;}
    });
  }
  function edit(id){
    if(!isReady())return;
    const item=getItems().find(i=>i.id===id);if(!item)return;
    ensureDialog();const state=salesState(item);
    context={id,fingerprint:salesFingerprint(item)};
    $('[data-sales-company]',dialog).textContent=item.company||item.projectName||'회사명 미입력';
    const form=$('form',dialog);form.elements.stage.value=state.stage==='unrecorded'?'':state.stage;
    form.elements.nextFollowUp.value=state.nextFollowUp;
    form.elements.memo.value=state.memo;
    $('[data-sales-dialog-status]',dialog).textContent='';
    if(!dialog.open)dialog.showModal();
  }
  document.addEventListener('click',e=>{
    if(!ready||!isReady())return;
    const dashboard=e.target.closest('[data-sales-dashboard-filter]');
    if(dashboard){const key=dashboard.dataset.salesDashboardFilter;setFilters(key==='urgent'?'all':key,key==='urgent'?'urgent':'all',true);return;}
    const cell=e.target.closest('[data-sales-tile]');
    if(cell){setFilters(stage===cell.dataset.salesTile&&!activeOnly?'all':cell.dataset.salesTile,due);return;}
    if(e.target.closest('[data-sales-clear]')){setFilters();return;}
    const button=e.target.closest('[data-sales-edit]');if(button)edit(button.dataset.salesEdit);
  });
  stageSelect?.addEventListener('change',()=>setFilters(stageSelect.value,due));
  dueSelect?.addEventListener('change',()=>setFilters(activeOnly?'active':stage,dueSelect.value));
  // Recompute date badges and due counts when the Korean date changes during a long-lived admin session.
  let day=todayKST();
  setInterval(()=>{const next=todayKST();if(next!==day){day=next;if(isReady())rerender();}},60000);
  paint();
  return {paint,matches,reset,sort};
}
