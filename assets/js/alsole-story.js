// ALSOLE — original SVG wordmark and existing project photography / applications.
(()=>{
 const photos=[["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021939-1be10042-07bd-4f80-abd8-c68506a40aa9-0fa0fde6.webp",1671,941,"오렌지 외벽에 적용한 알솔레 입체 워드마크"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021931-0k8a2922-844a5da7.webp",3000,2001,"야외 수영장과 글램핑 시설, 오렌지 브랜드 사인"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021939-2bae8a8e-4c2b-44f4-b3cd-c4353eac614b-eb615839.webp",1672,941,"오렌지 카페 컵의 백색 워드마크"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021937-0k8a3021-e6e04825.webp",3000,2001,"수영장 주변 대형 입체 사인과 글램핑 시설"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021940-2026-12-02-11-13-33-1ead1ad7.webp",3000,1939,"수영장 물빛과 오렌지 브랜드 인쇄물"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021933-0k8a2939-7389d1c3.webp",3000,2001,"야외 수영장과 글램핑 시설 전경"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021939-7ca9e5fe-fb9b-4766-9b9b-1b95c6ffff20-52b9b7dd.webp",1671,941,"카페 외벽의 일러스트 다이닝 포스터"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021939-0k8a3078-d90e2b96.webp",3000,2001,"알솔레 마켓 외부 사인"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021940-54338bfa-ff61-4a5a-8acb-7679c35fd85b-2998061d.webp",1672,941,"카페 컵과 슬리브 목업"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021936-0k8a2982-458c59ba.webp",3000,2001,"야외 테라스와 브랜드 사인"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021941-2026-12-02-11-13-50-84f407d6.webp",3000,1666,"잔디 위의 알솔레 공간 안내 사인"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021935-0k8a2955-1b2cacbf.webp",3000,2001,"글램핑 숙박 시설 외관"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021942-image-629ec446.webp",3000,2250,"오렌지 A형 안내 사인 목업"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021938-0k8a3056-344c3364.webp",3000,2001,"야외 휴양 공간의 오렌지 입체 글자 사인"],["https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021942-f347ebad-af31-4f83-bc5e-dd83472caa05-087f5629.webp",1672,941,"카페 카운터 메뉴보드와 오렌지 배경"]];
 const root='/assets/images/alsole/';
 const css=`
 #main .bc.bc-alsole{container-type:inline-size;--as-gap:clamp(9px,1vw,16px);min-width:0}
 #main .bc-alsole>.as{display:block;width:100%;max-width:none;margin:0 0 var(--as-gap);min-width:0;box-sizing:border-box}
 #main .bc-alsole>.as-cover{background:#EC722A;aspect-ratio:3/2;display:grid;place-items:center;overflow:hidden}
 #main .bc-alsole .as-cover img{display:block;width:41.33%;height:auto;max-width:none;object-fit:contain}
 #main .bc-alsole>.as-row{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--as-gap)}
 #main .bc-alsole>.as-pair{grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
 #main .bc-alsole .as-row figure{width:100%;margin:0;min-width:0;overflow:hidden}
 #main .bc-alsole .as-row img{display:block;width:100%;height:auto;max-width:none;max-height:none;object-fit:contain;margin:0;border:0;border-radius:0}
 #main .bc-alsole .as-pair.as-wide img{aspect-ratio:16/9;object-fit:cover}
 #main .bc-alsole .as-pair.as-standard img{aspect-ratio:3/2;object-fit:cover}
 #main .bc-alsole>.as-identity{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--as-gap)}
 .bc-alsole .as-mark{aspect-ratio:3/2;display:grid;place-items:center;position:relative;box-sizing:border-box}
 .bc-alsole .as-mark:first-child{border:1px solid #e6e6e6;background:#fff}
 .bc-alsole .as-mark:last-child{background:#EC722A}
 .bc-alsole .as-mark img{width:55%;height:auto;display:block}
 .bc-alsole .as-mark span{position:absolute;bottom:6%;left:5%;font:500 12px/1.4 Pretendard,sans-serif;color:#242424;letter-spacing:-.02em}
 .bc-alsole .as-mark:last-child span{color:#242424}
 #main .bc-alsole>.as-color{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--as-gap)}
 .bc-alsole .as-swatch{display:flex;flex-direction:column;justify-content:flex-end;gap:5px;min-height:clamp(108px,15cqw,200px);padding:clamp(15px,2.6cqw,30px);font:500 13px/1.5 Pretendard,sans-serif;background:#fff;border:1px solid #e6e6e6;color:#212121}
 .bc-alsole .as-swatch:first-child{background:#EC722A;border-color:#EC722A}
 .bc-alsole .as-swatch strong{font-weight:600;font-size:clamp(19px,2.75cqw,30px);letter-spacing:-.03em}
 #main .bc-alsole>.as:last-of-type{margin-bottom:var(--space)}
 @container(max-width:650px){
 #main .bc-alsole>.as-pair,#main .bc-alsole>.as-identity{grid-template-columns:minmax(0,1fr)}
 #main .bc-alsole>.as-cover{aspect-ratio:4/3}
 #main .bc-alsole .as-cover img{width:52%}
 #main .bc-alsole .as-pair img{aspect-ratio:auto;object-fit:contain}
 .bc-alsole .as-swatch{min-height:105px;font-size:11px;padding:12px}
 .bc-alsole .as-mark img{width:48%}
 }
 @media(prefers-reduced-motion:no-preference){
 .bc-alsole .as-in.as-identity .as-mark img,.bc-alsole .as-in .as-swatch strong{animation:as-enter .72s cubic-bezier(.22,1,.36,1) both}
 .bc-alsole .as-in.as-identity .as-mark:last-child img,.bc-alsole .as-in .as-swatch:last-child strong{animation-delay:.1s}
 @keyframes as-enter{from{opacity:0;translate:0 8px}to{opacity:1;translate:0 0}}
 }
 `;
 window.nwAlsoleCase=({article,hero,meta,copy,projectSections})=>{
  article.classList.add('bc-alsole');
  const style=document.createElement('style');style.textContent=css;article.append(style);
  hero?.remove();
  const observer=window.IntersectionObserver&&new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('as-in');observer.unobserve(e.target)}},{threshold:.18});
  const panel=(name,html)=>{const box=document.createElement('div');box.className='as as-'+name;box.innerHTML=html;article.append(box);observer?.observe(box);return box};
  const image=(n)=>{const [src,w,h,alt]=photos[n-1];return `<figure><img src="${src}" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"></figure>`};
  const row=(numbers,ratio='')=>panel('row'+(numbers.length>1?' as-pair as-'+ratio:''),numbers.map(image).join(''));
  const cover=panel('cover',`<img src="${root}logo-safe.svg" alt="ALSOLE" decoding="async">`);meta.before(cover);
  copy('Brand Concept','태양 아래에서 시작되는 휴식의 풍경','알솔레는 용인에 자리한 복합 휴양 브랜드입니다. 글램핑과 물놀이, 카페와 다이닝을 한곳에서 즐기는 공간의 성격을 바탕으로 지중해의 밝고 따뜻한 분위기를 브랜드에 담았습니다.');
  row([2]);
  copy('Visual Identity','햇살을 닮은 오렌지와 정제된 워드마크','가는 획과 굵은 획의 대비가 뚜렷한 세리프 워드마크를 중심으로 시각 정체성을 구성했습니다. 백색 바탕에는 오렌지 로고를, 오렌지 바탕에는 백색 로고를 사용해 다양한 환경에서 브랜드 이름이 또렷하게 읽히도록 했습니다.');
  panel('identity',`<div class="as-mark"><img src="${root}logo-primary.svg" alt="알솔레 오렌지 워드마크"><span>Primary</span></div><div class="as-mark"><img src="${root}logo-safe.svg" alt="알솔레 백색 워드마크"><span>Reverse</span></div>`);
  panel('color','<div class="as-swatch"><span>ALSOLE Orange</span><strong>#EC722A</strong><span>RGB 236 · 114 · 42</span></div><div class="as-swatch"><span>White</span><strong>#FFFFFF</strong><span>RGB 255 · 255 · 255</span></div>');
  row([1,11],'wide');
  copy('Food & Beverage','카페에서 다이닝까지 이어지는 브랜드 경험','테이크아웃 컵과 슬리브, 다이닝 포스터, 카운터 메뉴판에 로고와 컬러를 적용했습니다. 식음료 제작물과 안내물이 개별적으로 달라 보이지 않도록 같은 오렌지와 백색의 대비를 유지했습니다.');
  row([3,9],'wide');row([7,15],'wide');
  copy('Signage','방문객의 동선을 연결하는 사인','마켓의 외부 사인, 야외 안내물, 이동식 입간판에 브랜드 아이덴티티를 확장했습니다. 공간의 밝은 외장재와 자연 경관 속에서 오렌지 사인이 시각적 기준점이 됩니다.');
  row([8,10],'standard');row([13]);
  copy('Resort Experience','자연 속에 놓인 브랜드 컬러','수영장의 청량한 물빛, 잔디와 글램핑 시설 사이에 오렌지를 배치해 휴양지 특유의 생동감을 강화했습니다. 현장 사진과 디자인 목업을 함께 제시해 공간에서의 적용과 고객 접점을 보여줍니다.');
  row([5]);row([4,14],'standard');row([12,6],'standard');
  // Preserve future editor-owned additions, without repeating existing photography.
  const known=new Set(photos.map(x=>x[0]));
  const extra=[...projectSections.querySelectorAll('figure')].filter(f=>{const im=f.querySelector('img');return im&&!known.has(im.getAttribute('src'))&&!known.has(im.src)});
  if(extra.length){const grid=panel('row','');grid.append(...extra)}
 };
})();
