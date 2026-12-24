/* Independent portfolio statistics. Content and publication records are never modified. */
import {doc,getDocFromServer,runTransaction,serverTimestamp} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
import {db,firebaseConfigReady,firebaseInitError} from './firebase-client.js';
import {likeState,setLiked,LIKE_KEY} from './portfolio-likes.js?v=20261222.1';
import {legacyViewSettings,legacyLikeSettings,isConceptBaseline} from './portfolio-stat-baseline.js?v=20261223.concept1';

const validId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9_-]{0,159}$/.test(id);
const count=value=>Number.isSafeInteger(value)&&value>=0?value:0;
const format=value=>Number(value).toLocaleString('ko-KR');
const VIEW_WINDOW=60000;
const visitorKey='nw_portfolio_stats_visitor';
let visitor;
const requests=new Map();
const lastViews=new Map();

function browserId(){
  if(visitor)return visitor;
  try{visitor=localStorage.getItem(visitorKey)}catch{}
  if(!visitor||!/^[a-f0-9-]{36}$/i.test(visitor)){
    visitor=crypto.randomUUID();
    try{localStorage.setItem(visitorKey,visitor)}catch{}
  }
  return visitor;
}
async function eventId(id,kind,bucket=''){
  // Project-specific hashes avoid storing a cross-project browser identifier.
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode([browserId(),id,kind,bucket].join('|')));
  return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
}
function assertReady(id){
  if(!validId(id)||!firebaseConfigReady||firebaseInitError||!db)throw new Error('통계 연결을 사용할 수 없습니다.');
}
const counterRef=id=>doc(db,'portfolioStats',id);
const settingsRef=id=>doc(db,'portfolioStatSettings',id);
const receiptRef=(id,event)=>doc(db,'portfolioStats',id,'events',event);
const totals=data=>({views:count(data?.views),likes:count(data?.likes)});
async function record(id,kind,bucket=''){
  assertReady(id);
  const event=await eventId(id,kind,bucket),key=id+':'+event;
  if(requests.has(key))return requests.get(key);
  const task=runTransaction(db,async tx=>{
    const ref=counterRef(id),receipt=receiptRef(id,event);
    const [counter,prior]=await Promise.all([tx.get(ref),tx.get(receipt)]);
    const current=totals(counter.data());
    if(prior.exists())return current;
    const next={...current,[kind==='view'?'views':'likes']:current[kind==='view'?'views':'likes']+1};
    tx.set(receipt,{kind,createdAt:serverTimestamp()});
    tx.set(ref,{...next,lastKind:kind,lastEvent:event,updatedAt:serverTimestamp()});
    return next;
  }).finally(()=>requests.delete(key));
  requests.set(key,task);
  return task;
}
export async function recordView(id){
  assertReady(id);
  const now=Date.now();
  const prior=lastViews.get(id);
  if(prior&&now-prior.at<VIEW_WINDOW)return prior.task;
  // Same browser/project/minute produces an identical immutable receipt across tabs.
  const bucket=Math.floor(now/VIEW_WINDOW);
  const task=record(id,'view',bucket);
  lastViews.set(id,{at:now,task});
  try{return await task}catch(error){if(lastViews.get(id)?.task===task)lastViews.delete(id);throw error}
}
async function getStats(id){
  assertReady(id);
  const event=await eventId(id,'like');
  const [settings,counter,liked]=await Promise.all([
    getDocFromServer(settingsRef(id)),getDocFromServer(counterRef(id)),getDocFromServer(receiptRef(id,event))
  ]);
  const data=settings.data()||{};
  return {...totals(counter.data()),...legacyViewSettings(id,data),...legacyLikeSettings(id,data),
    showViews:data.showViews!==false,showLikes:data.showLikes!==false,liked:liked.exists()};
}
function style(){
  if(document.querySelector('[data-nw-portfolio-stats-style]'))return;
  const link=document.createElement('link');
  link.rel='stylesheet';link.href='/assets/css/portfolio-stats.css?v=20261224.taste3';link.dataset.nwPortfolioStatsStyle='';
  document.head.append(link);
}
function icon(kind){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','17');svg.setAttribute('height','17');svg.setAttribute('aria-hidden','true');
 svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.6');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');
 const path=document.createElementNS(ns,'path');
 path.setAttribute('d',kind==='view'?'M2 12s3.7-7 10-7 10 7 10 7-3.7 7-10 7-10-7-10-7Z':'M20.8 8.6c0 4-8.8 9.9-8.8 9.9S3.2 12.6 3.2 8.6a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z');
 svg.append(path);
 if(kind==='view'){const circle=document.createElementNS(ns,'circle');circle.setAttribute('cx','12');circle.setAttribute('cy','12');circle.setAttribute('r','3');svg.append(circle)}
 return svg;
}
export async function mountPortfolioStats(host,id,item={}){
  if(!host||!validId(id))return;
  const previous=host.querySelector('.nw-portfolio-stats');previous?._likeController?.abort();previous?.remove();
  style();
  const wrap=document.createElement('div');wrap.className='nw-portfolio-stats';wrap.hidden=true;
  const metrics=document.createElement('div');metrics.className='nw-portfolio-stats-metrics';
  const views=document.createElement('span');views.className='nw-portfolio-stat';
  const viewText=document.createElement('span');views.append(icon('view'),viewText);
  const like=document.createElement('button');like.type='button';like.className='nw-portfolio-stat nw-portfolio-like';like.disabled=true;like.setAttribute('aria-pressed','false');
  const likeText=document.createElement('span');like.append(icon('like'),likeText);
  const baselineNote=document.createElement('span');baselineNote.className='nw-portfolio-stat-status';baselineNote.hidden=true;baselineNote.textContent='공개 포트폴리오 집계 합산 · 기준치 포함';baselineNote.title='기존 기준치와 신규 실제 집계의 합계입니다.';
  const syntheticConcept=isConceptBaseline(id);
  if(syntheticConcept){baselineNote.textContent='임의 기준치 포함 · 실제 누적 별도';baselineNote.title='임의로 설정된 기준치에 실제 조회 및 좋아요 누적값을 더한 표시 수치입니다. 기준치는 실제 활동 기록이 아닙니다.';}
  const status=document.createElement('span');status.className='nw-portfolio-stat-status';status.setAttribute('role','status');
  const tasteHintKey='nw.portfolio.tasteHint.dismissed.v1';
  let hintDismissed=false;
  try{hintDismissed=localStorage.getItem(tasteHintKey)==='1'}catch{}
  const hint=document.createElement('div');hint.className='nw-portfolio-taste-hint';hint.setAttribute('role','note');hint.setAttribute('aria-label','브랜드 취향 분석 안내');hint.hidden=true;
  const hintCopy=document.createElement('span');hintCopy.className='nw-portfolio-taste-title';hintCopy.textContent='좋아요로 포트폴리오를 저장하세요.'; const hintDetail=document.createElement('span');hintDetail.className='nw-portfolio-taste-copy';hintDetail.textContent='저장한 작업을 바탕으로 선호하는 브랜드와 디자인 스타일을 분석해 드립니다.';
  const tasteLink=document.createElement('a');tasteLink.href='/my.html#taste';tasteLink.textContent='나의 브랜드 취향 보기';
  const closeHint=document.createElement('button');closeHint.type='button';closeHint.className='nw-portfolio-taste-close';closeHint.textContent='×';closeHint.setAttribute('aria-label','취향 분석 안내 닫기');
  const neverHint=document.createElement('button');neverHint.type='button';neverHint.className='nw-portfolio-taste-never';neverHint.textContent='다시 보지 않기';
  const hintActions=document.createElement('div');hintActions.className='nw-portfolio-taste-actions';hintActions.append(tasteLink,neverHint);
  hint.append(closeHint,hintCopy,hintDetail,hintActions);
  const dismissHint=()=>{hintDismissed=true;hint.hidden=true;like.focus({preventScroll:true})};
  closeHint.addEventListener('click',dismissHint);
  neverHint.addEventListener('click',()=>{try{localStorage.setItem(tasteHintKey,'1')}catch{}dismissHint()});
  metrics.append(views,like);wrap.append(metrics,hint,baselineNote,status);host.append(wrap);
  let data,busy=false;
  const project={...item,id};
  const render=()=>{
    views.hidden=!data.showViews;like.hidden=!data.showLikes;hint.hidden=!data.showLikes||hintDismissed;
    const viewEstimated=data.showViews&&data.legacyViewsEstimated,likeEstimated=data.showLikes&&data.legacyLikesEstimated;
    baselineNote.hidden=!(viewEstimated||likeEstimated);
    viewText.textContent=format(data.views+data.legacyViews);views.setAttribute('aria-label','누적 조회수 '+viewText.textContent+(viewEstimated?' (공개 포트폴리오 집계 합산, 기준치 포함)':''));
    likeText.textContent=format(data.likes+data.legacyLikes);like.setAttribute('aria-label',(data.liked?'좋아요 취소 ':'좋아요 ')+likeText.textContent+(likeEstimated?' (공개 포트폴리오 집계 합산, 기준치 포함)':''));
    like.setAttribute('aria-pressed',String(data.liked));like.disabled=busy;
    wrap.hidden=!data.showViews&&!data.showLikes;
    if(!hint.hidden){const heart=like.querySelector('svg')?.getBoundingClientRect(),box=hint.getBoundingClientRect();if(heart&&box.width)hint.style.setProperty('--taste-pointer',(heart.left+heart.width/2-box.left-5)+'px');}
  };
  try{
    // A slow/failed view event must not block local portfolio saving.
    const viewTask=recordView(id).catch(error=>{console.warn('[Portfolio stats] view unavailable',error.code||error.message);return null});
    const stat=await getStats(id);
    if(!wrap.isConnected)return;
    const local=likeState(id);
    data={...stat,liked:local??stat.liked,recorded:stat.liked};
    if(local===null&&stat.liked){try{setLiked(project,true)}catch{}}
    render();
    const sync=()=>{if(!wrap.isConnected)return;const state=likeState(id);if(state!==null){data.liked=state;render()}};
    const controller=wrap._likeController=new AbortController();
    window.addEventListener('nw:likes',sync,{signal:controller.signal});
    window.addEventListener('storage',e=>{if(!e.key||e.key===LIKE_KEY)sync()},{signal:controller.signal});
    const updateTotals=next=>{if(!next)return;data.views=Math.max(data.views,next.views);data.likes=Math.max(data.likes,next.likes);if(wrap.isConnected)render()};
    viewTask.then(updateTotals);
    const syncLikeCount=async()=>{if(data.recorded)return;try{const next=await record(id,'like');data.recorded=true;updateTotals(next)}catch(error){console.warn('[Portfolio stats] public like sync failed',error.code||error.message);if(wrap.isConnected&&data.liked)status.textContent='마이페이지에 저장했습니다. 공개 집계는 나중에 다시 동기화됩니다.'}};
    // Retry an interrupted public count on revisit; the receipt deduplicates it.
    if(data.liked&&data.showLikes&&!data.recorded)void syncLikeCount();
    like.addEventListener('click',()=>{
      if(!data||busy||!data.showLikes)return;
      const active=!data.liked;busy=true;
      try{
        // Save immediately, before waiting on the public counter transaction.
        setLiked(project,active);data.liked=active;
        status.textContent=active?'좋아요한 포트폴리오에 저장했습니다.':'좋아요 목록에서 제거했습니다.';
        if(active)void syncLikeCount();
      }catch(error){status.textContent='좋아요를 저장하지 못했습니다. 브라우저 저장 설정을 확인해 주세요.';console.warn('[Portfolio stats] like failed',error.code||error.message)}
      finally{busy=false;render()}
    });
  }catch(error){
    // Keep administrator visibility settings authoritative; do not invent counters.
    wrap.remove();console.warn('[Portfolio stats] unavailable',error.code||error.message);
  }
}
