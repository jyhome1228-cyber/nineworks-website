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
      const grid=el('div','bc-gallery');if(items.length===3)grid.classList.add('trio');grid.append(...items);article.append(grid);
    }
      function principles(rows){
        const group=el('div','bc-principles');
        for(const [heading,body] of rows){
          const section=el('section');
          section.append(el('h3','',heading),el('p','',body));group.append(section);
        }
        article.append(group);
      }
      const hero=article.querySelector('.nw-work-hero');
      gallery([hero,...figures.splice(0,1)].filter(Boolean));
      article.append(article.querySelector('.bc-meta'));
      copy('Overview','수안보의 밤, 온천에서 보내는 하루의 끝','충북 충주 수안보에 자리한 온천 호텔, 우제스테이. 낮 동안 낯선 도시를 걷던 여행자는 저녁이 되면 따뜻한 물에 몸을 담그고 방으로 돌아옵니다. 우리는 그 짧은 여운을 호텔의 첫인상으로 만들고 싶었습니다.\n\n거리에서 마주치는 사인부터 객실 안의 작은 물건까지, 우제스테이에 머무는 동안 같은 인상이 이어지도록 심벌과 색, 여백의 기준을 정했습니다.');
      copy('Design Challenge','온천을 나선 뒤에도 남는 인상','수안보라는 지명에서 사람들은 온천을 먼저 떠올립니다. 우제스테이의 과제는 여러 온천 숙소 사이에서 이곳의 이름과 분위기를 함께 기억하게 하는 일이었습니다. 그래서 물에 들어가는 순간보다 목욕을 마치고 방에 돌아온 뒤의 장면에 주목했습니다.\n\n첫 번째 단서는 젖은 손을 닦는 밝은 수건, 두 번째는 따뜻한 차를 담은 짙은 머그였습니다. 두 물건을 나란히 놓으면 밝기와 촉감이 다릅니다. 이 차이를 살려 객실 전체에 같은 색을 쓰지 않아도 한 호텔의 물건으로 보이도록 했습니다.');
      copy('Persona','저녁에 처음 수안보를 찾은 두 사람','디자인을 위해 가정한 방문 장면입니다. 한 사람은 주차를 마치고 짐을 든 채 입구를 찾습니다. 다른 한 사람은 휴대폰 예약 화면에 적힌 한글 이름과 건물의 영문 사인을 대조합니다. 두 사람에게 지금 필요한 것은 이곳이 예약한 숙소라는 확신입니다.\n\n객실에 들어선 뒤에는 읽고 싶은 정보가 달라집니다. 한 사람은 온천에 다녀와 조용히 쉬고 싶고, 다른 한 사람은 다음 날 아침 일정을 확인합니다. 문밖으로 전할 요청과 방 안에서 읽을 안내를 서로 다른 크기와 밀도로 구분한 이유입니다.');
      copy('Keywords','Stillness · Warmth · Rest','고요함은 글자 주위에 얼마나 많은 공간을 비울지 결정하는 기준입니다. 온기는 어두운 벽과 조명이 닿은 종이 사이의 색 차이로 표현합니다. 휴식은 한 번에 읽어야 할 문장을 줄이는 일에서 시작합니다.');
      copy('Brand Values','','수안보의 밤에서 고요함을, 물 위로 오르는 김에서 온기를, 잔잔해지는 물결에서 휴식을 떠올렸습니다. 세 가지 감각이 만나는 지점에 우제스테이가 있습니다.');
      const diagram=el('figure','bc-values');
      diagram.innerHTML=`<svg viewBox="0 0 800 690" role="img" aria-label="고요함, 온기, 휴식이 만나는 우제스테이"><defs>
        <radialGradient id="bc-halo"><stop stop-color="#30231f"/><stop offset=".45" stop-color="#594037"/><stop offset=".72" stop-color="#ae8971"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
        <filter id="bc-grain"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/></filter>
        </defs><g fill="url(#bc-halo)"><circle cx="400" cy="226" r="305"/><circle cx="268" cy="445" r="292"/><circle cx="532" cy="445" r="292"/></g>
        
        <g fill="none" stroke="#fff" stroke-opacity=".7"><circle cx="400" cy="233" r="188"/><circle cx="273" cy="448" r="188"/><circle cx="527" cy="448" r="188"/></g>
        <g text-anchor="middle" fill="white"><text x="400" y="185">Stillness</text><text x="230" y="470">Warmth</text><text x="570" y="470">Rest</text>
        <g class="bc-sub"><text x="400" y="216">수안보의 밤</text><text x="230" y="501">온천의 온기</text><text x="570" y="501">느린 휴식</text></g>
        <text x="400" y="370" class="bc-mark">Stay</text></g></svg>`;
      const notes=el('figcaption');
      for(const [key,body] of [
        ['Stillness','로비 벽면에는 이름을 읽는 데 필요한 요소만 남겼습니다. 사인 주위의 넓은 빈 벽도 조명이 번지고 그림자가 맺히는 자리로 사용합니다.'],
        ['Warmth','짙은 갈색은 머그와 카드에, 밝은 아이보리는 침구와 타월에 놓았습니다. 손이 닿는 물건마다 색의 깊이가 조금씩 달라집니다.'],
        ['Rest','문 앞에서는 한 문장으로 요청을 전하고, 객실 안에서는 작은 표식만 남깁니다. 방에 가까워질수록 손님이 읽어야 할 글의 양을 줄였습니다.']
      ])notes.append(el('strong','',key),el('p','',body));
      diagram.append(notes);article.append(diagram);
      copy('Visual Identity','초승달의 안쪽에 온천을 담다','심벌의 바깥쪽은 아래가 두텁고 양 끝으로 갈수록 가늘어집니다. 위로 열린 초승달 안에는 온천에서 피어오르는 김을 각진 선으로 접어 넣었습니다. 둥근 외곽과 꺾이는 중심선 사이에 틈을 두어 어두운 바탕에서도 두 형태가 구분됩니다.\n\n가로로 긴 로비 사인에서는 심벌 오른쪽에 이름을 놓았습니다. 폭이 좁은 튜브와 태그에서는 심벌 아래로 이름을 내리고, 머그처럼 한쪽이 손에 가려지는 물건에는 심벌만 남겼습니다. 물건을 집었을 때 실제로 보이는 면이 조합을 결정합니다.');
      copy('Experience Blueprint','머무는 동안 달라지는 시선의 거리','손님이 멈추는 지점마다 어떤 질문을 하는지 짚고, 그 답을 가장 먼저 보여줄 매체를 정리했습니다.');
      const journey=el('ol','bc-journey');
      for(const [step,question,answer] of [
        ['Arrival','예약한 곳이 여기일까?','입구 사인에 영문과 한글 이름을 함께 두어 예약 화면의 이름과 대조할 수 있게 합니다.'],
        ['Check-in','누구에게 물어보면 될까?','프런트와 유니폼의 같은 표식이 공간에서 사람으로 시선을 이어 줍니다.'],
        ['In Room','지금은 방해받지 않으려면?','문고리 안내물은 복도를 지나는 직원이 걸음을 멈추지 않고도 요청을 읽을 수 있게 한 문장을 앞세웁니다.'],
        ['Departure','다음 방문을 위해 무엇을 남길까?','가져갈 수 있는 명함에는 숙소 이름과 연락처를 가까이 묶어 나중에도 바로 찾을 수 있게 합니다.']
      ]){const row=el('li');row.append(el('b','',step),el('strong','',question),el('span','',answer));journey.append(row)}
      article.append(journey);
      gallery(figures.splice(0,2));
      copy('Guest Experience','체크인에서 객실까지','프런트에서 처음 마주치는 유니폼에는 심벌을 작게 놓았습니다. 객실로 들어서면 같은 표식이 머그와 침대 옆 카드에 다시 나타납니다. 장소가 달라져도 손님이 방금 도착한 호텔을 자연스럽게 기억하도록 한 장면들입니다.');
      copy('Typography','멀리서 보는 이름과 가까이서 읽는 문장','로비 사인에서는 영문 이름의 두 O가 나란히 만드는 둥근 여백이 먼저 보입니다. 양쪽으로 뻗는 W와 폭이 좁은 J 사이에서 이 두 글자가 중심을 잡습니다. 그 아래에는 한글 이름을 짧게 묶어 처음 방문한 사람도 호텔 이름을 바로 읽을 수 있게 했습니다.\n\n객실 문 앞에서는 읽는 순서가 달라집니다. 투숙객이 전하려는 말을 가장 크게 쓰고, 영문 안내를 한 줄 아래에 두었습니다. 두 언어의 줄 간격과 글자 크기를 달리해 문에 걸린 작은 인쇄물에서도 요청이 먼저 보이도록 구성했습니다.');
      const specimen=el('figure','bc-specimen');
      specimen.innerHTML=`<div><small>Room Number</small><strong>305</strong><span>3층 객실 · Third Floor</span></div><div><small>Guest Message</small><b>쉬고 있습니다</b><span>Do not disturb</span></div><figcaption>Typography Study · 객실 번호와 요청 문구의 읽는 순서를 비교한 조판 예시</figcaption>`;
      article.append(specimen);
      principles([
        ['Signage','로비에서는 두 단어 사이의 공간을 글자 사이보다 넓게 열었습니다. 영문을 멀리서도 두 덩어리로 읽고, 다가서면서 아래의 한글로 발음을 확인합니다.'],
        ['Room Number','복도를 걸으며 찾는 정보는 숫자입니다. 층과 객실을 구분하는 세 자리를 한 줄에 놓고, 언어에 따라 길이가 달라지는 안내는 아래로 분리했습니다.'],
        ['Guest Message','문고리 안내에는 손님의 말투를 담았습니다. 한글은 방 안의 상태를 부드럽게 전하고, 영문은 직원이 취할 행동을 짧게 안내합니다.']
      ]);
      gallery(figures.splice(0,2));
      copy('Color System','갈색의 깊이와 조명의 온도','로비에서는 어두운 벽과 밝은 글자의 대비가 호텔 이름을 또렷하게 드러냅니다. 침대 옆에서는 작은 조명 아래 놓인 머그와 카드가 같은 갈색 안에서도 서로 다른 농도로 보입니다. 이 차이를 기준으로 짙은 브라운에서 부드러운 아이보리까지 색의 흐름을 정리했습니다.');
      const color=el('figure','bc-palette');
      color.innerHTML=['#30231F','#594037','#8A6956','#B89980','#D9C9B8','#F4EFE8'].map((tone,i)=>'<span style="background:'+tone+';color:'+(i<3?'white':'#271d18')+'">'+['Night','Umber','Clay','Sand','Linen','Ivory'][i]+'<small>'+tone+'</small></span>').join('');
      article.append(color);
      gallery(figures.splice(0,2));
      copy('Stationery','종이를 건네고, 뒤집고, 펼칠 때','명함을 꺼낼 때는 여러 장이 겹쳐 가장자리와 윗면만 보입니다. 짙은 면에는 심벌을 단독으로 두고 밝은 면에는 호텔 이름을 함께 적었습니다. 두 면을 나란히 놓으면 바탕과 글자의 밝기가 서로 뒤바뀝니다.\n\n세로로 긴 태그는 끈이 지나가는 구멍 아래로 시선이 모입니다. 끈과 그림자가 글자를 가리지 않도록 윗부분을 비우고, 아래쪽에는 심벌과 영문, 한글 이름을 차례로 쌓았습니다.');
      gallery(figures.splice(0,4));
      copy('Brand Applications','같은 표식도 소재에 따라 다르게','수건의 올 사이에서는 가는 획이 묻히기 쉽고, 원통형 용기에서는 양 끝 글자가 시야에서 멀어집니다. 우제스테이의 응용 디자인은 각 물건을 사용하는 자세에서 출발합니다. 펼친 수건과 접힌 수건, 선반 위의 용기와 손에 쥔 용기에서 보이는 면을 구분했습니다.');
      principles([
        ['Textiles','타월은 접었을 때 바깥으로 드러나는 끝단에 이름을 두었습니다. 슬리퍼에는 발등의 좁은 폭에 맞춰 심벌을 크게 남기고, 좌우 한 쌍의 중심을 맞췄습니다.'],
        ['Bath Amenities','펌프 병에는 직사각형 라벨로 글자가 놓일 자리를 정했습니다. 아래로 갈수록 좁아지는 튜브에서는 넓은 면에 이름을 모아 양옆으로 감겨 보이지 않게 했습니다.'],
        ['Room Objects','머그와 생수병은 같은 테이블에 놓이지만 빛을 받아들이는 방식이 다릅니다. 어두운 머그에는 밝은 표식, 투명한 병에는 짙은 글자를 사용해 서로의 윤곽을 살렸습니다.']
      ]);
      if(figures.length){
        gallery(figures);
        copy('Art Direction','체크인할 때의 빛을 객실까지','로비의 금속 글자는 조명을 받는 가장자리가 밝아지고 벽에는 작은 그림자가 남습니다. 객실에서는 머그의 굽은 면과 종이의 평평한 면에 빛이 다르게 닿습니다. 같은 갈색도 재질에 따라 달라 보이는 순간을 가까이에서 보여주도록 장면을 구성했습니다.');
      }
  }
  window.nwWoojeContent=content;
})();