(() => {
  'use strict';
  const base='/assets/images/blackpool-fc/';
  const P=(en,ko)=>({en,ko});
  const N=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e};
  window.nwBlackpoolCase=({article,hero,meta,top})=>{
    article.classList.add('bc-reading','bc-blackpool');
    let lang=new URLSearchParams(location.search).get('lang')==='ko'?'ko':'en';
    const bindings=[],buttons={};
    const bind=(e,v,attr)=>{bindings.push([e,v,attr]);if(attr)e.setAttribute(attr,v[lang]);else e.textContent=v[lang];return e};
    const T=(tag,cls,v)=>bind(N(tag,cls),v);
    const notice=P('Independent design study by NINEWORKS. Not commissioned, approved or adopted by Blackpool Football Club.','나인웍스의 독립 디자인 연구이며, 블랙풀 FC의 공식 의뢰·승인 또는 채택된 아이덴티티가 아닙니다.');
    const bar=N('div','reading-language');bar.setAttribute('role','group');bar.setAttribute('aria-label','Language / 언어');
    for(const [code,label] of [['en','English'],['ko','한국어']]){const b=N('button');b.type='button';b.lang=code;b.textContent=label;b.addEventListener('click',()=>apply(code,true));bar.append(b);buttons[code]=b}
    function figure(file,cap,cls=''){
      const photo=file.endsWith('.webp'),f=N('figure','reading-figure '+cls+(photo?' reading-photo':' reading-crest')),i=N('img'),frame=N('div','reading-frame');
      i.src=base+file;i.decoding='async';i.loading='eager';i.fetchPriority=photo?'low':'auto';i.width=photo?1248:1200;i.height=photo?832:800;
      bind(i,cap,'alt');frame.append(i);f.append(frame,T('figcaption','',cap));return f
    }
    const photo=(file,en,ko,cls='')=>figure(file,P(en,ko),cls);
    const cover=N('figure','nw-work-hero reading-cover');
    const stage=N('div','reading-hero-stage'),front=N('img','reading-hero-primary'),reverse=N('div','reading-hero-reverse'),back=N('img'),replay=T('button','reading-replay',P('Replay motion','모션 다시 보기'));
    front.src=base+'cover.svg';front.width=1200;front.height=800;front.fetchPriority='high';bind(front,P('Blackpool FC white signature on tangerine','탠저린 배경의 블랙풀 FC 화이트 시그니처'),'alt');
    back.src=base+'full-colour-plate.svg';back.width=1200;back.height=800;back.alt='';reverse.setAttribute('aria-hidden','true');reverse.append(back);stage.append(front,reverse);replay.type='button';cover.append(stage,replay);
    const replayHero=()=>{stage.classList.remove('reading-play');void stage.offsetWidth;stage.classList.add('reading-play')};replay.addEventListener('click',replayHero);
    hero?.remove();meta.before(bar,cover);
    const facts=N('dl','bc-facts');
    for(const [k,v] of [[P('Subject','연구 대상'),P('Blackpool Football Club · Lancashire, England','Blackpool Football Club · 잉글랜드 랭커셔')],[P('Project Type','프로젝트 유형'),P('Independent rebranding concept','독립 리브랜딩 콘셉트')],[P('Scope','작업 범위'),P('Heritage Research · Crest · Brand Identity · Applications','헤리티지 연구 · 크레스트 · 브랜드 아이덴티티 · 응용 디자인')],[P('Year','연구 연도'),P('2026','2026')]])facts.append(T('dt','',k),T('dd','',v));
    meta.replaceChildren(T('h1','',P('Blackpool FC','Blackpool FC')),facts,T('p','reading-notice',notice));
    const copy=(label,heading,...paras)=>{const s=N('section','bc-copy'),w=N('div','bc-text');s.append(T('h2','',label),w);w.append(T('h3','',heading));paras.forEach(p=>w.append(T('p','',p)));article.append(s);return w};
    function grid(...items){const g=N('div','reading-grid');g.append(...items);article.append(g)}
    copy(P('Overview','프로젝트 개요'),P('Heritage in Progress.','전통을 계승하는 진보.'),
      P('This independent identity study reinterprets the historic heraldic language associated with Blackpool FC. Rather than replacing the club’s recognisable character with a generic modern badge, the proposal refines the crest, its colour hierarchy and its relationship to the wordmark.','블랙풀 FC가 계승해 온 전통 문장의 시각 언어를 현대적으로 재해석하는 독립 리브랜딩 연구입니다. 구단의 고유성을 일반적인 현대형 배지로 대체하지 않고 문장의 조형과 색채의 위계, 워드마크와의 관계를 정돈했습니다.'),
      P('The concept is grounded in tangerine, the seaside town and the motto PROGRESS. It explores a consistent identity from the embroidered kit to the stadium and supporters’ everyday experiences.','탠저린 오렌지, 해안 도시의 지역성, 그리고 PROGRESS라는 모토에서 출발합니다. 유니폼 자수부터 경기장, 서포터의 일상까지 일관된 시각 경험으로 확장할 수 있는 아이덴티티를 제안합니다.'));
    article.append(photo('supporter-flags.webp','Supporters’ flags · Proposed identity application','서포터 플래그 · 콘셉트 목업','reading-wide'));
    const heritage=copy(P('Heritage','역사와 헤리티지'),P('The story of the seaside town.','해안 도시의 이야기를 담은 문장.'),
      P('Founded in 1887, Blackpool Football Club is closely associated with its Lancashire seaside home. The civic arms combine a flying gull and alternating dark and golden waves, reflecting the sea and the sandy shore. The fleur-de-lis and rampant lion refer to the Banks and Cocker families, while the thunderbolt recalls the town’s early use of electric lighting and transport.','1887년 창단한 블랙풀 FC의 정체성은 랭커셔의 해안 도시 블랙풀과 긴밀하게 연결되어 있습니다. 도시 문장의 비행하는 갈매기와 검은색·황금색 물결은 바다와 모래사장을 나타내며, 백합과 사자는 Banks 및 Cocker 가문을, 번개는 전기 조명과 교통을 선도한 도시의 역사를 상징합니다.'),
      P('The concept retains the windmill, battlements, shield, heraldic motifs and the PROGRESS motto as visual anchors. The symmetrical seahorse-like supporters and ornamental leaves are treated as elements of the proposed design, not as a claim about the original civic blazon.','풍차, 성벽, 방패, 문장 요소와 PROGRESS 모토를 핵심 시각 자산으로 계승했습니다. 양옆의 해마형 장식과 잎사귀는 이번 제안의 조형적 요소로 활용하며 공식 도시 문장의 구성으로 단정하지 않습니다.'),
      P('The club moved to Bloomfield Road in 1901, creating a lasting connection between the team and its home ground. Tangerine shirts arrived in 1923 after director Albert Hargreaves recommended the distinctive Dutch colour. The club briefly changed its colours in the 1930s before returning to tangerine in 1938.','구단은 1901년 블룸필드 로드에 정착하며 홈구장과 오랜 역사를 이어왔습니다. 1923년에는 디렉터 앨버트 하그리브스가 네덜란드 대표팀의 색에서 영감을 받아 탠저린 유니폼을 제안했습니다. 1930년대 잠시 다른 색을 사용했지만 1938년 다시 탠저린으로 돌아왔습니다.'),
      P('The 1953 FA Cup final became the defining chapter of the club’s story. Blackpool came from behind to defeat Bolton Wanderers 4–3 in the match remembered as the Matthews Final. In 1955–56, the club finished second in the First Division, its highest league position.','1953년 FA컵 결승은 블랙풀의 역사를 대표하는 장면이 되었습니다. 볼턴 원더러스에 3–1로 뒤지던 경기를 4–3으로 뒤집으며 매튜스 파이널이라는 이름으로 기억됩니다. 1955–56 시즌에는 1부 리그 준우승을 기록해 구단 역사상 가장 높은 리그 순위를 달성했습니다.'));
    const ref=N('a','blackpool-source');ref.href='https://www.blackpool.gov.uk/your-council/the-council/the-mayor/blackpool-town-hall-history';ref.target='_blank';ref.rel='noopener noreferrer';bind(ref,P('Reference: Blackpool Council · civic coat of arms','참고: 블랙풀 시의회 · 도시 문장의 역사'));heritage.append(ref);
    const timeline=N('div','reading-timeline reading-timeline-long');
    for(const [year,head,body] of [
      ['1887',P('Foundation','창단'),P('Blackpool Football Club is founded in Lancashire.','랭커셔에서 블랙풀 축구 클럽이 창단됩니다.')],
      ['1901',P('Bloomfield Road','블룸필드 로드'),P('The club establishes its long-standing home at Bloomfield Road.','블룸필드 로드와 구단의 오랜 인연이 시작됩니다.')],
      ['1923',P('Tangerine identity','탠저린 아이덴티티'),P('The distinctive tangerine shirt is introduced.','구단을 대표하는 탠저린 유니폼이 처음 등장합니다.')],
      ['1938',P('Colour restored','컬러의 복귀'),P('Tangerine returns as the club’s defining colour.','탠저린이 구단을 대표하는 컬러로 돌아옵니다.')],
      ['1953',P('The Matthews Final','매튜스 파이널'),P('Blackpool wins the FA Cup in a memorable 4–3 final.','기억에 남을 4–3 역전승으로 FA컵을 들어 올립니다.')],
      ['1955–56',P('First Division runners-up','1부 리그 준우승'),P('The club records its highest league finish.','구단 역사상 가장 높은 리그 순위를 기록합니다.')],
      ['2010',P('Premier League','프리미어리그'),P('Blackpool reaches the Premier League for the first time.','구단 역사상 처음으로 프리미어리그에 진출합니다.')]]){const item=N('div');const strong=N('strong');strong.textContent=year;item.append(strong,T('h4','',head),T('p','',body));timeline.append(item)}article.append(timeline);
    const sources=N('ul','reading-references');
    for(const [url,label] of [
      ['https://www.blackpoolsupporterstrust.com/did-you-know',P('Blackpool Supporters’ Trust · Club history','Blackpool Supporters’ Trust · 구단 역사')],
      ['https://www.visitfyldecoast.info/wp-content/uploads/2023/08/A-History-of-Blackpool-FINAL.pdf',P('A History of Blackpool · Tangerine and club history','A History of Blackpool · 탠저린과 구단의 역사')]
    ]){const li=N('li'),a=T('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);sources.append(li)}
    heritage.append(sources);
    copy(P('Design Rationale','리뉴얼 방향'),P('Refinement, not erasure.','역사를 삭제하지 않는 정제.'),
      P('The proposal respects the historic crest structure while simplifying internal details, balancing the outer silhouette and bringing the windmill, helmet and shield into a more consistent graphic language. The crest is constructed as solid colour areas with defined negative spaces rather than relying on three-dimensional effects.','역사적 문장의 구조를 존중하면서 내부 디테일을 정리하고 외곽 실루엣과 풍차·투구·방패의 조형 언어를 일관되게 다듬었습니다. 입체적인 효과가 아니라 명확한 색면과 여백으로 문장을 구성했습니다.'),
      P('The shield has a clear hierarchy: three distinct heraldic charges above the repeated waves and flying gull. The motto remains legible in the lower ribbon, keeping the relationship between the town and the club visible.','방패 상단에는 백합·번개·사자를 각각 구분하고 하단에는 반복되는 파도와 갈매기를 배치했습니다. 하단 리본의 모토를 유지해 도시와 구단의 연결이 전달되도록 구성했습니다.'));
    grid(figure('crest-plate.svg',P('Proposed full-colour crest','풀컬러 크레스트 제안')),figure('wordmark-plate.svg',P('Wordmark · founding year 1887','워드마크 · 창단 연도 1887'),'blackpool-wordmark'));
    copy(P('Crest System','크레스트 시스템'),P('One crest, four expressions.','하나의 크레스트, 네 가지 표현.'),
      P('The supplied vector artwork defines the signature system: the white reverse on tangerine, the white reverse on black, the full-colour crest on white and the tangerine one-colour version. The club name and founding year form a separate wordmark for applications with more room.','제공된 벡터 원본을 기준으로 탠저린과 블랙 배경의 화이트 반전, 화이트 배경의 풀컬러, 탠저린 단색 시그니처를 구성했습니다. 구단명과 창단 연도는 충분한 공간이 있는 매체에 함께 활용할 워드마크로 구성했습니다.'),
      P('The artwork is the proposed master reference. Small-size legibility, consistency of variants and the reproduction of fine details should be tested before manufacturing.','벡터 시안을 기준으로 제작 전 축소 가독성, 컬러 변형 간의 일관성과 자수·인쇄 재현성을 검증할 필요가 있습니다.'));
    grid(figure('cover.svg',P('White / Tangerine','화이트 / 탠저린')),figure('black-plate.svg',P('White / Black','화이트 / 블랙')));
    grid(figure('full-colour-plate.svg',P('Full-colour signature','풀컬러 시그니처')),figure('orange-plate.svg',P('Tangerine signature','탠저린 단색')));
    copy(P('Colour','컬러 시스템'),P('Tangerine at the centre.','탠저린을 중심으로.'),
      P('The palette uses the existing proposal’s tangerine with near-black, white and burnt orange. High contrast allows the identity to move between the bright home colour, monochrome away applications and the warmer full-colour crest.','제안 벡터의 탠저린에 블랙, 화이트, 번트 오렌지를 더한 컬러 체계입니다. 명확한 대비를 통해 홈 유니폼의 선명한 컬러, 모노크롬 어웨이 적용과 풀컬러 문장으로 확장합니다.'));
    const palette=N('div','reading-palette');for(const [hex,name,fg] of [['#FB7005',P('Tangerine','탠저린'),'#181818'],['#13171A',P('Black','블랙'),'#fff'],['#A43409',P('Burnt orange','번트 오렌지'),'#fff'],['#FFFFFF',P('White','화이트'),'#181818']]){const a=N('div');a.style.backgroundColor=hex;a.style.color=fg;a.append(T('strong','',name),N('span'));a.lastChild.textContent=hex;palette.append(a)}article.append(palette);
    copy(P('Applications','응용 디자인'),P('From the pitch to the city.','경기장에서 도시로 확장하는 아이덴티티.'),
      P('The following AI-assisted visualisations are concept mockups, not photographs of an identity already implemented by the club. They explore the proposed system across matchday, apparel, retail, signage and club communications.','아래 이미지는 AI를 활용한 콘셉트 목업으로, 구단이 실제로 도입한 아이덴티티 사진이 아닙니다. 경기일, 유니폼, 리테일, 공간 사인 및 구단 커뮤니케이션에 대한 응용 방향을 탐색했습니다.'));
    copy(P('Kit & Apparel','유니폼'),P('A crest made to be worn.','유니폼과 함께하는 크레스트.'),
      P('The embroidered full-colour crest is explored on tangerine fabric, while a white reverse provides contrast on black. A simplified reverse signature can also be adapted to club apparel and supporter merchandise.','탠저린 원단 위 풀컬러 자수와 블랙 원단 위 화이트 반전 문장을 제안합니다. 동일한 시그니처의 단색 버전은 구단 의류와 서포터 굿즈에도 적용할 수 있습니다.'));
    grid(photo('home-crest.webp','Home kit · Crest and wordmark','홈 유니폼 · 크레스트와 워드마크'),photo('away-crest.webp','Away kit · White reverse','어웨이 유니폼 · 화이트 반전'));
    grid(photo('home-detail.webp','Home kit · Embroidery detail','홈 유니폼 · 자수 디테일'),photo('locker-room.webp','Locker room · Apparel display','라커룸 · 구단 의류'));
    copy(P('Stadium & Retail','경기장과 리테일'),P('A recognisable presence.','공간에서도 선명한 정체성.'),
      P('Illuminated stadium signage, interior displays and storefront graphics translate the identity into physical scale. The full-colour and reverse versions offer different ways to maintain visual contrast across materials and lighting conditions.','경기장 조명 사인, 실내 디스플레이, 스토어 그래픽으로 아이덴티티의 물리적 확장성을 탐색했습니다. 소재와 조명에 따라 풀컬러·반전 버전을 활용해 대비를 유지할 수 있습니다.'));
    article.append(photo('stadium-night.webp','Stadium exterior · Illuminated signature','경기장 외관 · 조명 시그니처','reading-wide'));
    grid(photo('interior-sign.webp','Interior sign · Tangerine reverse','실내 사인 · 탠저린 반전'),photo('club-store.webp','Club store · Window application','구단 스토어 · 유리면 사인'));
    copy(P('Club Communications','구단 커뮤니케이션'),P('The identity beyond the badge.','배지를 넘어서는 브랜드 경험.'),
      P('Presentation kits, printed materials and dimensional signs extend the same vocabulary beyond the matchday kit. The tangerine, black and white system gives each application a consistent point of recognition.','제안서 키트, 인쇄물, 입체 문장 사인으로 동일한 시각 언어를 경기일 유니폼 밖까지 확장합니다. 탠저린·블랙·화이트 컬러 체계가 매체 전반의 인지 기준이 됩니다.'));
    grid(photo('stationery.webp','Club stationery · Brand materials','구단 스테이셔너리 · 브랜드 인쇄물'),photo('presentation-kit.webp','Presentation kit · Crest and pins','프레젠테이션 키트 · 문장과 배지'));
    article.append(photo('dimensional-crest.webp','Dimensional crest · Signage concept','입체 문장 · 공간 사인 콘셉트','reading-wide'));
    const inquiry=copy(P('Collaboration','협업 제안'),P('Let’s build the next chapter.','구단의 다음 장을 함께 설계합니다.'),
      P('If representatives of Blackpool Football Club are interested in this independent study, NINEWORKS welcomes the opportunity to share the proposal and discuss a formal crest renewal or a wider visual identity programme.','블랙풀 FC 구단 관계자 또는 담당자분께서 본 독립 연구에 관심이 있으시다면, 나인웍스는 제안 자료를 공유하고 공식 크레스트 리뉴얼과 비주얼 아이덴티티 발전 방향을 함께 논의할 수 있습니다.'),
      P('We also welcome inquiries from other football clubs and sports organisations seeking a heritage-led renewal, from brand research and crest design to guidelines, kits, stadium graphics, merchandise and digital communication.','헤리티지 기반의 리뉴얼을 검토하는 다른 축구 구단 및 스포츠 조직의 문의도 환영합니다. 브랜드 연구, 문장과 심벌, 가이드라인, 유니폼, 경기장 그래픽, 굿즈 및 디지털 커뮤니케이션까지 함께 작업할 수 있습니다.'));
    const actions=N('div','reading-inquiry-actions'),link=T('a','reading-request',P('Request a proposal','리뉴얼 제안 문의')),email=T('a','reading-email',P('Email NINEWORKS','이메일 문의'));
    link.href='/contact.html?projectType=branding&work=blackpool-fc';email.href='mailto:info@9works.kr?subject=Football%20Club%20Identity%20Inquiry';actions.append(link,email);inquiry.append(actions);
    article.append(T('p','reading-notice',notice));
    const nav=top.querySelectorAll('a');if(nav[0]){nav[0].href='/concept.html';bind(nav[0],P('Concept','콘셉트'))}if(nav[1])bind(nav[1],P('Project inquiry','프로젝트 문의'));
    function refresh(){const r=article.closest('[data-works-root]')?.querySelector('.nw-work-related-heading');if(r){const h=r.querySelector('h2'),a=r.querySelector('a');if(h)h.textContent=P('Related concept studies','함께 살펴볼 콘셉트')[lang];if(a)a.textContent=P('All concepts','전체 콘셉트')[lang]}}
    function apply(next,write){lang=next;article.lang=lang;meta.lang=lang;bindings.forEach(([e,v,attr])=>attr?e.setAttribute(attr,v[lang]):e.textContent=v[lang]);Object.entries(buttons).forEach(([code,b])=>b.setAttribute('aria-pressed',String(code===lang)));document.title='Blackpool FC | NINEWORKS';if(write){const u=new URL(location.href);if(lang==='ko')u.searchParams.set('lang','ko');else u.searchParams.delete('lang');history.replaceState(history.state,'',u)}refresh()}
    apply(lang,false);requestAnimationFrame(refresh);
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const ready=()=>{if(!motion.matches)replayHero()};
    if(!motion.matches){if(document.getElementById('nw-brand-entry')){const intro=new MutationObserver(()=>{if(!document.getElementById('nw-brand-entry')){intro.disconnect();ready()}});intro.observe(document.body,{childList:true});setTimeout(()=>{intro.disconnect();if(!stage.classList.contains('reading-play'))ready()},4300)}else requestAnimationFrame(()=>requestAnimationFrame(ready))}
    if('IntersectionObserver' in window&&!motion.matches){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,img=el.querySelector('.reading-frame img');const reveal=()=>el.classList.add('reading-inview');if(img&&!img.complete)img.addEventListener('load',reveal,{once:true});else reveal();observer.unobserve(el)}),{threshold:.12,rootMargin:'0px 0px -3% 0px'});article.querySelectorAll('.bc-copy,.reading-figure,.reading-timeline,.reading-palette').forEach(item=>observer.observe(item));motion.addEventListener?.('change',e=>{if(e.matches){observer.disconnect();stage.classList.remove('reading-play')}});window.addEventListener('pagehide',()=>observer.disconnect(),{once:true})}
  };
})();