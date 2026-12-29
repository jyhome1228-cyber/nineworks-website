// A presentation-level entry gate for the static HOWLIM proposal.
// The proposal renderer and Firestore listener are loaded only after entry.
const gate=document.querySelector('#howlim-gate');
const proposal=document.querySelector('#howlim-proposal');
const form=document.querySelector('#howlim-entry-form');
const password=document.querySelector('#howlim-password');
const toggle=document.querySelector('.howlim-password-toggle');
const button=document.querySelector('.howlim-entry-submit');
const status=document.querySelector('#howlim-entry-status');
const passwordHash='90ac5f2f2b0adc58c953ae7d43db327707b3fcb0c77a08a5c7a3251c77becbcf';
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let pending=false,unlocked=false;
function message(text,error=false){
  status.textContent=text;
  status.dataset.error=String(error);
  if(error)password.setAttribute('aria-invalid','true');
  else password.removeAttribute('aria-invalid');
}
async function check(value){
  if(!window.crypto?.subtle)throw new Error('Secure context required');
  const digest=await window.crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')===passwordHash;
}
password.addEventListener('input',()=>message(''));
toggle.addEventListener('click',()=>{
  const reveal=password.type==='password';
  password.type=reveal?'text':'password';
  toggle.textContent=reveal?'숨김':'보기';
  toggle.setAttribute('aria-label',reveal?'비밀번호 숨기기':'비밀번호 표시');
  toggle.setAttribute('aria-pressed',String(reveal));
});
form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(pending||unlocked)return;
  if(!password.value){message('비밀번호를 입력해 주세요.',true);password.focus();return;}
  pending=true;button.disabled=true;
  try{
    if(!await check(password.value)){
      message('비밀번호가 일치하지 않습니다. 다시 확인해 주세요.',true);
      password.focus();password.select();
      return;
    }
    message('');
    button.textContent='제안서를 여는 중입니다';
    await import('./howlim-documents-20261229.js');
    await import('./proposal-view.js?v=20261229.10');
    unlocked=true;
    password.value='';
    proposal.hidden=false;
    proposal.removeAttribute('inert');
    proposal.removeAttribute('aria-hidden');
    proposal.classList.add('is-revealed');
    gate.setAttribute('inert','');
    gate.classList.add('is-leaving');
    const finish=()=>{
      gate.hidden=true;
      gate.setAttribute('aria-hidden','true');
      const heading=proposal.querySelector('h1');
      if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}
      if(location.hash){let id=location.hash.slice(1);try{id=decodeURIComponent(id);}catch{}document.getElementById(id)?.scrollIntoView({behavior:'auto'});}
      else window.scrollTo({top:0,left:0,behavior:'instant'});
    };
    setTimeout(finish,reduced.matches?0:450);
  }catch(error){
    console.warn('HOWLIM proposal entry failed',error);
    message('제안서를 열지 못했습니다. 잠시 후 다시 시도해 주세요.',true);
  }finally{
    pending=false;
    if(!unlocked){button.disabled=false;button.textContent='견적제안서 확인';}
  }
});
