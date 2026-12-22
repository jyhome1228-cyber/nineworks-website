(() => {
 const q=new URLSearchParams(location.search);
 const mode=q.get('mode'),code=q.get('oobCode');
 const title=document.querySelector('#verify-title'),message=document.querySelector('#verify-message');
 const confirm=document.querySelector('#verify-confirm'),primary=document.querySelector('#verify-primary');
 const secondary=document.querySelector('.verify-secondary');
 const home='/my.html?magazine=verified#subscription';
 const login='/join.html?return='+encodeURIComponent(home);
 const sdk='https://www.gstatic.com/firebasejs/12.16.0/';
 const render=(heading,body,label,href)=>{
   title.textContent=heading;message.textContent=body;confirm.hidden=true;
   primary.hidden=!label;secondary.hidden=href==='/magazine.html';if(label){primary.textContent=label;primary.href=href;}
 };
 const failure=e=>{
   if(e?.code==='auth/expired-action-code')render('인증 링크가 만료되었습니다.','마이페이지에서 인증 메일을 다시 발송해 주세요.','인증 메일 재발송','/my.html#subscription');
   else if(e?.code==='auth/invalid-action-code'||e?.code==='auth/user-disabled'||e?.code==='auth/user-not-found')render('유효하지 않은 인증 링크입니다.','이미 사용했거나 잘못된 링크일 수 있습니다. 마이페이지에서 현재 인증 상태를 확인해 주세요.','마이페이지','/my.html#subscription');
   else render('인증을 확인하지 못했습니다.','네트워크 연결을 확인해 주세요. 인증 상태는 마이페이지에서도 확인할 수 있습니다.','마이페이지','/my.html#subscription');
 };
 // Firebase's custom action URL is project-wide. Preserve existing non-verification flows.
 if(q.has('apiKey')&&q.get('apiKey')!=="AIzaSyDf0AIgR8wyHzKvohlqrGHBtnetEvsjbrc"){failure({code:'auth/invalid-action-code'});return;}
 if(mode && mode!=='verifyEmail' && code && ['resetPassword','recoverEmail','verifyAndChangeEmail','revertSecondFactorAddition','signIn'].includes(mode)){
   const fallback=new URL('https://nineworks-f414f.firebaseapp.com/__/auth/action');
   for(const key of ['mode','oobCode','apiKey','lang','tenantId'])if(q.has(key))fallback.searchParams.set(key,q.get(key));
   try{const url=new URL(q.get('continueUrl'));if(url.origin==='https://9works.kr')fallback.searchParams.set('continueUrl',url.href)}catch{}
   location.replace(fallback.href);return;
 }
 // Do not leave an action token in the visible URL or pass it to other pages.
 if(code)try{history.replaceState(null,'',location.pathname)}catch{}
 if(mode!=='verifyEmail'||!code){render('인증 링크를 확인해 주세요.','이메일에 포함된 인증 링크로 접속해 주세요.','마이페이지','/my.html#subscription');return;}
 Promise.all([import('./firebase-client.js'),import(sdk+'firebase-auth.js'),import(sdk+'firebase-firestore.js'),import('./magazine-subscription.js?v=1')]).then(async ([{auth,db,firebaseConfig},a,d,subscription])=>{
   if(!auth||!db)throw new Error('Firebase unavailable');
   if(q.has('apiKey')&&q.get('apiKey')!==firebaseConfig.apiKey){failure({code:'auth/invalid-action-code'});return;}
   const info=await a.checkActionCode(auth,code);
   if(info.operation!=='VERIFY_EMAIL'||!info.data.email){failure({code:'auth/invalid-action-code'});return;}
   message.textContent='가입하신 이메일 주소를 확인했습니다. 아래 버튼을 눌러 이메일 인증을 완료해 주세요.';
   confirm.hidden=false;
   confirm.onclick=async()=>{
     confirm.disabled=true;message.textContent='이메일을 인증하고 있습니다.';
     try{await a.applyActionCode(auth,code)}catch(e){failure(e);return;}
     // Email verification succeeded. Consent synchronization is a separate step.
     try{
       await auth.authStateReady();
       const user=auth.currentUser;
       if(!user||user.email!==info.data.email){
         render('이메일 인증이 완료되었습니다.','인증한 이메일 계정으로 로그인하면 매거진 구독 상태가 자동으로 반영됩니다.','로그인',login);return;
       }
       const status=await subscription.finalizeRequestedSubscription(d,db,a,auth,user);
       if(status==='subscribed')render('매거진 구독이 완료되었습니다.','나인웍스 매거진 수신 동의와 이메일 인증이 완료되었습니다.','매거진 둘러보기','/magazine.html');
       else if(status==='none')render('이메일 인증이 완료되었습니다.','매거진 구독 여부는 마이페이지에서 확인하거나 변경할 수 있습니다.','마이페이지',home);
       else render('이메일 인증이 완료되었습니다.','인증한 계정에 로그인하여 매거진 구독 상태를 확인해 주세요.','마이페이지',home);
     }catch{render('이메일 인증이 완료되었습니다.','구독 상태를 아직 저장하지 못했습니다. 마이페이지에서 인증 완료 확인을 눌러주세요.','마이페이지',home);}
   };
 }).catch(failure);
})();
