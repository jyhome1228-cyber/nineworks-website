import {FIELDS,BASIS,readRecommendation,recommendationSummary} from './project-recommendation-core.js?v=20261227.match9';
const $=(q,root=document)=>root.querySelector(q);
const el=(tag,text='',cls='')=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;};
const escape=value=>String(value??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[x]));
export function recommendationBadge(item){
 const rec=readRecommendation(item.source);
 return rec?`<span class="nw-rec-admin-badge">${BASIS[rec.basis]} · ${FIELDS[rec.service].label} · ${escape(rec.work)}</span>`:'';
}
function rank(root,rows,labels){
 if(!root)return;root.replaceChildren();
 if(!rows){root.textContent='문의 기록 연결 중';return;}
 if(!rows.length){root.textContent='접수 기록 없음';return;}
 for(const [key,n] of rows.slice(0,5)){
  const row=el('div','','nw-rec-admin-rank-row');row.append(el('span',labels?.[key]?.label||labels?.[key]||key),el('strong',String(n)+'건'));root.append(row);
 }
}
export function paintRecommendations(items,only=false,message='문의 기록 연결 중'){
 const summary=Array.isArray(items)?recommendationSummary(items):null;
 for(const key of ['total','recent','won']){
  const n=$('[data-rec-admin-value="'+key+'"]');if(n)n.textContent=summary?String(summary[key]):'—';
 }
 const button=$('[data-rec-dashboard-open]');if(button)button.disabled=!summary;
 const filter=$('[data-rec-inquiry-filter]');if(filter){filter.disabled=!summary;filter.setAttribute('aria-pressed',String(only));filter.textContent='추천 유입 문의'+(summary?' '+summary.total+'건':'');}
 const status=$('[data-rec-admin-status]');if(status)status.textContent=summary?'기존 문의 문서의 추천 링크 유입 기준 · 추천 클릭만으로는 집계하지 않습니다.':message;
 rank($('[data-rec-admin-list="field"]'),summary?.fields,FIELDS);
 rank($('[data-rec-admin-list="basis"]'),summary?.bases,BASIS);
 const works=$('[data-rec-admin-list="work"]');
 let catalog=[];try{catalog=window.NW_PORTFOLIO_CATALOG?.getSnapshotWorks?.()||[];}catch{}
 const titles=new Map(catalog.map(item=>[item.id,item.title]));
 const nameFor=Object.fromEntries(summary?.works.map(([key])=>[key,{label:titles.get(key)||key}])||[]);
 rank(works,summary?.works,nameFor);
}
