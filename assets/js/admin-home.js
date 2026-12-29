const $=id=>document.getElementById(id);
const put=(id,value)=>$(id).textContent=value??'—';
const read=q=>document.querySelector(q)?.textContent||'—';
const fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
let days=7,series='uv',generation=0;
function traffic(){
 const dates=Array.from({length:days},(_,i)=>fmt.format(new Date(Date.now()-(days-i-1)*86400000)));
 const daily={uv:window.NW_ADMIN_TRAFFIC_DAILY,pv:window.NW_ADMIN_PV_DAILY};
 for(const [key,values] of Object.entries(daily)){
  const n=values?.[dates.at(-1)]||0;
  const delta=n-(values?.[dates.at(-2)]||0);
  put('k-'+key,values?n.toLocaleString('ko-KR'):'—');
  put(key+'-change','어제 대비 '+(values?(delta>0?'+':'')+delta.toLocaleString('ko-KR')+(key==='uv'?'명':'회'):'—'));
 }
 const data=daily[series],chart=$('daily-bars');
 chart.replaceChildren();
 if(!data){chart.textContent='방문 기록을 확인할 수 없습니다.';return}
 const max=Math.max(1,...dates.map(d=>data[d]||0));
 for(const date of dates){
  const value=data[date]||0;
  const col=document.createElement('div');
  col.innerHTML='<i><b></b></i><time></time>';
  col.title=date+" · "+value;col.setAttribute("aria-label",col.title);col.firstChild.style.height=value/max*100+'%';
  col.querySelector('b').textContent=value.toLocaleString('ko-KR');
  col.lastChild.textContent=date.slice(5).replace('-','.');
  chart.append(col);
 }
}
for(const attr of ['days','series']){
 const group=document.querySelectorAll('[data-'+attr+']');
 group.forEach(btn=>btn.onclick=()=>{
  if(attr==='days')days=Number(btn.dataset.days);else series=btn.dataset.series;
  group.forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));traffic();
 });
}
function counts(){
 const bar=$('split-bar');bar.replaceChildren();
 for(const key of ['all','new','open','done']){
  const n=read('[data-status-summary="'+key+'"] strong');
  if(key!=='done')put('k-'+key,n);
  if(key!=='all'){
   put('f-'+key,n);
   const part=document.createElement('i');part.style.flex=Number(n)||0;bar.append(part);
  }
 }
 for(const k of ['total','pending'])put('k-'+k,read('[data-pn-metric="'+k+'"]'));
}
let scripts;
function load(src){
 return new Promise((ok,fail)=>{const script=document.createElement('script');script.onload=ok;script.onerror=fail;script.src=src;document.head.append(script)});
}
async function portfolio(){
 const session=++generation;
 put('work-count','—');
 if(document.body.dataset.adminSession!=='ready')return;
 try{
  scripts??=Promise.all(['portfolio-catalog','portfolio-catalog-snapshot'].map(n=>load('/assets/js/'+n+'.js?v=29d')));
  const [store]=await Promise.all([import('./portfolio-store.js?v=20261214.12'),scripts]);
  const records=await store.loadAdminRecords();
  if(session!==generation)return;
  const cat=window.NW_PORTFOLIO_CATALOG;
  const rows=cat.mergeAdmin(cat.getSnapshotWorks(),records);
  put('work-count','공개 '+rows.filter(r=>r.published).length+'건 · 초안 '+rows.filter(r=>r.hasDraft).length+'건');
 }catch{if(session===generation)put('work-count','집계 연결 실패')}
}
$('new-article').onclick=()=>{window.NINEWORKS_ADMIN_OPEN_PANEL('articles');$('write').click()};
window.addEventListener('nw-admin-session',portfolio);
window.addEventListener('nw-admin-traffic-metrics',traffic);
window.addEventListener('nw-admin-inquiry-metrics',()=>queueMicrotask(counts));
window.addEventListener('nw-admin-partner-metrics',counts);
counts();traffic();portfolio();
