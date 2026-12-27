// Synchronize public article-card metadata only; never open a members-only article.
import { readFile, writeFile } from 'node:fs/promises';
const SOURCE='https://brunch.co.kr/@jaeywriter';
const DATA='assets/data/journal-brunch.json', LOCAL='assets/data/journal-local.json', PAGE='journal.html';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>String(s??'').replace(/\s+/g,' ').trim();
const dateISO=s=>{
  const m=clean(s).match(/^([A-Za-z]{3})\s+(\d{1,2})\.?\s+(\d{4})$/);
  if(!m)return '';
  const month=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].indexOf(m[1])+1;
  return month && +m[2]>=1 && +m[2]<=31 ? m[3]+'-'+String(month).padStart(2,'0')+'-'+String(m[2]).padStart(2,'0') : '';
};
const safeImage=value=>{try{const u=new URL(value);return u.protocol==='https:'&&['img1.kakaocdn.net','t1.kakaocdn.net','t2.kakaocdn.net','t3.kakaocdn.net','t4.kakaocdn.net'].includes(u.hostname)?u.href:''}catch{return ''}};
function valid(r){
  const m=String(r.url||'').match(/^https:\/\/brunch\.co\.kr\/@jaeywriter\/(\d+)$/);
  if(!m||!clean(r.title)||! /^\d{4}-\d{2}-\d{2}$/.test(r.date))return null;
  return {id:m[1],date:r.date,title:clean(r.title),subtitle:clean(r.subtitle),series:clean(r.series),url:r.url,cover:safeImage(r.cover)};
}
const CATEGORY_LABELS={career:'커리어저널',daily:'일상저널',business:'비즈니스저널',expert:'전문가저널'};
const CATEGORY_OVERRIDES={"44":"career","186":"career","187":"business","188":"career","191":"career","192":"business","195":"daily","196":"daily","197":"daily","201":"career","202":"daily","203":"business","208":"career","210":"business","213":"career","215":"career","216":"business","217":"career","218":"daily"};
// Editorial exclusion: omit equity-trading articles from the public Nineworks archive, not from Brunch.
function excludedStock(a){
  if(['205','214'].includes(String(a.id)))return true;
  const text=[a.title,a.subtitle,a.series].join(' ').replace(/주식회사/g,'');
  return /주식|주가|증시|해외주식|증권투자|코스피|코스닥|나스닥|S\s*&\s*P\s*500|\bETF\b|배당주|단타\s*(?:매매|투자)|종목\s*(?:추천|분석)/i.test(text);
}
function categoryFor(a){
  if(Object.hasOwn(CATEGORY_LABELS,a.category))return a.category;
  if(Object.hasOwn(CATEGORY_OVERRIDES,a.id))return CATEGORY_OVERRIDES[a.id];
  const text=[a.title,a.subtitle,a.series].join(' ');
  if(/해외주식|투자이야기|주식|아파트|자가마련|카페|쿠키|여행|일상/.test(text))return 'daily';
  if(/스타트업|브랜드|브랜딩|사업|비즈니스|창업|경영|IR덱|마케팅|디자인 회사/.test(text))return 'business';
  if(/디자이너|대학|졸업|취업|성장|커리어|직장|학위|일의 감각|자기계발|전문가|대표의 고찰/.test(text))return 'career';
  return 'daily';
}
function validLocal(r){
  const id=String(r.id||'');
  if(!/^[a-z0-9-]+$/.test(id)||r.page!=='/journal/'+id+'.html'||!clean(r.title)||!/^\d{4}-\d{2}-\d{2}$/.test(r.date))throw new Error('Invalid local journal record: '+id);
  const source=r.url?valid(r):null;
  if(r.url&&(!source||(/^\d+$/.test(id)&&source.id!==id)))throw new Error('Local Brunch source does not match id: '+id);
  const cover=safeImage(r.cover)||(/^\/assets\/[a-zA-Z0-9_./-]+$/.test(r.cover||'')&&!r.cover.includes('..')?r.cover:'');
  return {id,date:r.date,title:clean(r.title),subtitle:clean(r.subtitle),series:clean(r.series),url:source?.url||'',cover,page:r.page,category:categoryFor(r)};
}
function renderCard(a){
  const category=categoryFor(a);
  const target=a.page?'':' target="_blank" rel="noopener noreferrer"';
  return '<article class="nw-journal-card" data-series="'+esc(a.series||'기타')+'" data-category="'+esc(category)+'"><a class="nw-journal-link" href="'+esc(a.page||a.url)+'"'+target+'><div class="nw-journal-cover">'+(a.cover?'<img src="'+esc(a.cover)+'" alt="" width="560" height="560" loading="lazy" decoding="async" referrerpolicy="no-referrer">':'')+'</div><div class="nw-journal-meta">'+'<p class="nw-journal-series">'+esc(CATEGORY_LABELS[category])+'</p>'+'<h2>'+esc(a.title)+'</h2>'+(a.subtitle?'<p class="nw-journal-subtitle">'+esc(a.subtitle)+'</p>':'')+'<time datetime="'+esc(a.date)+'">'+esc(a.date.replaceAll('-','.'))+'</time></div></a></article>';
}
const old=JSON.parse(await readFile(DATA,'utf8'));
let rows=old;
if(!process.argv.includes('--render-only')){
  const {chromium}=await import('playwright');
  const browser=await chromium.launch({headless:true});
  try{
    const page=await browser.newPage({viewport:{width:1440,height:900},locale:'en-US'});
    await page.goto(SOURCE,{waitUntil:'domcontentloaded',timeout:45000});
    const titleSelector='a[href^="/@jaeywriter/"] strong';
    await page.locator(titleSelector).first().waitFor({state:'attached',timeout:25000});
    const raw=await page.evaluate(()=>({
      total:Number((Array.from(document.querySelectorAll('[role="tab"],button')).map(e=>e.innerText).find(s=>/^글\s*\d+$/.test(s.trim()))||'').match(/\d+/)?.[0]||0)
    }));
    // The author list is lazy-loaded. Scroll the public cards, without opening any article.
    for(let i=0;i<12;i++){
      const before=await page.locator(titleSelector).count();
      if((raw.total&&before>=raw.total)||before>=240)break;
      await page.locator(titleSelector).last().scrollIntoViewIfNeeded();
      await page.mouse.wheel(0,1400);
      try{await page.waitForFunction(({selector,before})=>document.querySelectorAll(selector).length>before,{selector:titleSelector,before},{timeout:6500})}catch{break}
    }
    const result=await page.evaluate(()=>Array.from(document.querySelectorAll('li')).flatMap(li=>{
      const a=Array.from(li.querySelectorAll('a')).find(a=>/^\/@jaeywriter\/\d+$/.test(a.getAttribute('href')||'')&&a.querySelector('strong'));
      if(!a)return [];
      const image=Array.from(li.querySelectorAll('a')).find(x=>x.href===a.href&&x.querySelector('img'))?.querySelector('img');
      // Exclude explicitly marked members-only cards; do not query private APIs or article bodies.
      const accessLabel=Array.from(li.querySelectorAll('[aria-label],[title],img[alt]')).map(e=>[e.getAttribute('aria-label'),e.getAttribute('title'),e.getAttribute('alt')].join(' ')).join(' ');
      const locked=/멤버십\s*(전용|글)|회원\s*전용/.test(li.innerText+' '+accessLabel);
      return [{url:a.href,title:a.querySelector('strong').innerText,subtitle:a.querySelector('em')?.innerText||'',series:li.querySelector('a[href^="/magazine/"],a[href^="/brunchbook/"]')?.innerText||'',date:[...a.querySelectorAll('span')].at(-1)?.innerText||'',cover:image?.src||'',locked}];
    }));
    if(!result.length)throw new Error('Public Brunch article list was not detected; previous archive preserved.');
    const parsed=result.filter(r=>!r.locked).map(r=>valid({...r,date:dateISO(r.date)})).filter(Boolean);
    if(parsed.length<Math.min(12,result.filter(r=>!r.locked).length))throw new Error('Unexpected article format; previous archive preserved.');
    // On partial pagination preserve previously verified records; replace with the
    // current complete public list when the author count was actually reached.
    const complete=raw.total>0&&new Set(result.map(r=>r.url)).size>=raw.total;
    const merged=new Map((complete?[]:old).map(r=>[r.id,r]));
    for(const r of parsed)merged.set(r.id,r);
    // A card now explicitly identified as locked must not remain in the public archive.
    for(const r of result.filter(r=>r.locked))merged.delete(r.url.split('/').pop());
    rows=[...merged.values()].map(valid).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date)||Number(b.id)-Number(a.id));
    console.log('Fetched '+parsed.length+' public cards, archive '+rows.length+', full list: '+complete);
    if(!rows.length)throw new Error('Empty archive rejected.');
  }finally{await browser.close()}
}
// Keep excluded topics out of both the generated metadata and visible archive, even after future feed sync.
rows=rows.filter(a=>!excludedStock(a));
// Manually published articles are independent of the feed and always keep their local URL.
const localRows=JSON.parse(await readFile(LOCAL,'utf8')).map(validLocal);
const combined=new Map(rows.map(a=>[a.id,a]));
for(const a of localRows){
  await readFile(a.page.slice(1),'utf8'); // fail before touching the archive if the article file is missing
  if(a.url){const sourceId=a.url.split('/').pop();if(sourceId!==a.id)combined.delete(sourceId)}
  if(!excludedStock(a))combined.set(a.id,a);
}
const cards=[...combined.values()].sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id,'en',{numeric:true})*-1);
const page=await readFile(PAGE,'utf8');
const block=/<!-- JOURNAL_CARDS_BEGIN -->[\s\S]*?<!-- JOURNAL_CARDS_END -->/;
if(!block.test(page))throw new Error('Journal page markers missing.');
const rendered='<!-- JOURNAL_CARDS_BEGIN -->\n'+cards.map(renderCard).join('\n')+'\n<!-- JOURNAL_CARDS_END -->';
const next=page.replace(block,()=>rendered);
const json=JSON.stringify(rows,null,2)+'\n';
if(next!==page)await writeFile(PAGE,next);
if(json!==JSON.stringify(old,null,2)+'\n')await writeFile(DATA,json);
