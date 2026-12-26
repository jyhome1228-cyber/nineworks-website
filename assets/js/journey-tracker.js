import {eventShape,eventId,serviceCode,sessionFor,maxSessionEvents,prefKey} from './journey-core.js?v=20261226.journey7';
/* Independent measurement. No contact values, raw search terms, account IDs, or inquiry IDs. */
const sessionKey='nw.journey.session.v1';
const eligible=()=>/^\/(?:$|index\.html$|about\.html$|performance\.html$|designer\.html$|designer-consulting\.html$|ability\.html$|concept\.html$|selected-works\.html$|portfolio(?:-detail)?\.html$|projects\.html$|[a-z-]+-projects\.html$|(?:sv-optimization|website-development|commerce-development|system-development|package-design|branding-design|product-detail-design|brand-business-consulting|product-development|product-visualization|ux-ui-design|visual-content-production|corporate-ir-design|print-graphic-design|spatial-environmental-design|design-agency-en|magazine|magazine-detail|contact|privacy)\.html$)/.test(location.pathname);
const storage=()=>{try{return localStorage.getItem(prefKey)!=='off'&&navigator.doNotTrack!=='1'&&window.doNotTrack!=='1'&&!navigator.globalPrivacyControl}catch{return false}};
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
let sdkPromise=null,denied=false;
const inflight=new Set();
function readSession(){try{return JSON.parse(sessionStorage.getItem(sessionKey)||'null')}catch{return null}}
function setSession(s){try{sessionStorage.setItem(sessionKey,JSON.stringify(s));return true}catch{return false}}
async function sdk(){
 if(!sdkPromise)sdkPromise=Promise.all([import('/assets/js/firebase-client.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')]).then(([client,fs])=>{
  if(!client.db||!client.firebaseConfigReady||client.firebaseInitError)throw Error('Analytics unavailable');return {db:client.db,fs}
 }).catch(e=>{sdkPromise=null;throw e});
 return sdkPromise;
}
function send(event,s){
 const id=eventId(event);
 if(s.sent.includes(id)||inflight.has(id)||s.sent.length>=maxSessionEvents)return;
 if(s.sent.length>=maxSessionEvents-18&&!['contact_success','chat_success','service_success'].includes(event.kind))return;
 // Reserve synchronously to avoid writing duplicate events when modules or renders repeat.
 s.sent.push(id);if(!setSession(s))return;
 inflight.add(id);
 void sdk().then(({db,fs})=>{
  if(!storage())return;
  return fs.setDoc(fs.doc(db,'journeyEvents',id),{...event,createdAt:fs.serverTimestamp()});
 }).catch(error=>{
  if(error?.code==='permission-denied')denied=true;
  // Do not retry a permission failure; do not interfere with inquiry/portfolio writes.
  if(!denied){const current=readSession();if(current?.id===s.id){current.sent=current.sent.filter(x=>x!==id);setSession(current)}}
 }).finally(()=>inflight.delete(id));
}
function track(kind,{work='',service=''}={}){
 if(location.pathname==='/privacy.html'||!eligible()||!storage()||denied||(document.visibilityState==='hidden'&&!['contact_success','chat_success','service_success'].includes(kind)))return;
 try{
  const s=sessionFor(readSession(),Date.now(),random);
  const event=eventShape(kind,s.id,work,service);if(!event||!setSession(s))return;
  // A late first action can start a new 30-minute session.
  send(eventShape('visit',s.id),s);
  if(kind!=='visit')send(event,s);
 }catch{/* storage blocked or unsupported; public functionality remains unchanged */}
}
const services=(kind,values)=>{for(const code of new Set((Array.isArray(values)?values:[values]).map(serviceCode).filter(Boolean)))track(kind,{service:code})};
const clear=()=>{try{sessionStorage.removeItem(sessionKey)}catch{}};
window.nwJourney=Object.freeze({track,services});
function initial(){
 track('visit');
 if(/^\/(?:portfolio|selected-works|concept)\.html$/.test(location.pathname))track('portfolio_list');
 if(/^\/contact\.html$/.test(location.pathname)){
  track('contact_form');
  const form=document.querySelector('[data-contact-form]');
  if(form?.dataset.journeyAssistant==='1')track('chat_handoff');
  services('service_interest',[...document.querySelectorAll('[data-contact-form] input[name="projectType"]:checked')].map(e=>e.value));
 }
 const anchor=document.querySelector('link[rel="canonical"]');
 if(document.querySelector('#nw-case-schema')&&document.querySelector('[data-works-root][aria-busy="false"]')&&anchor){
  try{const id=new URL(anchor.href).searchParams.get('work');if(id)track('portfolio_view',{work:id})}catch{}
 }
}
if(document.visibilityState!=='hidden')initial();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')initial()});
window.addEventListener('pageshow',event=>{if(event.persisted)initial()});
window.addEventListener('nw:journey-work',event=>track('portfolio_view',{work:event.detail?.id||''}));
window.addEventListener('nw:likes',event=>{
 const id=event.detail?.id;try{const saved=JSON.parse(localStorage.getItem('nw.portfolio.likes.v1')||'{}');if(Object.hasOwn(saved,id)&&saved[id]?.active===true)track('like_add',{work:id})}catch{}
});
document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[href]');if(!a)return;
 try{const url=new URL(a.href,location.href);if(url.origin!==location.origin)return;
  if(url.pathname==='/contact.html')track('contact_intent');
  if(a.closest('#related-works,[data-taste-recommend]')||new URLSearchParams(location.search).get('sort')==='match'){
   const id=url.pathname==='/portfolio-detail.html'?url.searchParams.get('work'):url.pathname==='/portfolio.html'?['package','preview','local'].map(k=>url.searchParams.get(k)).find(Boolean):'';
   if(id)track('recommend_click',{work:id});
  }
 }catch{}
},true);
document.addEventListener('input',e=>{if(e.target.closest?.('[data-contact-form]'))track('contact_started')},true);
document.addEventListener('change',e=>{if(e.target.matches?.('[data-contact-form] input[name="projectType"]:checked'))services('service_interest',e.target.value)},true);
const preference=document.querySelector('[data-journey-preference]');
if(preference){
 const note=document.querySelector('[data-journey-pref-status]');
 const state=()=>{preference.checked=storage();note.textContent=preference.checked?'행동 분석 기록 사용 중':'행동 분석 기록 사용 안 함'};
 state();
 preference.addEventListener('change',()=>{try{localStorage.setItem(prefKey,preference.checked?'on':'off');clear();denied=false;state();if(preference.checked)initial()}catch{state()}});
}
window.addEventListener('storage',e=>{if(e.key===prefKey&&!storage())clear()});
