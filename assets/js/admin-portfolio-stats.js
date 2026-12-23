/* All portfolio categories, including lightbox-only package work. */
import {collection,getDocsFromServer,doc,setDoc,serverTimestamp} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
import {auth,db,firebaseConfigReady,firebaseInitError} from './firebase-client.js';
import {legacyViewSettings,legacyLikeSettings} from './portfolio-stat-baseline.js?v=20261223.concept1';

const $=id=>document.getElementById(id);
const validId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9_-]{0,159}$/.test(id);
const count=value=>Number.isSafeInteger(value)&&value>=0?value:0;
const number=value=>count(value).toLocaleString('ko-KR');
const node=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=String(text);return el};
const labels=()=>window.NW_PORTFOLIO_CATALOG?.labels||{};
const admin=()=>String(auth?.currentUser?.email||'').toLowerCase()==='info@9works.kr';
const pageSize=24;
let projects=[],settings=new Map(),counters=new Map(),drafts=new Map(),busy=new Set();
let page=1,generation=0,loaded=false,loading=false,initialized=false;
function announce(message='',error=false){const s=$('pa-stats-message');s.textContent=message;s.classList.toggle('is-error',error)}
function current(id){return drafts.get(id)||settings.get(id)||{...legacyViewSettings(id),...legacyLikeSettings(id),showViews:true,showLikes:true}}
function projectCategories(p){return [...new Set(p.filters||p.categories||[])].filter(k=>labels()[k])}
function draftId(id,field,value){drafts.set(id,{...current(id),[field]:value})}
function normalize(id,data){return {...legacyViewSettings(id,data),...legacyLikeSettings(id,data),showViews:data?.showViews!==false,showLikes:data?.showLikes!==false}}
function refreshCategory(){
 const select=$('pa-stats-category'),previous=select.value;
 select.replaceChildren(new Option('전체 분야','all'));
 Object.entries(labels()).forEach(([id,label])=>select.append(new Option(label,id)));
 if([...select.options].some(o=>o.value===previous))select.value=previous;
}
export function setProjects(works,packages=[]){
 const map=new Map();
 for(const p of works||[])if(validId(p.id))map.set(p.id,p);
 for(const p of packages||[])if(validId(p.id)&&!map.has(p.id))map.set(p.id,{id:p.id,title:p.title,thumbnail:p.image,filters:['package'],status:'published',packageOnly:true});
 projects=[...map.values()].sort((a,b)=>String(a.title||a.id).localeCompare(String(b.title||b.id),'ko'));
 if(initialized){refreshCategory();render()}
}
function field(label,type,value,onChange,id){
 const wrapper=node('label','pa-stat-input');wrapper.append(node('span','',label));
 const input=node('input');input.type=type;input.setAttribute('aria-label',label+' '+id);input.disabled=!loaded||busy.has(id);
 if(type==='checkbox'){input.checked=Boolean(value);input.addEventListener('change',()=>onChange(input.checked))}
 else{input.min='0';input.max='1000000000';input.step='1';input.inputMode='numeric';input.value=String(value);input.addEventListener('input',()=>onChange(input.value))}
 wrapper.append(input);return wrapper;
}
async function save(id,button,status){
 if(!admin()||!loaded||busy.has(id))return;
 const value=current(id),parse=v=>typeof v==='number'?v:/^\d+$/.test(String(v).trim())?Number(v):NaN;
 const views=parse(value.legacyViews),likes=parse(value.legacyLikes);
 if(![views,likes].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000000)){status.textContent='0 이상 10억 이하 정수를 입력해 주세요.';status.classList.add('is-error');return}
 const normalized={legacyViews:views,legacyViewsEstimated:views>0&&value.legacyViewsEstimated===true,legacyLikes:likes,legacyLikesEstimated:likes>0&&value.legacyLikesEstimated===true,showViews:value.showViews!==false,showLikes:value.showLikes!==false};
 const token=generation;
 busy.add(id);button.disabled=true;status.textContent='저장 중';status.classList.remove('is-error');
 const row=button.closest('.pa-stat-row');row.querySelectorAll('input').forEach(i=>i.disabled=true);
 try{
   await setDoc(doc(db,'portfolioStatSettings',id),{...normalized,updatedAt:serverTimestamp()});
   if(token!==generation||!admin())return;
   settings.set(id,normalized);drafts.delete(id);status.textContent='저장 완료';
   row.classList.remove('is-dirty');
 }catch(error){if(token===generation){status.textContent='저장 실패 · 다시 시도해 주세요.';status.classList.add('is-error');console.warn('[Portfolio stats admin] save',error.code||error.message)}}
 finally{busy.delete(id);if(token===generation&&admin()){button.disabled=!loaded;row.querySelectorAll('input').forEach(i=>i.disabled=!loaded)}}
}
function render(){
 if(!initialized)return;
 const q=$('pa-stats-search').value.trim().toLocaleLowerCase('ko-KR'),category=$('pa-stats-category').value;
 const filtered=projects.filter(p=>(category==='all'||projectCategories(p).includes(category))&&(!q||[p.title,p.client,p.id].join(' ').toLocaleLowerCase('ko-KR').includes(q)));
 const totalPages=Math.max(1,Math.ceil(filtered.length/pageSize));page=Math.min(Math.max(1,page),totalPages);
 $('pa-stats-count').textContent=filtered.length.toLocaleString('ko-KR')+'개 작업';
 $('pa-stats-page').textContent=page+' / '+totalPages;$('pa-stats-prev').disabled=page<=1;$('pa-stats-next').disabled=page>=totalPages;
 const root=$('pa-stats-list');root.replaceChildren();
 for(const p of filtered.slice((page-1)*pageSize,page*pageSize)){
   const row=node('article','pa-stat-row'+(drafts.has(p.id)?' is-dirty':''));
   const title=node('div','pa-stat-project');title.append(node('strong','',p.title||p.id),node('span','',projectCategories(p).map(k=>labels()[k]).join(' · ')||p.id));
   const value=current(p.id),live=counters.get(p.id)||{};
   const change=(key,v)=>{draftId(p.id,key,v);row.classList.add('is-dirty');status.textContent='저장 전';status.classList.remove('is-error');updateTotal()};
   const historical=node('div','pa-stat-historical');
   historical.append(field('기존 조회수','number',value.legacyViews,v=>change('legacyViews',v),p.id),
    field('기존 좋아요','number',value.legacyLikes,v=>change('legacyLikes',v),p.id));
   const total=node('p','pa-stat-total');historical.append(total);
   function updateTotal(){
     const v=current(p.id),view=Number(v.legacyViews),like=Number(v.legacyLikes);
     total.textContent=loaded&&[view,like].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000000)?'합계 조회 '+number(view+count(live.views))+' · 좋아요 '+number(like+count(live.likes)):'합계 —';
   }
   updateTotal();
   const actual=node('div','pa-stat-actual');
   const stat=(name,v)=>{const n=node('div');n.append(node('span','',name),node('strong','',loaded?number(v):'—'));return n};
   actual.append(stat('신규 페이지뷰',live.views),stat('신규 좋아요',live.likes));
   const visibility=node('div','pa-stat-visibility');
   visibility.append(field('조회 공개','checkbox',value.showViews,v=>change('showViews',v),p.id),field('좋아요 공개','checkbox',value.showLikes,v=>change('showLikes',v),p.id),field('기존 조회수 추정값','checkbox',value.legacyViewsEstimated,v=>change('legacyViewsEstimated',v),p.id),field('기존 좋아요 추정값','checkbox',value.legacyLikesEstimated,v=>change('legacyLikesEstimated',v),p.id));
   const actions=node('div','pa-stat-actions'),status=node('span','pa-stat-save-status',drafts.has(p.id)?'저장 전':settings.has(p.id)?'저장됨':(value.legacyViewsEstimated||value.legacyLikesEstimated)?'추정 기본값':'미입력');
   status.setAttribute('role','status');
   const saveButton=node('button','pa-button','저장');saveButton.type='button';saveButton.disabled=!loaded||busy.has(p.id);saveButton.addEventListener('click',()=>save(p.id,saveButton,status));
   actions.append(saveButton,status);row.append(title,historical,actual,visibility,actions);root.append(row);
 }
 if(!filtered.length)root.append(node('p','pa-help','조건에 맞는 포트폴리오가 없습니다.'));
}
export async function refresh(){
 if(!initialized||loading||!admin())return;
 if(busy.size){announce('저장 완료 후 다시 새로고침해 주세요.');return}
 const token=++generation;loading=true;loaded=false;render();$('pa-stats-reload').disabled=true;
 announce('포트폴리오 통계를 불러오는 중입니다.');
 try{
   if(!db||!firebaseConfigReady||firebaseInitError)throw Error('연결 없음');
   const [config,live]=await Promise.all([getDocsFromServer(collection(db,'portfolioStatSettings')),getDocsFromServer(collection(db,'portfolioStats'))]);
   if(generation!==token||!admin())return;
   settings=new Map(config.docs.map(d=>[d.id,normalize(d.id,d.data())]));
   counters=new Map(live.docs.map(d=>[d.id,d.data()]));
   loaded=true;announce('기존 브랜딩·패키지 및 콘셉트 작업에는 기준값이 표시됩니다. 콘셉트 기준값은 임의로 설정한 수치입니다. 실측 수치를 확인했다면 입력 후 해당 추정값 체크를 해제하세요. 신규 집계는 별도입니다.');
 }catch(error){if(generation===token){announce('통계 서버에 연결하지 못했습니다. Firebase 규칙 및 연결을 확인해 주세요.',true);console.warn('[Portfolio stats admin] load',error.code||error.message)}}
 finally{if(generation===token){loading=false;$('pa-stats-reload').disabled=false;render()}}
}
export function reset(){
 generation++;settings.clear();counters.clear();drafts.clear();busy.clear();projects=[];loaded=loading=false;page=1;
 if(initialized){$('pa-stats-reload').disabled=false;announce('');render()}
}
export function init(){
 if(initialized)return;initialized=true;
 refreshCategory();
 ['pa-stats-search','pa-stats-category'].forEach(id=>$(id).addEventListener(id==='pa-stats-search'?'input':'change',()=>{page=1;render()}));
 $('pa-stats-prev').addEventListener('click',()=>{page--;render()});$('pa-stats-next').addEventListener('click',()=>{page++;render()});
 $('pa-stats-reload').addEventListener('click',refresh);render();
}
