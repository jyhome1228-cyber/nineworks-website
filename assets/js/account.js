(()=>{
const $=s=>document.querySelector(s),make=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e};
const packageKey='nw.package.favorites.v1';
function card(box,item,remove){
 const row=make('article'),link=make('a');link.href=item.url;
 if(item.image){const img=make('img');img.alt='';img.loading='lazy';img.src=item.image;link.append(img)}
 link.append(make('span',item.title));row.append(link);box.append(row);
 if(remove){const b=make('button','저장 취소');b.setAttribute('aria-label',item.title+' 저장 취소');b.onclick=()=>{try{remove();draw()}catch{b.textContent='저장 설정을 확인해 주세요.'}};row.append(b)}
 else nwShelf.mount(row,item);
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
 const other=nwShelf.read(),all=[...pk,...other];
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
 await a.updateProfile(user,{displayName:val('name')}).catch(()=>{})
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
ready.then(([{auth,db},a,d])=>{
 if(!auth)throw Error();
 if(form){form.querySelector('[type=submit]').disabled=false;return;}
 const request=$('#request');
 a.onAuthStateChanged(auth,async user=>{
 $('#guest').hidden=!!user;$('#logout').hidden=!user;$('#signin').hidden=!!user;request.hidden=!user;
 $('#identity').textContent=user?user.email:'로그인하면 매거진 전문과 회원 자료실을 이용할 수 있습니다.';
 $('#member').textContent=user?(user.displayName||'나인웍스 회원'):'나인웍스 회원';
 $('#receipt').textContent='';request.reset();
 if(!user)return;
 $('#logout').onclick=()=>a.signOut(auth);
 request.onsubmit=async e=>{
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
 if(profile.status==='blocked')request.hidden=true
 }catch{}
 });
}).catch(()=>{note.textContent='회원 서비스에 연결하지 못했습니다. 새로고침해 주세요.'})
})();