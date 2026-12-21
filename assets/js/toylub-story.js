window.nwToylub=(a,copy)=>{
 a.classList.add('bc-selit','bc-tl');
 const style=document.createElement('style');
 style.textContent=`
.bc-tl .tl-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(12px,1.4vw,24px);margin-bottom:clamp(12px,1.4vw,24px);width:100%;overflow:hidden}
.tl-row>:only-child{grid-column:1/-1}
.bc-tl .tl-row :is(img,svg),.bc-tl .nw-work-hero svg{display:block;width:100%;height:auto}
.bc-tl .nw-work-hero{aspect-ratio:16/9;background:#a6c6e5;overflow:hidden}
.bc-tl .tl-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.tl-grid svg,.tl-grid img{aspect-ratio:214.63/289.24}
.tl-color{display:flex;color:#182e42;min-height:clamp(122px,16vw,250px);box-shadow:inset 0 0 0 1px #e4ebf0}
.tl-color span{flex:1;padding:3%;align-content:end;font:500 clamp(11px,1.1vw,16px)/1.6 Arial}
@media(max-width:700px){.bc-tl .tl-row{grid-template-columns:1fr}.bc-tl .tl-grid{grid-template-columns:1fr}}
@media(prefers-reduced-motion:no-preference){
.tl-in .tl-glyph{transform-box:fill-box;transform-origin:center bottom;animation:tlStep 5.2s calc(var(--i)*.095s) cubic-bezier(.35,0,.25,1) infinite}
.tl-in circle{animation:tlDot 5.2s ease-in-out infinite}
.tl-in img,.tl-in .tl-color span{animation:tlOpen .9s ease-out both}
.tl-in img:nth-child(even),.tl-in .tl-color span:nth-child(2){animation-delay:.15s}
.tl-in .tl-color span:last-child{animation-delay:.3s}
@keyframes tlOpen{from{opacity:0;clip-path:inset(8% 0 0)}to{opacity:1;clip-path:inset(0)}}
@keyframes tlStep{0%,24%,100%{transform:none}7%{transform:translateY(-5px) rotate(-5deg)}14%{transform:scale(1.05,.91)}18%{transform:scale(.98,1.03)}}
@keyframes tlDot{0%,34%,100%{transform:none}9%{transform:translateY(-12px)}16%{transform:translateY(1px)}23%{transform:translateY(-5px)}}
}`;a.append(style);
 const hero=a.querySelector('.nw-work-hero');if(hero)hero.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 810" role="img" aria-label="TOYLUB"><rect width="1440" height="810" fill="#A6C6E5"/><g fill="white" transform="translate(720 405) scale(3.45) translate(126.9 -144.65)"><g class="tl-glyph" style="--i:0"><path d="M-186.77,148.19v-8.8h18.74v8.8h-4.97v9.95h-8.8v-9.95h-4.97Z"/></g><g class="tl-glyph" style="--i:1"><path d="M-157.93,139.39c-5.17,0-9.37,4.19-9.37,9.37s4.19,9.37,9.37,9.37,9.37-4.2,9.37-9.37c0-5.18-4.19-9.37-9.37-9.37ZM-157.93,150.46c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7Z"/></g><g class="tl-glyph" style="--i:2"><path d="M-137.96,139.39v5.7c0,.55-.44.99-.99.99s-.99-.44-.99-.99v-5.7h-9.8l6.39,11.11v7.64h8.79v-7.64l6.39-11.11h-9.8Z"/></g><g class="tl-glyph" style="--i:3"><path d="M-126.89,139.39h8.8v9.95h9.95v8.79h-18.74v-18.74Z"/></g><g class="tl-glyph" style="--i:4"><path d="M-96.68,139.39v9.25c0,.55-.44.99-.99.99s-.99-.44-.99-.99v-9.25h-8.38v9.37h0c0,5.18,4.2,9.37,9.37,9.37s9.37-4.2,9.37-9.37v-9.37h-8.38Z"/></g><g class="tl-glyph" style="--i:5"><path d="M-66.94,144.24h0c0-2.68-2.17-4.85-4.85-4.85h-13.9v18.74h13.9c2.68,0,4.85-2.17,4.85-4.85,0-2.06-1.29-3.82-3.11-4.52,1.82-.7,3.11-2.46,3.11-4.52ZM-74.62,153.29c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7ZM-74.62,147.35c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7Z"/></g><circle cx="-157.93" cy="133.33" r="2.23"/></g></svg>';
 const row=(html,cls='')=>{const d=document.createElement('div');d.className='tl-row '+cls;d.innerHTML=html;a.append(d)};
 const img=(i,alt)=>'<img loading="lazy" decoding="async" src="/assets/images/toylub/'+i+'.webp" alt="'+alt+'" width="'+(String(i).startsWith('b')?1073:1248)+'" height="'+(String(i).startsWith('b')?1446:832)+'">';
 copy('Overview','욕실 선반 위에 놓인 작은 블록','토일럽은 가족이 함께 쓰는 헤어 앤 바디 워시를 중심으로 한 스킨케어 브랜드입니다.\n머리부터 몸까지 한 병으로 씻는 간단한 사용법을 떠올리며, 멀리서도 금방 알아볼 수 있게 여섯 글자를 굵고 짧게 그렸습니다.\n파란 용기에는 흰 글자를, 흰 용기에는 파란 글자를 얹어 두 제품이 한 쌍으로 보이게 했습니다.');
 row(img('studio1','투명한 받침 위에 놓인 토일럽 펌프 용기 두 개'));
 copy('Wordmark','O 위에 떠 있는 작은 거품','T와 L은 직각으로 맞물리는 블록처럼, O와 B는 모서리를 둥글게 깎은 조각처럼 그렸습니다.\nO의 작은 구멍 위에 점 하나를 띄워 물 위로 올라오는 거품을 표현했습니다.\n글자를 하나씩 떼어 놓아도 점이 있는 O가 패턴 속에서 이름을 떠올리게 합니다.');
 row(img('studio2','투명한 받침 위에 세운 입체 TOYLUB 글자'));
 row('<svg viewBox="-234.17 0 214.63 289.24" role="img" aria-label="토일럽 블루 워드마크" style="background:white;fill:#90b4db;box-shadow:inset 0 0 0 1px #edf1f5"><g class="tl-glyph" style="--i:0"><path d="M-186.77,148.19v-8.8h18.74v8.8h-4.97v9.95h-8.8v-9.95h-4.97Z"/></g><g class="tl-glyph" style="--i:1"><path d="M-157.93,139.39c-5.17,0-9.37,4.19-9.37,9.37s4.19,9.37,9.37,9.37,9.37-4.2,9.37-9.37c0-5.18-4.19-9.37-9.37-9.37ZM-157.93,150.46c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7Z"/></g><g class="tl-glyph" style="--i:2"><path d="M-137.96,139.39v5.7c0,.55-.44.99-.99.99s-.99-.44-.99-.99v-5.7h-9.8l6.39,11.11v7.64h8.79v-7.64l6.39-11.11h-9.8Z"/></g><g class="tl-glyph" style="--i:3"><path d="M-126.89,139.39h8.8v9.95h9.95v8.79h-18.74v-18.74Z"/></g><g class="tl-glyph" style="--i:4"><path d="M-96.68,139.39v9.25c0,.55-.44.99-.99.99s-.99-.44-.99-.99v-9.25h-8.38v9.37h0c0,5.18,4.2,9.37,9.37,9.37s9.37-4.2,9.37-9.37v-9.37h-8.38Z"/></g><g class="tl-glyph" style="--i:5"><path d="M-66.94,144.24h0c0-2.68-2.17-4.85-4.85-4.85h-13.9v18.74h13.9c2.68,0,4.85-2.17,4.85-4.85,0-2.06-1.29-3.82-3.11-4.52,1.82-.7,3.11-2.46,3.11-4.52ZM-74.62,153.29c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7ZM-74.62,147.35c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7Z"/></g><circle cx="-157.93" cy="133.33" r="2.23"/></svg>'+img('b1','거품 위의 흰색 로고')+img('b2','물결 위로 흩어진 여섯 글자')+'<svg viewBox="-234.17 0 214.63 289.24" role="img" aria-label="토일럽 화이트 워드마크" style="background: #a6c6e5;fill:white;box-shadow:none"><g class="tl-glyph" style="--i:0"><path d="M-186.77,148.19v-8.8h18.74v8.8h-4.97v9.95h-8.8v-9.95h-4.97Z"/></g><g class="tl-glyph" style="--i:1"><path d="M-157.93,139.39c-5.17,0-9.37,4.19-9.37,9.37s4.19,9.37,9.37,9.37,9.37-4.2,9.37-9.37c0-5.18-4.19-9.37-9.37-9.37ZM-157.93,150.46c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7Z"/></g><g class="tl-glyph" style="--i:2"><path d="M-137.96,139.39v5.7c0,.55-.44.99-.99.99s-.99-.44-.99-.99v-5.7h-9.8l6.39,11.11v7.64h8.79v-7.64l6.39-11.11h-9.8Z"/></g><g class="tl-glyph" style="--i:3"><path d="M-126.89,139.39h8.8v9.95h9.95v8.79h-18.74v-18.74Z"/></g><g class="tl-glyph" style="--i:4"><path d="M-96.68,139.39v9.25c0,.55-.44.99-.99.99s-.99-.44-.99-.99v-9.25h-8.38v9.37h0c0,5.18,4.2,9.37,9.37,9.37s9.37-4.2,9.37-9.37v-9.37h-8.38Z"/></g><g class="tl-glyph" style="--i:5"><path d="M-66.94,144.24h0c0-2.68-2.17-4.85-4.85-4.85h-13.9v18.74h13.9c2.68,0,4.85-2.17,4.85-4.85,0-2.06-1.29-3.82-3.11-4.52,1.82-.7,3.11-2.46,3.11-4.52ZM-74.62,153.29c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7ZM-74.62,147.35c-.94,0-1.7-.76-1.7-1.7s.76-1.7,1.7-1.7,1.7.76,1.7,1.7-.76,1.7-1.7,1.7Z"/></g><circle cx="-157.93" cy="133.33" r="2.23"/></svg>'+img('b3','물방울 심볼과 흰색 로고')+img('b4','펌프 용기와 하늘색 로고'),'tl-grid');
 copy('Color System','거품의 흰색과 물빛의 두 가지 농도','넓은 면에는 밝은 파우더 블루를 깔고 흰색 로고를 얹었습니다.\n흰 용기와 종이 위에서는 파란색을 한 톤 짙게 써서 두꺼운 획과 작은 점이 함께 보이도록 했습니다.');
 row('<div class="tl-color"><span style="background:#90B4DB">#90B4DB</span><span style="background:#A6C6E5">#A6C6E5</span><span>#FFFFFF</span></div>');
 row(img('studio6','흰 거품과 파우더 블루 바탕 위의 워드마크'));
 row(img('studio5','햇빛이 비치는 욕실 창가에서 펌프 용기를 집는 손'));
 copy('Packaging','상자를 돌리면 흩어지는 글자','앞면에는 이름을 한 줄로 모아 두고, 옆면에서는 여섯 글자를 떼어 간격을 넓혔습니다.\n작은 원형 스티커에서는 이 패턴이 가장자리에서 잘리도록 배치했습니다.\n상자를 열거나 스티커를 떼는 동안 같은 글자가 다른 모습으로 나타납니다.');
 row(img('studio4','창가에 세운 파란색 단상자와 흰색 단상자, 펌프 용기'));
 row(img(10,'알파벳 패턴 원형 스티커와 명함')+img(2,'상자와 용기, 카드에 적용한 그래픽'));
 copy('Application','수건에 수놓은 이름, 간판에 올린 이름','흰 수건에는 파란 실로 여섯 글자를 수놓고, 쇼핑백에는 같은 이름을 흰색으로 남겼습니다.\n작은 자수에서 매장 간판까지 크기가 달라져도 O 위에 떠 있는 점은 또렷하게 보이도록 여백을 두었습니다.');
 row(img('studio3','토일럽 자수 수건과 파란 쇼핑백, 인쇄물'));
 row(img(11,'토일럽 매장 외관과 간판'));
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('tl-in');else if(!e.target.querySelector('img'))e.target.classList.remove('tl-in')}));
 a.querySelectorAll('.tl-row,.nw-work-hero').forEach(x=>io.observe(x));
};