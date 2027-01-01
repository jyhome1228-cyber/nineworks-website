/* Independently initiated case studies, separate from commissioned work. */
window.NW_CONCEPT_PROJECT_IDS = Object.freeze(["blackpool-fc","reading-fc","west-bromwich-albion","coventry-city-fc","tythonic-industries"]);
window.nwIsConceptWork = work => {
  if (window.NW_CONCEPT_PROJECT_IDS.includes(typeof work === 'string' ? work : work?.id)) return true;
  if (!work || typeof work !== 'object') return false;
  // New cases can be classified without editing this list when explicitly identified as independent studies.
  return /\bIndependent (?:Concept|Design Study|Rebranding Study|Project)\b|\bSelf[- ]initiated (?:Concept|Design Study|Project)\b/i.test(String(work.client || '')) ||
    /독립\s*(?:디자인|리브랜딩|아이덴티티|콘셉트)\s*(?:연구|스터디|프로젝트)|가상\s*(?:기업|브랜드).{0,60}독립\s*(?:디자인|콘셉트)/.test(String(work.subtitle || ''));
};
(()=>{
const key='nw.reading.v1';
function read(){
 try{return JSON.parse(localStorage.getItem(key)||'[]').filter(i=>typeof i.title==='string'&&/^\/(?!\/)/.test(i.url)&&new URL(i.url,location.origin).origin===location.origin)}catch{return []}
}
function bind(btn,item){
 if(item.kind==='포트폴리오'){btn.remove();return}
 const note=document.createElement('span');note.setAttribute('role','status');note.style.cssText='display:block;font:400 14px/1.6 Pretendard,sans-serif';
 btn.after(note);
 const sync=()=>{
  const saved=read(),existing=saved.find(i=>i.url===item.url);
  if(existing&&item.image&&!existing.image){
    try{
      const raw=JSON.parse(localStorage.getItem(key)||'[]');
      const index=raw.findIndex(i=>i.url===item.url);
      if(index>=0){raw[index]={...raw[index],image:item.image,title:item.title||raw[index].title,kind:item.kind||raw[index].kind};localStorage.setItem(key,JSON.stringify(raw))}
    }catch{}
  }
  const active=!!existing;
  btn.textContent=active?'저장 취소':item.kind+' 담기';btn.setAttribute('aria-pressed',String(active))
};
 sync();
 btn.onclick=()=>{
 const all=read(),next=all.filter(i=>i.url!==item.url),adding=next.length===all.length;
 if(adding)next.unshift(item);
 try{localStorage.setItem(key,JSON.stringify(next));sync();note.textContent=adding?item.kind+(item.kind!=='매거진'?'를':'을')+' 담았어요.':'저장을 취소했습니다.'}
 catch{note.textContent='브라우저 저장 설정을 확인해 주세요.'}
 };
}
function mount(parent,item){
 if(item.kind==='포트폴리오')return;
 const b=document.createElement('button');b.type='button';b.style.cssText='display:block;margin:14px 0 6px;background:white;color:#171717;border:1px solid #bbb;padding:7px 12px;font:500 13px Pretendard,sans-serif;cursor:pointer;border-radius:0';parent.append(b);bind(b,item)
}
window.nwShelf={bind,read,mount,key};
})();
/* Shared navigation for the public, independent pages. */
(() => {
  'use strict';
  const header = document.querySelector('.nw-header[data-nw-shell]');
  if (!header) return;
  if (header.dataset.navBound) return;
  const toggle = header.querySelector('.nw-menu');
  const nav = header.querySelector('.nw-nav');
  if (!toggle || !nav) return;
  header.dataset.navBound = 'true';
  // A restored page should keep its reading position without replaying the entry.
  if (performance.getEntriesByType?.('navigation')[0]?.type === 'back_forward') {
    document.documentElement.classList.add('nw-restored');
  }
  // Keep one consistent information architecture across every public page.
  nav.innerHTML = [
    '<div class="nw-nav-group nw-nav-about">' +
      '<a class="nw-nav-top" href="/about.html">About</a>' +
      '<button class="nw-nav-disclosure" type="button" aria-label="About 하위 메뉴 열기" aria-controls="nw-about-submenu" aria-expanded="false"><span aria-hidden="true"></span></button>' +
      '<div class="nw-nav-submenu" id="nw-about-submenu" aria-label="About 메뉴">' +
        '<a class="nw-nav-sub" href="/projects.html">Services</a>' +
        '<a class="nw-nav-sub" href="/ability.html">Ability</a>' +
        '<a class="nw-nav-sub" href="/designer.html">Designer</a>' +
        '<a class="nw-nav-sub" href="/partner-network.html">Partner Network</a>' +
      '</div>' +
    '</div>',
    ['Branding', '/selected-works.html'],
    ['Portfolio', '/portfolio.html'],
    ['Concept', '/concept.html'],
    ['Magazine', '/magazine.html'],
    ['Journal', '/journal.html'],
    ['Designer Consulting', '/designer-consulting.html'],
    ['Contact', '/contact.html']
  ].map(item => typeof item === 'string' ? item : '<a class="nw-nav-top" href="' + item[1] + '">' + item[0] + '</a>').join('');
  const account=document.createElement('div');
  account.className='nw-account-links';account.setAttribute('aria-label','회원 메뉴');
  // Preserve the selected magazine article across header links and form switches.
  const fromMagazine=['/magazine.html','/magazine-detail.html'].includes(location.pathname);
  const fromEntry=['/join.html','/register.html'].includes(location.pathname);
  const destination=fromMagazine?location.pathname+location.search+location.hash:
    (fromEntry?new URLSearchParams(location.search).get('return'):null);
  const backQuery=destination?'?return='+encodeURIComponent(destination):'';
  const guestMenu='<a href="/join.html'+backQuery+'">로그인</a><a href="/register.html'+backQuery+'">회원가입</a>';
  account.innerHTML=guestMenu;
  const wide=matchMedia('not all and (max-width:1024px)');
  function place(){if(wide.matches){nav.append(account);account.style.marginLeft=''}else{toggle.before(account);account.style.marginLeft='auto'}}
  place();
  if (wide.addEventListener) wide.addEventListener('change',place);
  else wide.addListener(place);
  Promise.all([import('/assets/js/firebase-client.js'),import('https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js')]).then(([{auth},a])=>{
    if(!auth)return;
    // Attach existing guest likes even if the login returns to a magazine article.
    a.onAuthStateChanged(auth,user=>{
      if(!user)return;
      try{
        const pending=localStorage.getItem('nw.portfolio.likes.v1.user.'+user.uid+'.pending');
        if(localStorage.getItem('nw.portfolio.likes.v1')||(pending&&pending!=='{}'))import('/assets/js/portfolio-likes.js?v=20261222.1').catch(()=>{});
      }catch{}
    });
    a.onAuthStateChanged(auth,user=>{account.innerHTML=user?'<a href="/my.html">마이페이지</a>':guestMenu;});
  }).catch(()=>{});
  const footer = document.querySelector('.nw-footer[data-nw-shell]');
  if (footer) {
    const main = footer.querySelector('.nw-footer-main');
    if (main) main.innerHTML = `
      <div class="nw-footer-brand">
        <a class="nw-brand" href="/" aria-label="NINEWORKS 홈"><img src="/assets/nineworks-renewal-logo.svg" alt="NINEWORKS" width="135"></a>
        <p>BM DEVELOPER, NINEWORKS<br>비즈니스모델 고도화 전문 에이전시</p>
        <div class="nw-footer-business">
          <span>나인웍스 · 대표 박재영</span>
          <span>사업자등록번호 728-35-00866</span>
          <span>브랜드 전략 · 시각디자인 · 디지털 · 제작</span>
        </div>
      </div>
      <div class="nw-footer-col"><h2>Explore</h2><nav class="nw-footer-links" aria-label="하단 메뉴">
        <a href="/about.html">About</a>
        <a href="/projects.html">Services</a><a href="/ability.html">Ability</a><a href="/selected-works.html">Branding</a>
        <a href="/portfolio.html">Portfolio</a><a href="/concept.html">Concept</a>
        <a href="/magazine.html">Magazine</a><a href="/journal.html">Journal</a><a href="/designer-consulting.html">Designer Consulting</a><a href="/contact.html">Contact</a>
      </nav></div>
      <div class="nw-footer-col"><h2>Company</h2><nav class="nw-footer-company-links" aria-label="회사 안내">
        <a href="/performance.html">기업현황</a><a href="/recruit.html">채용 안내</a>
        <a href="/designer.html">대표 디자이너</a><a href="/partner-network.html">협업 파트너 등록</a>
        <a href="https://www.behance.net/the9works" target="_blank" rel="noopener noreferrer">Behance</a>
      </nav></div>
      <div class="nw-footer-col"><h2>Contact</h2><div class="nw-footer-contact">
        <a href="mailto:info@9works.kr">info@9works.kr</a>
        <a href="tel:01054225650">010-5422-5650</a>
        <a href="/contact.html">프로젝트 및 협업 문의</a>
        <a href="https://parkjaeyoung.me" target="_blank" rel="noopener noreferrer">parkjaeyoung.me</a>
      </div></div>`;
    const bottom = footer.querySelector('.nw-footer-bottom');
    if (bottom) {
      bottom.innerHTML = `<span>© NINEWORKS. All rights reserved.</span><nav class="nw-footer-utility" aria-label="이용 안내"><a href="/privacy.html">개인정보처리방침</a><a href="#main" data-nw-back-to-top>맨 위로</a></nav>`;
      bottom.querySelector('[data-nw-back-to-top]').addEventListener('click', event => {
        event.preventDefault();
        if (event.detail === 0) header.querySelector('.nw-brand')?.focus({preventScroll:true});
        window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      });
    }
  }

  const homeSections = {
    '#about': '/about.html', '#business': '/projects.html', '#services': '/projects.html',
    '#projects': '/selected-works.html', '#research': '/about.html', '#contact': '/contact.html', '#freelancer-registration': '/partner-network.html'
  };
  function followOldHomeSection() {
    if (!['/', '/index.html'].includes(location.pathname)) return;
    const destination = homeSections[location.hash];
    if (destination) location.replace(destination + location.search);
  }
  followOldHomeSection();
  window.addEventListener('hashchange', followOldHomeSection);
  const desktop = wide;
  const aboutGroup = nav.querySelector('.nw-nav-about');
  const disclosure = aboutGroup.querySelector('.nw-nav-disclosure');
  const submenu = aboutGroup.querySelector('.nw-nav-submenu');
  let hoverPreview = false;
  function setSubmenu(open, restoreFocus=false) {
    hoverPreview = false;
    aboutGroup.classList.toggle('is-submenu-open', open);
    disclosure.setAttribute('aria-expanded', String(open));
    disclosure.setAttribute('aria-label', 'About 하위 메뉴 '+(open?'닫기':'열기'));
    if (restoreFocus) disclosure.focus({preventScroll:true});
  }
  disclosure.addEventListener('click', event => {
    // A first mouse click confirms a hover preview. Keyboard and touch toggle directly.
    const confirm = hoverPreview && event.detail > 0 && event.pointerType !== 'touch';
    setSubmenu(confirm || disclosure.getAttribute('aria-expanded') !== 'true');
    sizeOpenNav();
  });
  disclosure.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    setSubmenu(true);
    (event.key === 'ArrowDown' ? submenu.firstElementChild : submenu.lastElementChild)?.focus();
  });
  aboutGroup.addEventListener('pointerenter', event => {
    if (desktop.matches && event.pointerType === 'mouse' && disclosure.getAttribute('aria-expanded') !== 'true') {
      setSubmenu(true);
      hoverPreview = true;
    }
  });
  aboutGroup.addEventListener('pointerleave', event => {
    if (desktop.matches && event.pointerType === 'mouse' && !aboutGroup.contains(document.activeElement)) setSubmenu(false);
  });
  aboutGroup.addEventListener('focusout', event => {
    if (desktop.matches && event.relatedTarget && !aboutGroup.contains(event.relatedTarget)) setSubmenu(false);
  });
  const backdrop = document.createElement('div');
  backdrop.className = 'nw-nav-backdrop';
  backdrop.hidden = true;
  backdrop.setAttribute('aria-hidden', 'true');
  header.append(backdrop);
  let restoreMenuScroll = null;
  function lockMenuScroll() {
    // Lock only the viewport. A scrollable body would pull the sticky header offscreen.
    const style = document.documentElement.style;
    const previous = ['overflow-x', 'overflow-y'].map(name =>
      [name, style.getPropertyValue(name), style.getPropertyPriority(name)]);
    style.setProperty('overflow', 'hidden');
    return () => previous.forEach(([name, value, priority]) => {
      if (value) style.setProperty(name, value, priority);
      else style.removeProperty(name);
    });
  }
  // In-app browsers can expose a smaller visual viewport than 100vh, especially in landscape.
  function sizeOpenNav() {
    if (!nav.classList.contains('open')) return;
    const viewport = window.visualViewport;
    const bottom = viewport ? viewport.height + viewport.offsetTop : window.innerHeight;
    // offsetTop ignores the menu's slide-in transform.
    const top = header.getBoundingClientRect().top + nav.offsetTop;
    nav.style.setProperty('--nw-menu-available', Math.max(0, Math.floor(bottom - top)) + 'px');
  }
  window.addEventListener('resize', sizeOpenNav);
  window.visualViewport?.addEventListener('resize', sizeOpenNav);
  window.visualViewport?.addEventListener('scroll', sizeOpenNav);
  function closeNav(restoreFocus = false) {
    nav.classList.remove('open');
    setSubmenu(false);
    nav.style.removeProperty('--nw-menu-available');
    header.classList.remove('has-open-menu');
    backdrop.hidden = true;
    restoreMenuScroll?.();
    restoreMenuScroll = null;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
    if (restoreFocus) toggle.focus({preventScroll: true});
  }
  toggle.addEventListener('click', () => {
    if (nav.classList.contains('open')) { closeNav(); return; }
    if (desktop.matches || document.querySelector('dialog[open]')) return;
    nav.classList.add('open');
    header.classList.add('has-open-menu');
    backdrop.hidden = false;
    restoreMenuScroll = lockMenuScroll();
    nav.scrollTop = 0;
    if (submenu.querySelector('.is-current')) setSubmenu(true);
    sizeOpenNav();
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
  });
  backdrop.addEventListener('click', () => closeNav(true));
  header.addEventListener('click', event => {
    if (event.target.closest('a[href]')) closeNav();
  });
  document.addEventListener('pointerdown', event => {
    if (!header.contains(event.target) && (restoreMenuScroll || aboutGroup.classList.contains('is-submenu-open'))) closeNav();
    else if (desktop.matches && !aboutGroup.contains(event.target)) setSubmenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (disclosure.getAttribute('aria-expanded') === 'true') {
      event.preventDefault(); setSubmenu(false, true);
    } else if (nav.classList.contains('open')) {
      event.preventDefault(); closeNav(true);
    }
  });
  header.addEventListener('focusout', event => {
    // A touch gesture or browser chrome interaction may report no related target.
    if (event.relatedTarget && !header.contains(event.relatedTarget)) closeNav();
  });
  const closeOnResize = () => {
    const hiddenFocus = !desktop.matches && nav.contains(document.activeElement);
    const onToggle = desktop.matches && document.activeElement === toggle;
    closeNav(hiddenFocus);
    if (onToggle) (nav.querySelector('.nw-nav-top.is-current') || nav.querySelector('.nw-nav-top'))?.focus({preventScroll:true});
  };
  if (desktop.addEventListener) desktop.addEventListener('change',closeOnResize);
  else desktop.addListener(closeOnResize);
  window.addEventListener('pagehide', () => closeNav());
  window.addEventListener('pageshow', event => { if (event.persisted) { document.documentElement.classList.add('nw-restored'); closeNav(); } });
  let current = location.pathname === '/index.html' ? '/' : location.pathname;
  if (current === '/portfolio-detail.html') {
    const params = new URLSearchParams(location.search);
    const origin = params.get('from');
    current = window.nwIsConceptWork(params.get('work')) || origin === 'concept' ? '/concept.html' : origin === 'selected' || origin === 'home' ? '/selected-works.html'
      : origin === 'development' ? '/development-projects.html' : origin === 'projects' ? '/projects.html' : origin === 'about' ? '/about.html' : origin === 'lab' ? '/' : '/portfolio.html';
  } else if (current === '/local-branding-detail.html') current = '/portfolio.html';
  else if (current === '/magazine-detail.html') current = '/magazine.html';
  else if (current.startsWith('/journal/')) current = '/journal.html';
  else if (['/portfolio-west-bromwich-albion.html','/portfolio-coventry-city.html','/portfolio-tythonic-industries.html','/portfolio-tythonic-industries-en.html'].includes(current)) current = '/concept.html';
  else if (['/sv-optimization.html','/website-development.html','/commerce-development.html','/system-development.html','/package-design.html','/branding-design.html','/product-detail-design.html','/brand-business-consulting.html','/product-development.html','/product-visualization.html','/ux-ui-design.html','/visual-content-production.html','/corporate-ir-design.html','/print-graphic-design.html','/spatial-environmental-design.html'].includes(current)) current = '/ability.html';
  else if (current === '/development-bramer.html') current = '/development-projects.html';
  else if (current.startsWith('/portfolio-') || current === '/project-lorve.html') current = '/portfolio.html';
  else if (current.startsWith('/news-') || current.startsWith('/news/')) current = '/portfolio.html';
  else if (['/website-projects.html', '/system-projects.html', '/development-projects.html'].includes(current)) current = '/projects.html';
  else if (['/performance.html', '/recruit.html'].includes(current)) current = '/about.html';
  else if (['/services.html', '/branding-projects.html', '/company-build-projects.html', '/service-creation-projects.html',  '/package-projects.html', '/editorial-projects.html', '/content-projects.html', '/exhibition-projects.html', '/ongoing-projects.html'].includes(current)) current = '/projects.html';
  if (current === '/development-projects.html' || /^\/works\/(fineb|tne-epc)\/(index\.html)?$/.test(current)) current = '/projects.html';
  nav.querySelectorAll('a.nw-nav-top, a.nw-nav-sub').forEach(anchor => {
    const path = new URL(anchor.href).pathname;
    const active = path === current;
    const aboutChild = path === '/about.html' && ['/projects.html', '/ability.html', '/designer.html', '/partner-network.html'].includes(current);
    anchor.classList.toggle('is-current', active || aboutChild);
    if (active) anchor.setAttribute('aria-current', 'page');
    else anchor.removeAttribute('aria-current');
  });
  document.querySelectorAll('.pg-media img, .nw-company-case-media img').forEach(image => {
    const media = image.parentElement;
    let placeholder;
    function showFallback() {
      if (!placeholder) {
        placeholder = document.createElement('span');
        placeholder.className = 'nw-media-placeholder';
        placeholder.textContent = image.alt || '프로젝트 이미지';
        media.append(placeholder);
      }
      media.classList.add('nw-media-missing');
    }
    image.addEventListener('error', showFallback);
    image.addEventListener('load', () => {
      if (!image.naturalWidth) return;
      media.classList.remove('nw-media-missing');
      placeholder?.remove();
      placeholder = null;
    });
    if (image.complete && image.getAttribute('src') && !image.naturalWidth) showFallback();
  });
  header.classList.add('is-ready');
})();

/* Public assistant, mounted only on the common public shell. */
if(document.querySelector('.nw-header[data-nw-shell]')&&!/^\/(?:admin(?:[./2-]|$)|proposal\/|partner\/|join\.html|register\.html|verify\.html)/i.test(location.pathname)){import('/assets/js/nw-chatbot.js?v=20261226.journey7').catch(e=>console.warn('[NINEWORKS] assistant unavailable',e?.message));}


/* Public behavioral analytics is independent from the existing traffic counters. */
if(document.querySelector('.nw-header[data-nw-shell]')&&!/^\/(?:admin(?:[./2-]|$)|proposal\/|partner(?:[./-]|$)|join\.html|register\.html|verify\.html|my\.html)/i.test(location.pathname)){
  import('/assets/js/journey-tracker.js?v=20261226.journey7').catch(()=>{});
}
