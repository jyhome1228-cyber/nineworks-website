import {audiences,services,choices,route,detectServices,tasteSummary,payload,budgetOptions,portfolioLinks,brief,briefKey} from './nw-chatbot-engine.js?v=20261225.assistant2';
if(!document.getElementById('nw-chatbot')){
const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/css/nw-chatbot.css?v=20261225.assistant2';document.head.append(css);
const root=document.createElement('aside');root.id='nw-chatbot';
root.innerHTML='<button class="nwcb-launch" type="button" aria-label="상담하기" title="상담하기" aria-expanded="false" aria-controls="nwcb-panel"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5H5l1.9-3.7A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.5 11.5h.01m3.5 0h.01m3.5 0h.01" stroke-width="2.8"/></svg><span class="nwcb-launch-tip">프로젝트 상담</span></button><section class="nwcb-panel" id="nwcb-panel" role="region" aria-label="나인웍스 상담" hidden><header class="nwcb-head"><span class="nwcb-avatar" aria-hidden="true">N.</span><div class="nwcb-heading"><strong>NINEWORKS ASSISTANT</strong><small>프로젝트 상담</small></div><button class="nwcb-icon nwcb-reset" type="button" aria-label="새 상담 시작" title="새 상담 시작"><svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11a8 8 0 1 1 2.4 5.7M4 4v7h7"/></svg></button><button class="nwcb-icon nwcb-close" type="button" aria-label="상담 닫기" title="상담 닫기"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header><div class="nwcb-context" hidden><span class="nwcb-context-label"></span><button type="button" class="nwcb-change">변경</button></div><div class="nwcb-body" role="log" aria-live="polite" aria-label="상담 대화"></div><div class="nwcb-footer"><form class="nwcb-compose"><input aria-label="질문 입력" maxlength="500" placeholder="궁금한 내용을 입력하세요" autocomplete="off"><button type="submit" aria-label="전송" title="전송" disabled><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button></form><p class="nwcb-footnote">자동 안내 · 확정 견적과 일정은 담당자가 확인합니다.</p></div></section>';
root.style.visibility='hidden';css.addEventListener('load',()=>root.style.visibility='');css.addEventListener('error',()=>{root.remove()});document.body.append(root);if(css.sheet)root.style.visibility='';
const launch=root.querySelector('.nwcb-launch'),panel=root.querySelector('.nwcb-panel'),body=root.querySelector('.nwcb-body'),compose=root.querySelector('.nwcb-compose'),input=compose.querySelector('input');
let audience='',service='',taste='',notes=[],busy=false,started=false,activeForm=null,stage='',selected=[],version=0;
const context=root.querySelector('.nwcb-context'),contextLabel=root.querySelector('.nwcb-context-label'),send=compose.querySelector('button');
function syncContext(){context.hidden=!audience&&!service;contextLabel.textContent=[audiences[audience],...selected.map(k=>services[k]?.[0])].filter(Boolean).join(' · ');}
function syncSend(){send.disabled=busy||!input.value.trim()}
input.addEventListener('input',syncSend);
const el=(tag,txt='',cls='')=>{const node=document.createElement(tag);node.textContent=txt;node.className=cls;return node};
const scroll=()=>{body.scrollTop=body.scrollHeight};
const say=(txt,user=false)=>{body.append(el('div',txt,'nwcb-message'+(user?' user':'')));scroll()};
const options=(items,{grid=false}={})=>{body.querySelectorAll('.nwcb-options').forEach(x=>x.remove());const box=el('div','','nwcb-options'+(grid?' grid':''));for(const [label,action,description] of items){let n;if(typeof action==='string'){n=el('a');n.href=action;}else{n=el('button');n.type='button';n.onclick=()=>{if(busy)return;box.remove();action()}}const title=el('span',label,'nwcb-option-title');n.append(title);if(description)n.append(el('small',description,'nwcb-option-desc'));if(label==='문의 접수하기'||label==='직접 문의 남기기'||label==='상담 접수하기')n.classList.add('primary');box.append(n)}body.append(box);
  // On a short screen start at the prompt, even when the choices need scrolling.
  const prompt=box.previousElementSibling;
  const top=(prompt||box).getBoundingClientRect().top-body.getBoundingClientRect().top;
  body.scrollTop+=top-12;
};
const remember=t=>{notes.push(t);notes=notes.slice(-12)};
const choose=(k)=>chooseService(k);
const menu=()=>{say('안녕하세요. 나인웍스입니다.\n어떤 프로젝트를 준비하고 계신가요?');options([
 ['신규 브랜드·리뉴얼',()=>choose('branding')],['패키지 디자인',()=>choose('package')],
 ['홈페이지·쇼핑몰',()=>choose('web')],['상세페이지 디자인',()=>choose('detail')],
 ['비용과 일정',estimate],['전체 서비스 안내',()=>chooseAudience('business')],
 ['디자이너 상담',()=>chooseAudience('designer')],['협업 파트너 등록','/partner-network.html'],['나의 브랜드 취향',showTaste],
 ['포트폴리오 보기','/selected-works.html'],['직접 문의 남기기',showInquiry]
 ],{grid:true})};
function chooseAudience(k,echo=true){
 version++;audience=k;service='';selected=[];stage='';syncContext();
 if(echo)say(audiences[k],true);
 if(k==='general'){showInquiry();return}
 say(k==='student'?'학습 단계와 목표에 맞는 상담을 선택해 주세요.':k==='designer'?'포트폴리오, 커리어, AI 실무에 관한 상담을 선택해 주세요.':'필요한 업무를 선택해 주세요. 여러 분야를 함께 진행할 수 있습니다.');
 options(choices(k).map(x=>[services[x][0],()=>chooseService(x)]).concat(k==='designer'?[['협업 파트너 등록','/partner-network.html']]:[],[['직접 문의 남기기',showInquiry],['브랜드 취향 분석',showTaste]]),{grid:true})
}
const serviceQuestions={
branding:{prompt:'어떤 브랜드를 준비하고 계신가요?',items:['신규 브랜드 론칭','기존 브랜드 리뉴얼','브랜드 전략 정립']},
package:{prompt:'패키지 제작은 어느 단계인가요?',items:['신규 제품 출시','기존 패키지 리뉴얼','패키지 디자인과 인쇄·제작']},
web:{prompt:'어떤 웹사이트가 필요하신가요?',items:['신규 홈페이지','기존 사이트 리뉴얼','쇼핑몰·커머스']},
detail:{prompt:'상세페이지는 어떤 목적으로 제작하나요?',items:['신제품 출시','기존 페이지 개선','제품군·시리즈 제작']},
product:{prompt:'어떤 제품 비주얼이 필요하신가요?',items:['제품 이미지 제작','3D 렌더링·시각화','광고·마케팅 콘텐츠']},
strategy:{prompt:'어떤 과제를 해결하고 싶으신가요?',items:['사업·브랜드 방향 정립','브랜드 포지셔닝','제품·서비스 고도화']},
 company:{prompt:'기업 구축에서 가장 필요한 작업은 무엇인가요?',items:['사업 모델 정립','기업 브랜드 체계','영업·운영 자료']},
 creation:{prompt:'서비스는 어떤 단계인가요?',items:['아이디어·기획','사용 흐름과 UX 설계','출시 준비']},
 system:{prompt:'어떤 시스템을 구축하려고 하시나요?',items:['업무 자동화','고객·예약 관리','관리자 시스템']},
 sv:{prompt:'어떤 검색 노출을 개선하고 싶으신가요?',items:['네이버·구글 검색','AI 검색','검색 노출 진단']},
 editorial:{prompt:'어떤 자료가 필요하신가요?',items:['회사·제품 소개서','카탈로그·브로슈어','IR·발표 자료']},
 content:{prompt:'콘텐츠를 어디에 활용하시나요?',items:['SNS·피드','광고·배너','프로모션']},
 exhibition:{prompt:'어떤 공간 또는 행사를 준비하시나요?',items:['전시·박람회','팝업스토어','공간 및 사인 그래픽']},
 feedback:{prompt:'어떤 부분의 피드백이 필요하신가요?',items:['포트폴리오 전체 구성','프로젝트 표현·완성도','취업·이직용 포트폴리오']},
career:{prompt:'현재 가장 고민 중인 것은 무엇인가요?',items:['취업·이직 준비','디자인 역량 성장','프리랜서·독립 준비']},
coffee:{prompt:'어떤 주제를 함께 이야기하고 싶으신가요?',items:['AI 시대 디자인 실무','커리어와 성장 방향','독립·프로젝트 운영']}
};
function chooseService(k,echo=true){if(!services[k])return;window.nwJourney?.services('chat_service',k);service=k;if(!selected.includes(k))selected.push(k);stage='';if(['feedback','career','coffee','course'].includes(k)&&!['student','designer'].includes(audience))audience='designer';else if(!audience)audience='business';syncContext();if(echo)say(services[k][0],true);say(services[k][2]);if(k==='course'){options([['과정 안내','/designer-consulting.html'],['다른 상담 선택',()=>chooseAudience(audience||'designer')]]);return;}const q=serviceQuestions[k];if(q){stage='scope';say(q.prompt);options(q.items.map(x=>[x,()=>selectScope(x)]).concat([['아직 결정하지 않았어요',()=>selectScope('미정')],['문의 접수하기',showInquiry],['서비스 자세히 보기',services[k][1]],['관련 포트폴리오',portfolioLinks[k]||services[k][1]]]),{grid:true})}else nextActions();}
function selectScope(value,echo=true){stage='';if(echo)say(value,true);remember('상담 목적: '+value);say('필요한 결과물, 희망 일정 또는 궁금한 점을 알려주세요. 정해진 내용만 작성해도 괜찮습니다.');nextActions()}
function nextActions(){options([['문의 접수하기',showInquiry],['비용·일정 문의',()=>{say('비용·일정 문의',true);estimate()}],...(service?[['서비스 자세히 보기',services[service][1]],['관련 포트폴리오',portfolioLinks[service]||services[service][1]]]:[['관련 포트폴리오','/portfolio.html']]),['다른 업무도 추가',()=>{say('함께 필요한 업무를 추가해 주세요.');options(choices(audience||'business').filter(k=>!selected.includes(k)).map(k=>[services[k][0],()=>chooseService(k)]).concat([['문의 접수하기',showInquiry]]),{grid:true})}],['상세 문의서에 이어서 작성',handoff]])}
function estimate(){
 say('제작 범위와 사양에 따라 비용 및 기간이 달라집니다. 희망 예산과 목표 일정을 남겨주시면 담당자가 검토합니다. 확정 견적은 프로젝트 범위 확인 후 안내합니다.');
 options([['예산·일정 남기기',showInquiry],['필요한 업무 선택',()=>chooseAudience('business')],['상세 문의서에 이어서 작성',handoff]])
}
function handoff(){
 if(activeForm?.isConnected&&['name','email','company','phone'].some(k=>activeForm.elements[k].value.trim())&&!confirm('상담 내용과 예산·일정만 상세 문의서에 전달됩니다. 이름, 연락처 등은 다시 입력해야 합니다. 이동할까요?'))return;
 // Explicitly requested continuation only; no identifying contact fields or taste data saved.
 const data=brief({services:selected,notes,budget:activeForm?.elements.budget?.value,deadline:activeForm?.elements.deadline?.value});
 if(activeForm?.isConnected)data.message=activeForm.elements.message.value.trim().slice(0,3000);
 try{sessionStorage.setItem(briefKey,JSON.stringify(data));window.nwJourney?.services('chat_service',selected);window.nwJourney?.track('chat_handoff');location.assign('/contact.html?assistant=1#projectInquiry')}
 catch{say('상담 내용을 자동으로 옮길 수 없습니다. 문의서를 열어 직접 입력하거나 여기서 접수해 주세요.');options([['상세 문의서','/contact.html'],['문의 접수하기',showInquiry]])}
}
async function showTaste(echo=true){stage='';const token=version;if(echo)say('나의 브랜드 취향 분석',true);try{const [{likedWorks},{analyzeTaste}]=await Promise.all([import('/assets/js/portfolio-likes.js'),import('/assets/js/portfolio-taste.js')]);if(token!==version)return;const result=analyzeTaste(likedWorks());taste=tasteSummary(result);if(!result.total){say(taste)}else{say('좋아요한 '+result.total+'개 작업의 디자인 취향입니다. '+(result.ready?'저장한 사례를 바탕으로 비교했어요.':'아직 표본이 적어 초기 참고 결과입니다.'));const card=el('div','','nwcb-taste');card.append(el('strong','나의 브랜드 취향','nwcb-taste-title'));Object.values(result.axes).filter(a=>a.rows.length).slice(0,5).forEach(a=>{const row=el('div','','nwcb-taste-row');row.append(el('small',a.title),el('span',a.rows.slice(0,2).map(x=>x.name).join(' · ')));card.append(row)});if(result.swatches.length){const colors=el('div','','nwcb-taste-colors');for(const c of result.swatches.slice(0,5)){if(!/^#[0-9a-f]{6}$/i.test(c.hex))continue;const sw=el('span','');sw.style.backgroundColor=c.hex;sw.title=c.hex;sw.setAttribute('aria-label',c.hex);colors.append(sw)}card.append(colors)}body.append(card)}if(result.examples.length){const list=el('div','','nwcb-saved');result.examples.forEach(p=>{const a=el('a',p.title||p.id);a.href=p.url;list.append(a)});body.append(list)}options([['마이페이지 분석 보고서','/my.html#taste'],['취향에 맞는 브랜딩','/selected-works.html?sort=match'],['취향에 맞는 포트폴리오','/portfolio.html?sort=match'],['이 취향을 바탕으로 상담',()=>{if(!audience)audience='business';showInquiry()}],['처음으로',reset]])}catch{if(token!==version)return;say('취향 데이터를 불러오지 못했습니다. 마이페이지에서 다시 확인해 주세요.');options([['마이페이지','/my.html#taste'],['처음으로',reset]])}}
function reset(){if(busy)return;version++;body.replaceChildren();audience='';service='';selected=[];taste='';stage='';notes=[];activeForm=null;root.querySelector('.nwcb-change').disabled=false;compose.hidden=false;input.value='';syncSend();syncContext();menu()}
function showInquiry(){window.nwJourney?.track('chat_form');window.nwJourney?.services('chat_service',selected);if(activeForm?.isConnected){activeForm.scrollIntoView({block:'nearest'});return}say('상담 내용을 확인하고 접수해 주세요. 입력한 정보와 선택한 취향 요약은 동의 후에만 담당자에게 전달됩니다.');const form=el('form','','nwcb-form');activeForm=form;root.querySelector('.nwcb-change').disabled=true;
form.innerHTML='<div class="nwcb-form-heading"><strong>상담 정보</strong><span>이름, 이메일, 문의 내용은 필수입니다.</span></div><label>이름 <input name="name" required maxlength="120" autocomplete="name"></label><label>이메일 <input type="email" name="email" required maxlength="240" autocomplete="email"></label><label>회사·브랜드·학교 (선택) <input name="company" maxlength="200" autocomplete="organization"></label><label>연락처 (선택) <input type="tel" name="phone" maxlength="80" autocomplete="tel"></label><label>예상 예산 (선택)<select name="budget"><option>협의 필요</option><option>500만원 이하</option><option>500만–1,000만원</option><option>1,000만–3,000만원</option><option>3,000만원 이상</option></select></label><label>목표 완료일 (선택)<input type="date" name="deadline"></label><label>문의 내용 <textarea name="message" required maxlength="3000" rows="5"></textarea></label><label class="nwcb-check" data-taste-share hidden><input type="checkbox" name="shareTaste"><span>저장한 작업의 브랜드 취향 요약도 함께 전달합니다.</span></label><label class="nwcb-check"><input type="checkbox" name="privacy" required><span><a href="/privacy.html" target="_blank" rel="noopener">개인정보처리방침</a>을 확인했으며, 문의 처리 목적의 개인정보 수집 및 이용에 동의합니다.</span></label><button class="nwcb-submit" type="submit">상담 접수하기</button><button class="nwcb-cancel" type="button">상담 대화로 돌아가기</button><button class="nwcb-cancel nwcb-handoff" type="button">상세 문의서에 이어서 작성</button><a class="nwcb-fallback" href="mailto:info@9works.kr">이메일로 문의하기</a><p class="nwcb-status" role="status"></p>';
form.elements.message.value=(notes.length?notes.join('\n'):(selected.length?'관심 분야: '+selected.map(k=>services[k][0]).join(' · ')+'\n':'')).slice(0,3000);form.querySelector('.nwcb-handoff').onclick=()=>{if(!busy)handoff()};form.querySelector('[data-taste-share]').hidden=!taste||taste.startsWith('아직 저장된');stage='';body.querySelectorAll('.nwcb-options').forEach(x=>x.remove());body.append(form);compose.hidden=true;requestAnimationFrame(()=>{body.scrollTop+=form.getBoundingClientRect().top-body.getBoundingClientRect().top-12});form.querySelector('.nwcb-cancel').onclick=()=>{if(busy)return;if(form.elements.message.value.trim())remember(form.elements.message.value.trim());form.remove();activeForm=null;root.querySelector('.nwcb-change').disabled=false;compose.hidden=false;options([['문의 다시 작성',showInquiry],['처음으로',reset]])};
for(const name of ['name','message']){
  const field=form.elements.namedItem(name);
  field.addEventListener('input',()=>field.setCustomValidity(''));
}
form.addEventListener('submit',async e=>{e.preventDefault();
if(busy)return;
for(const name of ['name','message']){
  const field=form.elements.namedItem(name);
  field.setCustomValidity(field.value.trim()?'':(name==='name'?'이름을 입력해 주세요.':'문의 내용을 입력해 주세요.'));
}
if(!form.reportValidity())return;if(navigator.onLine===false){form.querySelector('.nwcb-status').textContent='인터넷 연결을 확인해 주세요.';return}busy=true;syncSend();const btn=form.querySelector('button'),status=form.querySelector('.nwcb-status'),fd=new FormData(form);btn.disabled=true;btn.textContent='접수 중…';status.textContent='접수 결과를 기다려 주세요.';const controls=[...form.elements].filter(x=>x!==btn);controls.forEach(x=>x.disabled=true);const slow=setTimeout(()=>{if(busy)status.textContent='접수 결과 확인에 시간이 걸리고 있습니다. 중복 접수를 피하려면 잠시 기다려 주세요.'},12000);
try{const [client,fs]=await Promise.all([import('/assets/js/firebase-client.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js')]);if(!client.db||!client.firebaseConfigReady||client.firebaseInitError)throw Error('firebase unavailable');const data=payload({name:fd.get('name'),email:fd.get('email'),phone:fd.get('phone'),company:fd.get('company'),message:fd.get('message'),audience,service,selected,budget:fd.get('budget'),deadline:fd.get('deadline'),taste:fd.get('shareTaste')?taste:'',source:location.pathname,pageTitle:document.title,stamp:fs.serverTimestamp()});const ref=await fs.addDoc(fs.collection(client.db,'inquiries'),data);try{window.nwJourney?.track('chat_success');window.nwJourney?.services('service_success',selected.length?selected:['other'])}catch{/* inquiry already saved */}form.reset();form.remove();activeForm=null;notes=[];selected=[];service='';audience='';taste='';stage='';syncContext();root.querySelector('.nwcb-change').disabled=false;compose.hidden=false;say('상담이 접수되었습니다. 담당자가 내용을 확인한 뒤 입력하신 이메일로 안내드리겠습니다.\n접수번호: '+ref.id);options([['처음으로',reset],['포트폴리오 보기','/selected-works.html']]);}catch(err){console.error('[NINEWORKS chatbot] inquiry submission failed',err?.code||err?.message);status.textContent='접수에 실패했습니다. 입력 내용은 유지됩니다. 다시 시도하거나 Contact 페이지를 이용해 주세요.';btn.disabled=false;btn.textContent='다시 접수하기';}finally{clearTimeout(slow);controls.forEach(x=>x.disabled=false);busy=false;syncSend();scroll()}});
}
function question(raw){if(busy)return;let v=raw.trim();if(!v)return;body.querySelectorAll('.nwcb-options').forEach(x=>x.remove());say(v,true);if(/협[업력]\s*(?:파트너|프리랜서)|디자이너\s*풀|파트너\s*등록|프리랜서\s*등록/.test(v)){say('협업 파트너 등록 페이지에서 전문 분야와 경력, 협업 가능 일정을 등록할 수 있습니다. 기존 등록자는 다시 신청하지 않아도 됩니다.');options([['협업 파트너 등록','/partner-network.html'],['다른 상담 선택',reset]]);return}const k=route(v);const matched=detectServices(v);if(['estimate','inquiry'].includes(k)&&matched.length){window.nwJourney?.services('chat_service',matched);selected=[...new Set([...selected,...matched])];service=matched[0];if(!audience)audience='business';syncContext()}if(k==='taste'){showTaste(false);return}if(k==='student'||k==='designer'){chooseAudience(k,false);return}if(stage==='scope'&&!['taste','portfolio','inquiry','estimate'].includes(k)&&!services[k]){selectScope(v,false);return}remember(v);if(services[k]){selected=[...new Set([...selected,...matched])];chooseService(k,false);return}if(k==='inquiry'){showInquiry();return}if(k==='portfolio'){const relevant=matched[0]||service;say('관련 작업 사례를 확인해 보세요. 좋아요를 누르면 취향 분석에도 반영됩니다.');options([...(relevant?[['관련 포트폴리오',portfolioLinks[relevant]||services[relevant][1]]]:[]),['브랜딩','/selected-works.html'],['전체 포트폴리오','/portfolio.html'],['취향 분석',showTaste],['문의 접수하기',showInquiry]]);return}if(k==='estimate'){estimate();return}if(service){say('상세 내용을 확인했습니다. 문의 접수 단계에서 수정하고 전달할 수 있습니다.');options([['문의 접수하기',showInquiry],['다른 상담 선택',()=>chooseAudience(audience||'business')]])}else{say('현재 자동 상담은 나인웍스의 서비스와 디자이너 상담, 브랜드 취향 분석을 안내합니다. 정확한 상담을 위해 아래에서 선택하거나 직접 문의해 주세요.');options([['서비스 선택',()=>chooseAudience('business')],['디자인 학생',()=>chooseAudience('student')],['현직 디자이너',()=>chooseAudience('designer')],['직접 문의',showInquiry]])}}
compose.onsubmit=e=>{e.preventDefault();if(busy)return;const v=input.value;input.value='';syncSend();question(v)};
function size(){
  const vv=window.visualViewport;
  const viewport=vv?.height||window.innerHeight;
  const padding=window.innerWidth<=600||viewport<500?12:24;
  const offset=vv?Math.max(0,window.innerHeight-vv.height-vv.offsetTop):0;
  root.classList.toggle('nwcb-short',viewport<500);
  root.style.bottom='max('+(offset+padding)+'px, env(safe-area-inset-bottom,0px))';
  root.style.setProperty('--nwcb-height',Math.max(100,viewport-2*padding)+'px');
  const field=document.activeElement;
  if(body.contains(field)&&field.matches('input,textarea')){
    const rect=field.getBoundingClientRect(),view=body.getBoundingClientRect();
    if(rect.bottom>view.bottom-6)body.scrollTop+=rect.bottom-view.bottom+6;
    else if(rect.top<view.top+6)body.scrollTop+=rect.top-view.top-6;
  }
}
function toggle(open){
  panel.hidden=!open;launch.hidden=open;launch.setAttribute('aria-expanded',String(open));
  if(open){
    window.nwJourney?.track('chat_open');
    size();
    if(!started){started=true;menu()}
    root.querySelector('.nwcb-close').focus({preventScroll:true});
  }else{
    root.style.bottom='';root.classList.remove('nwcb-short');
    launch.focus({preventScroll:true});
  }
}
root.querySelector('.nwcb-reset').onclick=()=>{if(activeForm?.isConnected&&Array.from(activeForm.elements).some(e=>['name','email','phone','company','message'].includes(e.name)&&e.value.trim())&&!confirm('현재 문의 작성 내용을 지우고 새 상담을 시작할까요?'))return;reset()};root.querySelector('.nwcb-change').onclick=()=>{if(busy||activeForm?.isConnected)return;stage='';say('어떤 상담으로 변경할까요?');options(Object.entries(audiences).map(([k,v])=>[v,()=>chooseAudience(k)]),{grid:true})};launch.onclick=()=>toggle(true);root.querySelector('.nwcb-close').onclick=()=>toggle(false);root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)toggle(false)});window.visualViewport?.addEventListener('resize',()=>{if(!panel.hidden)size()});window.visualViewport?.addEventListener('scroll',()=>{if(!panel.hidden)size()});window.addEventListener('resize',()=>{if(!panel.hidden)size()});
}
