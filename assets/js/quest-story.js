window.nwQuestContent=(a,copy)=>{
a.classList.add('bc-selit','qs-case');
const base='/assets/images/quest-school/';
const add=(cls,html)=>{const el=document.createElement('div');el.className=cls;el.innerHTML=html;a.append(el);return el};
const style=document.createElement('style');
style.textContent=`
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;800&display=swap');
.qs-case .qs-sheet{display:grid;grid-template-columns:repeat(var(--cols,2),minmax(0,1fr));width:100%;gap:var(--cf-gap,20px);margin:0 0 var(--space,48px);box-sizing:border-box}
.qs-case .qs-sheet img{display:block;width:100%;height:auto;aspect-ratio:3/2;border-radius:0}
.qs-case .qs-sheet article{padding:clamp(20px,3vw,48px);background:#ED7700;color:white;min-width:0;word-break:keep-all}
#main .qs-case .qs-sheet article :is(strong,span,small){color:#fff;overflow-wrap:anywhere}
#main .qs-case .qs-sheet article small{font-size:18px;font-weight:800}
#main .qs-case .qs-sheet article span{font-size:19px;font-weight:700}
#main .qs-case .qs-sheet.qs-shot{grid-template-columns:minmax(0,1fr);max-width:none;margin-inline:0;padding:0}
#main .qs-case .qs-shot>img{width:100%;max-width:none;height:auto;display:block}
.qs-sheet article strong{display:block;font-size:clamp(21px,2vw,32px);letter-spacing:-.03em;line-height:1.25;margin:32px 0 12px}
.qs-sheet article span{font-size:15px;line-height:1.6}
.qs-sheet article small{font:600 15px 'Barlow Condensed',sans-serif;letter-spacing:.04em}
.qs-sheet .qs-en strong{font:800 clamp(32px,4vw,64px)/1 'Barlow Condensed',sans-serif;letter-spacing:0}
.qs-sheet .qs-kr{font-family:Pretendard,sans-serif}
.qs-case .qs-palette b{font-size:16px;margin-top:4px}
.qs-case .qs-palette button{padding:20px}
@media(max-width:720px){.qs-case .qs-sheet{grid-template-columns:1fr;gap:12px}.qs-sheet article strong{margin-top:16px}}

#main .qs-case>.nw-work-hero,#main .qs-case .nw-work-hero :is(figure,.nw-work-media,img),#main .qs-case>.qs-photo{margin-inline:0;width:100%;max-width:none;padding-inline:0}
#main .qs-case .nw-work-hero{position:relative;aspect-ratio:16/9}
#main .qs-case>:is(.bc-meta,.bc-copy,.qs-grid,.qs-select,.qs-palette){box-sizing:border-box;width:100%;max-width:none;margin-inline:0}
.qs-case .qs-grid{align-items:stretch}
.qs-case .qs-grid>*{min-width:0}
.qs-case .qs-info img{aspect-ratio:1260/440}
.qs-case .qs-poses{min-width:0}
.qs-case .qs-select .qs-control{margin-left:auto}
@media(prefers-reduced-motion:no-preference){
.qs-stage .qs-box path{animation:qsCrowd 4.8s ease-in-out infinite}
.qs-stage .qs-box path:nth-child(2){animation-delay:-3.2s}
.qs-stage .qs-box path:nth-child(3){animation-delay:-1.6s}
@keyframes qsCrowd{0%,55%,100%{transform:none}10%{transform:translateY(7px) scale(1.09,.87)}19%{transform:translateY(-9px) rotate(-6deg) scale(.94,1.16)}26%{transform:translate(4px,3px) scale(1.12,.92)}35%{transform:translateY(-3px) scale(.99,1.06)}}
}
.qs-case .qs-stage{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;background:white;border:1px solid #eee}
.qs-stage svg{width:clamp(150px,29%,360px);overflow:visible}
.qs-stage path{transform-box:fill-box;transform-origin:center}
.qs-case .qs-select{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:var(--cf-gap)}
.qs-select button{cursor:pointer;background:white;font:inherit;letter-spacing:inherit;color:#242424;padding:9px 18px;border:1px solid #ddd;transition:background .3s}
.qs-select button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--fg)}
.qs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--cf-gap);margin-bottom:var(--space)}
.qs-info{display:flex;flex-direction:column;justify-content:space-evenly;padding:6%;background:#f8f8f8;gap:20px}
.qs-info img,.qs-case .qs-photo img{display:block;width:100%;height:auto;max-height:none}
.qs-info h3{font-size:20px;margin:0}.qs-info p{margin:10px 0 0;line-height:1.75}
.qs-poses{display:grid;grid-template-columns:1fr 1fr;gap:var(--cf-gap);align-self:center}
.qs-poses div{overflow:hidden;aspect-ratio:1;position:relative}
.qs-case .qs-poses img{position:absolute;width:211.34%;height:auto;max-width:none;display:block}
.qs-palette{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:var(--space)}
.qs-palette button{border:0;text-align:left;cursor:pointer;display:grid;gap:6px;padding:clamp(16px,2vw,32px);font:inherit}
.qs-palette b{font-size:20px;margin-top:12px}.qs-palette small{font-size:13px}
.qs-case .qs-photo{margin-bottom:var(--cf-gap)}
@media(max-width:720px){.qs-grid,.qs-palette{grid-template-columns:1fr}.qs-select button{padding:8px 10px;font-size:14px}.qs-palette button{grid-template-columns:1fr 1fr;align-items:center}.qs-palette b{margin:0}.qs-info p{font-size:15px}}
`;a.append(style);
const people=[
['블랙큐','Black Q','403F42','공부도 놀이도 함께','한 손에 연필을 들고 친구들을 불러 모으는 우등생입니다. 눈을 꼭 감고 웃는 표정과 힘차게 뻗은 팔이 블랙큐의 활기를 보여줍니다.'],
['옐로우큐','Yellow Q','FBC600','궁금한 건 못 참아','수업이 끝나고 쉬는 시간이 와도 질문이 이어집니다. 고개를 기울일 때 동그란 입과 머리 위의 물음표가 먼저 눈에 들어옵니다.'],
['오렌지큐','Orange Q','ED7700','무슨 이야기해?','친구들의 대화에 귀를 기울이다가 먼저 손을 드는 분위기 메이커입니다. 활짝 열린 세모 입과 양 볼을 감싼 손에 설렘을 담았습니다.']];
const hero=a.querySelector('.nw-work-hero');
if(hero)hero.insertAdjacentHTML('beforeend','<div class="qs-stage"><svg aria-hidden="true" data-name="레이어_1" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="140 124 398 131">  <!-- Generator: Adobe Illustrator 30.8.2, SVG Export Plug-In . SVG Version: 2.1.4 Build 7)  -->    <path fill="#ed7700" d="M306.2,181.76h-5.64c-8.6,0-12.91-3.58-12.91-10.73v-34.86c0-7.15,4.3-10.73,12.91-10.73h12.9c8.6,0,12.91,3.58,12.91,10.73v33.86c0,4.09-1.29,7.11-3.88,9.06l1.21,2.67,1.35,2.93c.24.53.36.99.36,1.38,0,1.04-.87,1.55-2.6,1.55h-10.67c-2.37,0-3.85-.73-4.45-2.2l-1.49-3.67ZM307.6,137.72c-2.35,0-3.52.97-3.52,2.9v26.12c0,1.93,1.17,2.9,3.52,2.9s3.52-.97,3.52-2.9v-26.12c0-1.93-1.17-2.9-3.52-2.9Z"/>  <path fill="#ed7700" d="M367.72,125.44c2.15,0,3.23.89,3.23,2.68v42.91c0,7.15-4.3,10.73-12.91,10.73h-12.9c-8.6,0-12.91-3.58-12.91-10.73v-42.91c0-1.79,1.08-2.68,3.23-2.68h8.51c2.35,0,3.52.89,3.52,2.67v37.4c0,1.78,1.17,2.67,3.52,2.67s3.52-.89,3.52-2.67v-37.4c0-1.78,1.17-2.67,3.52-2.67h9.68Z"/>  <path fill="#ed7700" d="M376.82,128.13c0-1.79,1.09-2.68,3.29-2.68h26.28c2.19,0,3.28.86,3.28,2.58v7.74c0,1.72-1.1,2.58-3.28,2.58h-13.14v9.39h9.68c2.15,0,3.23.86,3.23,2.58v7.74c0,1.72-1.08,2.58-3.23,2.58h-9.68v8.21h13.14c2.19,0,3.28.91,3.28,2.74v7.49c0,1.79-1.1,2.68-3.28,2.68h-26.28c-2.19,0-3.29-.89-3.29-2.68v-50.95Z"/>  <path fill="#ed7700" d="M451.9,141.53c0,1.79-1.08,2.68-3.23,2.68h-9.68c-2.15,0-3.23-.89-3.23-2.68s-1.08-2.68-3.23-2.68-3.23.89-3.23,2.68c0,3.58,2.15,5.81,6.45,6.7,4.3.89,8.07,2.68,11.29,5.36,3.23,2.68,4.84,6.7,4.84,12.07v2.68c0,8.94-4.3,13.41-12.91,13.41h-12.9c-8.6,0-12.91-4.47-12.91-13.41v-2.68c0-1.79,1.08-2.68,3.23-2.68h9.68c2.15,0,3.23.89,3.23,2.68s1.08,2.68,3.23,2.68,3.23-.89,3.23-2.68c0-3.58-2.15-5.81-6.45-6.7-4.3-.89-8.07-2.68-11.29-5.36-3.23-2.68-4.84-6.7-4.84-12.07v-2.68c0-8.94,4.3-13.41,12.91-13.41h12.9c8.6,0,12.91,4.47,12.91,13.41v2.68Z"/>  <path fill="#ed7700" d="M478.89,138.35v40.7c0,1.81-1.09,2.71-3.28,2.71h-9.86c-2.19,0-3.29-.91-3.29-2.71v-40.7h-6.19c-2.13,0-3.2-.86-3.2-2.58v-7.74c0-1.72,1.07-2.58,3.2-2.58h28.8c2.13,0,3.2.86,3.2,2.58v7.74c0,1.72-1.07,2.58-3.2,2.58h-6.19Z"/>  <path fill="#403f42" d="M325.19,210.76c0,1.79-1.08,2.68-3.23,2.68h-9.68c-2.15,0-3.23-.89-3.23-2.68s-1.08-2.68-3.23-2.68-3.23.89-3.23,2.68c0,3.58,2.15,5.81,6.45,6.7,4.3.89,8.07,2.68,11.29,5.36,3.23,2.68,4.84,6.7,4.84,12.07v2.68c0,8.94-4.3,13.41-12.91,13.41h-12.9c-8.6,0-12.91-4.47-12.91-13.41v-2.68c0-1.79,1.08-2.68,3.23-2.68h9.68c2.15,0,3.23.89,3.23,2.68s1.08,2.68,3.23,2.68,3.23-.89,3.23-2.68c0-3.58-2.15-5.81-6.45-6.7-4.3-.89-8.07-2.68-11.29-5.36-3.23-2.68-4.84-6.7-4.84-12.07v-2.68c0-8.94,4.3-13.41,12.91-13.41h12.9c8.6,0,12.91,4.47,12.91,13.41v2.68Z"/>  <path fill="#403f42" d="M356.87,215.78c-2.35,0-3.52-.86-3.52-2.58v-2.58c0-1.72-1.17-2.58-3.52-2.58s-3.52.86-3.52,2.58v23.23c0,1.72,1.17,2.58,3.52,2.58s3.52-.86,3.52-2.58v-2.58c0-1.72,1.17-2.58,3.52-2.58h8.51c2.15,0,3.23.93,3.23,2.79v8.36c0,7.43-4.3,11.15-12.91,11.15h-12.9c-8.6,0-12.91-3.72-12.91-11.15v-34.61c0-7.04,4.3-10.56,12.91-10.56h12.9c8.6,0,12.91,3.52,12.91,10.56v7.92c0,1.76-1.08,2.64-3.23,2.64h-8.51Z"/>  <path fill="#403f42" d="M389.72,229.86v18.44c0,1.79-1.09,2.68-3.28,2.68h-9.86c-2.19,0-3.29-.89-3.29-2.68v-50.95c0-1.79,1.09-2.68,3.29-2.68h9.62c2.35,0,3.52.88,3.52,2.64v18.48h7.04v-18.44c0-1.79,1.09-2.68,3.28-2.68h9.86c2.19,0,3.29.89,3.29,2.68v50.95c0,1.79-1.1,2.68-3.29,2.68h-9.62c-2.35,0-3.52-.88-3.52-2.64v-18.48h-7.04Z"/>  <path fill="#403f42" d="M419.05,240.25v-34.86c0-7.15,4.3-10.73,12.91-10.73h12.9c8.6,0,12.91,3.58,12.91,10.73v34.86c0,7.15-4.3,10.73-12.91,10.73h-12.9c-8.6,0-12.91-3.58-12.91-10.73ZM439,206.74c-2.35,0-3.52.97-3.52,2.9v26.11c0,1.93,1.17,2.9,3.52,2.9s3.52-.97,3.52-2.9v-26.11c0-1.93-1.17-2.9-3.52-2.9Z"/>  <path fill="#403f42" d="M463.64,240.25v-34.86c0-7.15,4.3-10.73,12.91-10.73h12.9c8.6,0,12.91,3.58,12.91,10.73v34.86c0,7.15-4.3,10.73-12.91,10.73h-12.9c-8.6,0-12.91-3.58-12.91-10.73ZM482.41,206.74c-2.35,0-3.52.97-3.52,2.9v26.11c0,1.93,1.17,2.9,3.52,2.9s3.52-.97,3.52-2.9v-26.11c0-1.93-1.17-2.9-3.52-2.9Z"/>  <path fill="#403f42" d="M507.05,197.35c0-1.79,1.09-2.68,3.26-2.68h9.94c2.15,0,3.23.88,3.23,2.64v39.6h9.68c2.15,0,3.23.88,3.23,2.64v8.76c0,1.79-1.09,2.68-3.26,2.68h-22.81c-2.17,0-3.26-.89-3.26-2.68v-50.95Z"/>  <defs><clipPath id="qs-window"><rect x="141" y="125.44" width="127.88" height="127.91" rx="13.8"/></clipPath></defs><g class="qs-box" clip-path="url(#qs-window)">    <path fill="#fbc600" d="M255.04,125.44h-65.37c-5.8,6.84-9.78,15.26-11.2,24.52,19.65,3.38,36,16.48,43.93,34.15,7.45-4.02,15.96-6.3,25-6.3,7.65,0,14.92,1.63,21.48,4.57v-43.1c0-7.65-6.2-13.84-13.84-13.84ZM218.43,145.39c-1.94,0-3.52-1.58-3.52-3.52s1.58-3.52,3.52-3.52,3.52,1.58,3.52,3.52-1.58,3.52-3.52,3.52ZM234.86,145.39c-1.94,0-3.52-1.58-3.52-3.52s1.58-3.52,3.52-3.52,3.52,1.58,3.52,3.52-1.58,3.52-3.52,3.52Z"/>    <path fill="#403f42" d="M194.62,230.59c0-9.17,2.35-17.8,6.48-25.32.39-.72.81-1.43,1.24-2.14.43-.71.89-1.41,1.36-2.1,3.83-5.65,8.73-10.53,14.41-14.33-7.12-16.37-22.1-28.56-40.15-31.79-.82-.15-1.64-.28-2.46-.38-.82-.11-1.65-.2-2.48-.26-1.53-.13-3.07-.2-4.62-.2-9.99,0-19.36,2.72-27.4,7.46v77.94c0,7.65,6.2,13.85,13.85,13.85h44.93c-.11-.23-.22-.46-.33-.7-3.1-6.71-4.83-14.18-4.83-22.05ZM166.27,171.48c0-1.82,1.47-3.29,3.29-3.29s3.3,1.48,3.3,3.29-1.48,3.3-3.3,3.3-3.29-1.48-3.29-3.3ZM177.2,185.92c-1.21,2.98-3.56,4.84-5.25,4.15-1.68-.68-2.07-3.65-.86-6.63,1.21-2.97,3.56-4.83,5.25-4.15,1.69.69,2.07,3.66.86,6.63ZM186.75,181.76c-1.94,0-3.52-1.58-3.52-3.52s1.58-3.52,3.52-3.52,3.52,1.58,3.52,3.52-1.58,3.52-3.52,3.52Z"/>    <path fill="#ed7700" d="M247.4,182.78c-8.39,0-16.29,2.17-23.15,5.99-.74.41-1.46.84-2.17,1.29-.73.46-1.46.94-2.16,1.44-4.55,3.2-8.52,7.18-11.71,11.74-.48.69-.95,1.4-1.4,2.12-.44.7-.86,1.41-1.26,2.14-3.81,6.85-5.97,14.73-5.97,23.11,0,6.71,1.39,13.11,3.9,18.91.34.79.7,1.58,1.09,2.35.25.5.5.99.77,1.48h49.68c7.65,0,13.85-6.2,13.85-13.85v-51.59c-.5-.26-1.02-.5-1.53-.74-6.07-2.81-12.84-4.37-19.95-4.37ZM230.16,200.53c1.94,0,3.52,1.58,3.52,3.52s-1.58,3.52-3.52,3.52-3.52-1.58-3.52-3.52,1.58-3.52,3.52-3.52ZM217.26,216.96c0-1.94,1.58-3.52,3.52-3.52s3.52,1.58,3.52,3.52-1.58,3.52-3.52,3.52-3.52-1.58-3.52-3.52ZM226.67,235.07c-2.64,1.17-4.94-2.73-2.29-3.91,11.25-4.98,18.05-15.81,17.51-28.14-.13-2.92,4.4-2.9,4.53,0,.59,13.75-7.15,26.47-19.76,32.05Z"/>  </g></svg></div>');
copy('Overview','진로 상담의 첫마디를 건네는 세 친구','퀘스트스쿨은 학생들이 학교에서 진로를 탐색하고 상담을 받는 서비스입니다. 아직 하고 싶은 일을 말로 정리하기 어려운 학생도 편하게 말을 꺼낼 수 있도록, 교실에서 만날 법한 세 친구를 브랜드의 얼굴로 삼았습니다. “어떤 직업을 갖고 싶나요?”라는 질문이 막막할 때도 오늘 가장 즐거웠던 일은 떠올릴 수 있습니다. 웰컴 키트의 뚜껑을 열면 만나는 세 표정에서부터 이런 대화가 시작되길 바랐습니다.');
const shot=(id,alt)=>add('qs-sheet qs-shot','<img loading="lazy" width="1248" height="832" src="'+base+'studio-'+id+'.jpg" alt="'+alt+'">');
shot('9f','퀘스트스쿨 웰컴 키트와 스티커');
copy('Brand Keywords','함께 묻고, 서로의 이야기를 듣는 시간','학생들이 상담을 시작할 때 겪는 세 가지 순간을 떠올렸습니다. 친구를 불러 모으는 블랙큐, 질문을 던지는 옐로우큐, 대답을 기다려 주는 오렌지큐가 각 순간을 맡습니다.');
const keys=add('qs-sheet',people.map(([,en,c],i)=>'<article><small>'+en+'</small><strong>'+['동행','호기심','공감'][i]+'</strong><span>'+['우리 같이 해 볼까?','어떤 일을 할 때 시간이 빨리 가?','그때 기분은 어땠어?'][i]+'</span></article>').join(''));keys.style.setProperty('--cols',3);
copy('Symbol','하나의 네모 안에 모인 세 얼굴','심볼의 바깥선을 따라가면 모서리가 둥근 네모가 보입니다. 안쪽에서는 블랙큐와 오렌지큐가 서로 다른 방향으로 고개를 기울이고, 그 사이로 옐로우큐가 얼굴을 내밉니다. 세 친구가 좁은 창 너머로 함께 교실을 들여다보는 장면입니다.');
shot('f9','종이에 눌러 찍은 세 얼굴 심볼');
copy('Material','종이의 여백을 자수의 선으로','종이 위에서는 인쇄하지 않은 부분이 얼굴과 얼굴 사이를 가릅니다. 주황색 원단에서는 같은 자리에 흰 실을 놓아 오렌지큐의 윤곽을 살렸습니다. 두 소재에서 눈과 입, 세 얼굴이 맞닿는 경계를 비교해 볼 수 있습니다.');
shot('ba','오렌지색 원단 위 심볼 자수');
copy('Character System','같은 동그라미에서 시작한 세 가지 성격','눈을 꼭 감은 웃음, 궁금해서 벌어진 입, 이야기를 듣고 활짝 웃는 얼굴. 몸의 윤곽을 단순하게 맞추고 눈과 입, 팔의 각도로 각자의 성격을 구분했습니다.');
const menu=add('qs-select','');menu.setAttribute('role','group');menu.setAttribute('aria-label','캐릭터 선택');
const grid=add('qs-grid','');grid.setAttribute('aria-live','polite');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,timer,paused=reduced.matches,inView=false;
function schedule(){
 clearTimeout(timer);
 if(!paused&&inView&&!document.hidden)timer=setTimeout(()=>{if(a.isConnected)show((current+1)%3)},5000);
}
function show(i){
 current=i;schedule();
 const [ko,en,c,title,desc]=people[i];
 Array.from(menu.children).slice(0,3).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 grid.innerHTML='<div class="qs-info"><div><h3>'+ko+' · '+en+'</h3><p><b>'+title+'</b><br>'+desc+'</p></div><img src="'+base+'turn'+i+'.svg?v=2" alt="'+ko+' 정면, 측면, 후면"></div><div class="qs-poses">'+[0,1,2,3].map(j=>'<div><img src="'+base+'poses'+i+'.svg" alt="'+ko+' 응용 동작 '+(j+1)+'" style="left:'+(j%2?-104.9:-1.8)+'%;top:'+(j>1?-106.5:-3.5)+'%"></div>').join('')+'</div>';
 if(!reduced.matches)grid.querySelectorAll('.qs-info img,.qs-poses div').forEach((el,j)=>el.animate([{opacity:0,transform:'translateY(16px) scale(.94)'},{opacity:1,transform:'none'}],{duration:600,delay:j*85,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}));
}
copy('Badges','오늘 내 기분과 닮은 얼굴','세 친구를 한 명씩 떼어 내 작은 원형 배지에 담았습니다. 동그란 테두리 전체를 얼굴로 쓰고 눈과 입만 남겨, 표정 하나가 또렷하게 읽히도록 했습니다. 배지를 고르며 자연스럽게 자신의 기분을 이야기할 수 있는 작은 대화 소재입니다.');
shot('11','세 친구의 표정을 담은 핀 배지');
const palette=document.createElement("div");palette.className="qs-palette";
copy('Color System','세 친구를 구분하는 로고 컬러','퀘스트스쿨을 가장 먼저 알리는 색은 오렌지입니다. 키트와 유니폼처럼 넓은 면에는 주황을 채우고 그 위에 흰 로고를 얹었습니다. 밝은 캔버스 가방에는 QUEST를 오렌지로, SCHOOL을 짙은 회색으로 나눠 찍었습니다. 두 색 사이에서 옐로우큐의 노란 얼굴이 작은 심볼에도 시선을 모읍니다.');
a.append(palette);
shot('cc','워드마크와 심볼을 적용한 가방과 파우치');
people.forEach(([ko,en,c],i)=>{
 const b=document.createElement('button');b.type='button';b.textContent=ko;b.style.setProperty('--ink','#'+c);b.style.setProperty('--fg',i?'#222':'white');b.onclick=()=>show(i);menu.append(b);
 const chip=document.createElement('button');chip.type='button';chip.style.background='#'+c;chip.style.color=i?'#222':'white';chip.innerHTML='<strong>'+en+'</strong><b>#'+c+'</b><small>RGB '+c.match(/../g).map(v=>parseInt(v,16)).join(', ')+'</small><small>Copy HEX</small>';
 chip.onclick=async()=>{try{await navigator.clipboard.writeText('#'+c);chip.lastChild.textContent='복사 완료'}catch{chip.lastChild.textContent='#'+c}setTimeout(()=>chip.lastChild.textContent='Copy HEX',1600)};palette.append(chip);
});
const control=document.createElement('button');control.type='button';control.className='qs-control';
function label(){control.textContent=paused?'자동 재생':'일시정지'}
label();menu.append(control);control.onclick=()=>{paused=!paused;label();schedule()};
const sync=()=>schedule();
const visibility=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;schedule()});
visibility.observe(grid);document.addEventListener('visibilitychange',sync);
const cleanup=new MutationObserver(()=>{if(!a.isConnected){clearTimeout(timer);visibility.disconnect();cleanup.disconnect();document.removeEventListener('visibilitychange',sync)}});
cleanup.observe(document.body,{childList:true,subtree:true});
show(0);
copy('Typography','멀리서 읽는 제목과 가까이서 읽는 질문','복도에서 눈에 들어와야 하는 영문 제목에는 폭이 좁고 굵은 Barlow Condensed를, 학생이 손에 들고 읽는 한글 안내문에는 프리텐다드를 제안합니다. 영문은 글자의 높이를 살려 짧은 가로폭에도 이름이 크게 읽히도록 했습니다. 한글은 질문을 굵게, 답을 떠올릴 단서는 보통 굵기로 두어 읽는 순서를 잡았습니다.');
add('qs-sheet','<article class="qs-en"><small>Barlow Condensed · ExtraBold</small><strong>QUEST SCHOOL</strong><span style="font:600 20px Barlow Condensed,sans-serif">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>0123456789</span></article><article class="qs-kr"><small>Pretendard · Bold / Regular</small><strong>좋아하는 일부터<br>이야기해 볼까요?</strong><span>오늘 가장 즐거웠던 순간을 떠올려 보세요.</span></article>');
copy('Stationery','책상 위에서 이어지는 첫 질문','펼친 안내물에서는 주황색 면을 따라 주요 정보를 찾고, 개별 문구에서는 모서리에 놓인 작은 로고로 같은 세트임을 알아볼 수 있습니다. 여기에 표정 스티커를 더해 학생이 직접 고르고 붙일 수 있는 부분을 남겼습니다.');
shot('09','진로 상담 안내물과 문구 세트');
copy('Staff Identity','누구에게 물어보면 될까요?','상담 장소에 도착한 학생이 가장 먼저 찾는 사람은 안내를 맡은 선생님입니다. 배너와 같은 주황색을 유니폼에 넓게 사용하고, 가슴의 흰 로고와 목에 건 명찰, 손에 든 안내 책자에 같은 심볼을 반복했습니다.');
shot('2c','스태프 유니폼과 명찰, 안내 책자');
copy('Applications','복도에서 상담실까지 이어지는 세 얼굴','입구 배너에는 세 친구를 크게 배치해 멀리서도 상담 장소를 찾을 수 있게 했습니다. 복도 포스터에서는 눈과 입의 작은 차이가 눈에 들어오도록 같은 크기의 얼굴을 반복했습니다.');
shot('3c','학교 복도 진로 상담 안내 배너');
shot('aa','세 친구와 로고를 활용한 포스터 세 점');

if(reduced.matches||!window.IntersectionObserver)return;
const sheets=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(!isIntersecting)return;sheets.unobserve(target);Array.from(target.children).forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:620,delay:i*105,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}))}),{threshold:.06});
a.querySelectorAll('.qs-sheet').forEach(row=>sheets.observe(row));
const io=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting:on})=>{
 if(!on)return;
 io.unobserve(t);
 t.querySelectorAll('svg>path,button,.qs-poses div').forEach((e,j)=>{
 const icon=e.tagName==='path'&&j>=11;
 e.animate([{opacity:0,transform:icon?'translateY(36px) rotate(-16deg)':'translateY(16px)'},{opacity:1,transform:'translateY(-3px)',offset:.72},{opacity:1,transform:'none'}],{duration:650,delay:icon?(j-11)*110:t===hero?310+j*50:j*90,easing:'ease-out',fill:'backwards'});
 });
}),{threshold:.15});[hero,grid,palette].filter(Boolean).forEach(t=>io.observe(t));
};