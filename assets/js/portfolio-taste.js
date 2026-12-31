import {profiles} from './portfolio-taste-profiles.js?v=20261231.home1';

const guidance={
'절제된 미니멀':'여백과 명확한 정보 위계를 우선하고, 로고와 핵심 컬러를 간결하게 운용해 보세요.',
'자연스러운 감성':'자연 유래 색과 재료, 유기적인 형태, 촉감이 느껴지는 이미지를 검토해 보세요.',
'클래식·헤리티지':'브랜드 서사와 시간성을 표현하는 레터링, 엠블럼, 전통적 구성 방식을 검토해 보세요.',
'친근한 캐릭터':'기억하기 쉬운 캐릭터·심볼을 만들고 패키지와 디지털 접점에 반복 적용해 보세요.',
'선명한 그래픽':'분명한 컬러 대비와 반복 가능한 그래픽 모티프로 인지도를 높이는 방향을 검토해 보세요.',
'기술적·구조적':'기하학적 형태와 모듈형 구성으로 여러 접점에 확장할 수 있는 시각 체계를 검토해 보세요.',
'섬세한 라이프스타일':'섬세한 글자와 소재, 일상 장면을 연결하는 일관된 표현을 검토해 보세요.',
'정보 중심·기능적':'제품명, 핵심 정보, 보조 정보의 우선순위를 정하고 매체별 그리드를 설계해 보세요.'
};
const filters={branding:'브랜드 아이덴티티',package:'패키지 디자인',detailpage:'상세페이지',website:'웹·UX/UI',system:'서비스·시스템',content:'브랜드 콘텐츠',editorial:'편집 디자인',instagram:'SNS 콘텐츠',ir:'IR·PPT',event:'이벤트·전시',localbranding:'로컬 브랜딩'};
const array=v=>Array.isArray(v)?v:typeof v==='string'&&v?[v]:[];
const unique=v=>[...new Set(v)];
function hexInfo(hex){
 if(!/^#[0-9a-f]{6}$/i.test(hex))return null;
 const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255);
 const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2,s=d?d/(1-Math.abs(2*l-1)):0;
 let h=0;if(d)h=60*(max===r?((g-b)/d+6)%6:max===g?(b-r)/d+2:(r-g)/d+4);
 // Brown is a low-light warm hue, not a separate hue angle.
 const family=s<.12||l<.15||l>.94||(l>.86&&s<.55)?'뉴트럴':h<15||h>=345?'레드':h<48&&l<.53?'브라운':h<42?'오렌지':h<68?'옐로·골드':h<165?'그린':h<255?'블루':h<295?'퍼플':'핑크';
 const tone=family==='뉴트럴'?'무채색·뉴트럴':l<.32?'딥·다크':l>.70?'라이트·파스텔':s>.65?'선명·고채도':'차분·저채도';
 return {family,tone};
}
function describe(p){
 const base=Object.hasOwn(profiles,p.id)?profiles[p.id]:{};
 const result={...base};
 if(!result.discipline?.length){try{const u=new URL(p.url,'https://9works.kr');const f=filters[u.searchParams.get('filter')];if(f)result.discipline=[f]}catch{}}
 const palette=array(result.palette).filter(x=>hexInfo(x));
 result.colors=unique([...array(result.colorNames),...palette.map(c=>hexInfo(c).family)]);
 result.tones=unique(palette.map(c=>hexInfo(c).tone));
 return result;
}
const definitions=[
 ['styles','심미적 스타일','디자인 사례에서 명시된 시각 방향'],
 ['sector','관심 산업·브랜드 분야','좋아요한 프로젝트의 산업 분류'],
 ['colors','색상 계열','등록된 팔레트 또는 설명에 등장하는 색'],
 ['tones','컬러 톤','등록된 HEX 색상의 명도·채도 기준'],
 ['logo','아이덴티티·로고 형태','사례에 명시된 로고의 표현 방식'],
 ['type','타이포그래피','사례가 명시한 서체·레터링 특징'],
 ['composition','그래픽·레이아웃','시각 구성과 응용 방식'],
 ['discipline','관심 디자인 영역','포트폴리오의 작업 분야']
];
export function analyzeTaste(items){
 const saved=[...new Map((Array.isArray(items)?items:[]).filter(p=>p&&typeof p.id==='string'&&p.active!==false).map(p=>[p.id,p])).values()];
 const entries=saved.map(p=>({item:p,profile:describe(p)}));
 const axes=Object.fromEntries(definitions.map(([key,title,description])=>{
  const classified=entries.filter(e=>array(e.profile[key]).length);const votes=new Map();
  for(const e of classified)for(const name of unique(array(e.profile[key]))){const row=votes.get(name)||{name,n:0,ids:[]};row.n++;row.ids.push(e.item.id);votes.set(name,row);}
  const rows=[...votes.values()].sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name,'ko')).map(x=>({...x,pct:Math.round(100*x.n/classified.length)}));
  return [key,{key,title,description,coverage:classified.length,rows}];
 }));
 const classified=entries.filter(e=>Object.hasOwn(profiles,e.item.id)).length;
 const lead=axes.styles.rows[0];const leading=lead?axes.styles.rows.filter(x=>x.n===lead.n):[];
 const colors=new Map();
 for(const e of entries)for(const hex of unique(array(e.profile.palette))){const row=colors.get(hex)||{hex,n:0,titles:[]};row.n++;row.titles.push(e.item.title||e.item.id);colors.set(hex,row)}
 const swatches=[...colors.values()].sort((a,b)=>b.n-a.n).slice(0,12);
 const examples=entries.map(e=>({...e.item,matches:leading.filter(x=>x.ids.includes(e.item.id)).map(x=>x.name)})).filter(e=>e.matches.length).slice(0,4);
 const ready=axes.styles.coverage>=3;
 return {total:saved.length,known:classified,axes,leading,swatches,examples,ready,concept:entries.filter(e=>e.profile.concept).length,stage:axes.styles.coverage<3?'탐색 초기':axes.styles.coverage<6?'초기 경향':axes.styles.coverage<10?'경향 비교':'관심 범위 확장'};
}
const make=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;e.className=cls;return e};
const link=(title,href,cls='taste-link')=>{const a=make('a',title,cls);a.href=href;return a};
const topNames=axis=>{const first=axis.rows[0];return first?axis.rows.filter(x=>x.n===first.n).slice(0,3).map(x=>x.name).join(' · '):''};
export function renderTaste(root,items){
 if(!root)return;const r=analyzeTaste(items);root.replaceChildren();
 const summary=make('div','','taste-summary');
 for(const [label,value] of [['저장한 프로젝트',r.total+'개'],['분류된 작업',r.known+'개'],['스타일 분석 대상',r.axes.styles.coverage+'개'],['분석 단계',r.stage]]){const cell=make('div','','taste-summary-cell');cell.append(make('span',label),make('strong',value));summary.append(cell)}
 if(r.total)root.append(summary);
 if(!r.total){root.append(make('h3','좋아하는 디자인을 모아보세요.'),make('p','브랜딩, 패키지, 컨셉 등 원하는 포트폴리오의 하트를 누르면 이곳에서 취향을 확인할 수 있습니다.'),link('포트폴리오 둘러보기','/portfolio.html'));return;}
 const lead=make('div','','taste-lead');lead.append(make('p','시각 디자인 선호 경향','taste-label'),make('h3',r.leading.length?topNames(r.axes.styles):'관심 디자인 분야를 탐색 중입니다.'));
 const evidence=r.leading.length?r.leading.map(x=>x.name+' '+x.n+'건').join(' · '):'스타일 근거가 등록된 작업이 아직 없습니다.';
 lead.append(make('p',evidence,'taste-evidence'),make('p',r.ready?'저장한 작업의 공통된 디자인 특성을 기준으로 정리한 결과입니다.':'현재 결과는 초기 참고 정보입니다. 스타일 분류가 가능한 작업을 3개 이상 모으면 비교가 더 유용해집니다.'));
 if(r.concept)lead.append(make('p','독립 콘셉트 작업 '+r.concept+'개가 포함되어 있습니다. 실제 브랜드 수행 여부와는 별개의 디자인 관심입니다.','taste-foot'));
 root.append(lead);
 const discovery=make('section','','taste-block taste-discovery');discovery.append(make('h3','비슷한 디자인 더 살펴보기'),make('p','좋아요한 작업과 비슷한 디자인부터 보여드립니다.','taste-meta'),link('브랜딩 취향순','/selected-works.html?sort=match'),link('패키지 취향순','/portfolio.html?filter=package&sort=match'));root.append(discovery);
 const grid=make('div','','taste-grid');
 for(const [key] of definitions){const a=r.axes[key],section=make('section','','taste-block');section.append(make('h3',a.title),make('p',a.description+' · 분류 '+a.coverage+'/'+r.total+'개','taste-meta'));if(!a.coverage)continue;
 for(const x of a.rows.slice(0,6)){const row=make('div','','taste-row'),head=make('div','','taste-row-head'),track=make('div','','taste-track'),fill=make('span');head.append(make('span',x.name),make('span',x.n+'/'+a.coverage+'개 · '+x.pct+'%'));fill.style.width=x.pct+'%';track.setAttribute('aria-hidden','true');track.append(fill);row.append(head,track);section.append(row)}grid.append(section)}
 if(grid.childElementCount){
  const breakdown=make('details','','taste-detail');
  breakdown.append(make('summary','항목별 분석'),grid);
  root.append(breakdown);
 }
 if(r.swatches.length){const palette=make('details','','taste-block taste-palette taste-detail');palette.append(make('summary','저장한 작업의 대표 색상'),make('p','색상이 등록된 사례에서 추출했으며, 제품 이미지 전체의 색상 면적을 측정한 값은 아닙니다.','taste-meta'));const sw=make('div','','taste-swatches');
 for(const c of r.swatches){const cell=make('div','','taste-swatch'),chip=make('span','','taste-chip');chip.style.backgroundColor=c.hex;cell.append(chip,make('strong',c.hex),make('span',c.titles[0]+(c.n>1?' 외 '+(c.n-1)+'개':'')));sw.append(cell)}palette.append(sw);root.append(palette)}
 const direction=make('section','','taste-direction');direction.append(make('h3','브랜드 디자인 방향 제안'));
 if(r.leading.length){for(const style of r.leading.slice(0,3)){const row=make('div','','taste-direction-row');row.append(make('strong',style.name),make('p',guidance[style.name]||'해당 작업의 공통 표현을 참고해 보세요.'));direction.append(row)}}else direction.append(make('p','시각 스타일 분류가 가능한 작업을 추가하면 구체적인 디자인 방향을 제안할 수 있습니다.'));
 const hints=[['컬러',topNames(r.axes.colors)],['로고 형태',topNames(r.axes.logo)],['레이아웃',topNames(r.axes.composition)]].filter(x=>x[1]);for(const [name,value] of hints){const row=make('div','','taste-direction-row');row.append(make('strong',name),make('p',value+' 중심의 사례를 비교해 보세요.'));direction.append(row)}root.append(direction);
 if(r.examples.length){const examples=make('section','','taste-block');examples.append(make('h3','선호 경향을 보여주는 저장 작업'));const list=make('div','','taste-reference-grid');for(const p of r.examples){const a=link(p.title||p.id,p.url,'taste-reference');if(p.image){const img=make('img');img.src=p.image;img.alt='';img.loading='lazy';a.prepend(img)}a.append(make('small',p.matches.join(' · ')));list.append(a)}examples.append(list);root.append(examples)}
 root.querySelector('.taste-detail:not(.taste-palette)')?.append(make('p','각 항목을 분류할 수 있는 작업만 집계합니다. 한 작업에 여러 특성이 있어 비율의 합이 100%를 넘을 수 있습니다.','taste-foot'));root.append(link('이 취향을 바탕으로 프로젝트 상담하기','/contact.html'));
}
