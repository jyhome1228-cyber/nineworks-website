window.nwGreedyContent=function(a,copy){
a.classList.add('bc-selit','gs-story');
const base='/assets/images/greedy-scent/';
const add=(cls,html)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;a.append(d);return d};
const style=document.createElement('style');style.textContent=`
#main .gs-story .gs-cover{display:grid;place-items:center;aspect-ratio:16/9;background:#000;margin:clamp(18px,2vw,36px) 0 var(--space);position:relative;overflow:hidden}
.gs-cover svg{width:clamp(160px,26%,370px);fill:white}
.gs-story .gs-row{margin:0 0 var(--space);width:100%;box-sizing:border-box;min-width:0}
.gs-story .gs-row img{display:block;width:100%;height:auto;border-radius:0}
.gs-story .gs-board{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));background:#000;color:#fff;align-items:center}
.gs-board>div{padding:clamp(20px,4vw,74px);min-width:0}
.gs-board strong{display:block;line-height:1.22;font-size:clamp(23px,2.3vw,38px);margin:20px 0;letter-spacing:-.04em}
.gs-board small,.gs-tones small{display:block;font:500 14px/1.6 Manrope,sans-serif;letter-spacing:0}
.gs-story .gs-ink{background:#000;color:#fff;align-self:stretch;display:flex;flex-direction:column;justify-content:center}
.gs-board .gs-en{font-family:Manrope,sans-serif;font-weight:800}
.gs-story .gs-tones{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1px}
.gs-tones div{padding:clamp(14px,2vw,36px);font-weight:600;font-size:16px}
.gs-tones small{margin-top:24px}
.gs-board .gs-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}
.gs-story .gs-grid button{padding:0;aspect-ratio:1;border:0;color:white;background:transparent;font:600 15px Manrope,sans-serif;cursor:pointer;transition:background .3s,color .3s;border-radius:50%}
.gs-story .gs-grid button[aria-pressed=true]{background:white;color:black}
.gs-story .gs-grid button:hover{box-shadow:inset 0 0 0 1px #888}
.gs-story .gs-grid button:disabled{opacity:.45;cursor:default}
.gs-story .gs-reset{font:inherit;font-size:14px;color:inherit;background:none;border:0;border-bottom:1px solid;padding:0;cursor:pointer;margin-top:18px}
.gs-board output{font-size:16px;line-height:1.7;display:block;min-height:3.4em}
.gs-story .gs-paper{padding:3%;border:1px solid #ddd;display:block}
@media(max-width:720px){.gs-story .gs-board{grid-template-columns:1fr}.gs-story .gs-tones{grid-template-columns:repeat(2,1fr)}.gs-board .gs-grid{max-width:430px;width:100%;box-sizing:border-box;margin:auto}}
@media(prefers-reduced-motion:no-preference){
.gs-cover svg>*{animation:gsLetter .86s cubic-bezier(.19,1,.22,1) backwards}
@keyframes gsLetter{from{opacity:0;transform:translateY(15px)}}
@keyframes gsPrint{from{clip-path:inset(0 0 100%);transform:translateY(-10px)}to{clip-path:inset(0);transform:none}}
.gs-made canvas{animation:gsPrint .85s cubic-bezier(.25,.7,.25,1)}
.gs-grid button[aria-pressed=true]{animation:gsPick .38s ease-out}
@keyframes gsPick{from{transform:scale(.72)}65%{transform:scale(1.06)}}
.gs-run .gs-first{animation:gsTop 5.6s ease-in-out 2}
.gs-run .gs-second{animation:gsBottom 5.6s ease-in-out 2}
@keyframes gsTop{0%,14%,85%,100%{transform:none}38%,63%{transform:translate(105px,-32px)}}
@keyframes gsBottom{0%,14%,85%,100%{transform:none}38%,63%{transform:translate(-130px,32px)}}
.gs-run .gs-line{animation:gsRule 1s ease-out backwards;transform-origin:left}
@keyframes gsRule{from{transform:scaleX(0)}}
}.gs-story .gs-typeplay{display:grid;place-items:center;background:#000;aspect-ratio:3/1;min-height:175px}
.gs-typeplay svg{width:clamp(190px,32%,435px);fill:#fff}
.gs-story .gs-board :is(strong,small,output,.gs-reset){color:white}
.gs-story .gs-board .gs-sheet{background:white}
.gs-story .gs-board canvas{width:100%;max-width:460px;height:auto;display:block;margin:16px 0}
.gs-story .gs-board [hidden]{display:none}
.gs-story .gs-save{font:600 15px Pretendard,sans-serif;color:black;background:white;padding:12px 18px;border:0;margin-right:18px;cursor:pointer}
.gs-story .gs-line{height:2px;background:#333;margin:18px 0}
.gs-line i{display:block;height:100%;background:white;transition:width .35s}
.gs-story .gs-board button:focus-visible{outline:2px solid white;outline-offset:2px}
.gs-story .gs-board .gs-grid button{min-width:0;width:100%}
.gs-story .gs-board .gs-grid button:disabled{opacity:.65}
@media(max-width:720px){.gs-story .gs-board .gs-grid{padding:14px;gap:2px}.gs-story .gs-board .gs-grid button{font-size:14px}}
.gs-story .gs-board .gs-grid{grid-template-columns:repeat(4,minmax(0,1fr));max-width:none;padding:4%}
.gs-story .gs-grid button{aspect-ratio:auto;border-radius:0;padding:12px 0;border-top:1px solid #444}
.gs-grid button span{display:block;font:500 13px/1.6 Pretendard,sans-serif}
.gs-story .gs-board [hidden]{display:none!important}
.gs-story .gs-board .gs-preview{display:block;width:100%;height:auto;margin:16px 0;opacity:1}
.gs-story .gs-save{display:inline-block;text-decoration:none}
@media(max-width:980px){.gs-story .gs-board .gs-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(prefers-reduced-motion:no-preference){.gs-made .gs-preview{animation:gsPrint .8s ease-out}}
`;a.append(style);
const hero=document.createElement('div');hero.className='gs-cover';hero.innerHTML='<svg viewBox="112 171 459 56" role="img" aria-label="GREEDY SCENT">   <path  d="M157.05,221.44c-3.44,1.21-9.91,2.8-16.38,2.8-8.96,0-15.42-2.28-19.94-6.69-4.5-4.34-6.97-10.83-6.94-18.16.06-16.59,11.95-26.03,28.01-26.03,6.33,0,11.21,1.22,13.63,2.39l-2.32,9.04c-2.72-1.19-6.02-2.12-11.41-2.12-9.25,0-16.28,5.28-16.28,16.14s6.39,16.33,15.47,16.33c2.51,0,4.54-.3,5.43-.7v-10.48h-7.58v-8.8h18.3v26.28Z"/>   <path  d="M163.03,174.55c3.56-.61,8.84-1.07,14.74-1.07,7.28,0,12.37,1.13,15.87,3.95,2.93,2.36,4.54,5.87,4.54,10.46,0,6.32-4.44,10.72-8.66,12.26v.24c3.4,1.4,5.32,4.7,6.55,9.29,1.52,5.64,3,12.14,3.96,14.08h-11.35c-.75-1.44-1.98-5.45-3.37-11.63-1.37-6.23-3.43-7.9-7.99-7.96h-3.3v19.58h-10.99v-49.19ZM174.02,196h4.34c5.5,0,8.79-2.85,8.79-7.19,0-4.57-3.08-6.9-8.14-6.93-2.66,0-4.21.18-4.99.38v13.74Z"/>   <polygon  points="232.63 202.65 214.59 202.65 214.59 214.51 234.76 214.51 234.76 223.75 203.49 223.75 203.49 173.87 233.71 173.87 233.71 183.1 214.59 183.1 214.59 193.49 232.63 193.49 232.63 202.65"/>   <polygon  points="268.8 202.65 250.75 202.65 250.75 214.51 270.93 214.51 270.93 223.75 239.66 223.75 239.66 173.87 269.88 173.87 269.88 183.1 250.75 183.1 250.75 193.49 268.8 193.49 268.8 202.65"/>   <path  d="M275.83,174.55c4.08-.67,9.4-1.07,14.95-1.07,9.31,0,15.38,1.75,20.08,5.35,5.1,3.87,8.29,9.95,8.29,18.77,0,9.56-3.4,16.17-8.11,20.21-5.16,4.37-13.06,6.46-22.62,6.46-5.76,0-9.87-.35-12.6-.74v-48.98ZM286.91,215.25c.97.18,2.51.2,3.87.2,10.04.09,16.65-5.56,16.65-17.48.02-10.36-5.94-15.81-15.48-15.81-2.43,0-4.06.21-5.04.43v32.67Z"/>   <path  d="M332.4,223.74v-20.45l-15.49-29.43h12.7l4.99,12c1.5,3.58,2.58,6.25,3.78,9.55h.15c1.09-3.11,2.27-6.03,3.7-9.57l4.94-11.99h12.5l-16.18,29.05v20.83h-11.09Z"/>   <path  d="M374.66,212.1c2.94,1.6,7.55,3.13,12.29,3.13,5.09,0,7.79-2.15,7.79-5.43,0-3.06-2.34-4.87-8.21-6.97-8.18-2.95-13.53-7.49-13.53-14.77,0-8.5,7.02-14.97,18.55-14.97,5.59,0,9.63,1.13,12.52,2.51l-2.45,9.04c-1.95-.94-5.48-2.37-10.24-2.37s-7.13,2.27-7.13,4.82c0,3.17,2.72,4.57,9.08,7.01,8.68,3.3,12.71,7.88,12.71,14.94,0,8.33-6.27,15.47-19.77,15.47-5.56,0-11.12-1.54-13.85-3.1l2.24-9.32Z"/>   <path  d="M446.88,222.37c-1.99,1-6.63,2.15-12.54,2.15-16.98,0-25.74-10.79-25.74-25.01,0-17.01,11.98-26.42,26.79-26.42,5.77,0,10.15,1.14,12.07,2.21l-2.26,8.92c-2.2-.98-5.35-1.87-9.32-1.87-8.75,0-15.61,5.42-15.61,16.51,0,10,5.8,16.28,15.67,16.28,3.4,0,7.07-.68,9.27-1.61l1.65,8.85Z"/>   <polygon  points="480.65 202.65 462.6 202.65 462.6 214.51 482.78 214.51 482.78 223.75 451.51 223.75 451.51 173.87 481.73 173.87 481.73 183.1 462.6 183.1 462.6 193.49 480.65 193.49 480.65 202.65"/>   <path  d="M487.68,223.74v-49.88h12.92l10.18,18.3c2.94,5.23,5.8,11.47,8.01,17.11l.19-.02c-.68-6.6-.89-13.3-.89-20.84v-14.54h10.18v49.88h-11.62l-10.51-19.21c-2.93-5.38-6.14-11.77-8.52-17.62l-.24.02c.34,6.61.48,13.67.48,21.81v14.99h-10.18Z"/>   <polygon  points="544.67 183.33 531.43 183.33 531.43 173.87 569.18 173.87 569.18 183.33 555.76 183.33 555.76 223.74 544.67 223.74 544.67 183.33"/> </svg>';
hero.querySelectorAll('svg>*').forEach((e,i)=>e.style.animationDelay=i*65+'ms');
const old=a.querySelector('.nw-work-hero');if(old)old.replaceWith(hero);else a.prepend(hero);
const photo=(id,alt)=>add('gs-row','<img loading="lazy" width="1248" height="832" src="'+base+id+'.jpg" alt="'+alt+'">');
copy('Overview','서른여섯 가지 향에서 나만의 여섯 가지를 고르는 일','그리디센트에서 향을 만드는 일은 시향지 앞에서 시작됩니다. 마음에 드는 향료에 동그라미를 치고, 선호도를 별로 남기고, 한 방울씩 더해 가며 조합을 찾습니다. 나인웍스는 이때 손에 쥐는 기록지부터 완성한 향에 붙이는 라벨까지, 고르는 사람의 흔적이 남도록 디자인했습니다.');
photo('4e','실버 튜브, 갈색 유리병과 종이 패키지');
copy('Wordmark','두 단어를 한 줄로, 때로는 두 줄로','폭이 넓은 표지에서는 GREEDY SCENT를 한 호흡에 읽도록 가로로 놓았습니다. 좁은 상자에서는 두 단어를 위아래로 쌓았습니다. 포장지에 접힌 자국이 생기거나 튜브가 눌려도 이름이 먼저 눈에 들어오도록, 굵은 대문자 주위에 여백을 남겼습니다.');
const letters=Array.from(hero.querySelectorAll('path,polygon'),e=>e.cloneNode(true));
letters.forEach(e=>e.removeAttribute('style'));
const play=add('gs-row gs-typeplay','<svg viewBox="96 124 490 150" role="img" aria-label="GREEDY SCENT 가로형과 두 줄형 전환"><g class="gs-first"></g><g class="gs-second"></g></svg>');
play.querySelector('g').append(...letters.slice(0,6));play.querySelector('.gs-second').append(...letters.slice(6));
photo('41','구겨진 금속 튜브에 감긴 그리디센트 라벨');
copy('Scent Selection','기록지에 남기는 첫 번째 선택','시향을 마친 뒤 01부터 36까지의 번호 중 여섯 개를 고릅니다. 종이 브로셔에서 번호를 찾아 동그라미 치는 과정을 화면에 옮겼습니다. 번호를 여섯 개 고르면 선택 순서와 오늘 날짜가 담긴 나만의 향 라벨을 이미지로 저장할 수 있습니다.');
const board=add('gs-row gs-board','<div><small>Choose 6 scents</small><strong>마음에 드는 향료를<br>여섯 개 골라보세요.</strong><div class="gs-line"><i></i></div><output aria-live="polite"></output><canvas hidden width="1440" height="800" role="img"></canvas><a hidden class="gs-save" download>라벨 저장</a><button class="gs-reset" type="button">다시 고르기</button><p style="font-size:13px;color:white;margin-top:20px">웹 체험용 향료 예시로, 실제 매장의 번호와 다를 수 있습니다.</p></div><div class="gs-grid"></div>');
const grid=board.lastElementChild,chosen=new Set(),motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas=board.querySelector('canvas'),save=board.querySelector('.gs-save'),title=board.querySelector('strong'),initial=title.innerHTML;
const scents='레몬 라임 자몽 베르가못 오렌지 유자 민트 바질 로즈마리 녹차 대나무 무화과 장미 재스민 라벤더 네롤리 아이리스 은방울꽃 쑥 바다향 배 복숭아 사과 블랙커런트 시더우드 샌들우드 편백 파촐리 베티버 가죽 앰버 머스크 바닐라 통카빈 코튼 모스'.split(' ');
const named=n=>n+' '+scents[Number(n)-1],preview=document.createElement('img');
preview.className='gs-preview';preview.decoding='async';
function printLabel(nums){
 const ctx=canvas.getContext('2d'),day=new Date().toLocaleDateString('sv-SE');
 ctx.textAlign='left';ctx.fillStyle='#fff';ctx.fillRect(0,0,1440,800);ctx.fillStyle='#000';
 ctx.save();ctx.translate(80,78);ctx.scale(1.55,1.55);ctx.translate(-113,-173);
 letters.forEach(e=>ctx.fill(new Path2D(e.getAttribute('d')||'M'+e.getAttribute('points')+'Z')));ctx.restore();
 ctx.fillRect(80,214,1280,4);ctx.fillRect(80,570,1280,3);
 ctx.font='38px Arial';ctx.fillText('Personal Selection',80,305);ctx.fillText('Date',80,700);ctx.textAlign='right';ctx.fillText(day,1360,700);ctx.textAlign='left';
 ctx.font='bold 48px Pretendard, sans-serif';nums.forEach((n,i)=>ctx.fillText(named(n),80+i%3*430,400+Math.floor(i/3)*100,407));
 preview.alt='나의 향료 '+nums.map(named).join(', ')+' · '+day;
 save.download='Greedy-Scent-'+nums.join('-')+'.png';
 preview.src=save.href=canvas.toDataURL('image/png');
}
function refresh(){
 const nums=Array.from(chosen),done=nums.length===6;
 grid.querySelectorAll('button').forEach(b=>{const on=chosen.has(b.dataset.num);b.setAttribute('aria-pressed',on);b.disabled=done&&!on});
 board.querySelector('.gs-line i').style.width=(nums.length/6*100)+'%';
 board.querySelector('output').textContent=done?'선택한 번호를 다시 누르면 바꿀 수 있어요.':(nums.length?nums.map(named).join(' · ')+'  ('+nums.length+'/6)':'향을 누르면 라벨에 담깁니다.');
 title.innerHTML=done?'나만의 향 라벨이 완성됐어요.':initial;
 save.hidden=!done;if(!done){save.removeAttribute('href');preview.remove();preview.removeAttribute('src')}board.classList.toggle('gs-made',done);
 if(done){printLabel(nums);if(!preview.isConnected)save.before(preview);if(matchMedia('(max-width:720px)').matches)preview.scrollIntoView({behavior:motion?'smooth':'auto',block:'center'})}
}
for(let i=1;i<=36;i++){const b=document.createElement('button');b.type='button';const n=b.dataset.num=String(i).padStart(2,'0');b.innerHTML=n+'<span>'+scents[i-1]+'</span>';b.onclick=()=>{if(chosen.has(n))chosen.delete(n);else if(chosen.size<6)chosen.add(n);refresh()};grid.append(b)}
board.querySelector('.gs-reset').onclick=()=>{chosen.clear();refresh()};refresh();
copy('Blending Guide','한 방울의 차이까지 다시 찾을 수 있도록','기록지 왼쪽에는 시향부터 병에 옮겨 담기까지 열두 단계를 그림과 함께 정리했습니다. 가운데에는 향료 이름과 별점, 두 번의 배합량을 같은 줄에 적습니다. 처음 고른 향과 마지막에 더한 향을 한눈에 비교할 수 있습니다.');
add('gs-row','<a class="gs-paper" href="'+base+'broch.svg" target="_blank" rel="noopener"><img loading="lazy" src="'+base+'broch.svg" alt="시향과 배합 기록지 원본 확대 보기"></a>');
photo('6a','흑백 인물 사진과 그리디센트 워드마크가 실린 펼침면');
copy('Label Design','향을 만든 날과 건네는 사람','프리미엄 디퓨저 라벨은 가는 선으로 세 영역을 나눴습니다. 맨 위에는 브랜드 이름을, 가운데에는 제품명과 용량을 인쇄합니다. 아래쪽은 향의 이름과 날짜, 받는 사람을 직접 쓸 수 있도록 비워 두었습니다.');
add('gs-row gs-board','<div class="gs-sheet"><img loading="lazy" src="'+base+'label.svg" alt="Premium Diffuser 150ml 라벨 원본"></div><div class="gs-ink"><small>Personal Label</small><strong class="gs-en">Labelled<br>Date<br>For</strong>이름을 붙이고, 날짜를 적고,<br>이 향을 받을 사람을 떠올립니다.</div>');
photo('70','흰색 가방과 검은 손잡이, 중앙의 세로 라벨');
copy('Color System','금속과 종이 사이의 회색','라벨 원본의 회색을 기준으로 제품 사진 속 금속의 밝은 면과 종이의 따뜻한 색을 웹용 팔레트로 정리했습니다. 은빛 튜브에는 흰 라벨을 감아 빛이 움직여도 글자가 읽히고, 종이 상자에는 짙은 글씨를 바로 올려 소재의 결을 살렸습니다.');
add('gs-row gs-tones',[['Label Grey','4D4D4D'],['Graphite','262523'],['Silver','CAC9C6'],['Paper','F3F2EE']].map(([n,c],i)=>'<div style="background:#'+c+';color:'+(i<2?'white':'#222')+'">'+n+'<small>#'+c+'</small></div>').join(''));
copy('Typography','손글씨가 들어올 자리를 남긴 활자','웹에서는 굵은 영문 제목에 Manrope를, 한글 설명에 프리텐다드를 조합했습니다. 기록지에서 인쇄한 안내와 직접 쓴 숫자가 구분되듯, 제목과 설명의 굵기 차이로 정보의 순서를 보여 줍니다.');
add('gs-row gs-board','<div class="gs-ink"><small>Manrope · ExtraBold</small><strong class="gs-en">GREEDY SCENT</strong><small>Premium Diffuser &nbsp; 150 ml</small></div><div><small>Pretendard · Bold / Regular</small><strong>오늘의 향을 기록하세요.</strong>각 향의 이름 옆에 별점을 남겨 주세요.</div>');
photo('cd','검은 봉투와 명함, 흰색 종이 카드');
copy('Signage','종이 위의 검은 글자가 벽 위의 그림자로','명함 한쪽에 작게 찍은 이름은 콘크리트 벽에서 두께를 갖습니다. 입체 글자 아래에 생기는 그림자가 시간에 따라 길어지면서, 인쇄물에서 여백으로 남겨 둔 자리에 빛과 질감이 들어옵니다.');
photo('f8','콘크리트 벽의 그리디센트 입체 사인');
if(!motion||!window.IntersectionObserver)return;
const io=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting:on})=>{
if(!on)return;io.unobserve(t);
t.classList.add('gs-run');
if(t===board)grid.querySelectorAll('button').forEach((b,i)=>b.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:420,delay:i*22,fill:'backwards'}));
if(t.classList.contains('gs-tones'))t.querySelectorAll('small').forEach((e,i)=>e.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:650,delay:240+i*130,fill:'backwards'}));
Array.from(t.children).forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:760,delay:i*110,fill:'backwards',easing:'cubic-bezier(.2,.8,.2,1)'}))
}),{threshold:.08});a.querySelectorAll('.gs-row').forEach(el=>io.observe(el));
};