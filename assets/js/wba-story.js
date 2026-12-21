(() => {
  'use strict';
  const base='/assets/images/west-bromwich-albion/', cdn='https://cdn.imweb.me/upload/S202410251a294b3f442b0/';
  const P=(en,ko)=>({en,ko});
  const title=P('West Bromwich Albion','웨스트브로미치 알비온');
  const N=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n};
  window.nwWbaCase=({article,hero,meta,top,saveBottom})=>{
    let lang=new URLSearchParams(location.search).get('lang')==='ko'?'ko':'en';
    const bindings=[], buttons={};
    const bound=(el,value,attr)=>{bindings.push([el,value,attr]);if(attr)el.setAttribute(attr,value[lang]);else el.textContent=value[lang];return el};
    const T=(tag,cls,value)=>bound(N(tag,cls),value);
    const svg=(file,alt)=>{const i=N('img');i.src=base+file+'?v=vector2';i.decoding='async';bound(i,alt,'alt');return i};
    const bar=N('div','wba-language');bar.setAttribute('role','group');bar.setAttribute('aria-label','Language / 언어');
    for(const [code,label] of [['en','English'],['ko','한국어']]){const b=N('button');b.type='button';b.lang=code;b.textContent=label;b.onclick=()=>apply(code,true);bar.append(b);buttons[code]=b}
    const cover=N('figure','nw-work-hero wba-cover');const badge=svg('crest.svg',P('Proposed Albion crest in navy and white','네이비와 화이트의 제안 크레스트'));badge.fetchPriority='high';badge.width=307;badge.height=404;cover.append(badge);hero?.remove();meta.before(bar,cover);
    const facts=N('dl','bc-facts');
    for(const [k,v] of [[P('Subject','연구 대상'),title],[P('Project Type','프로젝트 유형'),P('Independent rebranding concept','독립 리브랜딩 콘셉트')],[P('Scope','작업 범위'),P('Brand Strategy, Crest, Symbol, Visual Identity, Applications','브랜드 전략, 크레스트, 심벌, 비주얼 아이덴티티, 응용 디자인')],[P('Keywords','키워드'),P('Heritage · Throstle · Hawthorn · Albion','헤리티지 · 새 · 산사나무 · 알비온')]])facts.append(T('dt','',k),T('dd','',v));
    meta.replaceChildren(T('h1','',title),facts);
    const copy=(label,head,...body)=>{const s=N('section','bc-copy'),w=N('div','bc-text');s.append(T('h2','',label),w);w.append(T('h3','',head));body.forEach(p=>w.append(T('p','',p)));article.append(s);return w};
    const photo=(file,cap)=>{const f=N('figure','wba-photo'),i=N('img');i.src=cdn+file;i.loading='lazy';i.decoding='async';bound(i,cap,'alt');f.append(i,T('figcaption','',cap));return f};
    const gallery=(items)=>{const g=N('div','wba-grid');items.forEach(([file,en,ko])=>g.append(photo(file,P(en,ko))));article.append(g)};
    function mark(file,cap,dark,cls=''){const f=N('figure','wba-mark '+cls),s=N('div','wba-stage'+(dark?' wba-navy':' wba-white'));const i=svg(file,cap);i.loading='lazy';s.append(i);f.append(s,T('figcaption','',cap));return f}
    function marks(...figs){const g=N('div','wba-grid');g.append(...figs);article.append(g)}
    copy(P('Overview','프로젝트 개요'),P('Heritage, refined. Albion, redefined.','헤리티지를 정제하고, 알비온을 다시 정의합니다.'),
      P('This independent proposal explores how West Bromwich Albion’s recognisable visual heritage can work across contemporary football culture. The Throstle, the Hawthorn, navy and white stripes and the Albion name remain central to the identity.','웨스트브로미치 알비온의 고유한 시각적 헤리티지가 오늘날의 축구 문화 속에서 어떻게 작동할 수 있는지 탐구한 독립 제안입니다. 새와 산사나무, 네이비·화이트 스트라이프, 알비온이라는 이름을 중심에 두었습니다.'),
      P('Rather than invent a new history, the project proposes two complementary marks: a formal crest and a standalone Throstle signature. Both use the same restrained palette and carefully drawn vector forms.','새로운 역사를 만드는 대신 공식적인 방패형 엠블럼과 독립적인 새 시그니처를 연결하는 두 가지 로고 타입을 제안합니다. 동일한 절제된 컬러와 정교한 벡터 형태를 적용했습니다.'));
    copy(P('Heritage','헤리티지'),P('Preserve meaning. Improve recognition.','상징의 의미는 유지하고 인지성을 높입니다.'),
      P('The bird represents the club; the branch grounds the symbol in its home. The existing emblem provides the starting point for an identity that can remain recognisable on a shirt, a stadium graphic or a small digital screen.','새는 클럽을, 나뭇가지는 클럽의 터전을 상징합니다. 기존 엠블럼을 출발점으로 유니폼, 경기장 그래픽, 작은 디지털 화면에서도 인식할 수 있는 아이덴티티를 지향합니다.'));
    gallery([['02a141bb058ff.jpg','Heritage reference · Existing crest','헤리티지 참고 · 기존 엠블럼'],['88c609da157af.jpg','Earlier identity study','기존 아이덴티티 연구']]);
    copy(P('Primary Crest','대표 엠블럼'),P('A stronger silhouette, with the same story.','같은 이야기를 더 또렷한 실루엣으로.'),
      P('The shield retains the distinctive combination of the club name, vertical stripes, bird and hawthorn. Navy and white replace the multicolour treatment, allowing the badge to read as one unified composition while preserving the details particular to Albion.','방패 안의 클럽명과 세로 스트라이프, 새와 산사나무의 조합을 유지했습니다. 다색 표현을 네이비와 화이트로 통일해 알비온만의 디테일을 보존하면서 하나의 명확한 구성으로 읽히도록 설계했습니다.'));
    marks(mark('crest-positive.svg',P('Primary crest · Navy on white','대표 엠블럼 · 화이트 배경'),false),mark('crest.svg',P('Primary crest · White on navy','대표 엠블럼 · 네이비 배경'),true));
    copy(P('Secondary Signature','보조 시그니처'),P('The Throstle beyond the shield.','방패 밖에서도 인식되는 알비온의 새.'),
      P('The standalone bird and wordmark provide an alternative to the formal crest. The distinctive posture, spotted chest and hawthorn branch remain, while the open silhouette gives the identity more flexibility for merchandise and communications.','독립적인 새 심벌과 워드마크는 정식 크레스트의 대안으로 활용할 수 있습니다. 고유한 자세와 가슴의 점, 산사나무를 유지하면서 열린 실루엣으로 굿즈와 커뮤니케이션의 활용 범위를 넓혔습니다.'));
    marks(mark('throstle.svg',P('Throstle signature · Navy on white','새 시그니처 · 화이트 배경'),false),mark('throstle-reverse.svg',P('Throstle signature · White on navy','새 시그니처 · 네이비 배경'),true));
    copy(P('Motion Identity','모션 아이덴티티'),P('From the emblem to the club name.','엠블럼과 클럽명이 자연스럽게 연결됩니다.'),
      P('The crest appears with a restrained scale and reveal. In the secondary signature, the bird and lettering arrive in separate beats, preserving the original outlines rather than distorting the mark.','크레스트는 절제된 확대와 등장 모션으로 나타납니다. 보조 시그니처에서는 새와 글자가 시간차를 두고 드러나며 원본 윤곽의 왜곡 없이 연결됩니다.'));
    const motion1=mark('crest.svg',P('Crest · Reveal and scale','크레스트 · 등장과 확대'),true,'wba-motion wba-crest-motion');
    const motion2=N('figure','wba-mark wba-motion wba-symbol-motion'),stage=N('div','wba-stage wba-navy wba-layers');
    const bird=svg('bird-motion.svg',P('Throstle and hawthorn','새와 산사나무')),type=svg('type-motion.svg',title);bird.className='wba-bird';type.className='wba-type';stage.append(bird,type);motion2.append(stage,T('figcaption','',P('Signature · Symbol and wordmark','시그니처 · 심벌과 워드마크')));marks(motion1,motion2);
    copy(P('Color System','컬러 시스템'),P('Navy and white are the identity.','네이비와 화이트 자체가 아이덴티티입니다.'),
      P('The two-colour system carries the visual memory of the striped kit. The supplied navy value is used directly; the marks are prepared for both light and dark surroundings without a new accent colour.','두 가지 컬러로 스트라이프 유니폼의 시각적 기억을 이어갑니다. 전달된 원본 네이비 값을 그대로 사용하고, 새로운 강조색 없이 밝은 배경과 어두운 배경에서 모두 사용할 수 있도록 정리했습니다.'));
    const palette=N('div','wba-palette');for(const [code,name] of [['#091453','Albion Navy'],['#FFFFFF','White']]){const item=N('div');item.style.backgroundColor=code;item.style.color=code==='#FFFFFF'?'#091453':'#fff';item.append(T('strong','',P(name,name==='White'?'화이트':'알비온 네이비')),N('span'));item.lastChild.textContent=code;palette.append(item)}article.append(palette);
    copy(P('Applications','응용 디자인'),P('An identity built for the football environment.','축구 환경 전반에서 확장되는 아이덴티티.'),
      P('The system is intended for kits, matchday graphics, merchandise, signage and digital communication. The following images document earlier application studies; the updated vector marks above are the current proposed identity.','유니폼, 경기 당일 그래픽, 굿즈, 사인, 디지털 커뮤니케이션으로 확장할 수 있는 체계입니다. 아래 이미지는 이전 응용 디자인 연구 자료이며, 현재 제안하는 로고는 위의 업데이트된 벡터 시안입니다.'));
    const archive=['c4bc2d79767f9.png','1cbc42d8e81d9.png','768555af75161.png','3ac0c310df2dd.png','0bd26c92e530c.png','6067ec48b08d3.png','8787b5ce3cb07.png','3dad5f9f6ab41.png','4090fe400ea65.png','09ce4cf42f04b.png','69343081e2101.png','74a58678269b3.png','f21efd24c88c4.png','3eabef5c1e812.png','615e64270eb41.png','a6da6c475866c.png','ec4bc5708aed2.png','65817a742fb10.png','a424c4332c705.png','94ed587bb91a4.png'];
    const photos=N('div','wba-grid wba-archive');archive.forEach(file=>{const i=N('img');i.src=cdn+file;i.loading='lazy';i.decoding='async';bound(i,P('Earlier Albion identity application study','알비온 이전 응용 디자인 연구'),'alt');photos.append(i)});article.append(photos);
    article.append(T('p','wba-notice',P('Independent concept proposal. This is not an official commission, endorsement or adopted club identity.','독립 디자인 콘셉트 제안으로, 구단의 공식 의뢰·승인 또는 채택된 아이덴티티가 아닙니다.')));
    const inquiry=copy(P('Project Inquiries','프로젝트 및 협업 문의'),P('Open to a conversation with clubs and their teams.','구단 및 관계자분들의 문의를 환영합니다.'),
      P('If you represent West Bromwich Albion, we would be pleased to share the proposal materials and discuss further development. We also welcome inquiries from other football clubs looking for a tailored identity proposal.','웨스트브로미치 알비온 관계자분들께서 연락 주시면 제안 자료를 전달해 드리고 추가 발전 방향을 논의할 수 있습니다. 타 축구 구단에서도 필요에 맞는 아이덴티티 제안을 요청하실 수 있습니다.'),
      P('Contact us at any stage, from early planning to a specific production brief. If you have materials or reference links, please include them.','기획 단계부터 구체적인 제작 요청까지 편하게 남겨주세요. 준비된 자료나 참고 링크가 있다면 함께 보내주시면 좋습니다.'));
    const links=N('div','wba-links'),request=T('a','wba-request',P('Request a proposal','제안 자료 요청')),email=N('a');request.href='/contact.html?projectType=branding&work=west-bromwich-albion';email.href='mailto:info@9works.kr';email.textContent='info@9works.kr';links.append(request,email);inquiry.append(links);
    const nav=top.querySelectorAll('a');if(nav[0]){nav[0].href='/concept.html';bound(nav[0],P('Concept','콘셉트'))}if(nav[1])bound(nav[1],P('Project inquiry','프로젝트 문의'));
    function refresh(){const r=article.closest('[data-works-root]')?.querySelector('.nw-work-related-heading');if(r){const h=r.querySelector('h2'),a=r.querySelector('a');if(h)h.textContent=P('Related concept studies','함께 살펴볼 콘셉트')[lang];if(a)a.textContent=P('All concepts','전체 콘셉트')[lang]}}
    function apply(next,write){lang=next;article.lang=lang;bindings.forEach(([el,v,attr])=>{if(attr)el.setAttribute(attr,v[lang]);else el.textContent=v[lang]});Object.entries(buttons).forEach(([code,b])=>b.setAttribute('aria-pressed',String(code===lang)));document.title=title[lang]+' | NINEWORKS';if(write){const url=new URL(location.href);if(lang==='ko')url.searchParams.set('lang','ko');else url.searchParams.delete('lang');history.replaceState(history.state,'',url)}refresh()}
    apply(lang,false);requestAnimationFrame(refresh);
    if('IntersectionObserver' in window){
      const obs=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('is-visible',e.isIntersecting)),{threshold:.28});[motion1,motion2].forEach(f=>obs.observe(f));
      const cleanup=new MutationObserver(()=>{if(!article.isConnected){obs.disconnect();cleanup.disconnect()}});requestAnimationFrame(()=>{if(article.isConnected)cleanup.observe(article.parentNode,{childList:true})});
    }
  };
})();
