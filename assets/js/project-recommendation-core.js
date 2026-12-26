// Public catalogue traits only; no inferred identity, invented scores or new database fields.
export const FIELDS=Object.freeze({
 branding:{label:'브랜딩',categories:['branding','localbranding']},
 package:{label:'패키지 디자인',categories:['package']},
 detailpage:{label:'상세페이지 디자인',categories:['detailpage']},
 website:{label:'웹사이트 구축',categories:['website','web']},
 system:{label:'프로그램·시스템',categories:['system','develop','development']},
 editorial:{label:'편집·IR 디자인',categories:['editorial','ir']},
 content:{label:'콘텐츠 디자인',categories:['content','instagram']},
 exhibition:{label:'전시 디자인',categories:['exhibition','event']},
 visual:{label:'제품 이미징',categories:['visual','productvisualization','product-visualization']}
});
export const BASIS=Object.freeze({likes:'좋아요 기반 추천',field:'업무 분야 추천',related:'관련 사례 추천'});
const ID=/^[a-z0-9][a-z0-9_-]{0,159}$/;
const list=x=>Array.isArray(x)?x:typeof x==='string'&&x?[x]:[];
const uniq=x=>[...new Set(x.filter(Boolean))];
export const categoryKeys=item=>uniq([item?.primaryCategory,...list(item?.categories),...list(item?.filters)]);
export function isPublicWork(item){
 return !!item&&ID.test(item.id||'')&&item.id!=='nineworks-crm'&&!item.hidden&&!item.private&&!item.isPrivate&&item.visibility!=='private'&&item.visibility!=='hidden'&&item.published!==false;
}
export function fieldsFor(item){
 const categories=categoryKeys(item);
 return Object.keys(FIELDS).filter(key=>FIELDS[key].categories.some(c=>categories.includes(c)));
}
const axes={styles:5,sector:4,discipline:2,colorNames:2,logo:2,type:1,composition:2};
const cross=(a,b)=>uniq(list(a)).filter(x=>list(b).includes(x));
function evidence(profile,seeds){
 const hits=[];
 let score=0;
 if(profile&&seeds.length){
  for(const [axis,weight] of Object.entries(axes)){
   const overlap=seeds.map(seed=>cross(profile[axis],seed[axis]));
   const n=overlap.filter(x=>x.length).length;
   if(n){score+=weight*n/seeds.length;hits.push(...uniq(overlap.flat()));}
  }
 }
 return {score,reasons:uniq(hits).slice(0,3)};
}
const profileFor=(profiles,id)=>Object.hasOwn(profiles,id)?profiles[id]:null;
const useful=p=>p&&Object.keys(axes).some(key=>list(p[key]).length);
const clientKey=item=>String(item.client||item.title||item.id).normalize('NFKC').toLowerCase().replace(/[^a-z0-9가-힣]/g,'')||item.id;
export function recommendWorks(catalog,saved,profiles,field='all',limit=3,conceptCheck=()=>false){
 const publicWorks=catalog.filter(item=>isPublicWork(item)&&!conceptCheck(item)&&!profileFor(profiles,item.id)?.concept&&fieldsFor(item).length);
 const publicIds=new Set(catalog.filter(isPublicWork).map(item=>item.id));
 const likedIds=new Set(saved.filter(x=>x?.active!==false&&publicIds.has(x?.id)).map(x=>x.id));
 const seeds=[...likedIds].map(id=>profileFor(profiles,id)).filter(useful);
 const selected=Object.hasOwn(FIELDS,field)?field:'all';
 if(selected==='all'&&!seeds.length)return {rows:[],known:0,reason:'choose'};
 const rows=publicWorks.filter(item=>!likedIds.has(item.id)&&(selected==='all'||fieldsFor(item).includes(selected))).map((item,index)=>{
  const matched=evidence(profileFor(profiles,item.id),seeds);
  const primary=Object.keys(FIELDS).find(key=>FIELDS[key].categories.includes(item.primaryCategory));
  const service=selected!=='all'?selected:primary||fieldsFor(item)[0];
  return {item,index,service,score:matched.score,reasons:matched.reasons,basis:selected==='all'?'likes':'field'};
 }).filter(r=>selected!=='all'||r.score>0).sort((a,b)=>b.score-a.score||a.index-b.index);
 const uniqueClients=new Set(),top=[];
 for(const row of rows){const key=clientKey(row.item);if(uniqueClients.has(key))continue;uniqueClients.add(key);top.push(row);if(top.length>=limit)break;}
 return {rows:top,known:seeds.length,reason:top.length?'matched':'none'};
}
export function relatedReasons(current,candidate,profiles){
 const source=profileFor(profiles,current.id),target=profileFor(profiles,candidate.id);
 const similarities=evidence(target,useful(source)?[source]:[]);
 const shared=fieldsFor(candidate).filter(x=>fieldsFor(current).includes(x));
 return {service:shared[0]||fieldsFor(candidate)[0],reasons:similarities.reasons.length?similarities.reasons:shared.map(x=>FIELDS[x].label).slice(0,2)};
}
export function viewerFor(item,service){
 const cats=categoryKeys(item);
 if(service==='package'&&(item.packageGallery||item.packageOnly||item.packageDetails||cats.includes('package')&&item.kind==='archive'))return ['package','package'];
 if(service==='detailpage'&&(item.detailGallery||item.detailInfo||item.kind==='archive'))return ['detailpage','preview'];
 if(cats.includes('localbranding')&&item.kind==='archive')return ['localbranding','local'];
 if(cats.includes('instagram')&&item.kind==='archive')return ['instagram','preview'];
 return null;
}
export function workHref(item,service){
 const viewer=viewerFor(item,service);
 return viewer?'/portfolio.html?'+new URLSearchParams({filter:viewer[0],[viewer[1]]:item.id}):'/portfolio-detail.html?'+new URLSearchParams({work:item.id});
}
export function recommendationHref(item,service,basis){
 if(!isPublicWork(item)||!Object.hasOwn(FIELDS,service)||!Object.hasOwn(BASIS,basis))return '';
 const params=new URLSearchParams({projectType:service,work:item.id,recommend:'match9',basis});
 const viewer=viewerFor(item,service);if(viewer)params.set('view',viewer[0]);
 return '/contact.html?'+params;
}
// Attribution is an intake-link marker, not a verified customer preference or causal conversion.
export function readRecommendation(source){
 try{
  if(typeof source!=='string'||!source.startsWith('/')||source.startsWith('//'))return null;
  const url=new URL(source,'https://9works.kr'),q=url.searchParams;
  if(url.origin!=='https://9works.kr'||url.pathname!=='/contact.html'||q.get('recommend')!=='match9')return null;
  const basis=q.get('basis'),work=q.get('work'),service=q.get('projectType');
  if(!ID.test(work||'')||!Object.hasOwn(BASIS,basis)||!Object.hasOwn(FIELDS,service))return null;
  return {basis,work,service};
 }catch{return null}
}
const inc=(map,key)=>map.set(key,(map.get(key)||0)+1);
const rank=map=>[...map].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'ko'));
export function recommendationSummary(items,now=new Date()){
 const fields=new Map(),works=new Map(),bases=new Map(),fmt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
 const days=new Set(Array.from({length:7},(_,i)=>fmt.format(new Date(now.getTime()-i*86400000))));
 let total=0,recent=0,won=0;
 for(const item of items){
  const r=readRecommendation(item.source);if(!r)continue;total++;inc(fields,r.service);inc(works,r.work);inc(bases,r.basis);
  if(item.salesPipeline?.stage==='won')won++;
  try{const raw=item.createdAt;const date=raw?.toDate?.()??(raw?.toMillis?new Date(raw.toMillis()):raw?new Date(raw):null);if(date&&Number.isFinite(date.getTime())&&days.has(fmt.format(date)))recent++;}catch{}
 }
 return {total,recent,won,fields:rank(fields),works:rank(works),bases:rank(bases)};
}
