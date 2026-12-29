import {db} from './firebase-client.js';
import {collection,query,where,getDocs} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
export const categories={strategy:'브랜드 전략',story:'브랜드 스토리',experience:'공간과 경험',ai:'DESIGN AFTER AI'};
export const validCover=s=>typeof s==='string'&&/^(https:\/\/|\/(?!\/))[^\s\\]+$/i.test(s);
export function blocks(article){
 return [article?.intro,...(article?.sections||[]).map(s=>s.blocks)].flat().filter(b=>Array.isArray(b?.paragraphs));
}
export function merge(list,articles,rows){
 const map=new Map(list.map(x=>[x.id,x]));
 for(const r of rows.sort((a,b)=>b.created-a.created)){
  if(!/^[a-z0-9-]+$/.test(r.id)||r.schema!=='desk1'||r.published!==true||!validCover(r.thumbnail)||!Object.hasOwn(categories,r.category)||!r.title)continue;
  const {id,title,subtitle,category,thumbnail}=r;
  const meta={id,title,subtitle,category,thumbnail};
  map.set(id,meta);
  if(!articles)continue;
  const article=articles[id]||{intro:[{type:'images',images:[thumbnail]},{type:'text',paragraphs:[]}],sections:[]};
  Object.assign(article,meta);
  blocks(article).forEach((b,i)=>{if(typeof r.text?.[i]==='string')b.paragraphs=r.text[i].split(/\n+/).filter(Boolean)});
  articles[id]=article;
 }
 const ids=new Set(list.map(x=>x.id));
 return [...map.values()].sort((a,b)=>Number(ids.has(a.id))-Number(ids.has(b.id)));
}
export async function published(){
 const docs=await getDocs(query(collection(db,'magazines'),where('published','==',true)));
 return docs.docs.filter(d=>d.id==='desk--'+d.data().id).map(d=>d.data());
}
