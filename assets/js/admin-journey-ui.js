import {onSnapshot,collection,query,where,orderBy,limit,Timestamp} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
import {auth,db,firebaseConfigReady,firebaseInitError} from './firebase-client.js';
import {periodDays,summarize} from './admin-insights-core.js?v=20261226.ops5';
import {serviceNames} from './journey-core.js?v=20261226.journey7';
import {aggregateJourney} from './admin-journey-core.js?v=20261226.journey7';
const root=document.querySelector('[data-journey-admin]');
if(root){
 const fmt=n=>Number.isFinite(n)?n.toLocaleString('ko-KR'):'—';
 const pct=n=>Number.isFinite(n)?n.toLocaleString('ko-KR',{maximumFractionDigits:1})+'%':'—';
 const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=String(text);if(cls)e.className=cls;return e};
 const put=(key,v)=>root.querySelectorAll('[data-journey-value="'+key+'"]').forEach(e=>e.textContent=typeof v==='number'?fmt(v):String(v??'—'));
 let unsubscribe=null,generation=0,records=null,truncated=false,period='week',startKey='',connection='관리자 연결 대기',failed=false;
 const retry=root.querySelector('[data-journey-retry]');
 const allowed=()=>document.body.dataset.adminSession==='ready'&&auth?.currentUser?.email?.toLowerCase()==='info@9works.kr';
 function paint(){
  const days=periodDays(period);put('range',days[0]+' ~ '+days.at(-1));put('connection',connection);if(retry){retry.hidden=!allowed()||(!failed&&connection!=='서버 기록 확인 중');retry.disabled=!allowed()}
  const r=allowed()&&records&&!truncated&&records.length?aggregateJourney(records,period):null;
  for(const key of ['n','detail','liked','reco','completed','viewConverted','likeConverted','contact','contactStarted','contactConverted','chat','chatService','chatForm','chatDone','noForm','noSuccess','settled'])put(key,r?.[key]);
  put('conversion',r?pct(r.conversion):'—');
  const rank=(key,items)=>{const node=root.querySelector('[data-journey-list="'+key+'"]');node.replaceChildren();if(!r||!items?.length){node.append(make('p',r?'해당 기간의 기록이 없습니다.':'수집 기록 확인 대기','nw-ops-empty'));return}
   for(const [id,n] of items.slice(0,6)){const row=make('div',null,'nw-ops-rank'),names=window.NW_ADMIN_PORTFOLIO_NAMES;
    const a=make('button',names&&Object.hasOwn(names,id)?names[id]:id);a.type='button';a.className='nw-journey-work';a.onclick=()=>{window.NINEWORKS_ADMIN_OPEN_PANEL?.('portfolio-stats');const q=document.getElementById('portfolio-query');if(q){q.value=id;q.dispatchEvent(new Event('input'))}};
    const val=make('strong',fmt(n));row.append(a,val);node.append(row)}
  };
  rank('view',r?.view);rank('likes',r?.likes);rank('recommended',r?.recommended);
  put('style-coverage',r?fmt(r.classifiedLikes)+' / '+fmt(r.likeRecords)+'건':'—');
  const stylesNode=root.querySelector('[data-journey-styles]');stylesNode.replaceChildren();
  if(!r||!r.styles.length)stylesNode.append(make('p',r?'분류 가능한 좋아요 표본이 없습니다.':'수집 기록 확인 대기','nw-ops-empty'));
  else for(const [style,n] of r.styles.slice(0,6)){const row=make('div',null,'nw-ops-rank');row.append(make('span',style),make('strong',fmt(n)));stylesNode.append(row)}
  const fields=root.querySelector('[data-journey-fields]');fields.replaceChildren();
  const crm=allowed()&&Array.isArray(window.NW_ADMIN_INSIGHT_RECORDS)?summarize(window.NW_ADMIN_INSIGHT_RECORDS,days):null;
  const crmCounts=new Map(crm?.fields||[]);
  const measured=new Map((r?.fields||[]).map(x=>[x.label,x]));
  const labels=[...new Set([...measured.keys(),...crmCounts.keys()])].sort((a,b)=>(measured.get(b)?.interest??0)-(measured.get(a)?.interest??0)||(crmCounts.get(b)||0)-(crmCounts.get(a)||0)||a.localeCompare(b,'ko'));
  if(!labels.length){const row=make('tr'),cell=make('td',crm||r?'해당 기간의 분야 기록이 없습니다.':'수집 기록 확인 대기');cell.colSpan=5;row.append(cell);fields.append(row)}
  else for(const label of labels){const f=measured.get(label),row=make('tr'),known=Object.values(serviceNames).includes(label);for(const v of [label,r&&known?fmt(f?.interest??0):'—',r&&known?fmt(f?.done??0):'—',pct(f?.ratio),crm?fmt(crmCounts.get(label)||0):'—'])row.append(make('td',v));fields.append(row)}
 }
 function connect(){
  const start=periodDays('rolling')[0];
  if(!allowed()||!firebaseConfigReady||firebaseInitError||!db){generation++;unsubscribe?.();unsubscribe=null;records=null;truncated=false;startKey='';failed=false;connection='관리자 연결 대기';paint();return}
  if((unsubscribe||failed)&&start===startKey)return;
  generation++;unsubscribe?.();records=null;truncated=false;failed=false;startKey=start;connection='행동 기록 연결 중';paint();
  const current=generation;
  const boundary=Timestamp.fromDate(new Date(start+'T00:00:00+09:00'));
  unsubscribe=onSnapshot(query(collection(db,'journeyEvents'),where('createdAt','>=',boundary),orderBy('createdAt','desc'),limit(10001)),{includeMetadataChanges:true},snap=>{
   if(current!==generation||!allowed())return;
   if(snap.metadata.fromCache){connection='서버 기록 확인 중';records=null;paint();return}
   truncated=snap.size>10000;
   records=snap.docs.map(d=>d.data());
   connection=truncated?'10,000건 초과 · 불완전 집계 방지':'기록 연결됨'+(!records.length?' · 신규 측정 데이터 없음 (수집 권한 확인 필요)':'');
   paint();
  },()=>{if(current!==generation)return;unsubscribe?.();unsubscribe=null;failed=true;records=null;connection='행동 기록 연결 실패 · 수집 설정 확인 필요';paint()});
 }
 root.querySelectorAll('[data-journey-period]').forEach(b=>b.addEventListener('click',()=>{period=b.dataset.journeyPeriod;root.querySelectorAll('[data-journey-period]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));paint()}));
 retry?.addEventListener('click',()=>{if(!allowed())return;generation++;unsubscribe?.();unsubscribe=null;startKey='';failed=false;connect()});
 window.addEventListener('nw-admin-session',connect);
 window.addEventListener('nw-admin-portfolio-metrics',paint);
 window.addEventListener('nw-admin-inquiry-metrics',paint);
 setInterval(()=>{connect();paint()},60000);
 connect();
}
