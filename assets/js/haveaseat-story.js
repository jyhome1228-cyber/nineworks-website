window.nwSeatCase=({article,hero,meta,copy})=>{
 hero?.remove();
 const root='/assets/images/haveaseat/';
 const style=document.createElement('style');
 style.textContent=`
 .seat-panel{display:flex;align-items:center;justify-content:center;aspect-ratio:16/9;background:#4B443E;overflow:hidden;color:white}
 .seat-panel img{width:46%;display:block}
 .seat-panel.light{background:#DFDDD7;color:#4B443E}
 .seat-panel.light img{width:16%}
 .seat-panel.type{font:500 clamp(15px,2vw,32px)/1.7 Pretendard,sans-serif;text-align:center}
 .seat-panel span{align-self:stretch;flex:1;display:flex;align-items:end;padding:3% 2%;font:12px/1.6 Arial}
 .seat-photo{margin:0;overflow:hidden}
 .seat-photo img{display:block;width:100%;height:auto}
 @media(max-width:760px){.seat-panel.colors{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}.seat-panel span{padding:8%}}
 @media(prefers-reduced-motion:no-preference){
 .seat-active img,.seat-active span,.seat-active div{animation:seatRise 6s infinite both cubic-bezier(.2,.65,.3,1)}
 .seat-active span{animation-delay:var(--delay)}
 .seat-active.seat-photo img{animation:seatFocus 10s ease-in-out infinite}
 @keyframes seatRise{0%,100%{opacity:.45;transform:translateY(7px)}18%,84%{opacity:1;transform:none}}
 @keyframes seatFocus{50%{transform:scale(1.025)}}}`;
 article.append(style);
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('seat-active',e.isIntersecting)));
 function panel(cls,html){
  const el=document.createElement('div');el.className='seat-panel '+cls;el.innerHTML=html;article.append(el);observer.observe(el);return el
 }
 function photo(id,alt){
  const f=document.createElement('figure');f.className='seat-photo';
  f.innerHTML='<img loading="lazy" width="1500" height="1061" src="'+root+id+'.jpg" alt="'+alt+'">';
  article.append(f);observer.observe(f)
 }
 meta.before(panel('mark','<img src="'+root+'logo-safe.svg" alt="have a seat">'));
 copy('Overview','한 테이블, 서로 다른 풍경','해버싯은 카페와 레스토랑에 어울리는 가구를 제안합니다. 한 테이블에 마주 앉은 두 사람은 같은 공간에서 서로 다른 풍경을 봅니다. 해버싯의 브랜드 미션은 이처럼 가구가 공간과 사람, 각자의 시선을 연결하는 순간에서 출발합니다.');
 photo('02','원형 테이블을 사이에 두고 마주 보는 의자');
 copy('Brand Concept','앉는 자리에서 바라본 가구','테이블을 옆에서 바라보면 둥근 상판은 가느다란 선으로 보입니다. 의자의 등받이와 좌판은 그 옆에서 하나의 윤곽을 이룹니다. 이 단순한 실루엣을 브랜드 이름의 첫 글자와 연결했습니다.');
 photo('03','테이블과 의자의 옆모습');
 copy('Visual Identity','의자를 닮은 소문자 h','소문자 h의 세로획은 등받이를, 길게 뻗은 가로획은 좌판을 떠올리게 합니다. 그 위의 작은 점은 자리에 앉은 사람을 연상시킵니다. 기본 로고는 가로 120px 이상으로 사용하고 좁은 면에서는 35px 이상의 심볼을 사용합니다.');
 panel('light','<img src="'+root+'symbol.svg" alt="해버싯 심볼">');
 copy('Typography','짧은 인사와 제품 정보','로고는 원본의 자간과 비례를 유지합니다. 제품명과 치수에는 한글과 숫자를 함께 읽기 쉬운 Pretendard Medium을 제안합니다. 아래는 화면용 조판 예시입니다.');
 panel('type','<div>Have a seat<br>테이블과 의자　01 02 03</div>');
 copy('Color System','목재와 금속 사이의 색','주색은 깊은 갈색입니다. 나무의 온기를 담은 갈색과 밝기가 다른 회색 두 가지를 보조색으로 정했습니다. 어두운 바탕에는 흰 로고를 얹어 가느다란 획까지 또렷하게 보이도록 했습니다.');
 panel('colors',['4B443E','AB8F76','C8C2B9','DFDDD7'].map((hex,i)=>'<span style="--delay:'+i*.14+'s;background:#'+hex+';color:'+(i?'#171411':'white')+'">#'+hex+'<br>'+hex.match(/../g).map(x=>parseInt(x,16)).join(' · ')+'</span>').join(''));
 photo('22','밝은 나무와 어두운 프레임을 대비시킨 가구 연출');
 copy('Poster Series','거리에 따라 달라지는 시선','포스터 세 장에는 공간과 가구, 소재를 서로 다른 거리에서 담았습니다. 한 걸음씩 가까워질수록 공간의 구도에서 표면에 닿는 빛으로 시선이 옮겨 갑니다. 사진의 밝기에 맞춰 로고와 문구의 대비를 조절했습니다.');
 photo('23','해버싯 브랜드 포스터 세 종');
 copy('Packaging','상자를 열기 전 만나는 인사','가구가 도착하면 고객은 포장 상자부터 마주합니다. 상자의 넓은 면에는 브랜드 이름을 세로로 놓았습니다. 테이프에는 작은 표식을 반복해 좁은 폭에서도 해버싯을 알아볼 수 있게 했습니다.');
 photo('24','해버싯 배송 상자와 포장 테이프 목업');
};
