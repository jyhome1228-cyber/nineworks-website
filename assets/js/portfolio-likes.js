// Guests use the original browser store. Each signed-in user has an isolated
// cache plus a durable outbox, so a navigation cannot lose an unconfirmed click.
export const LIKE_KEY='nw.portfolio.likes.v1';
const validId=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9_-]{0,159}$/.test(id);
const read=key=>{try{const x=JSON.parse(localStorage.getItem(key)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}};
const save=(key,x)=>localStorage.setItem(key,JSON.stringify(x));
function safeLink(url){try{const u=new URL(url,location.origin);return u.origin===location.origin&&/^\/portfolio(?:-detail)?\.html$/.test(u.pathname)?u.pathname+u.search+u.hash:''}catch{return ''}}
function safeImage(url){try{const u=new URL(url,location.origin);return ['http:','https:'].includes(u.protocol)&&url?u.href:''}catch{return ''}}
function clean(item){
 const id=item.id;
 return {id,title:String(item.title||id).slice(0,512),url:safeLink(item.url).slice(0,2048)||'/portfolio-detail.html?work='+id,
  image:safeImage(item.image).slice(0,2048),active:item.active===true,at:Number.isSafeInteger(item.at)&&item.at>=0?item.at:0};
}
let session=null,stop,auth,db,store;
let status='checking';
function notify(id){window.dispatchEvent(new CustomEvent('nw:likes',{detail:{id}}))}
function state(next){
 status=next;
 window.dispatchEvent(new Event('nw:like-sync'));
}
export function syncState(){return status}
function current(s){return session===s&&auth.currentUser?.uid===s.uid}
function local(s){
 const data=read(s.cache);
 for(const [id,op] of Object.entries(read(s.outbox)))if(validId(id)&&op?.item?.id===id)data[id]=op.item;
 return data;
}
function entries(){return session?local(session):read(LIKE_KEY)}
export function likeState(id){
 const data=entries();
 return validId(id)&&Object.hasOwn(data,id)?data[id]?.active===true:null;
}
export function likedWorks(){
 return Object.values(entries()).filter(p=>p?.active===true&&validId(p.id)&&safeLink(p.url)).map(clean)
  .sort((a,b)=>b.at-a.at||a.id.localeCompare(b.id));
}
function queue(s,item,mode){
 const pending=read(s.outbox);
 pending[item.id]={item,mode,token:crypto.randomUUID()};
 save(s.outbox,pending);
}
export function setLiked(item,active){
 if(!validId(item.id))throw Error('Invalid project');
 const data=entries(),old=data[item.id]||{};
 const next=clean({...old,...item,active,at:active?Date.now():old.at||0});
 if(session){
  if(!current(session))throw Error('Account changed');
  queue(session,next,'edit');
  void flush(session);
 }else{
  data[item.id]=next;save(LIKE_KEY,data);
 }
 notify(item.id);
}
// Claim local history once. Keep the original values in the owner's backup.
// Imports only fill missing documents. A cancellation on another device wins.
function claim(s){
 const raw=localStorage.getItem(LIKE_KEY);
 if(!raw)return;
 const guest=JSON.parse(raw);
 if(!guest||typeof guest!=='object'||Array.isArray(guest))throw Error('Invalid history');
 const backup=read(s.backup),pending=read(s.outbox);
 for(const item of Object.values(guest)){
  if(!validId(item?.id))continue;
  backup[item.id]=item;
  if(item.active===true&&!pending[item.id])pending[item.id]={item:clean(item),mode:'import',token:crypto.randomUUID()};
 }
 save(s.backup,backup);save(s.outbox,pending);
 if(localStorage.getItem(LIKE_KEY)===raw)localStorage.removeItem(LIKE_KEY);
}
// A second tab must not retry a stale outbox after a newer click.
async function flush(s){
 if(navigator.locks)return navigator.locks.request(s.outbox,()=>commitPending(s));
 return commitPending(s);
}
async function commitPending(s){
 if(!current(s)||s.busy)return;
 s.busy=true;
 try{
  while(current(s)){
   const batch=Object.entries(read(s.outbox)).slice(0,40);
   if(!batch.length)break;
   state('pending');
   const confirmed=await store.runTransaction(db,async tx=>{
    if(!current(s))throw Error('Account changed');
    const result={};
    const rows=batch.map(([id,op])=>({id,op,ref:store.doc(s.ref,id)}));
    // All transaction reads precede writes, including mixed migration batches.
    await Promise.all(rows.map(async ({id,op,ref})=>{
     if(op.mode!=='import')return;
     const snap=await tx.get(ref);
     if(snap.exists())result[id]=clean({...snap.data(),id});
    }));
    if(!current(s))throw Error('Account changed');
    for(const {id,op,ref} of rows){
     if(Object.hasOwn(result,id))continue;
     result[id]=clean({...op.item,id});
     tx.set(ref,result[id]);
    }
    return result;
   });
   if(!current(s))return;
   const before=JSON.stringify(likedWorks());
   const pending=read(s.outbox);
   save(s.cache,{...read(s.cache),...confirmed});
   for(const [id,op] of batch)if(pending[id]?.token===op.token)delete pending[id];
   save(s.outbox,pending);
   if(before!==JSON.stringify(likedWorks()))notify();
  }
  if(current(s))state(s.failed?'paused':s.ready?'synced':'checking');
 }catch{if(current(s))state('paused')}
 finally{s.busy=false}
}
function start(user){
 stop?.();stop=null;session=null;
 if(!user){state('guest');notify();return}
 const uid=user.uid,prefix=LIKE_KEY+'.user.'+uid+'.';
 const s=session={uid,cache:prefix+'data',outbox:prefix+'pending',backup:prefix+'legacy',
  ref:store.collection(db,'members',uid,'portfolioLikes')};
 state('checking');
 try{claim(s)}catch{state('paused');notify();return}
 notify();
 stop=store.onSnapshot(s.ref,{includeMetadataChanges:true},snapshot=>{
  if(!current(s)||snapshot.metadata.fromCache||snapshot.metadata.hasPendingWrites)return;
  try{
   const before=JSON.stringify(likedWorks()),data={};
   for(const d of snapshot.docs)if(validId(d.id))data[d.id]=clean({...d.data(),id:d.id});
   save(s.cache,data);s.ready=true;
   if(!Object.keys(read(s.outbox)).length)state('synced');
   if(before!==JSON.stringify(likedWorks()))notify();
  }catch{state('paused')}
 },()=>{if(current(s)){s.failed=true;state('paused')}});
 void flush(s);
}
export function retrySync(){
 if(session&&current(session)&&!session.busy)start(auth.currentUser);
}
window.addEventListener('online',retrySync);
window.addEventListener('offline',()=>{if(session)state('paused')});
window.addEventListener('pageshow',e=>{if(e.persisted&&auth)start(auth.currentUser)});
window.addEventListener('storage',e=>{
 if(session&&(e.key===session.cache||e.key===session.outbox)){
  notify();
  if(e.key===session.outbox&&e.newValue!=='{}')void flush(session);
 }
});
Promise.all([import('./firebase-client.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')])
 .then(([client,sdk,d])=>{
  auth=client.auth;db=client.db;store=d;
  if(!auth||!db)throw Error('Unavailable');
  sdk.onAuthStateChanged(auth,start);
 }).catch(()=>state('unavailable'));
