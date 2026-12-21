(() => {
  'use strict';
  const base='/assets/images/reading-fc/';
  const P=(en,ko)=>({en,ko});
  const N=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e};
  window.nwReadingCase=({article,hero,meta,top})=>{
    article.classList.add('bc-reading');
    let lang=new URLSearchParams(location.search).get('lang')==='ko'?'ko':'en';
    const bindings=[],buttons={};
    const bind=(e,v,attr)=>{bindings.push([e,v,attr]);if(attr)e.setAttribute(attr,v[lang]);else e.textContent=v[lang];return e};
    const T=(tag,cls,v)=>bind(N(tag,cls),v);
    const title=P('Reading FC','Reading FC');
    const notice=P('Independent design study by NINEWORKS. Not commissioned, endorsed or adopted by Reading Football Club.','나인웍스의 독립 디자인 연구이며, 레딩 FC의 공식 의뢰·승인 또는 채택된 아이덴티티가 아닙니다.');
    const bar=N('div','reading-language');bar.setAttribute('role','group');bar.setAttribute('aria-label','Language / 언어');
    for(const [code,label] of [['en','English'],['ko','한국어']]){const b=N('button');b.type='button';b.lang=code;b.textContent=label;b.addEventListener('click',()=>apply(code,true));bar.append(b);buttons[code]=b}
    function figure(file,cap,cls='',eager=false){
      const photo=file.endsWith('.webp'),f=N('figure','reading-figure '+cls+(photo?' reading-photo':' reading-crest')),i=N('img'),frame=N('div','reading-frame');
      i.src=base+file;i.decoding='async';i.loading='eager';i.fetchPriority=photo?'low':'auto';if(eager)i.fetchPriority='high';
      i.width=photo?1248:1200;i.height=photo?832:800;
      bind(i,cap,'alt');frame.append(i);f.append(frame);if(!eager)f.append(T('figcaption','',cap));return f
    }
    const photo=(file,en,ko,cls='')=>figure(file,P(en,ko),cls);
    const cover=N('figure','nw-work-hero reading-cover');
    const stage=N('div','reading-hero-stage'),front=N('img','reading-hero-primary'),reverse=N('div','reading-hero-reverse'),back=N('img'),replay=T('button','reading-replay',P('Replay motion','모션 다시 보기'));
    front.src=base+'signature-plate.svg';front.width=1200;front.height=800;front.fetchPriority='high';bind(front,P('Reading FC primary signature','레딩 FC 대표 시그니처'),'alt');
    back.src=base+'reverse-plate.svg';back.width=1200;back.height=800;back.alt='';reverse.setAttribute('aria-hidden','true');reverse.append(back);
    stage.append(front,reverse);replay.type='button';cover.append(stage,replay);
    const replayHero=()=>{stage.classList.remove('reading-play');void stage.offsetWidth;stage.classList.add('reading-play')};
    replay.addEventListener('click',replayHero);
    hero?.remove();meta.before(bar,cover);
    const facts=N('dl','bc-facts');
    for(const [k,v] of [[P('Subject','연구 대상'),P('Reading Football Club · Berkshire, England','Reading Football Club · 잉글랜드 버크셔')],[P('Project Type','프로젝트 유형'),P('Independent rebranding concept','독립 리브랜딩 콘셉트')],[P('Scope','작업 범위'),P('Heritage Research · Brand Strategy · Crest · Visual Identity · Applications','헤리티지 연구 · 브랜드 전략 · 크레스트 · 비주얼 아이덴티티 · 응용 디자인')],[P('Year','연구 연도'),P('2026','2026')]])facts.append(T('dt','',k),T('dd','',v));
    meta.replaceChildren(T('h1','',title),facts,T('p','reading-notice',notice));
    const copy=(label,heading,...paras)=>{const s=N('section','bc-copy'),w=N('div','bc-text');s.append(T('h2','',label),w);w.append(T('h3','',heading));paras.forEach(p=>w.append(T('p','',p)));article.append(s);return w};
    function grid(...items){const g=N('div','reading-grid');g.append(...items);article.append(g)}
    copy(P('Overview','프로젝트 개요'),P('The Royals, distilled.','로열스의 본질을 현대적으로 정리하다.'),
      P('Founded in 1871, Reading Football Club has an identity rooted in the town of Reading, the Royal County of Berkshire and its recognisable blue-and-white hooped shirts. This proposal sets out to make those connections clearer, not to erase them.','1871년 창단한 레딩 FC의 아이덴티티는 레딩이라는 도시, 왕실 전통을 지닌 버크셔주, 그리고 블루와 화이트의 수평 스트라이프 유니폼에 뿌리를 두고 있습니다. 이번 연구는 이러한 연결을 지우는 것이 아니라 더욱 선명하게 전달하기 위한 제안입니다.'),
      P('The proposed system begins with the crest and extends to apparel, stadium signage, supporter flags and digital media. It balances the sense of permanence expected from a historic club with the practical needs of contemporary communication.','크레스트에서 출발하여 유니폼, 경기장 사인, 서포터 플래그, 디지털 환경으로 확장되는 시각 체계를 구상했습니다. 역사 깊은 클럽의 무게감과 오늘날의 커뮤니케이션에 필요한 실용성을 함께 고려합니다.'));
    article.append(photo('stadium-exterior.webp','Stadium exterior · Proposed identity application','콘셉트 목업 · 경기장 외관 아이덴티티','reading-wide'));
    const hist=copy(P('Heritage','역사와 헤리티지'),P('A town, a royal county, a football club.','도시와 왕실의 전통, 그리고 축구 클럽.'),
      P('Reading began in the winter of 1871. Its earlier nickname, the Biscuitmen, reflected the town’s biscuit-making industry; in 1976 the club became known as the Royals, an association with Royal Berkshire. The new stadium era in 1998 introduced a circular crest bringing together the lion, crown and club colours.','레딩 FC는 1871년 겨울에 시작되었습니다. 과거의 별칭인 비스킷맨은 지역의 비스킷 산업을 반영했으며, 1976년부터 왕실의 버크셔를 상징하는 로열스라는 별칭을 사용했습니다. 1998년 새 경기장으로 이전하는 시기에 사자, 왕관과 구단의 컬러를 결합한 원형 크레스트가 등장했습니다.'));
    const timeline=N('div','reading-timeline');
    for(const [date,head,body] of [
      ['1871',P('Foundation','창단'),P('The club is established in Reading.','레딩을 연고로 축구 클럽이 시작됩니다.')],
      ['1886',P('Maiwand Lion','마이완드 사자'),P('The local memorial sculpture is unveiled in Forbury Gardens.','포버리 가든에 지역의 추모 조각상이 세워집니다.')],
      ['1976',P('The Royals','로열스'),P('The nickname connects the club to Royal Berkshire.','버크셔의 왕실 전통을 반영한 별칭으로 변경합니다.')],
      ['1998',P('A new crest','새 크레스트'),P('The stadium move brings a new chapter in club identity.','새 경기장 이전과 함께 새로운 아이덴티티가 등장합니다.')]]){const item=N('div');item.append(N('strong'),T('h4','',head),T('p','',body));item.firstChild.textContent=date;timeline.append(item)}
    article.append(timeline);
    copy(P('Design Rationale','리뉴얼 배경'),P('Recognition before ornament.','장식보다 먼저 인지되는 상징.'),
      P('The established badge contains meaningful references, but the lion, crown, football, coloured panels and lettering compete for attention within a compact circle. At small reproduction sizes, this density can make individual elements harder to distinguish. This is a design assessment, not a measured performance claim.','기존 엠블럼에는 의미 있는 상징이 다수 존재합니다. 그러나 작은 원 안의 사자, 왕관, 축구공, 여러 색면과 문자가 동시에 강조되어 상징 간 위계가 분산됩니다. 축소 적용 시 각각의 요소가 구분되기 어려울 수 있다는 시각적 분석을 바탕으로 리뉴얼 방향을 설정했습니다.'),
      P('The proposal retains the familiar circular structure and founding year, removes the central football, elevates the lion as the main subject and moves the crowns into the supporting ring. The striped field is organised into a clear horizontal base.','익숙한 원형 구조와 창단 연도는 계승하고, 중앙 축구공을 덜어낸 자리에 사자를 주요 상징으로 배치했습니다. 왕관은 외곽 링의 보조 요소로 이동하고, 수평 스트라이프는 안정적인 하단 구조로 정리했습니다.'));
    copy(P('Symbol','핵심 심벌'),P('A lion with a local story.','레딩만의 이야기를 가진 사자.'),
      P('The Maiwand Lion is a recognisable landmark in Forbury Gardens, created by George Blackall Simonds and unveiled in 1886 as a memorial. The proposed lion draws on the standing, four-legged profile and raised head of the sculpture, rather than using a generic crowned lion or a football mascot.','마이완드 사자는 조각가 조지 블랙올 시먼즈가 제작하여 1886년 포버리 가든에 세운 추모 조각상으로, 레딩을 대표하는 도시의 상징입니다. 제안 심벌은 일반적인 왕관을 쓴 사자나 스포츠 마스코트 대신, 네 발로 지면을 딛고 고개를 들어 올린 조각상의 자세에서 출발합니다.'),
      P('The silhouette, mane, body and base are organised to read as a single emblem. The crowns refer to Berkshire, the hoops preserve the football tradition, and the surrounding wordmark and 1871 anchor the badge in the club’s history.','사자의 실루엣과 갈기, 몸체, 받침을 하나의 심벌로 인지할 수 있도록 구성했습니다. 왕관은 버크셔를, 스트라이프는 구단의 전통을 계승하며, 외곽 구단명과 1871은 정체성의 역사적 기준점으로 기능합니다.'));
    
    copy(P('Crest System','크레스트 시스템'),P('One identity, multiple colour expressions.','하나의 아이덴티티, 다양한 컬러 표현.'),
      P('Navy and white form the primary signature, chosen for its strong contrast and clarity. The existing red is preserved in the full-colour heritage variant, while a blue-ring alternative offers a more saturated visual expression. The supplied vectors are the master artwork for this study.','대표 시그니처는 대비와 명료성이 높은 네이비·화이트 버전으로 설정했습니다. 기존 레드는 풀컬러 헤리티지 변형에 남겨두며, 블루 링 변형은 보다 강한 컬러 인상을 전달하는 대안으로 설정했습니다. 전달된 벡터 원본을 본 연구의 기준 시안으로 사용합니다.'),
      P('The intended rule is that the lion remains recognisable across every variant. Before any production use, the colour variants should be checked against the primary silhouette and tested in embroidery and small digital sizes.','모든 변형에서 동일한 사자의 조형적 특징이 유지되는 것이 핵심 원칙입니다. 실제 제작 전에는 컬러별 사자 형태를 대표 시그니처와 대조하고, 자수 및 디지털 축소 적용에서 가독성을 검증해야 합니다.'));
    grid(figure('signature-plate.svg',P('Primary signature · Navy on white','대표 시그니처 · 네이비 / 화이트')),figure('reverse-plate.svg',P('Reversed signature · White on blue','반전 시그니처 · 화이트 / 블루')),figure('full-colour-plate.svg',P('Full-colour heritage crest','풀컬러 헤리티지 크레스트')),figure('blue-ring-plate.svg',P('Royal blue ring variant','로열 블루 링 변형')));
    copy(P('Colour & Graphic Language','컬러와 그래픽 모티프'),P('From the hoops to the wider experience.','유니폼의 수평 스트라이프를 브랜드 전체로.'),
      P('The palette draws its values from the submitted vector artwork. Navy provides the formal signature, royal blue carries the club’s sporting energy, white gives clarity, and red acts as a heritage accent. Horizontal hoops become a repeatable graphic device for flags, scarves, matchday layouts and signage.','제공된 벡터 시안에서 컬러 기준값을 가져왔습니다. 네이비는 절제된 대표 시그니처를, 로열 블루는 구단의 활기를, 화이트는 명료성을 전달하며 레드는 헤리티지 강조색으로 활용됩니다. 수평 스트라이프는 플래그, 머플러, 경기일 그래픽, 공간 사인으로 반복 확장됩니다.'));
    const palette=N('div','reading-palette');for(const [hex,name] of [['#08214F',P('Signature Navy','시그니처 네이비')],['#024295',P('Royal Blue','로열 블루')],['#FFFFFF',P('White','화이트')],['#D40C26',P('Heritage Red','헤리티지 레드')]]){const a=N('div');a.style.backgroundColor=hex;a.style.color=hex==='#FFFFFF'?'#08214F':'#fff';a.append(T('strong','',name),N('span'));a.lastChild.textContent=hex;palette.append(a)}article.append(palette);
    const motif=N('figure','reading-motif'),bands=N('div','reading-bands');
    bands.setAttribute('aria-hidden','true');
    for(let j=0;j<4;j++)bands.append(N('span'));
    motif.append(bands,T('figcaption','',P('Graphic motif · Blue-and-white hoops','그래픽 모티프 · 블루·화이트 수평 스트라이프')));article.append(motif);
    copy(P('Applications','응용 디자인'),P('Built around the matchday experience.','경기일의 경험으로 확장하는 아이덴티티.'),
      P('The proposed identity is intended to be experienced wherever the club meets its supporters, not only on the badge. The following studies explore how the same visual principles can connect apparel, spatial design, signage, transport and club communications.','제안한 아이덴티티는 배지에 머무르지 않고 서포터가 구단을 만나는 모든 접점으로 확장됩니다. 유니폼, 공간 디자인, 사인, 이동 수단, 인쇄물에서 동일한 시각 원칙이 어떻게 작동할 수 있는지 탐색했습니다.'),
      P('The following images are AI-assisted concept mockups, not photographs of an implemented identity. The vector crests above remain the reference artwork; visual differences in the mockups would be resolved during production development.','아래 이미지는 AI를 활용한 콘셉트 목업이며 실제 적용 사진이 아닙니다. 위 벡터 크레스트가 제안의 기준이며, 목업에 나타난 세부 형태 차이는 실제 제작 단계에서 조정할 수 있습니다.'));
    copy(P('Kit & Apparel','유니폼 아이덴티티'),P('Recognisable in every detail.','작은 디테일까지 이어지는 구단의 정체성.'),
      P('The horizontal blue-and-white hoops carry the history of the club. An embroidered full-colour badge and a restrained crown-and-year treatment inside the collar show how heritage can be expressed on the pitch and in the supporter’s everyday experience.','구단의 역사적 자산인 블루·화이트 수평 스트라이프 위에 풀컬러 자수 배지를 적용하고, 옷깃 안쪽에는 왕관과 창단 연도를 절제된 방식으로 배치했습니다. 경기장과 팬들의 일상에서도 구단의 정체성이 이어지도록 설계한 방향입니다.'));
    grid(photo('kit-crest.webp','Embroidered heritage crest on the hooped shirt','수평 스트라이프 유니폼의 풀컬러 자수 크레스트'),photo('kit-collar.webp','Collar detail · The Royals and founding year','유니폼 옷깃 · 로열스와 창단 연도'));
    copy(P('Stadium & Environment','경기장 공간 아이덴티티'),P('The club identity as a place.','공간 전체가 하나의 구단으로 인지되도록.'),
      P('The tunnel, stands, pitch flag and dressing room translate the circular crest, blue-and-white hoops and founding year into architectural graphics and physical details. The visual language helps shape a continuous matchday journey from the players’ spaces to the supporters’ seats.','선수 입장 통로와 관중석, 코너 플래그, 라커룸까지 원형 크레스트와 블루·화이트 스트라이프, 창단 연도를 공간 그래픽과 시설 디테일로 전개했습니다. 선수의 공간에서 관중석까지 경기일의 경험이 일관된 인상으로 이어지도록 구상했습니다.'));
    grid(photo('player-tunnel.webp','Players’ tunnel · Heritage graphics and hoops','선수 입장 통로 · 헤리티지 그래픽과 스트라이프'),photo('dressing-room.webp','Dressing room · Spatial identity and team heritage','라커룸 · 공간 아이덴티티와 팀 헤리티지'));
    grid(photo('stadium-seats.webp','Stadium seating · Reversed signature','경기장 좌석 · 반전 시그니처'),photo('corner-flag.webp','Corner flag · Royal blue signature','코너 플래그 · 로열 블루 시그니처'));
    
    copy(P('Mobility & Communication','이동수단 및 커뮤니케이션'),P('A consistent presence beyond the stadium.','경기장 밖에서도 이어지는 브랜드 경험.'),
      P('The team coach becomes a travelling expression of the identity. Programmes, envelopes and membership materials extend the signature into the club’s regular communications, with options for formal and full-colour applications.','선수단 버스는 이동하는 구단의 아이덴티티가 되고, 프로그램과 봉투, 멤버십 관련 인쇄물은 구단의 일상적인 커뮤니케이션으로 확장됩니다. 사용 목적에 따라 단색 대표 시그니처와 풀컬러 변형을 적용할 수 있습니다.'));
    grid(photo('team-bus.webp','Team coach · Proposed vehicle graphics','선수단 버스 · 차량 그래픽'),photo('stationery.webp','Club stationery and matchday communications','구단 인쇄물과 매치데이 커뮤니케이션'));
    const refs=copy(P('Research References','역사 자료'),P('Historical context and sources.','역사적 배경의 참고 자료.'));
    const ul=N('ul','reading-references');
    for(const [url,label] of [['https://www.readingfc.co.uk/history',P('Reading FC — Club history','Reading FC — 구단 공식 역사')],['https://www.readingmuseum.org.uk/maiwand-lion',P('Reading Museum — Maiwand Lion','Reading Museum — 마이완드 사자')],['https://collections.readingmuseum.org.uk/pdfs/H471.pdf',P('Reading Museum — Football in Reading','Reading Museum — 레딩의 축구 역사')],['https://media.reading.gov.uk/news/new-exhibition-at-reading-museum-celebrates-150-years-of-reading-football-club',P('Reading Borough Council — 150 years of Reading FC','Reading Borough Council — 창단 150주년 역사')],['https://cdn.vox-cdn.com/uploads/chorus_asset/file/23122342/150_Years_A_Royal_Review_TTE_2021_v1871.pdf#page=37',P('The Tilehurst End — 150 Years: A Royal Review (crest history)','The Tilehurst End — 150주년 크레스트 역사')]]){const li=N('li'),a=T('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);ul.append(li)}refs.append(ul);
    const inquiry=copy(P('Club & Project Inquiries','구단 리뉴얼 및 협업 문의'),P('Let’s develop the next chapter of your club identity.','구단의 다음 아이덴티티를 함께 준비합니다.'),
      P('If you represent Reading Football Club and are interested in this concept, NINEWORKS would be pleased to share the proposal and discuss further development, including an official crest renewal and a complete visual identity system tailored to the club.','레딩 FC의 구단 관계자 또는 담당자분께서 본 콘셉트에 관심이 있으시다면, 나인웍스는 제안 자료를 공유하고 공식 크레스트 리뉴얼과 구단에 맞춘 비주얼 아이덴티티 시스템의 발전 방향을 함께 논의할 수 있습니다.'),
      P('We also welcome inquiries from other football clubs and sports organisations seeking a new identity or a heritage-led renewal. Our work can cover brand research, crest and symbol development, identity guidelines, kits, stadium graphics, merchandise and digital communication.','리뉴얼을 검토 중인 다른 축구 구단과 스포츠 조직의 문의도 환영합니다. 구단의 역사와 고유한 문화에 기반한 브랜드 연구부터 크레스트·심벌 개발, 아이덴티티 가이드라인, 유니폼, 경기장 그래픽, 굿즈, 디지털 커뮤니케이션까지 함께 작업할 수 있습니다.'),
      P('We welcome conversations at any stage, from an initial idea to a detailed project brief.','초기 아이디어 단계부터 구체적인 프로젝트 기획까지 편하게 문의해 주세요.'));
    const actions=N('div','reading-inquiry-actions'),link=T('a','reading-request',P('Request a proposal','리뉴얼 제안 문의')),email=T('a','reading-email',P('Email NINEWORKS','이메일 문의'));
    link.href='/contact.html?projectType=branding&work=reading-fc';email.href='mailto:info@9works.kr?subject=Football%20Club%20Identity%20Inquiry';actions.append(link,email);inquiry.append(actions);
    article.append(T('p','reading-notice',notice));
    const nav=top.querySelectorAll('a');if(nav[0]){nav[0].href='/concept.html';bind(nav[0],P('Concept','콘셉트'))}if(nav[1])bind(nav[1],P('Project inquiry','프로젝트 문의'));
    function refresh(){const r=article.closest('[data-works-root]')?.querySelector('.nw-work-related-heading');if(r){const h=r.querySelector('h2'),a=r.querySelector('a');if(h)h.textContent=P('Related concept studies','함께 살펴볼 콘셉트')[lang];if(a)a.textContent=P('All concepts','전체 콘셉트')[lang]}}
    function apply(next,write){lang=next;article.lang=lang;bindings.forEach(([e,v,attr])=>attr?e.setAttribute(attr,v[lang]):e.textContent=v[lang]);Object.entries(buttons).forEach(([code,b])=>b.setAttribute('aria-pressed',String(code===lang)));document.title='Reading FC | NINEWORKS';if(write){const u=new URL(location.href);if(lang==='ko')u.searchParams.set('lang','ko');else u.searchParams.delete('lang');history.replaceState(history.state,'',u)}refresh()}
    apply(lang,false);requestAnimationFrame(refresh);
    // Native motion: one intentional brand wipe; images, palette and timeline reveal once in view.
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const ready=()=>{if(!motion.matches)replayHero()};
    if(!motion.matches){
      if(document.getElementById('nw-brand-entry')){
        const intro=new MutationObserver(()=>{if(!document.getElementById('nw-brand-entry')){intro.disconnect();ready()}});
        intro.observe(document.body,{childList:true});setTimeout(()=>{intro.disconnect();if(!stage.classList.contains('reading-play'))ready()},4300);
      }else requestAnimationFrame(()=>requestAnimationFrame(ready));
    }
    if('IntersectionObserver' in window && !motion.matches){
      const items=[...article.querySelectorAll('.reading-figure, .reading-timeline, .reading-palette, .reading-motif')];
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        const el=entry.target,img=el.querySelector('.reading-frame img');
        const reveal=()=>el.classList.add('reading-inview');
        if(img && !img.complete)img.addEventListener('load',reveal,{once:true});else reveal();
        observer.unobserve(el);
      }),{threshold:.12,rootMargin:'0px 0px -3% 0px'});
      items.forEach(item=>observer.observe(item));
      motion.addEventListener?.('change',e=>{if(e.matches){observer.disconnect();stage.classList.remove('reading-play')}});
      window.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
    }
  };
})();
