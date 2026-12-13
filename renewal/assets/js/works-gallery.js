(() => {
'use strict';
const root=document.querySelector('[data-works-root]');
const hub=window.NW_PORTFOLIO_HUB;
if(!root)return;
if(!hub){root.textContent='자료 연결에 실패했습니다. 기존 포트폴리오를 이용해 주세요.';const a=document.createElement('a');a.href='/portfolio.html';a.textContent='기존 포트폴리오 보기';a.className='nw-link';root.append(a);return}
const labels={all:'전체 작업',major:'주요 프로젝트',branding:'브랜딩',package:'패키지 디자인',detailpage:'상세페이지 디자인',website:'웹사이트',system:'프로그램 및 시스템',editorial:'편집디자인',instagram:'인스타그램 콘텐츠',ir:'IR·PPT',event:'이벤트 디자인',localbranding:'로컬 브랜딩'};
const allowed=p=>p&&p.id&&p.id!=='nineworks-crm'&&!p.private&&!p.hidden&&!p.isPrivate;
const el=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null&&value!=='')n.textContent=String(value);return n};
function url(value){try{if(typeof value!=='string'||!value.trim())return '';const u=new URL(value,location.origin+'/');return /^https?:$/.test(u.protocol)?u.href:''}catch(_){return ''}}
const imageUrl=p=>url(p.thumbnail||p.image||p.images?.[0]);
const detailHref=p=>{const current=new URLSearchParams(location.search),params=new URLSearchParams({work:p.id});for(const k of ['filter','q'])if(current.get(k))params.set(k,current.get(k));return '/renewal/work.html?'+params.toString()};
function backHref(){const current=new URLSearchParams(location.search),params=new URLSearchParams();for(const k of ['filter','q'])if(current.get(k))params.set(k,current.get(k));return '/renewal/works.html'+(params.size?'?'+params.toString():'')}
const originalHref=p=>url(p.detailUrl)||('/portfolio-detail.html?work='+encodeURIComponent(p.id));
function link(text,href,cls='nw-link'){const a=el('a',cls,text);a.href=href;return a}
function img(src,alt,loading='lazy'){const n=el('img');n.alt=alt;n.loading=loading;n.decoding='async';n.src=src;return n}
function collection(){
 const c=hub.getCollections();
 const projects=hub.getProjects().filter(allowed).map(p=>({...p,kind:'project'}));
 const archive=[...(c.visual||[]).filter(p=>!(p.filters||[]).includes('instagram')),...(c.detailPages||[]),...(c.localBranding||[]),...(c.instagram||[])].filter(allowed).map(p=>({...p,kind:'archive'}));
 return [...new Map([...projects,...archive].map(p=>[p.id,p])).values()];
}
function card(p,i){
 const article=el('article','nw-card'),a=link('',detailHref(p),'nw-work-card-link'),media=el('div','nw-image'),src=imageUrl(p);
 function fallback(){media.classList.add('is-text');const text=el('div','nw-work-text');text.append(el('strong','',p.title));if(p.systemCard&&p.features?.length)text.append(el('p','',p.features.join(' · ')));media.replaceChildren(text)}
 if(src){const im=img(src,p.title,i<4?'eager':'lazy');im.addEventListener('error',fallback,{once:true});media.append(im)}else fallback();
 const meta=el('div','nw-card-meta');meta.append(el('h3','',p.title),el('p','',p.subtitle||p.scope||''));a.append(media,meta);article.append(a);return article;
}
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
function renderIndex(items){
 const tabs=root.querySelector('[data-work-filters]'),input=root.querySelector('[data-work-search]'),grid=root.querySelector('[data-work-grid]'),count=root.querySelector('[data-work-count]'),more=root.querySelector('[data-work-more]');
 const params=new URLSearchParams(location.search);
 let category=Object.prototype.hasOwnProperty.call(labels,params.get('filter'))?params.get('filter'):'all',limit=24;
 input.value=params.get('q')||'';
 function matches(p){const f=p.filters||[];return category==='all'||(category==='major'?p.kind==='project'&&!p.systemCard:f.includes(category))}
 function updateUrl(){const u=new URL(location.href);u.searchParams.set('filter',category);input.value.trim()?u.searchParams.set('q',input.value.trim()):u.searchParams.delete('q');history.replaceState(null,'',u.href)}
 function render(){
  const q=norm(input.value),queryMatches=new Set();
  if(q){const results=hub.search(input.value,{limit:1000});for(const name of ['projects','visualArchive','detailPageArchive','localBrandingArchive','instagramArchive'])for(const p of results[name]||[])queryMatches.add(p.id)}
  const filtered=items.filter(p=>matches(p)&&(!q||queryMatches.has(p.id)||norm([p.title,p.client,p.subtitle,p.scope,...(p.aliases||[])].join(' ')).includes(q)));
  tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
  count.textContent=labels[category]+' · '+filtered.length+'건';
  const frag=document.createDocumentFragment();filtered.slice(0,limit).forEach((p,i)=>frag.append(card(p,i)));
  if(!filtered.length)frag.append(el('p','nw-work-empty','검색 조건에 해당하는 프로젝트가 없습니다.'));
  grid.replaceChildren(frag);more.hidden=filtered.length<=limit;
 }
 Object.entries(labels).forEach(([key,label])=>{const b=el('button','nw-work-filter',label);b.type='button';b.dataset.filter=key;b.addEventListener('click',()=>{category=key;limit=24;updateUrl();render()});tabs.append(b)});
 let debounce;
 input.addEventListener('input',()=>{clearTimeout(debounce);debounce=setTimeout(()=>{limit=24;updateUrl();render()},180)});
 more.addEventListener('click',()=>{limit+=24;render()});
 render();
}
function appendCopy(parent,value,cls=''){if(typeof value==='string'&&value.trim())parent.append(el('p',cls,value))}
function appendImages(parent,values,title,seen,layout){
 const images=el('div','nw-work-media'+(layout?' '+layout:''));
 for(const v of Array.isArray(values)?values:[]){const src=url(typeof v==='string'?v:v?.src||v?.url);if(!src||seen.has(src))continue;seen.add(src);const figure=el('figure','nw-work-figure'),a=link('',src,'nw-work-image-open');a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',title+' 원본 이미지 보기 (새 창)');const im=img(src,title);im.addEventListener('error',()=>{figure.remove();if(!images.childElementCount){const chapter=images.parentElement;images.remove();if(chapter?.classList.contains('nw-work-chapter')&&chapter.children.length===1&&chapter.firstElementChild?.tagName==='H2')chapter.remove()}},{once:true});a.append(im);figure.append(a);images.append(figure)}
 if(images.childElementCount)parent.append(images);
}
async function renderDetail(items){
 const key=hub.canonicalId(new URLSearchParams(location.search).get('work')||'');
 const p=items.find(item=>item.id===key);
 if(!p){root.replaceChildren(el('h1','','프로젝트를 찾을 수 없습니다.'),link('전체 작업 보기',backHref()));return}
 let bundle=null;
 if(p.kind==='project'){try{bundle=await hub.getProjectBundle(p.id)}catch(_){bundle=hub.getProject(p.id)}}
 const work=bundle?.caseData||{},data={...p,...work},seen=new Set();
 document.title=data.title+' | NINEWORKS Works';
 const intro=el('section','nw-work-intro');intro.append(link('작업 목록으로 돌아가기',backHref()),el('h1','',data.title));appendCopy(intro,data.subtitle,'nw-work-subtitle');appendCopy(intro,data.scope,'nw-work-scope');appendCopy(intro,work.lead||bundle?.summaryData?.[0],'nw-work-lead');appendCopy(intro,work.summary||bundle?.summaryData?.[1],'nw-work-summary');
 if(p.systemCard&&p.features?.length){const ul=el('ul','nw-work-features');p.features.forEach(x=>ul.append(el('li','',x)));intro.append(ul)}
 const live=url(data.liveUrl);if(live){const a=link('사이트 살펴보기',live);a.target='_blank';a.rel='noopener';intro.append(a)}
 const content=el('div','nw-work-story');const hero=url(work.thumbnail||p.thumbnail||p.image||bundle?.imageGroup?.thumbnail);if(hero&&p.kind==='project'){const fig=el('figure','nw-work-hero');const im=img(hero,data.title,'eager');im.addEventListener('error',()=>fig.remove(),{once:true});fig.append(im);content.append(fig);seen.add(hero)}
 const sections=Array.isArray(work.sections)?work.sections:[];
 sections.forEach(s=>{const block=el('section','nw-work-chapter');if(s.title||s.label)block.append(el('h2','',s.title||s.label));appendCopy(block,s.subtitle);for(const paragraph of Array.isArray(s.paragraphs)?s.paragraphs:[])appendCopy(block,paragraph);appendImages(block,s.images,data.title,seen);if(block.childElementCount)content.append(block)});
 (bundle?.imageGroup?.sections||[]).forEach(s=>{const block=el('section','nw-work-chapter');appendImages(block,s.images,data.title,seen);if(block.childElementCount){if(s.title)block.prepend(el('h2','',s.title));content.append(block)}});
 if(p.kind==='archive')appendImages(content,p.images?.length?p.images:[p.image||p.thumbnail],p.title,seen,(p.filters||[]).includes('instagram')?'is-feed':(p.filters||[]).includes('detailpage')?'is-long':'');
 // Keep the original detailed case reachable: custom system diagrams and standalone case layouts are not flattened into the gallery.
 if(p.kind==='project')content.append(link('기존 프로젝트 상세 자료 보기',originalHref(p),'nw-link nw-work-original'));
 if(!seen.size&&!p.systemCard&&p.kind==='archive')content.append(el('p','nw-work-empty','등록된 이미지가 없습니다.'));
 const related=el('section','nw-work-related');related.append(el('h2','','Related Works'));const grid=el('div','nw-grid nw-work-grid');
 items.filter(x=>x.id!==p.id&&x.kind===p.kind&&(x.filters||[]).some(f=>(p.filters||[]).includes(f))).slice(0,4).forEach((x,i)=>grid.append(card(x,i)));
 if(grid.childElementCount)related.append(grid);else related.hidden=true;
 root.replaceChildren(intro,content,related);
}
hub.ready.then(()=>{const items=collection();const status=root.querySelector('[data-work-status]');if(status){status.hidden=hub.state.status==='ready';if(!status.hidden)status.textContent='일부 자료를 불러오지 못했습니다. 기존 포트폴리오에서 전체 자료를 확인할 수 있습니다.'}if(root.dataset.worksRoot==='detail')return renderDetail(items);renderIndex(items)}).catch(()=>{root.replaceChildren(el('p','nw-work-empty','자료를 불러오지 못했습니다.'),link('기존 포트폴리오 보기','/portfolio.html'))});
})();