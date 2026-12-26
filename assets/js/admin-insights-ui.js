/* Consumes aggregate-only records published by authenticated existing admin listeners. */
import {periodDays,summarize} from './admin-insights-core.js?v=20261226.ops5';
const root=document.querySelector('[data-ops-insights]');
const fmt=n=>typeof n==='number'&&Number.isFinite(n)?n.toLocaleString('ko-KR'):'—';
const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=String(text);if(cls)e.className=cls;return e};
const isReady=()=>document.body.dataset.adminSession==='ready';
let period='week';
function text(key,value){document.querySelectorAll('[data-ops-value="'+key+'"]').forEach(e=>e.textContent=typeof value==='number'?fmt(value):String(value??'—'))}
const channels={website:'일반 웹 문의',chatbot:'챗봇 문의',manual:'외부 문의 직접 등록',other:'기타 / 경로 미분류'};
function blank(node,message){node.replaceChildren(make('p',message,'nw-ops-empty'))}
function list(name,items,max=7,action){
 const node=root.querySelector('[data-ops-list="'+name+'"]');
 if(!items){blank(node,'기록 연결 대기 또는 실패');return}
 const shown=items.filter(x=>x[1]>0).slice(0,max);if(!shown.length){blank(node,'해당 기간에 기록이 없습니다.');return}
 const maximum=Math.max(...shown.map(x=>x[1]),1);
 for(const [label,count] of shown){
  const row=make(action?'button':'div',null,'nw-ops-rank');if(action){row.type='button';row.addEventListener('click',()=>action(label));}
  const title=make('span',name==='references'?projectName(label):label),value=make('strong',fmt(count)),line=make('span',null,'nw-ops-rank-track'),bar=make('i');
  bar.style.width=(100*count/maximum)+'%';line.setAttribute('aria-hidden','true');line.append(bar);row.append(title,value,line);node.append(row);
 }
}
function projectName(id){const names=window.NW_ADMIN_PORTFOLIO_NAMES;return names&&Object.hasOwn(names,id)&&typeof names[id]==='string'?names[id]:id;}
function openProject(id){
 window.NINEWORKS_ADMIN_OPEN_PANEL?.('portfolio-stats');
 const q=document.getElementById('portfolio-query');if(q){q.value=id;q.dispatchEvent(new Event('input'))}
}
function render(){
 const live=isReady(),inquiries=live&&Array.isArray(window.NW_ADMIN_INSIGHT_RECORDS)?window.NW_ADMIN_INSIGHT_RECORDS:null,
 visits=live?window.NW_ADMIN_TRAFFIC_DAILY:null,pv=live?window.NW_ADMIN_PV_DAILY:null,partner=live?window.NW_ADMIN_PARTNER_COUNTS:null,magazine=live?window.NW_ADMIN_MAGAZINE_COUNTS:null;
 const days=periodDays(period),start=days[0],end=days.at(-1);
 const totals=inquiries?summarize(inquiries):null,selected=inquiries?summarize(inquiries,days):null;
 text('queue-new',totals?.statuses.new);text('queue-open',totals?.statuses.open);text('queue-partner',partner?.pending);text('queue-magazine',magazine?.pending);
 document.querySelectorAll('[data-ops-queue]').forEach(b=>{const k=b.dataset.opsQueue;b.disabled=!live||(k==='partner'?!partner:k==='magazine'?!magazine:!totals)});
 const sum=source=>source?days.reduce((total,key)=>total+(Number.isFinite(source[key])?source[key]:0),0):null;
 const uv=sum(visits),pages=sum(pv);
 text('period-uv',uv);text('period-pv',pages);text('period-inquiries',selected?.total);text('period-web',selected?selected.channels.website+selected.channels.chatbot:null);text('period-referenced',selected?.linked);
 const ratio=selected&&uv>0?((selected.channels.website+selected.channels.chatbot)/uv*100).toLocaleString('ko-KR',{maximumFractionDigits:2})+'%':'—';
 text('period-ratio',ratio);text('range',start===end?start:start+' ~ '+end);
 text('undated',totals?.undated?'접수일 미기록 '+fmt(totals.undated)+'건은 전체 업무에 포함하고 기간 집계에서 제외합니다.':'');
 for(const node of root.querySelectorAll('[data-ops-list]'))node.replaceChildren();
 list('channels',selected?Object.entries(channels).map(([key,label])=>[label,selected.channels[key]]):null,4);
 list('interests',selected?.fields,8);
 list('references',selected?.references,8,openProject);
 const sources=[inquiries,visits,pv,partner,magazine];
 text('connection',!live?'관리자 연결 대기':sources.every(Boolean)?'운영 기록 연결됨':'일부 기록 확인 중 · 미확인 수치는 —');
}
if(root){
 for(const button of root.querySelectorAll('[data-ops-period]'))button.addEventListener('click',()=>{period=button.dataset.opsPeriod;root.querySelectorAll('[data-ops-period]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render()});
 for(const event of ['nw-admin-inquiry-metrics','nw-admin-traffic-metrics','nw-admin-partner-metrics','nw-admin-magazine-metrics','nw-admin-portfolio-metrics','nw-admin-session'])window.addEventListener(event,render);
 render();
 // Date boundaries are Korean calendar dates, including when the admin stays open overnight.
 setInterval(()=>{if(isReady())render()},60000);
}
