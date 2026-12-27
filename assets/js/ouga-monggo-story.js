// OUGA × MONGGO — existing collaboration artwork; web presentation specifications are proposed from its visual materials.
(()=>{
 const photos=[["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/34776e47646ad.png",1536,1024,"팝업 시음 바와 협업 상품을 함께 보여주는 장면"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/9ebc9a27fd0ce.png",1448,1086,"노란 쇼핑백과 외부 입간판 적용 이미지"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d3073409e6818.png",1536,1024,"노란 포스터와 매장 입구 적용 이미지"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/5f3f8d96bbbc6.png",1470,1070,"먹산수 그래픽이 적용된 상품 진열 공간"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/6f02a7eb74e9d.jpeg",3000,2000,"기존 협업 로고 및 노란색 브랜드 그래픽"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/7c9a5d05ea2cb.png",1536,1024,"스태프 유니폼과 쇼핑백"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/fc82186b3dd9b.png",1470,1070,"몽고간장 병과 팝업 전용 컵"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/60bc47dd0eb3a.png",1470,1070,"시음잔, 안내물과 베이커리 진열"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d7162df72a59a.jpeg",3000,2250,"협업 로고를 적용한 원형 코스터"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/7ca98e1a63859.jpeg",3000,2000,"노란색 컵 슬리브"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/629e6b80260d9.jpeg",3000,2000,"협업 메뉴와 노란색 리플렛"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/b76aa51463864.jpeg",3000,2200,"외벽에 적용된 포스터 시리즈"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/0a7834ea8354a.jpeg",3000,2200,"먹산수 그래픽이 적용된 가로형 배너"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/1744ba79dc061.jpeg",3000,2000,"노란 쇼핑백과 협업 로고"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d3aa6148b506c.jpeg",3000,2250,"팝업 원형 그래픽과 양쪽 브랜드 표식"],["https://cdn.imweb.me/upload/S2023030963558ef55ba8e/994da350f09cc.png",1536,1024,"포스터, 패키지, 컵과 코스터를 함께 정리한 전체 비주얼"]];
 const root='/assets/images/ouga-x-monggo/';
 const logo=(cls='',alt='오우가 × 몽고간장 협업 로고')=>`<img class="${cls}" src="${root}logo-primary.svg" width="1265" height="884" alt="${alt}" decoding="async">`;
 const css=`
 #main .bc.bc-om{container-type:inline-size;--om-yellow:#FDDC01;--om-ink:#271513;--om-red:#DE1E19;--om-gap:clamp(9px,1vw,16px);--om-sans:Pretendard,'Apple SD Gothic Neo','Noto Sans KR',Arial,sans-serif;--om-serif:'Noto Serif KR','Noto Serif CJK KR',Batang,serif;min-width:0}
 #main .bc-om>.om{width:100%;max-width:none;display:block;min-width:0;box-sizing:border-box;margin:0 0 var(--om-gap)}
 #main .bc-om>.om-cover{display:grid;place-items:center;background:var(--om-yellow);aspect-ratio:3/2;overflow:hidden}
 #main .bc-om .om-cover img{display:block;width:36%;height:auto;max-width:none;max-height:none;margin:0}
 #main .bc-om>.bc-copy{color:var(--om-ink)}
 #main .bc-om>.bc-copy h3{font-weight:600;letter-spacing:-.035em;line-height:1.45}
 #main .bc-om>.bc-copy h2,#main .bc-om>.bc-copy p{font-family:var(--om-sans);letter-spacing:-.03em}
 #main .bc-om>.om-row{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--om-gap)}
 #main .bc-om>.om-pair{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
 #main .bc-om .om-row figure{width:100%;margin:0;min-width:0;overflow:hidden;background:#f6f6f6}
 #main .bc-om .om-row img{display:block;width:100%;height:auto;max-width:none;max-height:none;object-fit:contain;margin:0;border:0;border-radius:0}
 #main .bc-om .om-pair.om-four img{aspect-ratio:4/3;object-fit:contain}
 #main .bc-om .om-pair.om-three img{aspect-ratio:3/2;object-fit:contain}
 #main .bc-om>.om-identity{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--om-gap)}
 .bc-om .om-logo-sheet{aspect-ratio:3/2;position:relative;display:grid;place-items:center;box-sizing:border-box;min-width:0;overflow:hidden}
 .bc-om .om-logo-sheet:first-child{border:1px solid #dedede;background:#fff;color:var(--om-ink)}
 .bc-om .om-logo-sheet:last-child{background:var(--om-yellow);color:var(--om-ink)}
 .bc-om .om-guide{width:58%;aspect-ratio:1.5;position:relative;display:grid;place-items:center;border:1px dashed #a6a6a6;box-sizing:border-box}
 .bc-om .om-guide:before,.bc-om .om-guide:after{content:'';position:absolute;border:1px solid #d9d9d9;pointer-events:none}
 .bc-om .om-guide:before{inset:15% 0;border-left:0;border-right:0}
 .bc-om .om-guide:after{inset:0 15%;border-top:0;border-bottom:0}
 #main .bc-om .om-guide img{width:70%;max-width:none;height:auto;margin:0}
 #main .bc-om .om-logo-sheet>.om-lockup{width:40%;max-width:none;height:auto;margin:0}
 .bc-om .om-label{position:absolute;bottom:clamp(10px,1.8cqw,22px);left:clamp(12px,2cqw,24px);right:clamp(12px,2cqw,24px);display:flex;justify-content:space-between;gap:8px;align-items:center;font:500 clamp(10px,1.2cqw,13px)/1.4 var(--om-sans);letter-spacing:-.02em}
 #main .bc-om>.om-color{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:var(--om-gap);color:var(--om-ink)}
 .bc-om .om-color-item{min-width:0}
 .bc-om .om-swatch{background:var(--om-sample);min-height:clamp(95px,18cqw,200px);border:1px solid transparent}
 .bc-om .om-color-item:last-child .om-swatch{border-color:#dedede}
 .bc-om .om-color-info{display:grid;gap:4px;padding:12px 0 16px;font:500 clamp(11px,1.3cqw,14px)/1.5 var(--om-sans);letter-spacing:-.03em;overflow-wrap:anywhere}
 .bc-om .om-color-info strong{font-weight:600;font-size:clamp(15px,1.8cqw,20px);line-height:1.25}
 .bc-om .om-color-info small{font:inherit;color:#565656}
 #main .bc-om>.om-type{display:grid;grid-template-columns:1fr 1fr;gap:var(--om-gap);color:var(--om-ink)}
 .bc-om .om-type-sheet{min-width:0;min-height:clamp(260px,35cqw,390px);box-sizing:border-box;padding:clamp(20px,3.5cqw,42px);display:flex;flex-direction:column;justify-content:space-between;gap:23px;border:1px solid #dedede;overflow:hidden}
 .bc-om .om-type-sheet:first-child{background:var(--om-yellow);border-color:var(--om-yellow)}
 .bc-om .om-type-head{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font:500 clamp(11px,1.25cqw,14px)/1.4 var(--om-sans);letter-spacing:-.02em}
 .bc-om .om-type-head strong{font-weight:600}
 .bc-om .om-display{font:700 clamp(33px,4.9cqw,58px)/1.24 var(--om-sans);letter-spacing:-.055em;word-break:keep-all;margin:0}
 .bc-om .om-serif-display{font:500 clamp(30px,4.2cqw,48px)/1.42 var(--om-serif);letter-spacing:-.055em;word-break:keep-all;margin:0}
 .bc-om .om-type-foot{padding-top:14px;border-top:1px solid currentColor;font:400 clamp(11px,1.32cqw,14px)/1.6 var(--om-sans);letter-spacing:-.02em;display:grid;gap:4px}
 .bc-om .om-type-foot span:last-child{opacity:.78}
 #main .bc-om>.om:last-of-type{margin-bottom:var(--space)}
 @container(max-width:650px){
  #main .bc-om>.om-pair,#main .bc-om>.om-identity,#main .bc-om>.om-type{grid-template-columns:minmax(0,1fr)}
  #main .bc-om>.om-color{grid-template-columns:1fr 1fr}
  #main .bc-om>.om-cover{aspect-ratio:4/3}
  #main .bc-om .om-cover img{width:45%}
  #main .bc-om .om-pair img{aspect-ratio:auto;object-fit:contain}
  .bc-om .om-color-info{padding:9px 0 7px}
  .bc-om .om-type-sheet{min-height:245px}
  .bc-om .om-display{font-size:clamp(34px,10cqw,49px)}
  .bc-om .om-serif-display{font-size:clamp(30px,8.4cqw,45px)}
 }
 @media(prefers-reduced-motion:no-preference){
  .bc-om .om-cover.om-in .om-cover-mark,.bc-om .om-identity.om-in img{animation:om-lockup .84s cubic-bezier(.22,1,.36,1) backwards}
  .bc-om .om-identity.om-in .om-lockup{animation-delay:100ms}
  .bc-om .om-color.om-in .om-swatch{animation:om-chip .76s cubic-bezier(.22,1,.36,1) backwards;animation-delay:calc(var(--om-i)*85ms)}
  .bc-om .om-color.om-in .om-color-info{animation:om-text .61s cubic-bezier(.22,1,.36,1) backwards;animation-delay:calc(var(--om-i)*85ms + 120ms)}
  .bc-om .om-type.om-in :is(.om-display,.om-serif-display){animation:om-text .76s cubic-bezier(.22,1,.36,1) backwards}
  .bc-om .om-type.om-in .om-serif-display{animation-delay:110ms}
  .bc-om .om-row figure.om-in img{animation:om-photo .8s cubic-bezier(.22,1,.36,1) backwards;animation-delay:var(--om-delay,0ms)}
  @keyframes om-lockup{from{clip-path:inset(0 50% 0 50%);opacity:.6}to{clip-path:inset(0);opacity:1}}
  @keyframes om-chip{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
  @keyframes om-text{from{opacity:0;translate:0 8px}to{opacity:1;translate:0 0}}
  @keyframes om-photo{from{opacity:.5;scale:1.022}to{opacity:1;scale:1}}
 }`;
 window.nwOugaMonggoCase=({article,hero,meta,copy,projectSections})=>{
  article.classList.add('bc-om');
  const style=document.createElement('style');style.textContent=css;article.append(style);
  if(!document.querySelector('link[data-om-serif]')){
    const f=document.createElement('link');f.rel='stylesheet';f.dataset.omSerif='';
    f.href='https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500&display=swap&text='+encodeURIComponent('익숙한 맛을 새로운 방식으로전통과 일상의 만남');document.head.append(f);
  }
  hero?.remove();
  const observer=window.IntersectionObserver&&!matchMedia('(prefers-reduced-motion: reduce)').matches?new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){observer.unobserve(e.target);e.target.classList.add('om-in')}
  },{threshold:.12}):null;
  const panel=(name,html,watch=true)=>{const box=document.createElement('div');box.className='om om-'+name;box.innerHTML=html;article.append(box);if(watch)observer?.observe(box);return box};
  const image=(n,i)=>{const [src,w,h,alt]=photos[n-1];return `<figure style="--om-delay:${i*95}ms"><img src="${src}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></figure>`};
  const row=(numbers,ratio='')=>{const box=panel('row'+(numbers.length>1?' om-pair om-'+ratio:''),numbers.map(image).join(''),false);box.querySelectorAll('figure').forEach(f=>observer?.observe(f));return box};
  const cover=panel('cover',logo('om-cover-mark'),false);meta.before(cover);
  const overlay=document.getElementById('nw-brand-entry');
  if(observer){if(overlay&&!overlay.hasAttribute('data-revealing')){const watch=new MutationObserver(()=>{if(!overlay.isConnected||overlay.hasAttribute('data-revealing')){watch.disconnect();observer.observe(cover)}});watch.observe(overlay,{attributes:true,attributeFilter:['data-revealing']});watch.observe(document.body,{childList:true})}else observer.observe(cover)}
  copy('Collaboration Concept','익숙한 맛을 새로운 방식으로','오우가와 몽고간장이 만난 F&B 협업 팝업의 시각 아이덴티티입니다. 커피와 베이커리라는 일상적인 경험에 간장의 감칠맛을 더한다는 발상에서 시작했습니다. 전통의 소재와 현대적인 카페 경험을 연결해 두 브랜드가 만나는 이유를 직관적으로 전달했습니다.');
  row([1]);row([2,3],'four');
  copy('Visual Identity','두 브랜드를 하나의 장면으로','오우가와 몽고간장의 기존 표식을 좌우에 두고 한글 협업 로고를 중심에 배치한 구성이 특징입니다. 원형 붉은 낙관과 세로형 표식까지 기존 그래픽의 비례를 보존해 웹용 SVG로 정리했습니다. 두 브랜드의 관계를 명료하게 드러내기 위한 보호 여백 예시를 함께 제안합니다.');
  panel('identity',`<div class="om-logo-sheet"><div class="om-guide">${logo()}</div><div class="om-label"><span>Primary / Clear space</span><span>웹 여백 예시</span></div></div><div class="om-logo-sheet">${logo('om-lockup')}<div class="om-label"><span>Primary lockup</span><span>Signature Yellow</span></div></div>`);
  row([5]);
  copy('Color & Graphic','선명한 노란색과 먹산수의 대비','노란색은 낯선 조합을 밝고 유쾌한 팝업 경험으로 전환하고, 먹산수와 붉은 낙관은 전통 식문화의 맥락을 전합니다. 기존 평면 그래픽에서 추출한 노랑·먹갈색·붉은색을 주요 팔레트로 삼고, 정보 가독성을 위해 백색 여백을 보조 색상으로 제안했습니다.');
  const colors=[['Signature Yellow','#FDDC01','주조색','RGB 253 · 220 · 1'],['Ink Brown','#271513','로고 · 텍스트','RGB 39 · 21 · 19'],['Seal Red','#DE1E19','낙관 · 포인트','RGB 222 · 30 · 25'],['Paper White','#FFFFFF','정보 배경','RGB 255 · 255 · 255']];
  panel('color',colors.map(([name,hex,role,rgb],i)=>`<div class="om-color-item" style="--om-i:${i};--om-sample:${hex}"><div class="om-swatch" aria-hidden="true"></div><div class="om-color-info"><strong>${name}</strong><span>${hex}</span><small>${role} · ${rgb}</small></div></div>`).join(''));
  row([13]);row([9,15],'four');
  copy('Typography','전통적인 감각과 명확한 정보 위계','굵고 명료한 고딕 계열은 협업의 제목과 메뉴 정보에, 명조 계열은 산수 그래픽과 전통의 이야기를 담는 짧은 문장에 어울립니다. 웹 표현에서는 Pretendard와 Noto Serif KR을 제안하며, 협업 로고 자체는 글꼴로 다시 쓰지 않고 원래 형태의 벡터를 사용합니다.');
  panel('type',`<div class="om-type-sheet"><div class="om-type-head"><strong>Pretendard</strong><span>Display / Information</span></div><p class="om-display">오우가 ×<br>몽고간장</p><div class="om-type-foot"><span>팝업 메뉴 · 행사 안내</span><span>Bold / Medium / Regular</span></div></div><div class="om-type-sheet"><div class="om-type-head"><strong>Noto Serif KR</strong><span>Editorial · Medium</span></div><p class="om-serif-display">익숙한 맛을<br>새로운 방식으로</p><div class="om-type-foot"><span>브랜드 스토리 · 전통적 소재</span><span>Medium</span></div></div>`);
  row([11,12],'three');
  copy('Packaging & Applications','작은 접점까지 이어지는 협업 디자인','쇼핑백, 컵과 슬리브, 코스터, 브레드 박스까지 협업 경험이 지속되도록 다양한 매체에 정리했습니다. 제품과 인쇄물의 크기가 달라도 노란색과 협업 로고가 동일한 인상을 전달하도록 시각적 기준을 유지했습니다.');
  row([10,14],'three');row([16]);
  copy('Signage & Space','팝업 공간 전체를 하나의 브랜드로','외부 포스터와 입간판, 매장 진열대, 시음 바까지 고객이 처음 마주하는 장면에서 제품을 살펴보는 순간까지 이어지도록 시각물을 구성했습니다. 노란 배경에 담긴 협업 메시지와 먹산수 그래픽이 공간의 인상을 연결합니다.');
  row([4]);row([6]);
  copy('Brand Experience','맛과 이미지가 함께 기억되는 순간','간장이라는 익숙한 소재가 새로운 경험으로 인식될 수 있도록 컵과 시음잔, 제품 패키지, 메뉴와 공간 그래픽을 같은 언어로 연결했습니다. 기존 팝업 시각화 자료를 통해 제품을 받아 들고 맛을 경험하는 과정까지 협업 브랜드가 일관되게 전달되는 모습을 소개합니다.');
  row([7,8],'four');
  const known=new Set(photos.map(x=>x[0]));
  const extra=[...projectSections.querySelectorAll('figure')].filter(f=>{const im=f.querySelector('img');return im&&!known.has(im.getAttribute('src'))&&!known.has(im.src)});
  if(extra.length){const grid=panel('row','',false);grid.append(...extra);extra.forEach(f=>observer?.observe(f))}
  return article;
 };
})();
