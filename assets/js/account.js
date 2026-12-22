(()=>{
const $=s=>document.querySelector(s),make=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e};
const packageKey='nw.package.favorites.v1';
function card(box,item,remove){
 const row=make('article'),link=make('a');link.href=item.url;
 if(item.image){const img=make('img');img.alt='';img.loading='lazy';img.src=item.image;link.append(img)}
 link.append(make('span',item.title));row.append(link);box.append(row);
 if(remove){const b=make('button','저장 취소');b.setAttribute('aria-label',item.title+' 저장 취소');b.onclick=()=>{try{remove();draw()}catch{b.textContent='저장 설정을 확인해 주세요.'}};row.append(b)}
 else window.nwShelf?.mount?.(row,item);
}
if($('#mag')){
 for(const p of window.NW_MAGAZINE||[])card($('#mag'),{title:p.title,image:p.thumbnail,kind:'매거진',url:'/magazine-detail.html?article='+encodeURIComponent(p.id)});
 return
}
let filter='전체';
function draw(){
 const box=$('#items');if(!box)return;
 let ids=[];try{ids=JSON.parse(localStorage.getItem(packageKey)||'[]');if(!Array.isArray(ids))ids=[]}catch{}
 const pk=ids.map(id=>window.nwPackages?.find(p=>p.id===id)).filter(Boolean).reverse().map(p=>({...p,kind:'포트폴리오',url:'/portfolio.html?filter=package&package='+encodeURIComponent(p.id)}));
 const other=window.nwShelf?.read?.()||[],all=[...pk,...other].filter(item=>item.kind!=='뉴스'&&!/^\/news(?:[./?#]|$)/i.test(item.url||''));
 for(const tab of document.querySelectorAll('#tabs button')){
 const kind=tab.dataset.kind||tab.textContent;tab.dataset.kind=kind;
 tab.textContent=kind+' '+all.filter(x=>kind==='전체'||x.kind===kind).length;
 tab.setAttribute('aria-pressed',String(filter===kind));tab.onclick=()=>{filter=kind;draw()}
 }
 box.replaceChildren();
 for(const p of all.filter(i=>filter==='전체'||i.kind===filter))card(box,p,()=>pk.includes(p)?localStorage.setItem(packageKey,JSON.stringify(ids.filter(id=>id!==p.id))):localStorage.setItem(nwShelf.key,JSON.stringify(other.filter(x=>x.url!==p.url))));
 if(!box.children.length){const p=make('p','아직 담은 콘텐츠가 없습니다. 마음에 드는 작업이나 글을 담아보세요.');p.className='empty';box.append(p)}
}
draw();window.addEventListener('pageshow',draw);window.addEventListener('storage',draw);
const form=$('#authForm'),note=$('.member-form-note')||$('#identity'),signup=$('[data-signup-form]');
let busy=false;
const dest=new URLSearchParams(location.search).get('return')||'my.html';
let target='/my.html';try{const url=new URL(dest,location.href);if(url.origin===location.origin&&url.protocol==='https:')target=url.href}catch{}
function fail(e){return ({'auth/invalid-credential':'이메일과 비밀번호를 확인해 주세요.','auth/email-already-in-use':'이미 가입한 이메일입니다. 로그인해 주세요.','auth/weak-password':'더 안전한 비밀번호를 입력해 주세요.','auth/too-many-requests':'잠시 후 다시 시도해 주세요.','auth/network-request-failed':'네트워크 연결을 확인해 주세요.'})[e.code]||'처리하지 못했습니다. 잠시 후 다시 시도해 주세요.'}
const sdk='https://www.gstatic.com/firebasejs/12.16.0/';
const SUBSCRIPTION_VERSION='monthly-magazine-v1';
const subscriptionRef=(d,db,user)=>d.doc(db,'magazineSubscriptions',user.uid);
async function changeSubscription(d,db,user,state){
  await d.setDoc(subscriptionRef(d,db,user),{uid:user.uid,email:user.email,state,consentVersion:SUBSCRIPTION_VERSION,updatedAt:d.serverTimestamp()});
}

const ready=Promise.all([import('./firebase-client.js'),import(sdk+'firebase-auth.js'),import(sdk+'firebase-firestore.js')]);
if(form){
 $('#alternate').search='?return='+encodeURIComponent(target);
 if(signup){
 const select=()=>{for(const role of ['partner','creator']){const block=$('[data-'+role+'-fields]');block.hidden=form.elements.role.value!==role;block.querySelectorAll('input,select').forEach(e=>e.disabled=block.hidden)}};
 form.onchange=select;select()
 }
 form.onsubmit=async ev=>{
 ev.preventDefault();if(busy)return;
 const data=new FormData(form),val=k=>String(data.get(k)||'').trim(),email=val('email'),password=data.get('password');
 if(signup&&(!val('name')||password!==data.get('passwordConfirm'))){note.textContent='이름과 비밀번호 확인란을 확인해 주세요.';return}
 busy=true;const submit=form.querySelector('[type=submit]');submit.disabled=true;note.textContent='확인 중입니다.';
 let created=false;
 try{
 const [{auth,db},a,d]=await ready;
 if(signup){
 const {user}=await a.createUserWithEmailAndPassword(auth,email,password);created=true;
 const role=val('role');
 await d.setDoc(d.doc(db,'members',user.uid),{uid:user.uid,email:user.email,name:val('name'),role,organization:val('organization'),phone:val('phone'),creatorType:val('creatorType'),website:val('website'),partnerCategory:val('partnerCategory'),status:role==='partner'?'pending':'active',createdAt:d.serverTimestamp(),updatedAt:d.serverTimestamp()});
 await a.updateProfile(user,{displayName:val('name')}).catch(()=>{});
 if(data.get('magazine')){
  try{await changeSubscription(d,db,user,'requested');try{await a.sendEmailVerification(user)}catch{};location.assign('/my.html?magazine=requested#subscription');return;}
  catch{location.assign('/my.html?magazine=retry#subscription');return;}
 }
 }else await a.signInWithEmailAndPassword(auth,email,password);
 location.assign(target)
 }catch(e){note.textContent=created?'계정은 생성됐지만 회원 정보 저장에 실패했습니다. 로그인 후 info@9works.kr로 문의해 주세요.':fail(e)}
 finally{busy=false;submit.disabled=false}
 };
 const reset=$('[data-reset-password]');if(reset)reset.onclick=async()=>{
 const email=form.elements.email;if(!email.reportValidity())return;reset.disabled=true;
 try{const [{auth},a]=await ready;await a.sendPasswordResetEmail(auth,email.value.trim());note.textContent='가입된 이메일이라면 재설정 안내가 발송됩니다.'}catch(e){note.textContent=fail(e)}finally{reset.disabled=false}
 };
}
let subscriptionEpoch=0;
function initSubscription(user,auth,db,a,d){
 const box=$('#subscriptionControl'),guest=$('#subscriptionGuest'),state=$('#subscriptionState'),email=$('#subscriptionEmail'),note=$('#subscriptionNote'),subscribe=$('#subscribe'),verify=$('#verifySubscription'),resend=$('#resendVerification'),cancel=$('#unsubscribe');
 if(!box)return;
 const epoch=++subscriptionEpoch;
 let current=null,loading=false;
 const valid=()=>epoch===subscriptionEpoch&&auth.currentUser?.uid===user?.uid;
 const query=new URLSearchParams(location.search).get('magazine');
 note.textContent='';box.hidden=!user;guest.hidden=!!user;
 subscribe.disabled=true;verify.hidden=true;resend.hidden=true;cancel.hidden=true;
 if(!user){email.textContent='';state.textContent='';return;}
 email.textContent=user.email||'';
 state.textContent='구독 상태를 확인하고 있습니다.';
 function render(){
  if(!valid())return;
  const mode=current?.state||'unsubscribed';
  state.textContent=mode==='subscribed'?'구독 신청 완료 · 발송 운영 준비 중':mode==='requested'?'이메일 인증 대기 중':'구독하지 않음';
  subscribe.hidden=mode!=='unsubscribed';subscribe.disabled=loading;
  verify.hidden=mode!=='requested';verify.disabled=loading;
  resend.hidden=mode!=='requested';resend.disabled=loading;
  cancel.hidden=mode==='unsubscribed';cancel.disabled=loading;
 }
 async function refresh(){
  const snap=await d.getDoc(subscriptionRef(d,db,user));
  if(!valid())return;
  current=snap.exists()?snap.data():null;render();
 }
 async function run(action){
  if(loading||!valid())return;
  loading=true;render();note.textContent='처리 중입니다.';
  try{await action();await refresh();}
  catch(e){if(valid())note.textContent='구독 설정을 저장하지 못했습니다. 잠시 후 다시 시도하거나 info@9works.kr로 문의해 주세요.';}
  finally{loading=false;if(valid())render();}
 }
 subscribe.onclick=()=>run(async()=>{
  await a.reload(user);await user.getIdToken(true);
  if(user.emailVerified){await changeSubscription(d,db,user,'subscribed');note.textContent='구독 신청이 저장되었습니다. 발송 준비가 완료되면 안내드립니다.';}
  else{await changeSubscription(d,db,user,'requested');try{await a.sendEmailVerification(user);note.textContent='인증 메일을 보내드렸습니다. 이메일의 인증 링크를 확인해 주세요.';}catch{note.textContent='구독 요청은 저장되었습니다. 인증 메일 재발송을 눌러주세요.';}}
 });
 verify.onclick=()=>run(async()=>{
  await a.reload(user);await user.getIdToken(true);
  if(!user.emailVerified){note.textContent='아직 이메일 인증이 완료되지 않았습니다.';return;}
  await changeSubscription(d,db,user,'subscribed');note.textContent='구독 신청이 저장되었습니다. 발송 준비가 완료되면 안내드립니다.';
 });
 resend.onclick=()=>run(async()=>{await a.sendEmailVerification(user);note.textContent='인증 메일을 보내드렸습니다.';});
 cancel.onclick=()=>run(async()=>{await changeSubscription(d,db,user,'unsubscribed');note.textContent='매거진 수신 동의를 철회했습니다.';});
 refresh().then(()=>{if(!valid())return;if(query==='retry')note.textContent='회원가입은 완료됐지만 구독 요청을 저장하지 못했습니다. 구독 신청을 다시 시도해 주세요.';else if(query==='requested'&&current?.state==='requested')note.textContent='가입 이메일의 인증 링크를 확인한 뒤 인증 완료 확인을 눌러주세요.';}).catch(()=>{if(!valid())return;state.textContent='구독 상태를 불러오지 못했습니다.';subscribe.hidden=false;subscribe.disabled=true;note.textContent='구독 서비스 연결 준비 중입니다. 기존 회원 서비스는 계속 이용할 수 있습니다.';});
}

ready.then(([{auth,db},a,d])=>{
 if(!auth||!db)throw Error();
 if(form){form.querySelector('[type=submit]').disabled=false;return;}
 const request=$('#request');
 a.onAuthStateChanged(auth,async user=>{
 $('#guest').hidden=!!user;$('#logout').hidden=!user;
 const signin=$('#signin'),receipt=$('#receipt');
 if(signin)signin.hidden=!!user;if(request)request.hidden=!user;
 $('#identity').textContent=user?user.email:'로그인하면 매거진 전문을 읽고 구독을 관리할 수 있습니다.';
 $('#member').textContent=user?(user.displayName||'나인웍스 회원'):'나인웍스 회원';
 if(receipt)receipt.textContent='';if(request)request.reset();
 if($('#subscriptionControl'))initSubscription(user,auth,db,a,d);
 if(!user)return;
 $('#logout').onclick=()=>a.signOut(auth);
 if(request&&receipt)request.onsubmit=async e=>{
 e.preventDefault();const data=new FormData(request),message=data.get('message').trim(),topic=data.get('topic'),receipt=$('#receipt'),button=request.querySelector('button');
 if(!message||button.disabled||auth.currentUser?.uid!==user.uid)return;
 button.disabled=true;receipt.textContent='접수 중입니다.';
 try{
 await d.addDoc(d.collection(db,'inquiries'),{status:'new',source:'membership',service:'멤버십 신청',company:'',contactName:user.displayName||user.email,email:user.email,phone:'',projectName:'멤버십 신청 · '+topic,projectType:topic,message,details:{topic,uid:user.uid},pageTitle:'마이페이지',createdAt:d.serverTimestamp()});
 request.reset();request.hidden=true;receipt.textContent='멤버십 신청을 접수했습니다. 검토 후 이메일로 안내드리겠습니다.'
 }catch{receipt.textContent='신청이 접수되지 않았습니다. 다시 시도하거나 info@9works.kr로 문의해 주세요.'}finally{button.disabled=false}
 };
 try{const snap=await d.getDoc(d.doc(db,'members',user.uid));if(auth.currentUser?.uid!==user.uid||!snap.exists())return;
 const profile=snap.data();$('#member').textContent=profile.name||'나인웍스 회원';$('#identity').textContent=user.email+' · '+({active:'일반 회원',pending:'파트너 검토 중',approved:'승인 완료',blocked:'이용 제한'})[profile.status];
 if(profile.status==='blocked'&&request)request.hidden=true
 }catch{}
 });
}).catch(()=>{note.textContent='회원 서비스에 연결하지 못했습니다. 새로고침해 주세요.'})
})();