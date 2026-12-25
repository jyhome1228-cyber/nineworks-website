import {validate,buildPayload} from './partner-network-core.js?v=20261226.1';
const form=document.querySelector('[data-partner-form]');
if(form){
 const submit=form.querySelector('#pn-submit'),status=form.querySelector('#pn-status'),intro=form.elements.introduction,editor=form.querySelector('[data-pn-editor]'),success=form.querySelector('[data-pn-success]');
 let busy=false,done=false;
 const feedback=(t)=>{status.textContent=t};
 intro.addEventListener('input',()=>document.querySelector('#pn-count').textContent=intro.value.length.toLocaleString('ko-KR')+' / 3,000');
 const primary=form.elements.primary;
 primary.addEventListener('change',()=>{for(const c of form.querySelectorAll('[name=skills]'))if(c.value===primary.value)c.checked=true});
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(busy||done)return;
  if(!form.reportValidity())return;
  const fd=new FormData(form),input={...Object.fromEntries(fd),skills:fd.getAll('skills'),consent:fd.has('privacy')};
  const {errors}=validate(input);
  if(errors.length){feedback(errors[0][1]);form.elements.namedItem(errors[0][0])?.focus();return}
  if(navigator.onLine===false){feedback('인터넷 연결을 확인해 주세요. 작성 내용은 유지됩니다.');return}
  busy=true;submit.disabled=true;submit.textContent='접수 중…';feedback('등록 정보를 접수하고 있습니다.');
  const controls=[...form.elements].filter(el=>el!==submit&&!el.disabled);controls.forEach(el=>el.disabled=true);
  const slow=setTimeout(()=>{if(busy)feedback('접수 결과를 확인하는 중입니다. 중복 접수를 피하려면 잠시 기다려 주세요.')},12000);
  try{
   const [client,fs]=await Promise.all([import('/assets/js/firebase-client.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')]);
   if(!client.firebaseConfigReady||client.firebaseInitError||!client.db)throw Error('firebase-unavailable');
   const ref=await fs.addDoc(fs.collection(client.db,'inquiries'),buildPayload(input,fs.serverTimestamp(),document.title));
   done=true;form.reset();editor.hidden=true;success.hidden=false;success.querySelector('[data-pn-id]').textContent=ref.id;
   success.focus({preventScroll:true});success.scrollIntoView({block:'center',behavior:'auto'});
  }catch(err){console.error('[NINEWORKS Partner] registration failed',err?.code||err?.message);submit.textContent='다시 등록하기';feedback('등록하지 못했습니다. 입력 내용은 유지됩니다. 다시 시도하거나 info@9works.kr로 문의해 주세요.');status.focus({preventScroll:true})}
  finally{clearTimeout(slow);busy=false;controls.forEach(el=>el.disabled=false);submit.disabled=done}
 });
 submit.disabled=false;
}
