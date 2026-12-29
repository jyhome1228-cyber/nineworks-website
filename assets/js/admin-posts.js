import {auth,db} from './firebase-client.js';
import {categories,blocks,validCover} from './post-store.js';
import {onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js';
import {collection,onSnapshot,doc,runTransaction} from 'https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js';
const $=id=>document.getElementById(id);
const base=(window.NW_MAGAZINE||[]).filter(x=>x.id!=="simmons-grocery"), note=$('post-note'), list=$('posts'), search=$('post-search');
const dialog=document.createElement('dialog');
dialog.className='editor';
$('admin-shell').append(dialog);
let live=new Map(),drafts=new Map(),stop,loading,busy=false,dirty=false;
function originals(){
 return loading??=(async()=>{
  for(const name of [...Array.from({length:7},(_,i)=>'magazine-articles-'+(i+1)),'magazine-hotfix-20260819']){
   await new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.onload=resolve;script.onerror=reject;
    script.src='/assets/js/'+name+'.js';document.head.append(script);
   });
  }
 })();
}
function el(tag,label){const node=document.createElement(tag);node.textContent=label;return node}
function render(){
 const all=new Map(base.map(x=>[x.id,x]));
 for(const [id,row] of [...live,...drafts])all.set(id,row);
 const rows=[...all.values()].filter(x=>x.title.toLowerCase().includes(search.value.trim().toLowerCase())).sort((a,b)=>(b.created||0)-(a.created||0));
 $('post-count').textContent='발행 '+[...all.keys()].filter(id=>live.has(id)||base.some(x=>x.id===id)).length+'편 · 초안 '+drafts.size+'편';
 list.replaceChildren();
 note.textContent='전체 '+all.size+'편 · 초안 '+drafts.size+'편 · 검색 결과 '+rows.length+'편';
 for(const row of rows){
  const item=el('article','');item.className='post-row';
  const image=el('img','');image.alt='';image.loading='lazy';if(validCover(row.thumbnail))image.src=row.thumbnail;
  const text=el('div',''),online=live.has(row.id)||base.some(x=>x.id===row.id);
  text.append(el('small',categories[row.category]+' · '+(drafts.has(row.id)?online?'발행됨 · 수정 초안':'초안':'발행됨')),el('b',row.title));
  item.append(image,text);
  if(online){const a=el('a','보기');a.target='_blank';a.rel='noopener';a.href='/magazine-detail.html?article='+encodeURIComponent(row.id);item.append(a)}
  const edit=el('button','편집');edit.onclick=()=>openPost(row);item.append(edit);list.append(item);
 }
}
async function openPost(row){
 if(busy||dialog.open)return;
 const id=row.id, original=base.some(x=>x.id===id);
 const versions=[live.get(id)?.rev,drafts.get(id)?.rev];
 if(original){
  try{await originals()}catch{loading=null;note.textContent='원본을 불러오지 못했습니다. 다시 시도해 주세요.';return}
 }
 if(!auth.currentUser||$('write').disabled||dialog.open)return;
 const source=window.NW_MAGAZINE_ARTICLES?.[id];
 const fields=original?blocks(source):[{paragraphs:[]}];
 if(!fields.length){note.textContent='원본 문단을 확인할 수 없어 편집을 중단했습니다.';return}
 dialog.innerHTML='<form><h2>매거진 편집</h2><label>제목<input name="headline" required maxlength="180"></label><label>부제<input name="subtitle" maxlength="350"></label><label>분류<select name="category"></select></label><label>대표 이미지 주소<input name="thumbnail" placeholder="https:// 또는 /assets/ 경로"></label><div></div><p role="status"></p><footer><button type="button">닫기</button><button value="draft">초안 저장</button><button value="live" class="ink">발행</button></footer></form>';
 const f=dialog.firstChild,e=f.elements,msg=f.querySelector('p');
 e.headline.value=row.title;e.subtitle.value=row.subtitle||'';e.thumbnail.value=row.thumbnail||'';
 for(const [k,v] of Object.entries(categories))e.category.add(new Option(v,k));
 e.category.value=row.category;
 fields.forEach((b,i)=>{
  const label=el('label',fields.length===1?'본문':'본문 '+(i+1));
  const t=el('textarea','');t.rows=fields.length===1?12:5;t.value=row.text?.[i]??b.paragraphs.join('\n\n');label.append(t);f.querySelector('div').append(label);
 });
 dirty=false;f.oninput=()=>dirty=true;
 f.querySelector('button').onclick=()=>{if(!busy&&(!dirty||confirm('저장하지 않은 변경을 닫을까요?')))dialog.close()};
 dialog.oncancel=ev=>{if(busy||(dirty&&!confirm('저장하지 않은 변경을 닫을까요?')))ev.preventDefault()};
 f.onsubmit=async ev=>{
  ev.preventDefault();if(busy)return;
  const publish=ev.submitter?.value==='live';
  const data={schema:'desk1',id,title:e.headline.value.trim(),subtitle:e.subtitle.value.trim(),thumbnail:e.thumbnail.value.trim(),category:e.category.value,text:[...f.querySelectorAll('textarea')].map(t=>t.value.trim()),published:publish,created:row.created||Date.now(),rev:crypto.randomUUID()};
  if(!data.title||!data.category||((publish||data.thumbnail)&&!validCover(data.thumbnail))||(publish&&!data.text.some(Boolean))){msg.textContent='제목과 분류를 확인해 주세요. 발행하려면 이미지 주소와 본문이 필요합니다.';return}
  if(publish&&!confirm('이 글을 사이트에 발행할까요?'))return;
  busy=true;msg.textContent='저장 중';Array.from(e).forEach(x=>x.disabled=true);
  try{
   const refs=['desk--','draft--desk--'].map(k=>doc(db,'magazines',k+id));
   await runTransaction(db,async tx=>{
    const docs=await Promise.all(refs.map(ref=>tx.get(ref)));
    if(docs.some((d,i)=>d.data()?.rev!==versions[i]||(d.exists()&&d.data().schema!=='desk1')))throw Error('conflict');
    tx.set(refs[publish?0:1],data);
    if(publish&&docs[1].exists())tx.delete(refs[1]);
   });
   dirty=false;dialog.close();note.textContent=publish?'발행했습니다.':'초안을 저장했습니다.';
  }catch(error){msg.textContent=error.message==='conflict'?'다른 변경이 있습니다. 다시 열어 확인해 주세요.':'저장 실패 · 연결과 관리자 권한을 확인해 주세요.'}
  finally{busy=false;Array.from(e).forEach(x=>x.disabled=false)}
 };
 dialog.showModal();dialog.scrollTop=0;
}
dialog.onclose=()=>{dirty=false;dialog.replaceChildren()};
window.addEventListener('beforeunload',ev=>{if(dirty||busy){ev.preventDefault();ev.returnValue=''}});
search.oninput=render;
$('write').onclick=()=>openPost({id:'post-'+crypto.randomUUID(),title:'',category:'strategy'});
onAuthStateChanged(auth,user=>{
 stop?.();$('post-count').textContent='—';dialog.close();list.replaceChildren();live.clear();drafts.clear();$('write').disabled=true;note.textContent='글 연결 중';
 if(user?.email?.toLowerCase()!=='info@9works.kr')return;
 stop=onSnapshot(collection(db,'magazines'),{includeMetadataChanges:true},snap=>{
  if(snap.metadata.fromCache||snap.metadata.hasPendingWrites)return;
  live.clear();drafts.clear();
  for(const d of snap.docs){
   const r=d.data();if(r.schema!=='desk1'||typeof r.title!=='string')continue;
   if(d.id==='desk--'+r.id&&r.published)live.set(r.id,r);
   if(d.id==='draft--desk--'+r.id&&!r.published)drafts.set(r.id,r);
  }
  $('write').disabled=false;render();
 },()=>{note.textContent='글 연결 실패 · 관리자 권한을 확인해 주세요.';$('write').disabled=true});
});
