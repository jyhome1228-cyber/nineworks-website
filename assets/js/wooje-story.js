(() => {
  'use strict';
  const files = ["12f3c9f6011ab.png","163d152ed9337.png","bbdb275b13045.png","203a087a37949.png","6347383c26e76.png","b6b49c413a3cd.jpeg","17c1a798c3527.jpeg","9b77ed2d366c4.jpeg","038dbff9e3330.jpeg","ec23cbf9aa6e3.png","b49854ec88f04.jpeg","00349aa507d26.jpeg","abb37f78b45f6.png","27af68185bc38.jpeg","b11f3f6bcfa24.jpeg"];
  function el(tag,cls,value){
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(value)node.textContent=value;
    return node;
  }
  function content(article,figures){
    function copy(label,title,body){
      const block=el('section','bc-copy'), words=el('div','bc-text');
      if(title)words.append(el('h3','',title));
      body.split('\n\n').forEach(p=>words.append(el('p','',p)));
      block.append(el('h2','',label),words);article.append(block);
    }
    function gallery(items){
      if(!items.length)return;
      const grid=el('div','bc-gallery');grid.append(...items);article.append(grid);
    }
      copy('Overview','수안보의 밤, 온천에서 보내는 하루의 끝','충북 충주 수안보에 자리한 온천 호텔, 우제스테이. 낮 동안 낯선 도시를 걷던 여행자는 저녁이 되면 따뜻한 물에 몸을 담그고 방으로 돌아옵니다. 우리는 그 짧은 여운을 호텔의 첫인상으로 만들고 싶었습니다.\n\n거리에서 마주치는 사인부터 객실 안의 작은 물건까지, 우제스테이에 머무는 동안 같은 인상이 이어지도록 심벌과 색, 여백의 기준을 정했습니다.');
      gallery(figures.splice(0,1));
      copy('Brand Values','','수안보의 밤에서 고요함을, 물 위로 오르는 김에서 온기를, 잔잔해지는 물결에서 휴식을 떠올렸습니다. 세 가지 감각이 만나는 지점에 우제스테이가 있습니다.');
      const diagram=el('figure','bc-values');
      diagram.innerHTML=`<svg viewBox="0 0 800 690" role="img" aria-label="고요함, 온기, 휴식이 만나는 우제스테이"><defs>
        <radialGradient id="bc-halo"><stop stop-color="#30231f"/><stop offset=".45" stop-color="#594037"/><stop offset=".72" stop-color="#ae8971"/><stop offset="1" stop-color="#f8f6f2" stop-opacity="0"/></radialGradient>
        <filter id="bc-grain"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/></filter>
        </defs><g fill="url(#bc-halo)"><circle cx="400" cy="226" r="305"/><circle cx="268" cy="445" r="292"/><circle cx="532" cy="445" r="292"/></g>
        <rect width="800" height="690" opacity=".12" filter="url(#bc-grain)"/>
        <g fill="none" stroke="#fff" stroke-opacity=".7"><circle cx="400" cy="233" r="188"/><circle cx="273" cy="448" r="188"/><circle cx="527" cy="448" r="188"/></g>
        <g text-anchor="middle" fill="white"><text x="400" y="185">Stillness</text><text x="230" y="470">Warmth</text><text x="570" y="470">Rest</text>
        <g class="bc-sub"><text x="400" y="216">수안보의 밤</text><text x="230" y="501">온천의 온기</text><text x="570" y="501">느린 휴식</text></g>
        <text x="400" y="370" class="bc-mark">WOOJE</text></g></svg>`;
      article.append(diagram);
      copy('Visual Identity','달이 온천을 감싸는 모양','온천을 알리는 기호와 하룻밤을 상징하는 달을 하나의 표식으로 포갰습니다. 멀리서는 달의 윤곽이 보이고, 가까이 다가가면 그 안에서 물결과 수증기의 선을 발견할 수 있습니다.');
      copy('Guest Experience','체크인에서 객실까지','프런트에서 처음 마주치는 유니폼에는 심벌을 작게 놓았습니다. 객실로 들어서면 같은 표식이 머그와 침대 옆 카드에 다시 나타납니다. 장소가 달라져도 손님이 방금 도착한 호텔을 자연스럽게 기억하도록 한 장면들입니다.');
      gallery(figures.splice(0,2));
      copy('Typography','멀리서 보는 이름과 가까이서 읽는 문장','로비 사인에서는 영문 이름의 두 O가 나란히 만드는 둥근 여백이 먼저 보입니다. 양쪽으로 뻗는 W와 폭이 좁은 J 사이에서 이 두 글자가 중심을 잡습니다. 그 아래에는 한글 이름을 짧게 묶어 처음 방문한 사람도 호텔 이름을 바로 읽을 수 있게 했습니다.\n\n객실 문 앞에서는 읽는 순서가 달라집니다. 투숙객이 전하려는 말을 가장 크게 쓰고, 영문 안내를 한 줄 아래에 두었습니다. 두 언어의 줄 간격과 글자 크기를 달리해 문에 걸린 작은 인쇄물에서도 요청이 먼저 보이도록 구성했습니다.');
      const specimen=el('figure','bc-specimen');
      specimen.innerHTML=`<div><small>Signage</small><div><strong>WOOJE STAY</strong><span>우제스테이</span></div></div><div><small>Guest Message</small><div><b>쉬고 있습니다</b><span>Do not disturb</span></div></div><figcaption>Typography Study · 사인과 객실 안내문의 읽는 순서를 비교한 조판 예시</figcaption>`;
      article.append(specimen);
      copy('Color System','갈색의 깊이와 조명의 온도','로비에서는 어두운 벽과 밝은 글자의 대비가 호텔 이름을 또렷하게 드러냅니다. 침대 옆에서는 작은 조명 아래 놓인 머그와 카드가 같은 갈색 안에서도 서로 다른 농도로 보입니다. 이 차이를 기준으로 짙은 브라운에서 부드러운 아이보리까지 색의 흐름을 정리했습니다.');
      const color=el('figure','bc-palette');
      color.innerHTML=['#30231F','#594037','#8A6956','#B89980','#D9C9B8','#F4EFE8'].map((tone,i)=>'<span style="background:'+tone+';color:'+(i<3?'white':'#271d18')+'">'+['Night','Umber','Clay','Sand','Linen','Ivory'][i]+'</span>').join('');
      article.append(color);
      gallery(figures.splice(0,5));
      copy('Brand Applications','손에 닿는 브랜드','사인은 멀리서도 호텔을 찾을 수 있어야 하고, 명함은 손에 쥔 채 연락처를 읽을 수 있어야 합니다. 매체마다 먼저 읽어야 할 정보를 정하고, 그 주위에 심벌이 들어갈 자리를 잡았습니다. 패키지는 뚜껑을 열기 전에도 호텔의 인상이 전해지도록 넓은 면에 색을 남겼습니다.');
      gallery(figures.splice(0,3));
      gallery(figures);
  }
  window.nwWoojeContent=content;
  if(!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal)return;
  let dialog,opener;
  function openStory(link){
    if(!dialog){
      dialog=el('dialog','wooje-modal');
      dialog.setAttribute('aria-label','WOOJE STAY 브랜드 스토리');
      dialog.innerHTML='<div class="wooje-bar"><b>WOOJE STAY</b><button type="button" autofocus>닫기 <span aria-hidden="true">×</span></button></div>';
      const article=el('article','bc bc-wooje');
      const figures=files.map((file,i)=>{
        const fig=el('figure','nw-work-figure'),img=el('img');
        img.alt='우제스테이 '+(i?'브랜딩 시안 '+i:'호텔 사인');
        img.loading=i?'lazy':'eager';img.decoding='async';
        img.addEventListener('error',()=>{fig.hidden=true;});
        img.src='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/'+file;
        fig.append(img);return fig;
      });
      const meta=el('div','bc-meta');
      meta.innerHTML='<h1>WOOJE STAY</h1><dl class="bc-facts"><dt>Client</dt><dd>WOOJE STAY</dd><dt>Scope</dt><dd>Brand Identity, Signage, Applications</dd><dt>Location</dt><dd>Suanbo, Chungju</dd></dl>';
      article.append(figures.shift(),meta);
      content(article,figures);
      dialog.append(article);
      dialog.querySelector('button').onclick=()=>dialog.close();
      dialog.addEventListener('click',e=>{
        if(e.target!==dialog)return;
        const r=dialog.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
      });
      dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
      document.body.append(dialog);
    }
    opener=link;dialog.showModal();dialog.scrollTop=0;
  }
  document.addEventListener('click',e=>{
    if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return;
    const link=e.target.closest('a[href]');
    if(!link)return;
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin||!/^\/portfolio-detail(?:\.html)?\/?$/.test(url.pathname)||url.searchParams.get('work')!=='wooje-stay')return;
    openStory(link);e.preventDefault();e.stopPropagation();
  },true);
  if(document.querySelector('[data-works-root="detail"]')&&new URLSearchParams(location.search).get('work')==='wooje-stay'){
    const root=document.querySelector('[data-works-root="detail"]');
    const observer=new MutationObserver(()=>{
      if(!root.querySelector('.bc-wooje'))return;
      observer.disconnect();
      openStory(null);
    });
    if(root.querySelector('.bc-wooje'))openStory(null);
    else observer.observe(root,{childList:true});
  }
})();