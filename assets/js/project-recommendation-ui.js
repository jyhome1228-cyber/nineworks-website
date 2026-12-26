import {profiles} from './portfolio-taste-profiles.js?v=20261224.report2';
import {likedWorks,LIKE_KEY} from './portfolio-likes.js?v=20261222.1';
import {FIELDS,BASIS,isPublicWork,recommendWorks,relatedReasons,workHref,recommendationHref} from './project-recommendation-core.js?v=20261227.match9';
const hub=window.NW_PORTFOLIO_HUB;
const $=(q,root=document)=>root.querySelector(q);
const el=(tag,text='',cls='')=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;};
const anchor=(text,href,cls)=>{const node=el('a',text,cls);node.href=href;return node;};
const publicWorks=()=>hub&&hub.state.remoteStatus!=='unavailable'?hub.getWorks().filter(isPublicWork):[];
const isConcept=item=>window.nwIsConceptWork?.(item)===true||profiles[item.id]?.concept===true;
const safeImage=value=>{
 const raw=typeof value==='string'?value:value?.url||value?.src;
 if(!raw)return '';
 try{const u=new URL(raw,location.origin);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:'';}catch{return ''}
};
function consultation(item,service,basis,cls='nw-rec-consult'){
 const a=anchor('이 사례로 문의하기',recommendationHref(item,service,basis),cls);
 a.dataset.recommendWork=item.id;a.setAttribute('aria-label',item.title+' 사례로 문의하기');
 return a;
}
function publicCard(row){
 const {item,service,reasons,basis}=row;
 const card=el('article','','nw-rec-card');
 const view=anchor('',workHref(item,service),'nw-rec-project');view.dataset.tasteRecommend='1';
 const media=el('div','','nw-rec-image'),src=safeImage(item.cmsData?.thumbnail||item.thumbnail||item.cover||item.image);
 if(src){const img=el('img');img.src=src;img.alt=item.title||'';img.loading='lazy';img.decoding='async';img.width=600;img.height=400;img.addEventListener('error',()=>media.replaceChildren(el('span',item.title||item.id)),{once:true});media.append(img);}else media.append(el('span',item.title||item.id));
 view.append(media,el('strong',item.title||item.id));
 card.append(view,el('p',FIELDS[service].label+(reasons.length?' · '+reasons.join(' · '):''),'nw-rec-reason'),consultation(item,service,basis));
 return card;
}
const picker=$('[data-project-recommender]');
if(picker){
 const input=$('[data-rec-field]',picker),results=$('[data-rec-results]',picker),note=$('[data-rec-note]',picker),details=$('details',picker);
 for(const [key,field] of Object.entries(FIELDS)){const option=el('option',field.label);option.value=key;input.append(option);}
 function paint(){
  if(!details.open)return;
  const works=publicWorks();
  results.replaceChildren();
  if(!hub||hub.state.remoteStatus==='unavailable'){note.textContent='공개 작업 목록에 연결하지 못했습니다. 기존 포트폴리오를 이용해 주세요.';return;}
  if(!works.length){note.textContent='공개 포트폴리오를 확인하는 중입니다.';return;}
  const r=recommendWorks(works,likedWorks(),profiles,input.value,3,isConcept);
  note.textContent=r.reason==='choose'?'관심 업무를 선택하거나, 디자인 특성이 등록된 포트폴리오에 좋아요를 눌러 주세요.':r.reason==='none'?'현재 조건에 맞는 새로운 공개 사례가 없습니다. 전체 포트폴리오에서 비교해 보세요.':input.value==='all'?'좋아요 중 공개 디자인 특성이 등록된 '+r.known+'개 작업과 공통점이 있는 사례입니다.'+(r.known<3?' 초기 참고 결과입니다.':''):'선택하신 업무 분야의 공개 사례입니다.'+(r.known?' 좋아요와 공통된 등록 특성을 우선했습니다.':'');
  for(const row of r.rows)results.append(publicCard(row));
 }
 details.addEventListener('toggle',paint);input.addEventListener('change',paint);
 window.addEventListener('nw:likes',paint);
 window.addEventListener('storage',e=>{if(!e.key||e.key===LIKE_KEY)paint();});
 window.addEventListener('nw:portfolio-hub-updated',paint);
 hub?.ready?.then(paint,paint);
 if(location.hash==='#project-recommendations'||new URLSearchParams(location.search).get('recommend')==='1')details.open=true;
 window.addEventListener('hashchange',()=>{if(location.hash==='#project-recommendations')details.open=true;});
 paint();
}
// Enrich the existing related grid instead of adding a second, duplicate portfolio grid.
const detailRoot=$('[data-works-root="detail"]');
if(detailRoot){
 function attachRelated(){
  const section=$('#related-works',detailRoot);if(!section||section.hidden)return;
  const works=publicWorks(),id=hub?.canonicalId?.(new URLSearchParams(location.search).get('work')||''),source=works.find(x=>x.id===id);
  if(!source||isConcept(source))return;
  const map=new Map(works.map(item=>[item.id,item]));
  for(const card of section.querySelectorAll('.nw-work-card')){
   if(card.querySelector('[data-rec-related]'))continue;
   const target=map.get(card.querySelector('[data-work-id]')?.dataset.workId);
   if(!target||isConcept(target))continue;
   const {service,reasons}=relatedReasons(source,target,profiles);if(!service)continue;
   const action=el('div','','nw-rec-related-action');action.dataset.recRelated='1';
   action.append(el('p',FIELDS[service].label+(reasons.length?' · '+reasons.join(' · '):''),'nw-rec-reason'),consultation(target,service,'related'));
   card.append(action);
  }
 }
 const observer=new MutationObserver(attachRelated);observer.observe(detailRoot,{childList:true,subtree:true});
 window.addEventListener('nw:portfolio-hub-updated',attachRelated);hub?.ready?.then(attachRelated,()=>{});attachRelated();
}
document.addEventListener('click',event=>{
 const a=event.target.closest?.('[data-recommend-work]');
 if(a)window.nwJourney?.track?.('recommend_click',{work:a.dataset.recommendWork});
},true);
