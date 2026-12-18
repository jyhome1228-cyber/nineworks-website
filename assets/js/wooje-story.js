(() => {
  'use strict';
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const files = ["12f3c9f6011ab.png","163d152ed9337.png","bbdb275b13045.png","203a087a37949.png","6347383c26e76.png","b6b49c413a3cd.jpeg","17c1a798c3527.jpeg","9b77ed2d366c4.jpeg","038dbff9e3330.jpeg","ec23cbf9aa6e3.png","b49854ec88f04.jpeg","00349aa507d26.jpeg","abb37f78b45f6.png","27af68185bc38.jpeg","b11f3f6bcfa24.jpeg"];
  const src = i => 'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/' + files[i];
  const values = [
    ['초승달','고요한 밤','수안보에서 보내는 하룻밤을 초승달의 얇은 곡선으로 표현했습니다. 달이 온천 기호를 감싸면서 숙소와 온천을 하나의 표식으로 읽게 합니다.','호텔 사인','입구에서는 달의 윤곽이 먼저 눈에 들어오도록 심벌 주위에 여백을 둡니다.','M82 14 A39 39 0 1 0 104 72 A35 35 0 0 1 82 14Z'],
    ['수증기','온천의 온기','물 위로 피어오르는 김을 가느다란 곡선으로 옮겼습니다. 선이 전하는 따뜻한 인상을 브라운 계열의 색으로 이어 갔습니다.','명함과 패키지','작은 인쇄물에서도 가는 선이 묻히지 않도록 바탕과 글자의 명도 차이를 살립니다.','M40 78 C18 54 61 45 41 22 M65 78 C43 52 87 40 65 12 M90 78 C68 54 111 45 91 22'],
    ['물결','느린 휴식','잔잔하게 번지는 물결에서 온천에 몸을 맡기는 순간을 떠올렸습니다. 반복되는 곡선이 심벌 아래에서 달과 수증기를 받쳐 줍니다.','객실 도어행어','방문 앞에서는 투숙객의 요청이 먼저 읽히도록 문구와 심벌 사이에 숨 쉴 공간을 둡니다.','M13 36 Q26 26 39 36 T65 36 T91 36 T117 36 M13 51 Q26 41 39 51 T65 51 T91 51 T117 51 M13 66 Q26 56 39 66 T65 66 T91 66 T117 66']
  ];
  const chapters = [
    ['개요','수안보의 밤을 담은 온천 호텔','충북 수안보에서 해가 지면 온천 위로 피어오르는 김과 밤하늘의 달이 한 풍경에 담깁니다. 우제스테이의 첫인상은 이 장면에서 출발했습니다.',[1]],
    ['심벌','초승달이 온천을 감싸는 모양','물결과 김으로 온천을, 가느다란 달로 하룻밤을 표현했습니다. 두 기호를 포개 호텔의 장소와 머무는 시간이 한눈에 읽히도록 했습니다.',[2,3]],
    ['색채','따뜻한 브라운으로 이어지는 휴식','어두운 밤의 깊이와 따뜻한 물의 온기를 브라운 계열의 명도 차이로 풀었습니다. 멀리서 보는 사인과 손에 쥐는 인쇄물에서 색과 여백이 어떻게 달라지는지 살펴볼 수 있습니다.',[4,5,6,7,8]],
    ['적용','입구에서 객실 문 앞까지','호텔을 찾을 때는 사인이, 객실에서 쉴 때는 도어행어가 말을 건넵니다. 쓰임에 맞춰 글자와 심벌의 크기를 조절하면서 같은 곡선과 색을 이어 갔습니다.',[9,10,11]],
    ['응용','손에 남는 호텔의 인상','명함과 패키지처럼 작은 면에서도 초승달과 온천의 선을 알아볼 수 있도록 그래픽의 비례와 배치를 조정했습니다.',[12,13,14]]
  ];
  const dialog = document.createElement('dialog');
  dialog.id = 'nw-wooje';
  dialog.setAttribute('aria-labelledby','wj-title');
  const picture = (i,label) => `<a class="wj-picture" href="${src(i)}" target="_blank" rel="noopener" aria-label="${label} 원본 새 창에서 보기"><img src="${src(i)}" loading="${i===0?'eager':'lazy'}" decoding="async" alt="우제스테이 ${label}"><span hidden>이미지를 불러오지 못했습니다. 원본 열기</span></a>`;
  const graphic = `<section id="wj-value"><h3>브랜드 가치</h3><div class="wj-options" role="group" aria-label="브랜드 가치 선택">${values.map(([motif,value,,, ,path],i)=>`<button type="button" data-value="${i}" aria-pressed="${i===0}" aria-controls="wj-explain"><svg viewBox="0 0 130 100" aria-hidden="true"><path d="${path}" pathLength="1"/></svg><strong>${value}</strong><span>${motif}</span></button>`).join('')}</div><div id="wj-explain" aria-live="polite"></div></section>`;
  let ready=false, opener;
  function init(){
    if(ready) return;
    ready=true;
    dialog.innerHTML=`<div class="wj-bar"><b id="wj-title">WOOJE STAY</b><nav aria-label="우제스테이 프로젝트 목차">${[['intro','개요'],['value','브랜드 가치'],['2','심벌'],['3','색채'],['4','적용']].map(([id,name])=>`<button type="button" data-go="${id}">${name}</button>`).join('')}</nav><button type="button" data-close autofocus aria-label="우제스테이 닫기">닫기 <span aria-hidden="true">×</span></button></div>
      <div id="wj-intro">${picture(0,'대표 이미지')}</div>
      <div class="wj-body">${chapters.map(([name,title,copy,ids],i)=>`<section id="wj-${i+1}"><div class="wj-copy"><h3>${title}</h3><p>${copy}</p></div>
      ${i===0?'<p class="wj-credit">우제스테이 · 충북 충주 수안보<br>브랜드 콘셉트, 로고, 컬러, 호텔 사인, 응용 디자인</p>':''}
      <div class="wj-grid ${ids.length%2?'wj-wide':''}">${ids.map((id,k)=>picture(id,name+' 시안 '+(k+1))).join('')}</div></section>${i===0?graphic:''}`).join('')}
      <div class="wj-foot"><button type="button" data-go="intro">처음으로</button><button type="button" data-close>닫기</button></div></div>`;
    dialog.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.hidden=true;img.nextElementSibling.hidden=false;}));
    document.body.append(dialog);
    select(0);
  }
  function select(i){
    const [motif,,text,label,application]=values[i];
    dialog.querySelectorAll('[data-value]').forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k)));
    dialog.querySelector('#wj-explain').innerHTML=`<div><b>${motif}의 의미</b><p>${text}</p></div><div><b>${label}</b><p>${application}</p></div>`;
  }
  function show(link){
    init();
    opener=link;
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    select(0);
  }
  dialog.addEventListener('click',e=>{
    if(e.target===dialog){
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
      return;
    }
    const b=e.target.closest('button');
    if(!b)return;
    if(b.hasAttribute('data-close'))dialog.close();
    if(b.dataset.value!==undefined)select(Number(b.dataset.value));
    if(b.dataset.go){
      const dest=dialog.querySelector('#wj-'+b.dataset.go);
      dialog.scrollTo({top:dest.getBoundingClientRect().top-dialog.getBoundingClientRect().top+dialog.scrollTop-dialog.firstElementChild.offsetHeight,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
    }
  });
  dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
  const major = document.querySelector('.nw-selected-grid');
  if (major) {
    // Delegate to the grid so CMS replacements keep the same interaction.
    major.addEventListener('click',e=>{
      if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      const card=e.target.closest('[data-selected-project="wooje-stay"]');
      const link=card?.querySelector('a.nw-selected-card-link');
      if(!link)return;
      show(link);
      e.preventDefault();
      e.stopPropagation();
    },true);
  }
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const link=e.target.closest('a[href]');
    if(!link)return;
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin||!/^\/portfolio-detail(?:\.html)?\/?$/.test(url.pathname)||url.searchParams.get('work')!=='wooje-stay')return;
    show(link);
    e.preventDefault();
  });
  const root=document.querySelector('[data-works-root="detail"]');
  if(root&&new URLSearchParams(location.search).get('work')==='wooje-stay'){
    let opened=false;
    function sync(){
      const intro=root.querySelector('.nw-work-intro');
      if(!intro){if(dialog.open)dialog.close();return;}
      if(intro.querySelector('.wj-reopen'))return;
      const button=document.createElement('button');
      button.type='button';button.className='wj-reopen';button.textContent='브랜드 스토리 보기';
      button.setAttribute('aria-haspopup','dialog');
      button.addEventListener('click',()=>show(button));
      intro.append(button);
      if(!opened){opened=true;show(button);}
    }
    new MutationObserver(sync).observe(root,{childList:true});
    sync();
  }
})();