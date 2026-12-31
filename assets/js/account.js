(()=>{
const $=s=>document.querySelector(s),make=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e};
let likes,taste;
function card(box,item,remove){
 const row=make('article'),link=make('a');link.href=item.url;
 if(item.image){const img=make('img');img.alt='';img.loading='lazy';img.src=item.image;link.append(img)}
 link.append(make('span',item.title));row.append(link);box.append(row);
 if(remove){const b=make('button','좋아요 취소');b.setAttribute('aria-label',item.title+' 좋아요 취소');b.onclick=()=>{try{remove()}catch{b.textContent='저장 설정을 확인해 주세요.'}};row.append(b)}
 else window.nwShelf?.mount?.(row,item);
}
if($('#mag')){
 for(const p of window.NW_MAGAZINE||[])card($('#mag'),{title:p.title,image:p.thumbnail,kind:'매거진',url:'/magazine-detail.html?article='+encodeURIComponent(p.id)});
 return
}
function draw(){
 const box=$('#items');if(!box||!likes)return;
 $('#savedNotice')?.replaceChildren();
 const all=likes.likedWorks();box.replaceChildren();
 const count=$('#savedCount');if(count)count.textContent=String(all.length);
 if(taste){
  const open=[...document.querySelectorAll('#tasteResult details[open]')].map(el=>el.className);
  taste.renderTaste($('#tasteResult'),all);
  for(const el of document.querySelectorAll('#tasteResult details'))el.open=open.includes(el.className);
 }
 for(const p of all)card(box,p,()=>{
  likes.setLiked(p,false);
  const notice=$('#savedNotice');if(!notice)return;
  const undo=make('button','실행 취소');
  undo.onclick=()=>{
   try{likes.setLiked(p,true);box.querySelector('button')?.focus({preventScroll:true})}
   catch{notice.textContent='브라우저 저장 설정을 확인해 주세요.'}
  };
  notice.replaceChildren(make('span',p.title+' 좋아요를 취소했어요.'),undo);
  undo.focus();
 });
 if(!box.children.length){const p=make('p','아직 좋아요한 포트폴리오가 없습니다.');p.className='empty';const link=make('a','포트폴리오 둘러보기');link.href='/portfolio.html';link.className='action dark';p.append(link);box.append(p)}
}
if($('#items')){
 // A previously liked project may have a retired thumbnail. Keep its text link usable.
 for(const box of [$('#items'),$('#tasteResult')]){
  box?.addEventListener('error',event=>{if(event.target.tagName==='IMG')event.target.remove()},true);
 }
 import('./portfolio-taste.js?v=20261231.home1').then(module=>{taste=module;draw()})
  .catch(()=>{$('#tasteResult').textContent='취향 분석을 불러오지 못했습니다.'});
 import('./portfolio-likes.js?v=20261222.1').then(module=>{
  likes=module;
  const retry=$('#likeRetry');
  const syncMessage=()=>{
   const mode=likes.syncState?.()||'guest';
   const message={
    checking:'계정의 좋아요를 확인하고 있습니다.',
    guest:'비회원의 좋아요는 이 브라우저에 저장됩니다. 로그인 후 계정 동기화 상태를 확인할 수 있어요.',
    unavailable:'회원 연결을 확인할 수 없어 이 브라우저에만 저장됩니다.',
    pending:'이 기기에 저장했습니다. 계정에 반영하는 중입니다.',
    paused:'이 기기에 저장했습니다. 계정과의 동기화가 보류되어 다른 기기와 다를 수 있어요.',
    synced:'같은 계정으로 로그인한 PC와 모바일에서 좋아요와 취향 분석이 함께 업데이트됩니다.'
   }[mode];
   if($('#likeSync'))$('#likeSync').textContent=message;
   if($('#tasteSync'))$('#tasteSync').textContent=['pending','paused','unavailable'].includes(mode)?message:'';
   if(retry)retry.hidden=mode!=='paused';
  };
  if(retry)retry.onclick=()=>likes.retrySync?.();
  window.addEventListener('nw:like-sync',syncMessage);
  syncMessage();draw();
  window.addEventListener('pageshow',event=>{if(event.persisted)draw()});
  window.addEventListener('storage',event=>{if(!event.key||event.key===likes.LIKE_KEY)draw()});
  window.addEventListener('nw:likes',draw)
 }).catch(()=>{
  $('#items').textContent='좋아요 목록을 불러오지 못했습니다.';
  $('#tasteResult').textContent='목록을 불러온 뒤 취향을 분석할 수 있습니다. 페이지를 새로고침해 주세요.';
 });
 const links=[...document.querySelectorAll('.my-nav a')];
 function selectPanel(){
  const active=links.find(link=>link.hash===location.hash)||links[0];
  for(const link of links){
   const selected=link===active;
   $(link.hash).hidden=!selected;
   if(selected)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
  }
  for(const link of document.querySelectorAll('#guest a')){
   const url=new URL(link.href);
   url.searchParams.set('return','my.html'+active.hash);link.href=url;
  }
 }
 if(links.length){
  selectPanel();
  for(const link of links)link.addEventListener('click',event=>{
   if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.button!==0)return;
   event.preventDefault();
   if(location.hash!==link.hash)history.pushState(null,'',link.hash);
   selectPanel();
  });
  window.addEventListener('hashchange',selectPanel);
 }
}
const form=$('#authForm'),note=$('#identity')||$('#authForm .member-form-note'),signup=$('[data-signup-form]');
let busy=false;
const dest=new URLSearchParams(location.search).get('return')||'my.html';
let target='/my.html';try{const url=new URL(dest,location.href);if(url.origin===location.origin&&url.protocol==='https:')target=url.href}catch{}
function fail(e){
 if(['auth/invalid-credential','auth/wrong-password','auth/user-not-found'].includes(e.code))return '이메일과 비밀번호를 확인해 주세요.';
 return ({'auth/email-already-in-use':'이미 가입한 이메일입니다. 로그인해 주세요.','auth/weak-password':'더 안전한 비밀번호를 입력해 주세요.','auth/too-many-requests':'잠시 후 다시 시도해 주세요.','auth/network-request-failed':'네트워크 연결을 확인해 주세요.'})[e.code]||'처리하지 못했습니다. 잠시 후 다시 시도해 주세요.'}
const sdk='https://www.gstatic.com/firebasejs/12.16.0/';
const SUBSCRIPTION_VERSION='monthly-magazine-v1';
const subscriptionRef=(d,db,user)=>d.doc(db,'magazineSubscriptions',user.uid);
async function requestSubscription(d,db,user){
 const ref=subscriptionRef(d,db,user);
 return d.runTransaction(db,async tx=>{
  const snap=await tx.get(ref),record=snap.exists()?snap.data():null;
  if(record?.uid===user.uid&&record.email===user.email&&record.consentVersion===SUBSCRIPTION_VERSION&&['requested','subscribed'].includes(record.state))return record.state;
  tx.set(ref,{uid:user.uid,email:user.email,state:'requested',consentVersion:SUBSCRIPTION_VERSION,updatedAt:d.serverTimestamp()});return 'requested';
 });
}
async function changeSubscription(d,db,user,state){
  await d.setDoc(subscriptionRef(d,db,user),{uid:user.uid,email:user.email,state,consentVersion:SUBSCRIPTION_VERSION,updatedAt:d.serverTimestamp()});
}

const ready=Promise.all([import('./firebase-client.js'),import(sdk+'firebase-auth.js'),import(sdk+'firebase-firestore.js')]);
if(form){
 $('#alternate').search='?return='+encodeURIComponent(target);
 const path=new URL(target,location.href).pathname;
 const article=path==='/magazine-detail.html';
 const magazine=article||path==='/magazine.html';
 if(article){
  $('.member-lead').textContent=(signup?'무료 가입':'로그인')+' 후 선택한 매거진 글로 돌아갑니다.';
  const script=make('script');
  script.src='/assets/js/magazine-data.js?v=20261229.ai1';
  script.onload=()=>{
   const id=new URL(target).searchParams.get('article');
   const item=window.NW_MAGAZINE?.find(row=>row.id===id);
   if(!item)return;
   const aside=$('.member-intro');
   const cover=make('img');cover.alt='';cover.src=item.thumbnail;cover.onerror=()=>cover.remove();
   aside.querySelector('h2').textContent=item.title;
   aside.querySelector('h2').before(cover);
   aside.querySelector('h2 + p').textContent=item.subtitle||'';
   aside.querySelector('.member-benefits').remove();
  };
  document.head.append(script);
 }
 for(const input of form.querySelectorAll('input[type=password]')){
  const label=input.parentElement,wrap=make('div'),button=make('button','보기');
  wrap.className='password-field';label.before(wrap);wrap.append(label,button);
  button.type='button';button.setAttribute('aria-pressed','false');
  button.setAttribute('aria-label',input.name==='password'?'비밀번호 표시':'비밀번호 확인란 표시');
  button.onclick=()=>{
   const visible=input.type==='password';
   input.type=visible?'text':'password';button.textContent=visible?'숨김':'보기';
   button.setAttribute('aria-pressed',String(visible));
  };
 }
 const fields=[...form.querySelectorAll('input[required],input[type=url]')];
 const showError=(field,message)=>{
  const id='error-'+field.name;
  let hint=document.getElementById(id);
  if(!hint){
   if(!message)return;
   hint=make('small');hint.id=id;hint.className='field-error';
   if(field.closest('.password-field'))field.closest('.password-field').append(hint);else if(field.type==='checkbox')field.closest('label').after(hint);else field.closest('label').append(hint);
   field.setAttribute('aria-describedby',id);
  }
  field.setAttribute('aria-invalid',String(!!message));
  hint.textContent=message;hint.hidden=!message;
 };
 function validate(field){
  const {name,value,validity}=field;
  let message='';
  if(!field.disabled){
   if(validity.valueMissing||(name==='name'&&!value.trim()))
    message=({name:'이름을 입력해 주세요.',email:'이메일을 입력해 주세요.',password:'비밀번호를 입력해 주세요.',passwordConfirm:'비밀번호를 다시 입력해 주세요.',privacy:'개인정보 제공 동의가 필요합니다.'})[name];
   else if(validity.typeMismatch)message=name==='email'?'이메일 형식을 확인해 주세요.':'https://로 시작하는 주소를 입력해 주세요.';
   else if(signup&&name==='password'&&value.length<6)message='비밀번호는 6자 이상 입력해 주세요.';
   else if(name==='passwordConfirm'&&value!==form.elements.password.value)message='비밀번호가 일치하지 않습니다.';
  }
  showError(field,message);return !message;
 }
 form.noValidate=true;
 form.addEventListener('input',({target:field})=>{
  if(!busy)note.textContent='';
  if(field.getAttribute('aria-invalid')==='true')validate(field);
  if(signup&&field.name==='password'&&form.elements.passwordConfirm.value)validate(form.elements.passwordConfirm);
 });
 fields.forEach(field=>field.addEventListener('blur',()=>{if(field.value&&field.type!=='checkbox'&&field.getAttribute('aria-invalid')!=='true')validate(field)}));
 if(signup){
  const select=()=>{for(const role of ['partner','creator']){
   const block=$('[data-'+role+'-fields]');block.hidden=form.elements.role.value!==role;
   block.querySelectorAll('input,select').forEach(e=>{e.disabled=block.hidden;if(e.disabled)showError(e,'')});
  }};
  form.onchange=select;select();
 }
 form.onsubmit=async ev=>{
 ev.preventDefault();if(busy)return;
 const data=new FormData(form),val=k=>String(data.get(k)||'').trim(),email=val('email'),password=data.get('password');
 const first=fields.filter(field=>!validate(field))[0];
 if(first){first.focus();return}
 busy=true;const submit=form.querySelector('[type=submit]');submit.disabled=true;note.textContent=signup?'가입 중입니다.':'로그인 중입니다.';
 let created=false;
 try{
 const [{auth,db},a,d]=await ready;
 if(signup){
 const {user}=await a.createUserWithEmailAndPassword(auth,email,password);created=true;
 const role=val('role');
 await d.setDoc(d.doc(db,'members',user.uid),{uid:user.uid,email:user.email,name:val('name'),role,organization:val('organization'),phone:val('phone'),creatorType:val('creatorType'),website:val('website'),partnerCategory:val('partnerCategory'),status:role==='partner'?'pending':'active',createdAt:d.serverTimestamp(),updatedAt:d.serverTimestamp()});
 await a.updateProfile(user,{displayName:val('name')}).catch(()=>{});
 if(data.get('magazine')){
  try{await requestSubscription(d,db,user);location.assign(magazine?target:'/my.html?magazine=requested#subscription');return;}
  catch{
   if(!magazine){location.assign('/my.html?magazine=retry#subscription');return}
   form.hidden=true;
   const message=make('p','가입이 완료됐어요. 이메일 구독은 마이페이지에서 다시 신청해 주세요.');
   message.setAttribute('role','status');
   const link=make('a',article?'읽던 글로 돌아가기':'매거진으로 돌아가기');
   link.className='action dark';link.href=target;
   form.before(message,link);link.focus();return;
  }
 }
 }else await a.signInWithEmailAndPassword(auth,email,password);
 location.assign(target)
 }catch(e){note.textContent=created?'계정은 생성됐지만 회원 정보 저장에 실패했습니다. 로그인 후 info@9works.kr로 문의해 주세요.':fail(e);
 if(e.code==='auth/email-already-in-use'){
  showError(form.elements.email,'이미 가입한 이메일입니다. ');
  const login=make('a','로그인하기');
  login.href=$('#alternate').href;
  login.style.textDecoration='underline';
  $('#error-email').append(login);
  note.textContent='';form.elements.email.focus();
 }
 else note.scrollIntoView({block:'nearest'});
 }
 finally{busy=false;submit.disabled=false}
 };
 const reset=$('[data-reset-password]');if(reset)reset.onclick=async()=>{
 const email=form.elements.email;if(!validate(email)){email.focus();return;}reset.disabled=true;
 try{const [{auth},a]=await ready;await a.sendPasswordResetEmail(auth,email.value.trim());note.textContent='가입된 이메일이라면 재설정 안내가 발송됩니다.'}catch(e){note.textContent=fail(e)}finally{reset.disabled=false}
 };
}
let subscriptionEpoch=0;
function initSubscription(user,auth,db,a,d){
 const box=$('#subscriptionControl'),guest=$('#subscriptionGuest'),state=$('#subscriptionState'),email=$('#subscriptionEmail'),note=$('#subscriptionNote'),subscribe=$('#subscribe'),cancel=$('#unsubscribe');
 if(!box)return;
 const epoch=++subscriptionEpoch;
 let current=null,loading=false;
 const valid=()=>epoch===subscriptionEpoch&&auth.currentUser?.uid===user?.uid;
 const query=new URLSearchParams(location.search).get('magazine');
 const retry=$('#retrySubscription')||make('button','다시 확인');
 if(!retry.parentElement)subscribe.after(retry);
 note.textContent='';box.hidden=!user;guest.hidden=!!user;
 subscribe.disabled=true;cancel.hidden=true;retry.hidden=true;
 if(!user){email.textContent='';state.textContent='';return;}
 email.textContent=user.email||'';
 function render(){
  if(!valid())return;
  const mode=current?.state||'unsubscribed';
  state.textContent=mode==='subscribed'?'구독 중':mode==='requested'?'구독 신청 완료':'구독하지 않음';
  const active=mode==='requested'||mode==='subscribed';
  subscribe.hidden=active;subscribe.disabled=loading;
  cancel.hidden=!active;cancel.disabled=loading;retry.hidden=true;
 }
 async function refresh(initial=false){
  if(!valid()||loading)return;
  loading=true;retry.hidden=true;subscribe.hidden=true;cancel.hidden=true;
  note.textContent='';state.textContent='구독 상태를 확인하고 있습니다.';
  try{
   const snap=await d.getDocFromServer(subscriptionRef(d,db,user));
   if(!valid())return;
   current=snap.exists()?snap.data():null;
   if(initial&&query==='retry'&&(!current||current.state==='unsubscribed'))note.textContent='회원가입이 완료됐어요. 구독 신청은 다시 시도해 주세요.';
   loading=false;render();
  }catch{
   if(!valid())return;
   loading=false;state.textContent='구독 상태를 불러오지 못했습니다.';retry.hidden=false;
  }
 }
 async function run(enable){
  if(!valid()||loading)return;
  loading=true;render();note.textContent='처리 중입니다.';
  try{
   let next='unsubscribed';
   if(enable)next=await requestSubscription(d,db,user);
   else await changeSubscription(d,db,user,next);
   if(!valid())return;
   current={state:next};
   note.textContent=enable?(next==='subscribed'?'이미 구독 중입니다.':'구독 신청이 접수되었습니다.'):'매거진 수신 동의를 철회했습니다.';
  }catch{
   if(valid())note.textContent='구독 설정을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.';
  }finally{loading=false;render()}
 }
 subscribe.onclick=()=>run(true);
 cancel.onclick=()=>run(false);
 retry.onclick=()=>refresh();
 refresh(true);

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
 $('#member').textContent=user?(user.displayName||'나인웍스 회원'):'';
 if(receipt)receipt.textContent='';if(request)request.reset();
 if($('#subscriptionControl'))initSubscription(user,auth,db,a,d);
 if(!user)return;
 $('#logout').onclick=()=>a.signOut(auth).catch(()=>{note.textContent='로그아웃하지 못했습니다. 다시 시도해 주세요.'});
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
 const profile=snap.data(),status=({active:'일반 회원',pending:'파트너 검토 중',approved:'승인 완료',blocked:'이용 제한'})[profile.status];
 $('#member').textContent=profile.name||'나인웍스 회원';$('#identity').textContent=[user.email,status].filter(Boolean).join(' · ');
 if(profile.status==='blocked'&&request)request.hidden=true
 }catch{}
 });
}).catch(()=>{if($('#guest'))$('#guest').hidden=false;if($('#subscriptionGuest'))$('#subscriptionGuest').hidden=false;note.textContent='회원 서비스에 연결하지 못했습니다. 새로고침해 주세요.'})
})();
