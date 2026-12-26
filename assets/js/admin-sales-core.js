// Sales metadata is additive to the existing inquiry document. Never infer a contract from CRM status.
export const STAGES = Object.freeze([
  ['received','신규 문의'], ['contacted','답변 완료'], ['consultation','상담 진행'],
  ['proposal','제안 전달'], ['negotiation','계약 협의'], ['hold','보류'],
  ['won','계약 확정'], ['lost','미계약 종료']
]);
export const STAGE_LABEL = Object.freeze(Object.fromEntries([...STAGES,['unrecorded','영업 단계 미기록']]));
export const isStage = value => STAGES.some(([key])=>key===value);
export const isTerminal = value => value==='won'||value==='lost';
export function todayKST(date=new Date()){
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(date);
}
export function validDate(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<'1900-01-01'||value>'9999-12-31')return false;
  const date=new Date(value+'T00:00:00Z');
  return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
}
export function salesState(item){
  const data=item?.salesPipeline;
  const explicit=isStage(data?.stage);
  // Status "new" alone means received, never a positive commercial outcome.
  const stage=explicit?data.stage:item?.status==='new'?'received':'unrecorded';
  return {stage,explicit,nextFollowUp:validDate(data?.nextFollowUp)?data.nextFollowUp:'',memo:typeof data?.memo==='string'?data.memo:'',legacyClosed:!explicit&&item?.status==='done'};
}
export function dueState(item,today=todayKST()){
  const state=salesState(item);
  if(!state.nextFollowUp||isTerminal(state.stage)||state.legacyClosed)return '';
  return state.nextFollowUp<today?'overdue':state.nextFollowUp===today?'today':'upcoming';
}
export function summary(items,today=todayKST()){
  const stages=Object.fromEntries(Object.keys(STAGE_LABEL).map(key=>[key,0]));
  const due={overdue:0,today:0,upcoming:0};
  for(const item of items){
    stages[salesState(item).stage]++;
    const key=dueState(item,today);if(key)due[key]++;
  }
  const outcomes=stages.won+stages.lost;
  return {total:items.length,stages,due,active:stages.received+stages.contacted+stages.consultation+stages.proposal+stages.negotiation,rate:outcomes?Math.round(100*stages.won/outcomes):null};
}
export function matchesSales(item,stage='all',due='all',today=todayKST()){
  return (stage==='all'||salesState(item).stage===stage)&&(due==='all'||(due==='urgent'?['overdue','today'].includes(dueState(item,today)):dueState(item,today)===due));
}
export function validateSales(input){
  if(!isStage(input.stage))throw new Error('영업 단계를 선택해 주세요.');
  const nextFollowUp=String(input.nextFollowUp||'');
  if(nextFollowUp&&!validDate(nextFollowUp))throw new Error('올바른 후속 연락 날짜를 입력해 주세요.');
  if(nextFollowUp&&isTerminal(input.stage))throw new Error('종료된 문의의 후속 연락 날짜를 비워 주세요.');
  const memo=String(input.memo||'').trim();
  if(memo.length>1000)throw new Error('내부 메모는 1,000자 이내로 작성해 주세요.');
  return {stage:input.stage,nextFollowUp,memo};
}
export function salesFingerprint(item){
  const data=item?.salesPipeline;
  const timestamp=data?.updatedAt;
  const updated=typeof timestamp?.toMillis==='function'?timestamp.toMillis():timestamp??null;
  return JSON.stringify([item?.status??null,data?.stage??null,data?.nextFollowUp??null,data?.memo??null,updated]);
}
