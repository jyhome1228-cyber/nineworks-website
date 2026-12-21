window.nwEat=(article,copy)=>{
 article.classList.add('bc-selit','bc-eat');
 const style=document.createElement('style');
 style.textContent=`
.bc-eat .eat-row{display:grid;width:100%;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(12px,1.4vw,22px);margin-bottom:clamp(12px,1.4vw,22px)}
.eat-row>:only-child{grid-column:1/-1}
.eat-row img{display:block;width:100%;height:auto}
.eat-stage{aspect-ratio:3/2;display:grid;place-items:center;background:#fff6eb;color:#bd796b;overflow:hidden}
.eat-stage svg{width:52%;fill:currentColor;overflow:visible}
.eat-stage+.eat-stage{background:#bd796b;color:#fff}
.eat-stage+.eat-stage svg{width:55%}
.eat-head{transform-origin:254px 141px}.eat-tail{transform-origin:187px 273px}
.eat-color{display:grid;grid-template-columns:repeat(3,1fr);color:#565776}
.eat-color span{padding:clamp(9px,2vw,24px);min-height:clamp(90px,13vw,170px);display:flex;flex-direction:column;justify-content:space-between;font-size:clamp(12px,1.15vw,16px)}
.eat-color span:first-child{background:#565776;color:white}.eat-color span:nth-child(2){background:#bd796b;color:white}.eat-color span:last-child{background:#fff6eb}
@media(max-width:700px){.bc-eat .eat-row{grid-template-columns:1fr}}
@media(prefers-reduced-motion:no-preference){
.eat-on .eat-head{animation:eatLook 4s ease-in-out infinite}
.eat-on .eat-tail{animation:eatWag 2s ease-in-out infinite}
.eat-on .eat-word>*{transform-origin:center;transform-box:fill-box;animation:eatType 4s var(--delay) infinite}
.eat-seen img,.eat-seen .eat-color span{animation:eatUp .85s cubic-bezier(.2,.7,.2,1) backwards}
.eat-seen img+img,.eat-seen .eat-color span:nth-child(2){animation-delay:.12s}
.eat-seen .eat-color span:last-child{animation-delay:.24s}
@keyframes eatLook{0%,32%,80%,100%{transform:rotate(0)}45%,66%{transform:rotate(-13deg)}}
@keyframes eatWag{0%,42%,100%{transform:rotate(0)}8%,24%{transform:rotate(21deg)}16%,32%{transform:rotate(-10deg)}}
@keyframes eatType{0%,28%,100%{transform:translateY(0)}12%{transform:translateY(-14px)}}
@keyframes eatUp{from{opacity:0;transform:translateY(14px);clip-path:inset(0 0 12%)}to{clip-path:inset(0)}}
}`;
 style.textContent+=`
.bc-eat .eat-hero{display:grid;place-items:center;aspect-ratio:16/9;background:white;box-shadow:inset 0 0 0 1px #eee;width:100%;margin:0 0 var(--space);overflow:hidden}
.eat-hero svg{width:29%;fill:#BD796B;overflow:visible}
@media(max-width:700px){.eat-hero svg{width:38%}}
@media(prefers-reduced-motion:no-preference){
.eat-on.eat-hero svg{animation:eatOpen .75s ease-out both}
.eat-on .eat-word>:is(:first-child,:nth-child(3)){animation:eatDot 4s var(--delay) ease-in-out infinite}
.eat-on .eat-word>:nth-child(2){animation:eatSlash 4s ease-in-out infinite}
@keyframes eatOpen{from{opacity:0;transform:translateY(9px)}}
@keyframes eatDot{0%,25%,100%{transform:none}10%{transform:translateY(-24px) scale(.9)}18%{transform:scale(1.09,.93)}}
@keyframes eatSlash{0%,34%,100%{transform:none}14%{transform:rotate(16deg)}}
}`;
 article.append(style);
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.classList.toggle('eat-on',e.isIntersecting);if(e.isIntersecting)e.target.classList.add('eat-seen')}));
 const cover=article.querySelector('.nw-work-hero');
 if(cover){
  cover.classList.add('eat-hero');
  cover.innerHTML='<svg viewBox="154 96 375 185" role="img" aria-label="퍼센트잇"><g class="eat-tail"><polygon points="188.5 274.39 156.9 257.64 157.08 226.86 188.5 274.39"/></g><polygon points="218.7 275.84 190.68 275.86 178.96 257.78 182.91 215.48 205.75 181.55 226.82 218.28 246.94 252.64 245.53 261.75 218.7 275.84"/><path d="M221.35,166.49l21.77-34.41c-.02,2.39-.35,4.11-.71,6.09l14.7,9.13,21.22-17.73,7.42,14.84-5.76,62.65-58.63-40.57Z"/><polygon points="239.72 238.64 206.38 180.68 220.62 167.11 279.87 208.28 239.72 238.64"/><polygon points="268.62 276.02 255.74 227.86 279.77 209.76 276.15 275.75 268.62 276.02"/><polygon points="242.82 275.9 221.35 275.69 235.98 267.76 242.65 271.78 242.82 275.9"/><path d="M284.83,275.87l-7.82.03.41-7.47,6.78,3.59c.26.72.4,1.81.63,3.85Z"/><g class="eat-head"><polygon points="257.02 146.07 243.64 137.84 247.93 110.69 263.89 99.32 277.94 128.69 257.02 146.07"/><polygon points="297.31 112.6 286.31 143.27 265.08 99.52 284.81 99.46 297.31 112.6"/><polygon points="316.2 128.81 313.44 139.97 287.29 143.47 297.21 115.94 311.08 121.44 316.2 128.81"/><polygon points="317.99 123.82 316.44 127.82 312.4 122.15 317.99 123.82"/></g><g class="eat-word"><path d="M344.22,226.84c0,8.19-6.64,14.83-14.83,14.83s-14.83-6.64-14.83-14.83,6.64-14.83,14.83-14.83,14.83,6.64,14.83,14.83ZM337.6,226.87c0-4.54-3.68-8.21-8.21-8.21s-8.21,3.68-8.21,8.21,3.68,8.21,8.21,8.21,8.21-3.68,8.21-8.21Z"/><path d="M334.04,276.43l-8.05.08,36.33-63.93c2.54-.3,4.84-.29,7.72.31l-35.99,63.53Z"/><path d="M382.33,262.38c0,8.18-6.63,14.81-14.81,14.81s-14.81-6.63-14.81-14.81,6.63-14.81,14.81-14.81,14.81,6.63,14.81,14.81ZM375.75,262.34c0-4.53-3.67-8.2-8.2-8.2s-8.2,3.67-8.2,8.2,3.67,8.2,8.2,8.2,8.2-3.67,8.2-8.2Z"/><path d="M420.95,261.76l12.03.02c-5.14,14.58-22.41,19.54-34.39,12.45-12.77-7.56-15.47-25.09-5.8-36.3,7.84-9.09,21.58-10.68,31.28-3.77,7.93,5.64,11.28,15.22,9.83,24.7l-35.04.07c1.72,5.38,6.58,8.09,11.81,8.01,3.98-.06,7.8-1.13,10.27-5.17ZM422.59,248.22c-2.09-5.63-6.99-8.11-12.39-7.88s-9.89,2.69-11.65,7.92l24.04-.04Z"/><path d="M489.82,277.29l-10.22.26-.14-6.84c-3.27,3.46-7.14,5.52-11.82,6.36-11.58,2.08-22.6-3.93-26.92-14.97-4.07-10.39-.13-22.13,9.02-28.14s21.21-5.24,29.69,2.84l.19-6.89h10.19s.01,47.39.01,47.39ZM475.87,253.75c0-7.24-5.87-13.11-13.11-13.11s-13.11,5.87-13.11,13.11,5.87,13.11,13.11,13.11,13.11-5.87,13.11-13.11Z"/><polygon points="514.12 277.54 503.65 277.52 503.65 240.35 494.28 240.33 494.29 229.83 503.64 229.82 503.64 212.49 514.11 212.43 514.11 229.82 523.58 229.82 523.57 240.34 514.11 240.37 514.12 277.54"/></g></svg>';
  cover.querySelectorAll('.eat-word>*').forEach((x,i)=>x.style.setProperty('--delay',(.65+i*.1)+'s'));
  io.observe(cover);
 }
 const row=html=>{const r=document.createElement('div');r.className='eat-row';r.innerHTML=html;article.append(r);io.observe(r);return r};
 const img=(i,alt)=>'<img loading="lazy" decoding="async" width="'+(i===3?1614:i===4?1385:1536)+'" height="'+(i===3?516:i===4?1085:1024)+'" src="/assets/images/eat/eat-'+i+'.webp" alt="'+alt+'">';
 copy('Overview','한 그릇에 담긴 비율','반려견이 오늘 어떤 재료를 먼저 골라 먹는지, 어제와 달리 그릇에 남긴 것은 없는지 살피는 일에서 퍼센트잇이 시작됩니다.\n같은 메뉴라도 반려견의 나이와 생활 리듬, 좋아하는 식재료에 따라 한 끼의 구성이 달라집니다.\n먹는다는 뜻의 eat 앞에 퍼센트 기호를 붙여 각자에게 맞는 조합을 찾는다는 뜻을 담았습니다.');
 row(img(5,'반려견 앞에 자연식을 놓아 주는 보호자'));
 copy('Brand Identity','기다리는 자세를 그린 심볼','밥그릇을 앞에 두고 고개를 살짝 들어 보호자를 바라보는 강아지입니다.\n접힌 귀와 곧게 뻗은 앞발, 바닥에 닿은 꼬리를 작은 다각형으로 나눴습니다.\n한 조각씩 색을 바꿀 수 있는 이 구조는 포장지를 채우는 패턴의 바탕이 됩니다.');
 row('<div class="eat-stage"><svg viewBox="80 52 315 274" role="img" aria-label="고개를 들고 꼬리를 흔드는 강아지 심볼"><g class="eat-tail"><polygon points="188.5 274.39 156.9 257.64 157.08 226.86 188.5 274.39"/></g><polygon points="218.7 275.84 190.68 275.86 178.96 257.78 182.91 215.48 205.75 181.55 226.82 218.28 246.94 252.64 245.53 261.75 218.7 275.84"/><path d="M221.35,166.49l21.77-34.41c-.02,2.39-.35,4.11-.71,6.09l14.7,9.13,21.22-17.73,7.42,14.84-5.76,62.65-58.63-40.57Z"/><polygon points="239.72 238.64 206.38 180.68 220.62 167.11 279.87 208.28 239.72 238.64"/><polygon points="268.62 276.02 255.74 227.86 279.77 209.76 276.15 275.75 268.62 276.02"/><polygon points="242.82 275.9 221.35 275.69 235.98 267.76 242.65 271.78 242.82 275.9"/><path d="M284.83,275.87l-7.82.03.41-7.47,6.78,3.59c.26.72.4,1.81.63,3.85Z"/><g class="eat-head"><polygon points="257.02 146.07 243.64 137.84 247.93 110.69 263.89 99.32 277.94 128.69 257.02 146.07"/><polygon points="297.31 112.6 286.31 143.27 265.08 99.52 284.81 99.46 297.31 112.6"/><polygon points="316.2 128.81 313.44 139.97 287.29 143.47 297.21 115.94 311.08 121.44 316.2 128.81"/><polygon points="317.99 123.82 316.44 127.82 312.4 122.15 317.99 123.82"/></g></svg></div><div class="eat-stage"><svg viewBox="310 200 222 90" class="eat-word" role="img" aria-label="퍼센트잇 영문 로고"><path d="M344.22,226.84c0,8.19-6.64,14.83-14.83,14.83s-14.83-6.64-14.83-14.83,6.64-14.83,14.83-14.83,14.83,6.64,14.83,14.83ZM337.6,226.87c0-4.54-3.68-8.21-8.21-8.21s-8.21,3.68-8.21,8.21,3.68,8.21,8.21,8.21,8.21-3.68,8.21-8.21Z"/><path d="M334.04,276.43l-8.05.08,36.33-63.93c2.54-.3,4.84-.29,7.72.31l-35.99,63.53Z"/><path d="M382.33,262.38c0,8.18-6.63,14.81-14.81,14.81s-14.81-6.63-14.81-14.81,6.63-14.81,14.81-14.81,14.81,6.63,14.81,14.81ZM375.75,262.34c0-4.53-3.67-8.2-8.2-8.2s-8.2,3.67-8.2,8.2,3.67,8.2,8.2,8.2,8.2-3.67,8.2-8.2Z"/><path d="M420.95,261.76l12.03.02c-5.14,14.58-22.41,19.54-34.39,12.45-12.77-7.56-15.47-25.09-5.8-36.3,7.84-9.09,21.58-10.68,31.28-3.77,7.93,5.64,11.28,15.22,9.83,24.7l-35.04.07c1.72,5.38,6.58,8.09,11.81,8.01,3.98-.06,7.8-1.13,10.27-5.17ZM422.59,248.22c-2.09-5.63-6.99-8.11-12.39-7.88s-9.89,2.69-11.65,7.92l24.04-.04Z"/><path d="M489.82,277.29l-10.22.26-.14-6.84c-3.27,3.46-7.14,5.52-11.82,6.36-11.58,2.08-22.6-3.93-26.92-14.97-4.07-10.39-.13-22.13,9.02-28.14s21.21-5.24,29.69,2.84l.19-6.89h10.19s.01,47.39.01,47.39ZM475.87,253.75c0-7.24-5.87-13.11-13.11-13.11s-13.11,5.87-13.11,13.11,5.87,13.11,13.11,13.11,13.11-5.87,13.11-13.11Z"/><polygon points="514.12 277.54 503.65 277.52 503.65 240.35 494.28 240.33 494.29 229.83 503.64 229.82 503.64 212.49 514.11 212.43 514.11 229.82 523.58 229.82 523.57 240.34 514.11 240.37 514.12 277.54"/></svg></div>').querySelectorAll('.eat-word>*').forEach((part,i)=>part.style.setProperty('--delay',i*.105+'s'));
 row(img(2,'건물 입구의 퍼센트잇 간판')+img(8,'유리창에 흰색으로 적용한 강아지 로고'));
 copy('Color System','멀리서 보이는 무늬와 가까이서 읽는 이름','포장 상단에는 코랄과 푸른빛이 도는 보라색을 번갈아 놓았습니다.\n가까이 다가가면 색면 사이에서 같은 방향을 바라보는 강아지가 보입니다.\n복잡한 패턴 위에서도 제품명이 또렷하도록 라벨 주변에는 밝은 크림색 여백을 남겼습니다.');
 row('<div class="eat-color"><span>Ink<b>#565776</b></span><span>Coral<b>#BD796B</b></span><span>Cream<b>#FFF6EB</b></span></div>');
 row(img(7,'강아지 패턴을 적용한 데일리 밀 파우치와 캔'));
 copy('Label System','매일 먹는 식사와 생일에 주는 특별식','매일 꺼내는 Daily Meal과 생일에 준비하는 Birthday Special은 보호자가 포장을 고르는 순간부터 다릅니다.\n특별식 라벨에는 강아지 아래에 생일 메뉴의 이름을 한 줄로 크게 넣고, 그 아래에는 원재료와 급여 정보를 모았습니다.\n테두리의 색 조합이 바뀌어도 필요한 정보는 같은 자리에서 찾을 수 있습니다.');
 row(img(3,'버스데이 스페셜 라벨의 세 가지 배색'));
 row(img(10,'파우치와 트레이에 적용한 생일 특별식 라벨'));
 copy('Application','매장에서 집으로 이어지는 한 끼','매장에 들어서면 먼저 벽에 걸린 강아지와 눈이 마주칩니다.\n상담 테이블 위의 작은 명함과 봉투에는 같은 실루엣을 한 번만 찍고, 제품 포장에는 여러 번 반복했습니다.\n집에 돌아와 포장을 열 때에도 매장에서 만난 강아지를 다시 발견할 수 있습니다.');
 row(img(0,'반려견과 함께 방문한 퍼센트잇 매장'));
 row(img(4,'퍼센트잇 명함과 봉투, 패턴 인쇄물 및 제품 라벨'));
}