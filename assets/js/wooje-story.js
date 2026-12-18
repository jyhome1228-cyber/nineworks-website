(() => {
  'use strict';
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
      copy('Persona','저녁에 처음 수안보를 찾은 두 사람','디자인을 위해 가정한 방문 장면입니다. 한 사람은 주차를 마치고 짐을 든 채 입구를 찾습니다. 다른 한 사람은 휴대폰 예약 화면에 적힌 한글 이름과 건물의 영문 사인을 대조합니다. 두 사람에게 지금 필요한 것은 이곳이 예약한 숙소라는 확신입니다.\n\n객실에 들어선 뒤에는 읽고 싶은 정보가 달라집니다. 한 사람은 온천에 다녀와 조용히 쉬고 싶고, 다른 한 사람은 다음 날 아침 일정을 확인합니다. 문밖으로 전할 요청과 방 안에서 읽을 안내를 서로 다른 크기와 밀도로 구분한 이유입니다.');
      copy('Keywords','Stillness · Warmth · Rest','고요함은 글자 주위에 얼마나 많은 공간을 비울지 결정하는 기준입니다. 온기는 어두운 벽과 조명이 닿은 종이 사이의 색 차이로 표현합니다. 휴식은 한 번에 읽어야 할 문장을 줄이는 일에서 시작합니다.');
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
        <text x="400" y="370" class="bc-mark">Stay</text></g></svg>`;
      article.append(diagram);
      copy('Visual Identity','달이 온천을 감싸는 모양','온천을 알리는 기호와 하룻밤을 상징하는 달을 하나의 표식으로 포갰습니다. 멀리서는 달의 윤곽이 보이고, 가까이 다가가면 그 안에서 물결과 수증기의 선을 발견할 수 있습니다.');
      copy('Experience Blueprint','머무는 동안 달라지는 시선의 거리','손님이 멈추는 지점마다 어떤 질문을 하는지 짚고, 그 답을 가장 먼저 보여줄 매체를 정리했습니다.');
      const journey=el('ol','bc-journey');
      for(const [step,question,answer] of [
        ['Arrival','예약한 곳이 여기일까?','입구 사인에 영문과 한글 이름을 함께 두어 예약 화면의 이름과 대조할 수 있게 합니다.'],
        ['Check-in','누구에게 물어보면 될까?','프런트와 유니폼의 같은 표식이 공간에서 사람으로 시선을 이어 줍니다.'],
        ['In Room','지금은 방해받지 않으려면?','문고리 안내물은 복도를 지나는 직원이 걸음을 멈추지 않고도 요청을 읽을 수 있게 한 문장을 앞세웁니다.'],
        ['Departure','다음 방문을 위해 무엇을 남길까?','가져갈 수 있는 명함에는 숙소 이름과 연락처를 가까이 묶어 나중에도 바로 찾을 수 있게 합니다.']
      ]){const row=el('li');row.append(el('b','',step),el('strong','',question),el('span','',answer));journey.append(row)}
      article.append(journey);
      copy('Guest Experience','체크인에서 객실까지','프런트에서 처음 마주치는 유니폼에는 심벌을 작게 놓았습니다. 객실로 들어서면 같은 표식이 머그와 침대 옆 카드에 다시 나타납니다. 장소가 달라져도 손님이 방금 도착한 호텔을 자연스럽게 기억하도록 한 장면들입니다.');
      gallery(figures.splice(0,2));
      copy('Typography','멀리서 보는 이름과 가까이서 읽는 문장','로비 사인에서는 영문 이름의 두 O가 나란히 만드는 둥근 여백이 먼저 보입니다. 양쪽으로 뻗는 W와 폭이 좁은 J 사이에서 이 두 글자가 중심을 잡습니다. 그 아래에는 한글 이름을 짧게 묶어 처음 방문한 사람도 호텔 이름을 바로 읽을 수 있게 했습니다.\n\n객실 문 앞에서는 읽는 순서가 달라집니다. 투숙객이 전하려는 말을 가장 크게 쓰고, 영문 안내를 한 줄 아래에 두었습니다. 두 언어의 줄 간격과 글자 크기를 달리해 문에 걸린 작은 인쇄물에서도 요청이 먼저 보이도록 구성했습니다.');
      const specimen=el('figure','bc-specimen');
      specimen.innerHTML=`<div><small>Room Number</small><strong>305</strong><span>3층 객실 · Third Floor</span></div><div><small>Guest Message</small><b>쉬고 있습니다</b><span>Do not disturb</span></div><figcaption>Typography Study · 객실 번호와 요청 문구의 읽는 순서를 비교한 조판 예시</figcaption>`;
      article.append(specimen);
      copy('Color System','갈색의 깊이와 조명의 온도','로비에서는 어두운 벽과 밝은 글자의 대비가 호텔 이름을 또렷하게 드러냅니다. 침대 옆에서는 작은 조명 아래 놓인 머그와 카드가 같은 갈색 안에서도 서로 다른 농도로 보입니다. 이 차이를 기준으로 짙은 브라운에서 부드러운 아이보리까지 색의 흐름을 정리했습니다.');
      const color=el('figure','bc-palette');
      color.innerHTML=['#30231F','#594037','#8A6956','#B89980','#D9C9B8','#F4EFE8'].map((tone,i)=>'<span style="background:'+tone+';color:'+(i<3?'white':'#271d18')+'">'+['Night','Umber','Clay','Sand','Linen','Ivory'][i]+'</span>').join('');
      article.append(color);
      gallery(figures.splice(0,4));
      copy('Brand Applications','손에 닿는 브랜드','사인은 멀리서도 호텔을 찾을 수 있어야 하고, 명함은 손에 쥔 채 연락처를 읽을 수 있어야 합니다. 매체마다 먼저 읽어야 할 정보를 정하고, 그 주위에 심벌이 들어갈 자리를 잡았습니다. 패키지는 뚜껑을 열기 전에도 호텔의 인상이 전해지도록 넓은 면에 색을 남겼습니다.');
      gallery(figures.splice(0,4));
      if(figures.length)copy('Art Direction','체크인할 때의 빛을 객실까지','로비의 금속 글자는 조명을 받는 가장자리가 밝아지고 벽에는 작은 그림자가 남습니다. 객실에서는 머그의 굽은 면과 종이의 평평한 면에 빛이 다르게 닿습니다. 같은 갈색도 재질에 따라 달라 보이는 순간을 가까이에서 보여주도록 장면을 구성했습니다.');
      gallery(figures);
  }
  window.nwWoojeContent=content;
})();