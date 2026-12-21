(() => {
  'use strict';
  const base='/assets/images/coventry/';
  const cdn='https://cdn.imweb.me/upload/S20260219b829e728b3f2e/';
  const pair=(en,ko)=>({en,ko});
  const T={
    title:pair('Coventry City FC','코번트리 시티 FC'),
    subject:pair('Subject','연구 대상'), type:pair('Project Type','프로젝트 유형'),
    scope:pair('Scope','작업 범위'),
    independent:pair('Independent concept study','독립 리브랜딩 콘셉트 연구'),
    disciplines:pair('Brand Strategy, Crest Design, Visual Identity, Applications','브랜드 전략, 크레스트 디자인, 비주얼 아이덴티티, 응용 디자인'),
    disclaimer:pair('This is an independent design exploration by NINEWORKS. It is not an official commission, endorsement or released identity of Coventry City Football Club.','본 프로젝트는 나인웍스의 독립 디자인 연구이며, 코번트리 시티 FC의 공식 의뢰·승인 또는 출시된 아이덴티티가 아닙니다.'),
    nav:pair('Portfolio navigation','포트폴리오 이동'),
    back:pair('Concept','콘셉트'), contact:pair('Project inquiry','프로젝트 문의'),
    related:pair('Related concept studies','함께 살펴볼 콘셉트'), all:pair('All concepts','전체 콘셉트'),
    save:pair('Save project','프로젝트 저장'), saved:pair('Project saved','프로젝트 저장됨'),
  };
  const chapters=[
    {
      label:pair('Overview','프로젝트 개요'),
      title:pair('A club identity shaped by its city.','도시의 정체성에서 출발하는 클럽 아이덴티티.'),
      body:pair([
        'Coventry City’s visual identity carries more than a football club name. It brings the memory of a city, its civic symbols and the shared experience of supporters together in a single crest. This independent study explores how that heritage could be expressed as a coherent contemporary identity, without replacing the stories that make the badge recognisable.',
        'The project extends from the emblem itself to an identity system for club communications, matchday environments and supporter-facing applications. The objective is to make each encounter feel part of the same club, whether it is seen on a shirt, a stadium graphic or a small digital screen.'
      ],[
        '코번트리 시티의 비주얼 아이덴티티는 축구 클럽의 이름을 넘어 도시의 기억, 시민의 상징, 서포터의 공동 경험을 하나의 크레스트에 담고 있습니다. 이 독립 연구는 기존 배지가 지닌 상징적 이야기를 유지하면서 현대적인 하나의 아이덴티티 체계로 정리하는 방법을 탐구합니다.',
        '엠블럼 자체의 개선을 넘어 클럽 커뮤니케이션, 경기일 환경, 서포터를 위한 응용 디자인까지 전개했습니다. 유니폼, 경기장 그래픽, 작은 디지털 화면 등 다양한 접점에서 동일한 클럽으로 인식되는 것을 목표로 합니다.'
      ]),
      featured:[
        ['coventry-01.webp',pair('Stadium flag · Proposed crest application','경기장 깃발 · 제안 크레스트 응용')],
        ['coventry-03.webp',pair('Illuminated crest · Stadium environment concept','조명 크레스트 · 경기장 공간 콘셉트')]
      ],
      images:[['d44670aaf7d49.jpg',pair('Heritage crest · Before the proposal','기존 헤리티지 크레스트')],['83b26e9fb819f.jpg',pair('Existing identity application','기존 아이덴티티 적용 사례')]]
    },{
      label:pair('Brand Goal','브랜드 목표'),
      title:pair('Preserve recognition. Improve cohesion.','인지도를 유지하고, 시각적 일관성을 강화합니다.'),
      body:pair([
        'The objective was not to make the crest simpler at any cost. The challenge was to retain the narrative density of the heritage emblem while giving its individual elements a clearer visual hierarchy. A compact silhouette, a consistent outer ring and disciplined relationships between symbols define the proposed direction.',
        'The identity must also extend beyond the badge. A restricted colour system and repeatable compositional rules allow the club to speak consistently across different formats, while leaving enough flexibility for expressive matchday and campaign graphics.'
      ],[
        '단순화를 위한 단순화가 목적은 아닙니다. 헤리티지 엠블럼의 풍부한 이야기를 유지하면서 개별 상징의 시각적 위계를 명확히 하는 것이 과제였습니다. 응집력 있는 실루엣, 일관된 외곽 링, 상징 사이의 질서 있는 관계를 통해 새로운 방향을 설정했습니다.',
        '아이덴티티는 배지에만 머물러서는 안 됩니다. 제한된 컬러 체계와 반복 가능한 구성 원칙을 활용하여 매체에 따라 일관된 인상을 유지하면서도 경기일 및 캠페인 그래픽에 필요한 표현의 유연성을 확보합니다.'
      ]),
      images:[['dd79802b8d263.jpg',pair('Existing club visual language','기존 클럽 비주얼 언어')],['7cd32764baa14.jpg',pair('Existing identity touchpoint','기존 아이덴티티 접점')]]
    },{
      label:pair('Design Values','디자인 가치'),
      title:pair('Heritage, belonging and clarity.','헤리티지, 소속감, 명료성.'),
      body:pair([
        'Three principles guide the system. Heritage means retaining civic imagery rather than replacing it with a generic football symbol. Belonging means letting the club’s sky blue colour and name carry an emotional connection. Clarity means organising richly detailed illustrations with recognisable shapes, controlled contrast and dependable alignment.',
        'These principles are intended to work together: a reduced treatment should still evoke the same identity as the full-colour crest, and an expressive application should still feel rooted in Coventry.'
      ],[
        '세 가지 원칙을 기반으로 설계했습니다. 헤리티지는 도시의 상징을 보편적인 축구 심벌로 대체하지 않는 것입니다. 소속감은 클럽의 하늘색과 이름을 통해 정서적 연결을 이어가는 것입니다. 명료성은 풍부한 일러스트를 인식하기 쉬운 형태, 대비, 정렬의 체계로 구성하는 것입니다.',
        '세 원칙은 함께 작동합니다. 간소화된 변형에서도 풀컬러 크레스트와 같은 정체성이 느껴져야 하며, 표현력이 강한 응용 디자인 역시 코번트리의 정체성에 기반해야 합니다.'
      ]),
      values:[
        [pair('Heritage','헤리티지'),pair('Keep the civic symbols and their relationships.','도시의 상징과 그 관계를 유지합니다.')],
        [pair('Belonging','소속감'),pair('Use sky blue as the shared emotional identifier.','스카이블루를 공유된 정서적 식별 요소로 사용합니다.')],
        [pair('Clarity','명료성'),pair('Create a distinctive silhouette and an ordered system.','차별화된 실루엣과 질서 있는 체계를 만듭니다.')]
      ]
    },{
      label:pair('Brand Concept','브랜드 콘셉트'),
      title:pair('The city, held within a circle.','하나의 원 안에 담긴 도시.'),
      body:pair([
        'The crest is treated as a narrative composition. The elephant and castle form the central civic image; the eagle and phoenix provide contrasting silhouettes on either side. The ball anchors the composition in football, while the flame introduces a smaller accent of energy. Together, these elements create a portrait of place and club rather than an isolated sports icon.',
        'The outer circle unifies the complex imagery. The club name follows the perimeter and frames the interior illustration, creating a consistent reading order from name to symbols. The circular silhouette is the organising geometry for the wider design language.'
      ],[
        '크레스트를 하나의 서사적 구성으로 접근했습니다. 코끼리와 성은 도시를 상징하는 중심 이미지이며, 독수리와 불사조는 좌우에서 대비되는 실루엣을 형성합니다. 축구공은 축구 클럽의 정체성을 고정하고 불꽃은 에너지의 작은 강조 요소로 작동합니다. 이 요소들이 함께 어우러져 단일 스포츠 아이콘이 아닌 도시와 클럽의 이야기를 담습니다.',
        '외곽 원형은 복합적인 이미지를 하나로 통합합니다. 클럽 이름을 둘레에 배치해 내부 일러스트를 감싸며 이름에서 상징으로 이어지는 읽기 순서를 형성합니다. 원형 실루엣은 이후 비주얼 언어를 확장하는 구성의 기준입니다.'
      ]),
      images:[['7625553fab90a.jpg',pair('Symbol research · Existing crest elements','심벌 연구 · 기존 크레스트 요소')],['e42f0c3b6302b.jpg',pair('Before / After · Heritage crest rebuilt','비교 · 헤리티지 크레스트 재구성')]]
    },{
      label:pair('Visual Identity','비주얼 아이덴티티'),
      title:pair('A renewed crest with a family of expressions.','다양한 표현을 갖춘 새로운 크레스트.'),
      body:pair([
        'The primary crest combines a navy enclosure, white lettering, sky-blue details and carefully retained accents. Refining the perimeter and central alignment gives the emblem a stronger visual centre without removing the distinctive civic imagery.',
        'A family of monochrome and reversed marks complements the full-colour version. These alternatives are designed for situations in which the background, reproduction method or available space makes the full-colour illustration less suitable. They are variants of one identity, not interchangeable redesigns.'
      ],[
        '메인 크레스트는 네이비 외곽 링, 흰색 레터링, 스카이블루 디테일과 유지된 포인트 컬러로 구성됩니다. 둘레 구조와 중심 정렬을 정리하여 도시 고유의 상징을 제거하지 않고도 엠블럼의 시각적 중심을 강화했습니다.',
        '단색 및 반전 버전은 풀컬러 크레스트를 보완합니다. 배경, 재현 방식, 사용 가능한 공간에 따라 풀컬러 일러스트가 적합하지 않은 상황을 고려한 변형입니다. 각각의 마크는 별도의 리디자인이 아니라 하나의 아이덴티티에 속합니다.'
      ]),
      board:true,
      images:[['3d78283fdc350.jpg',pair('Proposed primary crest','메인 크레스트 제안')],['3264b236073c8.jpg',pair('Renewed crest system','크레스트 시스템')]]
    },{
      label:pair('Motion Identity','모션 아이덴티티'),
      title:pair('A deliberate arrival, not a new symbol.','새로운 상징이 아닌, 명확한 등장 방식.'),
      body:pair([
        'The circular crest is introduced through a restrained reveal: a sky-blue field, the emergence of the existing mark and a stable final composition. The motion is intentionally short and retains the integrity of the drawing; no elements are detached or reshaped.',
        'For digital use, a subtle transition between prominent and compact placements demonstrates how the same identity can adapt to a title screen or a smaller interface. This is a proposed motion treatment, not an animation commissioned by the club.'
      ],[
        '원형 크레스트는 절제된 등장 모션으로 표현됩니다. 스카이블루 배경에서 기존 마크가 등장하고 안정된 구성으로 마무리됩니다. 모션은 짧게 구성하며 일러스트의 구성 요소를 분리하거나 변형하지 않습니다.',
        '디지털 환경에서는 큰 배치와 작은 배치 사이의 자연스러운 전환을 통해 타이틀 화면과 작은 인터페이스에서 동일한 아이덴티티가 작동하는 방식을 보여줍니다. 클럽의 공식 의뢰가 아닌 모션 적용 제안입니다.'
      ]),
      motion:true
    },{
      label:pair('Typography','타이포그래피'),
      title:pair('Lettering that frames the story.','이야기의 윤곽을 만드는 레터링.'),
      body:pair([
        'The curved uppercase club name is integral to the crest. Its placement around the ring balances the detail in the centre and gives the mark a readable frame. The ring lettering is preserved as outlined artwork rather than substituted with a new typeface.',
        'For supporting communications, the proposal uses a clear, restrained typographic hierarchy: uppercase display lines for short club messages and neutral sentence-case text for information. The accompanying specimen illustrates a direction for composition, not an official club font specification.'
      ],[
        '곡선으로 배치된 대문자 클럽명은 크레스트의 구성 요소입니다. 외곽 링을 따라 배치되어 중심부의 복잡한 디테일과 균형을 이루고 명확한 프레임을 형성합니다. 원형 레터링은 새로운 서체로 대체하지 않고 기존 아웃라인 작업물을 유지했습니다.',
        '보조 커뮤니케이션에는 간결하고 명확한 타이포그래피 위계를 제안합니다. 짧은 클럽 메시지는 대문자 디스플레이 행으로, 정보는 일반적인 문장형 텍스트로 구성합니다. 아래 예시는 시각적 편집 방향으로, 클럽 공식 서체 규정은 아닙니다.'
      ]),
      type:true
    },{
      label:pair('Color System','컬러 시스템'),
      title:pair('Sky blue, anchored by navy.','스카이블루를 중심으로, 네이비로 정돈합니다.'),
      body:pair([
        'Sky blue is the expansive, recognisable field of the identity. Deep navy provides structure, outline and contrast, while white gives the crest and communications space to breathe.',
        'The amber and red found in the supplied crest are reserved for small symbolic details rather than promoted to equal brand colours. The values below are sampled directly from the vector artwork and represent the digital concept palette; no print or textile colour certification is implied.'
      ],[
        '스카이블루는 아이덴티티의 넓고 인식하기 쉬운 바탕입니다. 딥 네이비는 구조와 윤곽, 대비를 제공하며 흰색은 크레스트와 커뮤니케이션에 필요한 여백을 확보합니다.',
        '제공된 크레스트의 앰버와 레드는 메인 브랜드 컬러와 동등하게 사용하기보다 상징의 작은 디테일에 활용합니다. 아래 색상 값은 벡터 작업물에서 직접 확인한 디지털 콘셉트 팔레트이며 인쇄 또는 직물 컬러 인증을 의미하지 않습니다.'
      ]),
      palette:true,
      featured:[
        ['coventry-02.webp',pair('Home kit concept · Sky blue and navy','홈 유니폼 콘셉트 · 스카이블루와 네이비')],
        ['coventry-04.webp',pair('Supporter scarf · Colour and embroidered crest study','서포터 머플러 · 컬러 및 자수 크레스트 연구')]
      ]
    },{
      label:pair('Graphic Motif','그래픽 모티프'),
      title:pair('One geometry, many compositions.','하나의 구성 원리, 다양한 그래픽 구성.'),
      body:pair([
        'The crest’s circular enclosure establishes the relationship between figure and field. Centred placement, controlled margins and contrast between a broad sky-blue surface and the compact navy emblem carry the design into larger formats.',
        'The proposal favours this existing structure over unrelated decorative patterns. The badge remains a recognisable focal point while space around it can accommodate club information, campaign messaging or the physical requirements of an application.'
      ],[
        '크레스트의 원형 외곽은 형상과 배경의 관계를 설정합니다. 중앙 배치, 절제된 여백, 스카이블루의 넓은 면과 네이비 엠블럼의 대비가 큰 포맷으로 확장되는 디자인의 기준입니다.',
        '임의의 장식 패턴 대신 기존 구조를 활용합니다. 배지는 인식 가능한 시각적 중심으로 유지되며 주변 여백은 클럽 정보, 캠페인 메시지 또는 실물 적용 환경에 맞게 활용할 수 있습니다.'
      ]),
      composition:true
    },{
      label:pair('Brand Applications','브랜드 응용'),
      title:pair('From the emblem to the matchday experience.','엠블럼에서 경기일 경험까지.'),
      body:pair([
        'The visual system is explored across club apparel, matchday graphics, supporter merchandise and environmental touchpoints. The role of the crest varies with each format: it can be the principal signature, a compact identifier or part of a larger composition.',
        'A consistent palette and disciplined placement link these different scales together. These application studies illustrate the potential of the proposed identity in context; they are design concepts, not evidence of actual implementation, official products or commercial outcomes.'
      ],[
        '클럽 어패럴, 경기일 그래픽, 서포터 상품, 공간 접점으로 비주얼 아이덴티티를 확장했습니다. 크레스트의 역할은 매체에 따라 메인 시그니처, 작은 식별 요소 또는 더 큰 구성의 일부로 변화합니다.',
        '일관된 컬러 체계와 질서 있는 배치가 다양한 스케일을 연결합니다. 응용 사례는 제안한 아이덴티티의 활용 가능성을 보여주는 디자인 콘셉트이며 실제 도입, 공식 제품 판매 또는 상업적 성과를 의미하지 않습니다.'
      ]),
      featured:[['coventry-05.webp',pair('Matchday programme, ticket and credential · Application concept','매치데이 프로그램·티켓·출입증 · 응용 콘셉트')]],
      images:[
        ['517bd95e4a6e8.jpg',pair('Club application','클럽 응용')],['1fbbd230d2c39.jpg',pair('Identity application','아이덴티티 응용')],
        ['32b614c4cb4aa.jpg',pair('Identity application','아이덴티티 응용')],['14f44559a7a03.jpg',pair('Matchday and club experience','경기일 및 클럽 경험')],
        ['4215c917121c8.jpg',pair('Supporter application','서포터 응용')],['777836b0753c4.jpg',pair('Supporter application','서포터 응용')],
        ['fe60af39e3565.jpg',pair('Stadium and matchday','경기장 및 경기일')],['9b1999bc43de8.jpg',pair('Kit and brand application','유니폼 및 브랜드 응용')],
        ['d3f6ae9dd423a.jpg',pair('Kit and brand application','유니폼 및 브랜드 응용')],['16faa491fc7ab.jpg',pair('Club environment','클럽 공간')],
        ['07b30531d9976.jpg',pair('Brand touchpoint','브랜드 접점')],['9316a8acadff4.jpg',pair('Brand touchpoint','브랜드 접점')],
        ['c6a9270d37adc.jpg',pair('Brand touchpoint','브랜드 접점')],['7f4470c7e1dec.jpg',pair('Matchday graphic system','경기일 그래픽 체계')],
        ['f9876466b3dc9.jpg',pair('Final crest application','최종 크레스트 응용')]
      ]
    }
  ];
  function node(tag,cls){const x=document.createElement(tag);if(cls)x.className=cls;return x;}
  window.nwCoventryCase=({article,hero,meta,top,saveBottom})=>{
    article.classList.add('bc-coventry');
    let lang=new URLSearchParams(location.search).get('lang')==='ko'?'ko':'en';
    const translations=[];
    const translated=(element,content,attribute)=>{
      translations.push([element,content,attribute]);
      if(attribute)element.setAttribute(attribute,content[lang]);else element.textContent=content[lang];
      return element;
    };
    const tr=(tag,cls,value)=>translated(node(tag,cls),value);
    const figure=(url,caption,cls='')=>{
      const fig=node('figure','cov-figure '+cls),img=node('img');
      img.src=url;img.loading='lazy';img.decoding='async';translated(img,caption,'alt');
      fig.append(img,tr('figcaption','',caption));return fig;
    };
    const gallery=(imgs)=>{
      const grid=node('div','cov-gallery');
      for(const [file,caption] of imgs)grid.append(figure((/^coventry-\d{2}\.webp$/.test(file)?base:cdn)+file,caption));
      article.append(grid);
    };
    const bar=node('div','cov-language'),buttons={};
    bar.setAttribute('role','group');bar.setAttribute('aria-label','Language / 언어');
    for(const [code,label] of [['en','English'],['ko','한국어']]){
      const b=node('button');b.type='button';b.textContent=label;b.lang=code;b.setAttribute('aria-pressed',String(lang===code));
      b.addEventListener('click',()=>apply(code,true));buttons[code]=b;bar.append(b);
    }
    const cover=node('figure','nw-work-hero cov-cover'),logo=node('img');
    logo.src=base+'cover.svg';logo.fetchPriority='high';logo.width=1200;logo.height=800;
    translated(logo,pair('Coventry City FC concept crest on sky blue','스카이블루 배경 위 코번트리 시티 FC 콘셉트 크레스트'),'alt');
    cover.append(logo);hero?.remove();meta.before(bar,cover);
    const title=tr('h1','',T.title),facts=node('dl','bc-facts');
    for(const [k,v] of [[T.subject,T.title],[T.type,T.independent],[T.scope,T.disciplines]])facts.append(tr('dt','',k),tr('dd','',v));
    meta.replaceChildren(title,facts);
    for(const c of chapters){
      const block=node('section','bc-copy'),words=node('div','bc-text');
      block.append(tr('h2','',c.label),words);words.append(tr('h3','',c.title));
      c.body.en.forEach((p,i)=>words.append(tr('p','',pair(p,c.body.ko[i]))));article.append(block);
      if(c.values){
        const grid=node('div','cov-values');
        c.values.forEach(([head,desc])=>{const col=node('div');col.append(tr('h3','',head),tr('p','',desc));grid.append(col)});
        article.append(grid);
      }
      if(c.board)article.append(figure(base+'identity.svg',pair('Primary and alternative crest treatments · Original vector artwork','메인 및 변형 크레스트 · 원본 벡터 작업물'),'cov-board'));
      if(c.motion){
        const grid=node('div','cov-motion-grid');
        for(const type of ['reveal','scale']){
          const fig=node('figure','cov-motion'),stage=node('div','cov-stage cov-'+type),img=node('img');
          img.src=base+'crest.svg';img.alt='';img.width=89;img.height=89;
          stage.append(img);fig.append(stage,tr('figcaption','',type==='reveal'?pair('Crest reveal','크레스트 등장'):pair('Adaptive crest placement','가변형 크레스트 배치')));grid.append(fig);
        }
        article.append(grid);
        const panels=grid.querySelectorAll('.cov-motion');
        if('IntersectionObserver' in window){
          const io=new IntersectionObserver(entries=>{entries.forEach(e=>e.target.classList.toggle('is-visible',e.isIntersecting));if(!article.isConnected&&!entries.some(e=>e.isIntersecting))io.disconnect()},{threshold:.18});
          panels.forEach(p=>io.observe(p));
        }
      }
      if(c.type){
        const sample=node('figure','cov-type'),field=node('div','cov-type-field'),mark=node('img');
        mark.src=base+'crest.svg';mark.alt='';mark.width=89;mark.height=89;
        const lines=node('div');lines.append(tr('strong','',pair('COVENTRY CITY','COVENTRY CITY')),tr('span','',pair('FOOTBALL CLUB','FOOTBALL CLUB')),tr('p','',pair('The city. The club. The supporters.','도시, 클럽, 그리고 서포터.')));
        field.append(mark,lines);sample.append(field,tr('figcaption','',pair('Supporting communication · Proposed typographic composition','보조 커뮤니케이션 · 타이포그래피 구성 제안')));article.append(sample);
      }
      if(c.palette){
        const swatches=node('div','cov-palette');
        for(const [label,hex,ink] of [[pair('Sky blue','스카이블루'),'#84B7E9','#042B5D'],[pair('Deep navy','딥 네이비'),'#042B5D','#fff'],[pair('White','화이트'),'#FFFFFF','#042B5D'],[pair('Amber','앰버'),'#FFA900','#042B5D'],[pair('Red','레드'),'#E02426','#fff']]){
          const sw=node('div');sw.style.backgroundColor=hex;sw.style.color=ink;sw.append(tr('span','',label),Object.assign(node('span'),{textContent:hex}));swatches.append(sw);
        }
        article.append(swatches);
      }
      if(c.composition){
        const grid=node('div','cov-composition');
        ['cov-compact','cov-large'].forEach((cls,i)=>{const f=node('figure'),panel=node('div',cls),img=node('img');img.src=base+'crest.svg';img.alt='';img.width=89;img.height=89;panel.append(img);f.append(panel,tr('figcaption','',i?pair('Prominent signature','강조형 시그니처'):pair('Compact signature','축소형 시그니처')));grid.append(f)});article.append(grid);
      }
      if(c.featured)gallery(c.featured);
      if(c.images)gallery(c.images);
    }
    article.append(tr('p','cov-disclaimer',T.disclaimer));
    const anchors=top.querySelectorAll('a');
    const inquiry=node('section','bc-copy cov-inquiry'),inquiryWords=node('div','bc-text');
    inquiry.append(tr('h2','',pair('Football Club Inquiries','구단 협업 및 제안 문의')),inquiryWords);
    inquiryWords.append(
      tr('h3','',pair('An open invitation to Coventry City and football clubs worldwide.','코번트리 시티와 전 세계 축구 구단 관계자 여러분께.')),
      tr('p','',pair('If you represent Coventry City Football Club, or are responsible for its brand, communications or commercial development, we would be delighted to share the complete design concept and detailed proposal materials upon request. We welcome your feedback and the opportunity to discuss how the identity could be developed further with the club.','코번트리 시티 FC 및 구단의 브랜드, 커뮤니케이션, 사업 개발을 담당하시는 관계자분께서는 언제든 편하게 연락해 주세요. 요청해 주시면 본 프로젝트의 전체 디자인 콘셉트와 상세 제안 자료를 전달드리고, 구단과 함께 발전시켜 나갈 방향을 논의하고 싶습니다.')),
      tr('p','',pair('We also welcome inquiries from representatives of other football clubs. From crest renewal and club identity to matchday graphics, kits, merchandise and stadium environments, NINEWORKS can develop a tailored design proposal that respects the heritage and ambitions of your club. Feel free to contact us at any time.','다른 축구 구단의 관계자분들께도 제안과 협업의 기회는 열려 있습니다. 크레스트 리뉴얼과 클럽 아이덴티티부터 매치데이 그래픽, 유니폼, 굿즈, 경기장 공간까지 각 구단의 역사와 지향점에 맞는 디자인 제안을 준비해 드릴 수 있습니다. 언제든 나인웍스에 문의해 주세요.'))
    );
    const inquiryLinks=node('div','cov-inquiry-links');
    const proposal=tr('a','cov-inquiry-proposal',pair('Request a proposal','제안 자료 요청'));
    proposal.href=anchors[1]?.href||'/contact.html?projectType=branding&work=coventry-city-fc';
    const email=node('a','cov-inquiry-email');email.href='mailto:info@9works.kr';email.textContent='info@9works.kr';
    email.setAttribute('aria-label','Email NINEWORKS: info@9works.kr');
    inquiryLinks.append(proposal,email);inquiryWords.append(inquiryLinks);article.append(inquiry);
    if(anchors[0]){anchors[0].href='/concept.html';translated(anchors[0],T.back)}
    if(anchors[1])translated(anchors[1],T.contact);
    translated(top,T.nav,'aria-label');
    function refreshRelated(){
      const r=article.closest('[data-works-root]')?.querySelector('.nw-work-related-heading');
      if(r){const h=r.querySelector('h2'),a=r.querySelector('a');if(h)h.textContent=T.related[lang];if(a)a.textContent=T.all[lang]}
    }
    function refreshSave(){
      const b=saveBottom?.querySelector('button');
      if(!b)return;
      const saved=b.getAttribute('aria-pressed')==='true';
      const value=(saved?T.saved:T.save)[lang];
      // Preserve icon markup and bindings if present; the text-only button is normally managed by nwShelf.
      const label=[...b.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
      if(label){if(label.textContent.trim()!==value)label.textContent=value;}
      else if(!b.children.length&&b.textContent!==value)b.textContent=value;
      b.setAttribute('aria-label',value);
    }
    function apply(next,write){
      lang=next;article.lang=lang;
      for(const [item,content,attribute] of translations){if(attribute)item.setAttribute(attribute,content[lang]);else item.textContent=content[lang]}
      for(const [key,button] of Object.entries(buttons))button.setAttribute('aria-pressed',String(key===lang));
      document.title=T.title[lang]+' | NINEWORKS';
      if(write){const u=new URL(location.href);if(lang==='ko')u.searchParams.set('lang','ko');else u.searchParams.delete('lang');history.replaceState(history.state,'',u);}
      refreshRelated();refreshSave();
    }
    apply(lang,false);
    requestAnimationFrame(()=>{refreshRelated();refreshSave()});
    if(saveBottom&&'MutationObserver' in window){new MutationObserver(()=>refreshSave()).observe(saveBottom,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-pressed']})}
  };
})();
