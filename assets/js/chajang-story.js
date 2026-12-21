window.nwChajang=(a,copy)=>{
 a.classList.add('bc-selit','bc-cj');
 const add=(cls,html)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;a.append(d);return d};
 const style=document.createElement('style');
 style.textContent=`
@font-face{font-family:CJAnemone;src:url(https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2001@1.1/Cafe24Ohsquare.woff) format('woff');font-weight:700;font-display:swap}
.bc-cj .cj-type{display:flex;flex-direction:column;justify-content:space-between;gap:clamp(24px,4vw,60px);padding:clamp(22px,3vw,48px);color:var(--ink);background:#f6f5f8;min-width:0}
.bc-cj .cj-type:first-child{background:var(--cj);color:white}
.bc-cj .cj-type small,.bc-cj .cj-icon small{font:500 14px/1.5 Pretendard,sans-serif;letter-spacing:-.02em}
.bc-cj .cj-type strong{font:700 clamp(25px,3.15vw,48px)/1.28 CJAnemone,sans-serif;letter-spacing:-.03em}
.bc-cj .cj-type span{font:400 clamp(15px,1.35vw,20px)/1.65 'Noto Sans KR',sans-serif;letter-spacing:-.03em;word-break:keep-all}
.bc-cj .cj-type b{font:600 clamp(22px,2.65vw,40px)/1.25 Montserrat,sans-serif;letter-spacing:-.04em}
.bc-cj .cj-type>div{display:grid;gap:12px}
.bc-cj .cj-type i{display:block;font-style:normal}
.bc.bc-cj>.cj-block.cj-icons{grid-template-columns:repeat(3,minmax(0,1fr));gap:0;background:#f6f5f8;padding:clamp(32px,6vw,95px) 0;box-sizing:border-box}
.bc-cj .cj-icon{display:grid;justify-items:center;gap:clamp(14px,2vw,28px);color:var(--ink)}
.cj-icon svg{width:clamp(52px,6.6vw,100px);stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round;fill:none}
.cj-icon .accent{stroke:var(--cj)}
.cj-hand{transform-origin:40px 40px}
@media(max-width:700px){.bc-cj .cj-icon small{font-size:12px}.bc-cj .cj-type strong{font-size:clamp(25px,7vw,36px)}}
@media(prefers-reduced-motion:no-preference){
.cj-on .cj-type i,.cj-on .cj-type span,.cj-on .cj-type b{animation:cj-letter .8s cubic-bezier(.2,.8,.23,1) both}
.cj-on .cj-type i+i,.cj-on .cj-type b{animation-delay:.16s}
.cj-on .cj-type span{animation-delay:.3s}
.cj-on .cj-pin{animation:cj-drop 4.2s infinite}
.cj-on .cj-hand{animation:cj-clock 4.2s ease-in-out infinite}
.cj-on .cj-check{animation:cj-check 4.2s infinite}
.cj-on .cj-auto{animation:cj-drive 4.2s infinite}
@keyframes cj-letter{from{opacity:0;transform:translateY(12px);clip-path:inset(0 0 100%)}to{opacity:1;transform:none;clip-path:inset(0)}}
@keyframes cj-drop{0%,32%,100%{transform:none}12%{transform:translateY(-8px)}22%{transform:translateY(2px)}}
@keyframes cj-clock{0%,18%{transform:rotate(0)}58%,100%{transform:rotate(360deg)}}
@keyframes cj-drive{0%,36%,68%,100%{transform:none}48%{transform:translateY(-6px)}}
@keyframes cj-check{0%,48%,100%{stroke-dashoffset:1}69%,94%{stroke-dashoffset:0}}
}
.bc.bc-cj{max-width:1440px;margin-inline:auto;--cj:#8e42c8;--ink:#3c4e58;--gap:clamp(12px,1.5vw,24px)}
.bc-cj>.cj-block{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--gap);margin:0 0 var(--gap);width:100%}
.bc-cj .cj-block img{display:block;width:100%;height:auto;border-radius:0}
.bc-cj .cj-block>:only-child{grid-column:1/-1}
@media(min-width:701px){.bc-cj .cj-block:has(img:nth-child(2)) img{height:100%;min-height:0;object-fit:cover}}
.cj-board{display:grid;place-items:center;aspect-ratio:16/9;background:#f6f5f8;fill:var(--ink);overflow:hidden}
.cj-board svg{display:block;width:35%}
.cj-board:first-child svg{width:15%}
.cj-board .cj-eye{fill:var(--cj);transform-box:fill-box;transform-origin:center}
.cj-board+.cj-board{background:var(--ink);fill:white}
.cj-board+.cj-board .cj-eye{fill:white}
.cj-tone{display:flex;justify-content:space-between;align-items:center;gap:12px;color:white;background:var(--cj);padding:clamp(18px,3vw,48px);font:inherit;font-size:15px;border:none;cursor:pointer}
.cj-tone+.cj-tone{background:var(--ink)}
.cj-tone small{font-size:13px}
.cj-tone:hover small{text-decoration:underline}
@media(max-width:700px){.bc.bc-cj>.cj-block{grid-template-columns:1fr}}
@media(prefers-reduced-motion:no-preference){

.cj-on .cj-board+.cj-board svg{animation:cj-show 1.1s ease both}
.cj-on .cj-tone{animation:cj-show .8s ease both}
.cj-on .cj-tone+.cj-tone{animation-delay:.14s}
@keyframes cj-show{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
}@media(prefers-reduced-motion:no-preference){
.cj-face{transform-box:fill-box;transform-origin:50% 93%;animation:cj-nod 5.6s ease-in-out infinite}
.cj-face .cj-eye{transform-box:fill-box;transform-origin:center;animation:cj-look 5.6s ease-in-out infinite}
@keyframes cj-look{
0%,12%,21%,53%,60%,94%,100%{transform:none}
14%,56%{transform:scale(1.09,.09)}
25%,34%,41%{transform:translate(3px,-1px)}
36%{transform:translate(3px,-1px) scaleY(.1)}
66%,80%,85%{transform:translate(-2px,1px)}
82%{transform:translate(-2px,1px) scaleY(.09)}
}
@keyframes cj-nod{
0%,19%,51%,61%,97%,100%{transform:none}
26%,35%{transform:translateY(-4px) rotate(6deg)}
45%{transform:rotate(-2deg)}
69%,79%{transform:rotate(-6deg)}
85%{transform:translateY(2px) scaleY(.96)}
90%{transform:translateY(-3px)}
}
}
.cj-board:first-child .cj-face,.cj-board:first-child .cj-face .cj-eye{animation-delay:-1.3s}
.bc-cj .nw-work-hero>svg{display:block;width:100%;height:auto}
@media(prefers-reduced-motion:no-preference){
.cj-board:first-child svg{animation:cj-float 2.8s ease-in-out infinite}
@keyframes cj-float{50%{transform:translateY(-6%)}}}
`;a.append(style);
 const photos=["02904e92d3aab.png","0b67dc99b0a66.png","5141a6fc25a19.png","531026b668381.png","72ea1d1f5c861.jpeg","134e59b96435f.jpeg","afea7362ce2a8.png","2bcda6ec26204.png","a6381d4743d5d.jpeg","5abad5ea8e65c.jpeg","60c5ca9d8c698.png","7fbba7052a48f.png","8414350955e69.png","417897772d859.png","1fa063464b969.png","3fa51571b9ab3.jpeg","bbfb5e3b9a6f5.png","fa7dd6253b3ef.png"];
 function photo(...items){add('cj-block',items.map(([i,alt])=>'<img loading="lazy" decoding="async" alt="'+alt+'" src="https://cdn.imweb.me/upload/S2023030963558ef55ba8e/'+photos[i]+'">').join(''))}
 copy('Overview','주차장을 찾는 시간부터 줄이는 일','목적지에 도착한 뒤에도 차를 세울 곳을 찾아 같은 골목을 몇 번씩 돌 때가 있습니다.\n그 시간에 가까운 건물 안에는 주인이 자리를 비워 잠시 비어 있는 주차면이 있을 수 있습니다.\n(주)차장은 이 두 상황을 연결하는 주차 공유 서비스입니다.\n지도에서 찾은 자리를 골목에 들어선 뒤에도 알아볼 수 있도록 앱과 현장 안내에 같은 표식을 사용했습니다.');
 photo([0,'도시 한가운데 주차 공간으로 그린 P']);
 copy('Naming','주차장이라는 단어에 괄호를 더하면','주차장의 첫 글자를 괄호로 감싸면 회사 이름을 부를 때 익숙한 ‘(주)차장’이 됩니다.\n소리 내어 읽으면 서비스가 다루는 장소가 그대로 들리고, 글자로 보면 괄호가 먼저 눈에 들어옵니다.\n이름을 작게 쓰는 화면에서도 이 말장난이 남도록 세 글자와 괄호를 하나의 로고로 묶었습니다.');
 const symbol='<svg viewBox="-4676 257 78 98" aria-label="P 심볼"><g class="cj-face"><path d="M-4657.28,353.76c-9.73,0-17.64-7.91-17.64-17.64v-2.56c0-2.96,2.4-5.36,5.36-5.36s5.36,2.4,5.36,5.36v2.56c0,3.82,3.11,6.92,6.92,6.92s6.92-3.11,6.92-6.92v-19.05c0-2.96,2.4-5.36,5.36-5.36h9.74c15.06,0,24.41-8.12,24.41-21.2,0-13.88-8.67-21.53-24.41-21.53h-19.23c-2.96,0-5.36-2.4-5.36-5.36s2.4-5.36,5.36-5.36h19.23c10.82,0,19.79,3.11,25.97,8.99,5.99,5.71,9.16,13.75,9.16,23.26,0,8.85-3.24,16.86-9.13,22.57-6.31,6.12-15.31,9.35-26,9.35h-4.38v13.7c0,9.73-7.91,17.64-17.64,17.64"/><path class="cj-eye" d="M-4659.4,290.12c0,3.6-2.92,6.52-6.51,6.52s-6.52-2.92-6.52-6.52,2.92-6.51,6.52-6.51,6.51,2.92,6.51,6.51"/><path class="cj-eye" d="M-4632.62,290.12c0,3.6-2.92,6.52-6.51,6.52s-6.52-2.92-6.52-6.52,2.92-6.51,6.52-6.51,6.51,2.92,6.51,6.51"/></g></svg>';
 const full='<svg viewBox="-4676 257 346 98" aria-label="(주)차장"><g class="cj-face"><path d="M-4657.28,353.76c-9.73,0-17.64-7.91-17.64-17.64v-2.56c0-2.96,2.4-5.36,5.36-5.36s5.36,2.4,5.36,5.36v2.56c0,3.82,3.11,6.92,6.92,6.92s6.92-3.11,6.92-6.92v-19.05c0-2.96,2.4-5.36,5.36-5.36h9.74c15.06,0,24.41-8.12,24.41-21.2,0-13.88-8.67-21.53-24.41-21.53h-19.23c-2.96,0-5.36-2.4-5.36-5.36s2.4-5.36,5.36-5.36h19.23c10.82,0,19.79,3.11,25.97,8.99,5.99,5.71,9.16,13.75,9.16,23.26,0,8.85-3.24,16.86-9.13,22.57-6.31,6.12-15.31,9.35-26,9.35h-4.38v13.7c0,9.73-7.91,17.64-17.64,17.64"/><path class="cj-eye" d="M-4659.4,290.12c0,3.6-2.92,6.52-6.51,6.52s-6.52-2.92-6.52-6.52,2.92-6.51,6.52-6.51,6.51,2.92,6.51,6.51"/><path class="cj-eye" d="M-4632.62,290.12c0,3.6-2.92,6.52-6.51,6.52s-6.52-2.92-6.52-6.52,2.92-6.51,6.52-6.51,6.51,2.92,6.51,6.51"/></g><path d="M-4558.73,306.4c0,2.69.14,5.52.43,8.5.28,2.97.76,5.97,1.42,8.99.66,3.02,1.51,6.01,2.55,8.96,1.04,2.95,2.34,5.75,3.9,8.39h-9.92c-2.83-4.53-5.01-9.79-6.52-15.76-1.51-5.97-2.27-12.34-2.27-19.09,0-3.4.19-6.74.57-10.02.38-3.28.93-6.45,1.66-9.49.73-3.04,1.64-5.94,2.73-8.67,1.09-2.74,2.34-5.22,3.76-7.44h9.99c-1.56,2.64-2.86,5.48-3.9,8.5-1.04,3.02-1.89,6.09-2.55,9.21-.66,3.12-1.13,6.2-1.42,9.24-.28,3.05-.43,5.94-.43,8.68"/><path d="M-4511.49,334.52h-12.89v-14.45h-22.1v-10.27h57.16v10.27h-22.17v14.45ZM-4504.69,283.88l13.74,20.89h-12.32l-10.98-17.28-2.41-3.54h-.14l-3.19,5.03-11.55,15.79h-14.59l15.16-20.89h-12.04v-9.78h49.86v9.78h-11.54Z"/><path d="M-4477.21,306.4c0-2.74-.13-5.63-.39-8.68-.26-3.04-.71-6.12-1.34-9.24-.64-3.12-1.46-6.19-2.48-9.21-1.02-3.02-2.3-5.85-3.86-8.5h9.91c1.37,2.22,2.6,4.7,3.68,7.44,1.09,2.74,1.99,5.63,2.73,8.67.73,3.04,1.3,6.21,1.7,9.49.4,3.28.6,6.62.6,10.02,0,6.75-.77,13.11-2.3,19.09-1.54,5.97-3.69,11.23-6.48,15.76h-9.84c1.56-2.65,2.84-5.44,3.86-8.39,1.02-2.95,1.84-5.94,2.48-8.96.64-3.02,1.08-6.02,1.34-8.99.26-2.98.39-5.81.39-8.5"/><path d="M-4428.98,292.73l9.56,39.85h-10.84l-5.59-22.95-1.91-10.06-1.98,10.04-6.44,22.91h-11.97l10.98-39.8h-9.35v-9.77h11.12l1.35-9.84h15.01l-1.34,9.84h10.27v9.77h-8.85ZM-4395.97,306.33h-7.93v26.91h-11.47v-59.21h11.47v22.52h7.93v9.77Z"/><path d="M-4356.88,283.45h-6.73l6.8,21.18h-10.41l-4.74-13.81-1.2-3.97-1.13,3.76-6.87,14.24h-12.68l9.63-21.39h-8.85v-9.35h36.19v9.35ZM-4376.28,334.94c-2.22-.05-4.14-.49-5.77-1.31-1.63-.83-2.96-1.88-4-3.16-1.04-1.28-1.81-2.71-2.3-4.29-.49-1.59-.74-3.21-.74-4.87s.22-3.29.67-4.9,1.18-3.04,2.2-4.3c1.02-1.26,2.35-2.27,4-3.06,1.65-.78,3.68-1.19,6.09-1.24,2.22-.05,4.37-.07,6.44-.07h12.43c2.1,0,4.26.02,6.48.07,2.41,0,4.44.39,6.09,1.17,1.65.78,2.99,1.81,4,3.09,1.02,1.28,1.75,2.72,2.2,4.33.45,1.61.67,3.24.67,4.9s-.25,3.28-.74,4.87c-.49,1.58-1.26,3.02-2.3,4.29-1.04,1.28-2.37,2.33-4,3.16-1.63.83-3.55,1.27-5.77,1.31-4.49.09-8.76.14-12.82.14s-8.34-.05-12.82-.14M-4352.41,325.03c1.37-.1,2.36-.42,2.97-.96.61-.54.92-1.45.92-2.73s-.31-2.26-.92-2.8c-.61-.54-1.61-.86-2.97-.96-2.03-.04-3.94-.08-5.74-.11-1.79-.02-3.57-.03-5.31-.03s-3.52.01-5.31.03c-1.8.03-3.71.06-5.74.11-1.37.1-2.36.41-2.97.96-.61.54-.92,1.48-.92,2.8s.31,2.18.92,2.73c.61.54,1.6.86,2.97.96,2.03.04,3.94.08,5.74.11,1.79.02,3.56.04,5.31.04s3.52-.01,5.31-.04c1.8-.02,3.71-.06,5.74-.11M-4331.94,294.08h-8v11.4h-11.47v-31.45h11.47v10.27h8v9.78Z"/></svg>';
 const hero=a.querySelector('.nw-work-hero');
 if(hero)hero.innerHTML='<svg role="img" aria-label="(주)차장" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 810"><rect width="1440" height="810" fill="#8e42c8"/><g fill="white" transform="translate(6348 22.5) scale(1.25)"><g class="cj-face"><path d="M-4657.28,353.76c-9.73,0-17.64-7.91-17.64-17.64v-2.56c0-2.96,2.4-5.36,5.36-5.36s5.36,2.4,5.36,5.36v2.56c0,3.82,3.11,6.92,6.92,6.92s6.92-3.11,6.92-6.92v-19.05c0-2.96,2.4-5.36,5.36-5.36h9.74c15.06,0,24.41-8.12,24.41-21.2,0-13.88-8.67-21.53-24.41-21.53h-19.23c-2.96,0-5.36-2.4-5.36-5.36s2.4-5.36,5.36-5.36h19.23c10.82,0,19.79,3.11,25.97,8.99,5.99,5.71,9.16,13.75,9.16,23.26,0,8.85-3.24,16.86-9.13,22.57-6.31,6.12-15.31,9.35-26,9.35h-4.38v13.7c0,9.73-7.91,17.64-17.64,17.64"/><path class="cj-eye" d="M-4659.4,290.12c0,3.6-2.92,6.52-6.51,6.52s-6.52-2.92-6.52-6.52,2.92-6.51,6.52-6.51,6.51,2.92,6.51,6.51"/><path class="cj-eye" d="M-4632.62,290.12c0,3.6-2.92,6.52-6.51,6.52s-6.52-2.92-6.52-6.52,2.92-6.51,6.52-6.51,6.51,2.92,6.51,6.51"/></g><path d="M-4558.73,306.4c0,2.69.14,5.52.43,8.5.28,2.97.76,5.97,1.42,8.99.66,3.02,1.51,6.01,2.55,8.96,1.04,2.95,2.34,5.75,3.9,8.39h-9.92c-2.83-4.53-5.01-9.79-6.52-15.76-1.51-5.97-2.27-12.34-2.27-19.09,0-3.4.19-6.74.57-10.02.38-3.28.93-6.45,1.66-9.49.73-3.04,1.64-5.94,2.73-8.67,1.09-2.74,2.34-5.22,3.76-7.44h9.99c-1.56,2.64-2.86,5.48-3.9,8.5-1.04,3.02-1.89,6.09-2.55,9.21-.66,3.12-1.13,6.2-1.42,9.24-.28,3.05-.43,5.94-.43,8.68"/><path d="M-4511.49,334.52h-12.89v-14.45h-22.1v-10.27h57.16v10.27h-22.17v14.45ZM-4504.69,283.88l13.74,20.89h-12.32l-10.98-17.28-2.41-3.54h-.14l-3.19,5.03-11.55,15.79h-14.59l15.16-20.89h-12.04v-9.78h49.86v9.78h-11.54Z"/><path d="M-4477.21,306.4c0-2.74-.13-5.63-.39-8.68-.26-3.04-.71-6.12-1.34-9.24-.64-3.12-1.46-6.19-2.48-9.21-1.02-3.02-2.3-5.85-3.86-8.5h9.91c1.37,2.22,2.6,4.7,3.68,7.44,1.09,2.74,1.99,5.63,2.73,8.67.73,3.04,1.3,6.21,1.7,9.49.4,3.28.6,6.62.6,10.02,0,6.75-.77,13.11-2.3,19.09-1.54,5.97-3.69,11.23-6.48,15.76h-9.84c1.56-2.65,2.84-5.44,3.86-8.39,1.02-2.95,1.84-5.94,2.48-8.96.64-3.02,1.08-6.02,1.34-8.99.26-2.98.39-5.81.39-8.5"/><path d="M-4428.98,292.73l9.56,39.85h-10.84l-5.59-22.95-1.91-10.06-1.98,10.04-6.44,22.91h-11.97l10.98-39.8h-9.35v-9.77h11.12l1.35-9.84h15.01l-1.34,9.84h10.27v9.77h-8.85ZM-4395.97,306.33h-7.93v26.91h-11.47v-59.21h11.47v22.52h7.93v9.77Z"/><path d="M-4356.88,283.45h-6.73l6.8,21.18h-10.41l-4.74-13.81-1.2-3.97-1.13,3.76-6.87,14.24h-12.68l9.63-21.39h-8.85v-9.35h36.19v9.35ZM-4376.28,334.94c-2.22-.05-4.14-.49-5.77-1.31-1.63-.83-2.96-1.88-4-3.16-1.04-1.28-1.81-2.71-2.3-4.29-.49-1.59-.74-3.21-.74-4.87s.22-3.29.67-4.9,1.18-3.04,2.2-4.3c1.02-1.26,2.35-2.27,4-3.06,1.65-.78,3.68-1.19,6.09-1.24,2.22-.05,4.37-.07,6.44-.07h12.43c2.1,0,4.26.02,6.48.07,2.41,0,4.44.39,6.09,1.17,1.65.78,2.99,1.81,4,3.09,1.02,1.28,1.75,2.72,2.2,4.33.45,1.61.67,3.24.67,4.9s-.25,3.28-.74,4.87c-.49,1.58-1.26,3.02-2.3,4.29-1.04,1.28-2.37,2.33-4,3.16-1.63.83-3.55,1.27-5.77,1.31-4.49.09-8.76.14-12.82.14s-8.34-.05-12.82-.14M-4352.41,325.03c1.37-.1,2.36-.42,2.97-.96.61-.54.92-1.45.92-2.73s-.31-2.26-.92-2.8c-.61-.54-1.61-.86-2.97-.96-2.03-.04-3.94-.08-5.74-.11-1.79-.02-3.57-.03-5.31-.03s-3.52.01-5.31.03c-1.8.03-3.71.06-5.74.11-1.37.1-2.36.41-2.97.96-.61.54-.92,1.48-.92,2.8s.31,2.18.92,2.73c.61.54,1.6.86,2.97.96,2.03.04,3.94.08,5.74.11,1.79.02,3.56.04,5.31.04s3.52-.01,5.31-.04c1.8-.02,3.71-.06,5.74-.11M-4331.94,294.08h-8v11.4h-11.47v-31.45h11.47v10.27h8v9.78Z"/></g></svg>';
 add('cj-block','<div class="cj-board">'+symbol+'</div><div class="cj-board">'+full+'</div>');
 copy('Symbol','주차 표시 P에 표정을 더한 두 점','주차를 뜻하는 P의 왼쪽을 열고 그 자리에 보라색 점 두 개를 놓았습니다.\n나란히 놓인 점은 눈처럼 보이고, 아래에서 둥글게 돌아오는 획은 얼굴의 윤곽을 만듭니다.\n앱 아이콘에는 이 표정만 남기고, 주차장 입구처럼 이름을 함께 알려야 하는 곳에서는 심볼 옆에 한글을 붙였습니다.');
 photo([17,'앱 아이콘과 시작 화면']);
 copy('Color System','지도에서 먼저 보이는 보라색','거리와 건물 이름이 빼곡한 지도에서는 보라색이 주차 위치와 선택할 버튼을 알려 줍니다.\n밝은 바탕에서는 짙은 회청색으로 이름을 쓰고 두 점에만 보라색을 남겼습니다.\n색상 값을 누르면 복사할 수 있습니다.');
 const tones=add('cj-block',['Purple|#8E42C8','Black|#3C4E58'].map(s=>{let [name,hex]=s.split('|');return '<button class="cj-tone" type="button" data-color="'+hex+'">'+name+'<small aria-live="polite">'+hex+'</small></button>'}).join(''));
 for(const b of tones.children)b.onclick=async()=>{const h=b.dataset.color;try{await navigator.clipboard.writeText(h);b.lastChild.textContent='복사 완료';setTimeout(()=>b.lastChild.textContent=h,1300)}catch{window.prompt('색상 값 복사',h)}};
 copy('Typography','장소를 찾을 때와 정보를 읽을 때','카페24 아네모네의 굵은 획은 짧은 제목에 무게를 실어 줍니다.\n주소와 이용 조건처럼 여러 줄을 비교해야 하는 정보에는 노토 산스를, 영문에는 몬트세라트를 지정했습니다.\n지도에서 한 곳을 고른 뒤 사진과 안내 문구를 차례로 읽는 과정에 맞춰 제목과 본문의 크기를 달리했습니다.');
 const fontLink=document.createElement('link');
 fontLink.rel='stylesheet';fontLink.href='https://fonts.googleapis.com/css2?family=Montserrat:wght@600&family=Noto+Sans+KR:wght@400&display=swap&text=%EA%B0%80%EA%B9%8C%EC%9A%B4%20%EC%A3%BC%EC%B0%A8%EC%9E%A5%EC%9D%84%20%EC%B0%BE%EC%95%98%EC%96%B4%EC%9A%94.%EC%9D%B4%EC%9A%A9%20%EA%B0%80%EB%8A%A5%20%EC%8B%9C%EA%B0%84%EB%B6%84%EA%B1%B0%EB%A6%ACParking%20lot0123456789%3A%E2%80%93';
 if(!document.querySelector('link[data-cj-font]')){fontLink.dataset.cjFont='';document.head.append(fontLink)}
 add('cj-block','<div class="cj-type"><small>카페24 아네모네</small><strong><i>가까운 주차장을</i><i>찾았어요.</i></strong></div><div class="cj-type"><small>노토 산스 KR · Regular</small><div><span>가까운 주차장을 찾았어요.<br>이용 가능 시간 09:00 – 18:00</span></div><div><small>Montserrat · SemiBold</small><b>Parking lot<br>0123456789</b></div></div>');
 photo([1,'지도와 주차장 상세 정보가 담긴 모바일 화면']);
 copy('Application','낮에 본 지도와 밤에 보는 지도','밝은 화면에서는 지도 위에 주차 위치를 표시하고, 아래에서 올라오는 정보 영역에 주차장 사진과 이용 정보를 모았습니다.\n어두운 화면에서는 배경과 글자의 명도를 바꾸면서도 주요 버튼에 같은 보라색을 남겼습니다.');
 photo([9,'야간 지도와 주차 공간 선택 화면']);
 photo([12,'주차면 사이 보라색 차량'],[13,'주차장과 모바일 이용 화면']);
 copy('Icon Motion','위치를 찾고, 시간을 확인하고, 주차를 마치기','P 심볼의 둥근 선과 보라색 점을 세 가지 동작으로 풀었습니다.\n지도의 핀이 내려앉고 시곗바늘이 한 바퀴 돌면, 마지막으로 차 위에 체크 표시가 그려집니다.');
 const icon=(title,paths)=>'<div class="cj-icon"><svg aria-hidden="true" viewBox="0 0 80 80">'+paths+'</svg><small>'+title+'</small></div>';
 add('cj-block cj-icons',
 icon('위치 찾기','<path d="M24 69h32"/><g class="cj-pin"><path d="M40 61S19 42 19 29a21 21 0 1 1 42 0c0 13-21 32-21 32Z"/><circle class="accent" cx="40" cy="29" r="7"/></g>')+
 icon('시간 확인','<circle cx="40" cy="40" r="28"/><path d="M40 40l11 7"/><path class="accent cj-hand" d="M40 40V22"/>')+
 icon('주차 완료','<g class="cj-auto"><rect x="13" y="42" width="54" height="20" rx="6"/><path d="m18 42 4-11q1-3 5-3h26q4 0 5 3l4 11M21 62v6m38-6v6M22 52h5m26 0h5"/></g><path class="accent cj-check" pathLength="1" stroke-dasharray="1" d="m32 13 6 6L50 7"/>'));
 copy('Signage','휴대폰을 내려놓은 뒤에도 보이는 표식','주차장 입구에서는 건물 벽에 붙은 돌출 간판으로 먼저 위치를 알립니다.\n진입한 운전자의 시선이 바닥으로 옮겨가면 주차면 위에 다시 같은 P가 보입니다.\n멀리서 볼 때와 차 안에서 내려다볼 때를 고려해 표식을 놓는 방향과 크기를 달리했습니다.');
 photo([2,'주차장 진입로 돌출 간판'],[16,'주차면 바닥 그래픽과 안내판']);
 copy('Exhibition','부스 앞에서 시작하는 첫 이용','전시 부스에는 지도를 펼친 휴대폰을 크게 배치해 지나가는 사람도 서비스의 쓰임을 짐작할 수 있게 했습니다.\n가까이 다가온 방문자에게는 주차 공간을 찾는 사람과 공유하는 사람이 각각 어떤 순서로 참여하는지 보여 줍니다.');
 photo([6,'서비스를 설명하는 전시 부스'],[7,'전시 패널과 실제 앱 화면']);
 const io=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('cj-on',e.isIntersecting)));
 a.querySelectorAll('.cj-block').forEach(d=>io.observe(d));
};