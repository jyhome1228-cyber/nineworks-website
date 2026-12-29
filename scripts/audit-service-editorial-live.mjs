// Browser QA on the public deployment. Never submit forms or record portfolio analytics.
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const base=process.env.SERVICE_QA_BASE||'https://9works.kr',out='service-editorial-audit';
const abilities=['branding-design','brand-business-consulting','product-development','package-design','product-detail-design','product-visualization','website-development','commerce-development','ux-ui-design','system-development','sv-optimization','visual-content-production','corporate-ir-design','print-graphic-design','spatial-environmental-design'];
const guides=['branding','company-build','service-creation','package','website','system','editorial','content','exhibition'].map(x=>x+'-projects');
const ids=['projects','ability',...abilities,...guides],widths=[390,1440];
const expectedValues={branding:'브랜딩',company:'컴퍼니 빌드',service:'서비스 크리에이팅',website:'웹사이트 구축',system:'프로그램 및 시스템',package:'패키지 디자인',editorial:'편집·IR 디자인',content:'콘텐츠 디자인',exhibition:'엑시비션 디자인',print:'인쇄·출력 및 제작',sv:'SV 최적화',detailpage:'상세페이지 디자인',visual:'제품 이미징',operation:'운영 및 유지관리'};
await mkdir(out,{recursive:true});const browser=await chromium.launch({headless:true});
const report={base,started:new Date().toISOString(),cases:[],contact:[]};const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function pageFor(width){
 const page=await browser.newPage({viewport:{width,height:width===390?844:950},deviceScaleFactor:1});
 await page.route('**/portfolio-stats.js?*',r=>r.fulfill({contentType:'text/javascript',body:'export function mountPortfolioStats(){}'}));
 await page.route('**/traffic-tracker-v2.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.addInitScript(()=>window.addEventListener('nw:journey-work',e=>e.stopImmediatePropagation(),true));
 return page;
}
async function goto(page,url){
 const res=await page.goto(new URL(url,base).href,{waitUntil:'domcontentloaded',timeout:45000});if(!res?.ok())throw Error('HTTP '+res?.status()+' '+url);
}
async function snap(page,row,suffix){await page.waitForTimeout(750);await page.screenshot({path:out+'/'+row.id+'-'+row.width+'-'+suffix+'.png',timeout:15000})}
async function layout(page){
 return page.evaluate(()=>{
  const root=document.documentElement,main=document.querySelector('#main');
  const selectors='.nw-fields-grid,.nw-ability-entry-grid,.nw-ability-grid,.nw-service-option-grid,.nw-service-delivery-grid,.pg-fit-grid,.pg-scope-grid,.pg-process,.pg-case-grid,.pg-section,.nw-ability-intro,.pg-detail-intro';
  const grids=[...main.querySelectorAll(selectors)].filter(el=>el.getClientRects().length&&getComputedStyle(el).display==='grid').map(el=>({class:el.className,columns:getComputedStyle(el).gridTemplateColumns}));
  const texts=[...main.querySelectorAll('h1,h2,h3,p,dd,dt,li,figcaption')].filter(el=>el.getClientRects().length&&el.clientWidth>0);
  const overflow=texts.filter(el=>el.scrollWidth>el.clientWidth+3).map(el=>el.textContent.trim().slice(0,80)).slice(0,20);
  const missingAnchors=[...main.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(decodeURIComponent(h.slice(1))));
  return {viewport:root.clientWidth,scroll:root.scrollWidth,grids,overflow,missingAnchors,heading:main.querySelector('h1')?.textContent,main:main.getBoundingClientRect().width};
 });
}
async function checkImages(page){
 return page.evaluate(async()=>{
  const imgs=[...document.querySelectorAll('#main img')].filter(i=>i.getAttribute('src')&&!i.closest('[hidden]')&&!i.src.startsWith('data:'));
  const candidates=imgs.map(img=>({img,src:img.getAttribute('src')}));imgs.forEach(i=>i.loading='eager');
  await Promise.allSettled(imgs.map(i=>Promise.race([i.decode(),new Promise((_,r)=>setTimeout(()=>r(Error('timeout')),20000))])));
  return candidates.map(({img,src})=>({src,loaded:img.complete&&img.naturalWidth>0,actual:img.getAttribute('src'),natural:[img.naturalWidth,img.naturalHeight]}));
 });
}
const contactLinks=new Set();
async function audit(page,row){
 await goto(page,'/'+row.id+'.html');await page.locator('link[href*="service-editorial-20261229.css"]').waitFor({state:'attached',timeout:12000});
 await page.waitForFunction(()=>[...document.styleSheets].some(s=>s.href?.includes('service-editorial-20261229.css')),null,{timeout:10000});
 await page.waitForTimeout(350);row.layout=await layout(page);
 if(row.layout.scroll>row.layout.viewport+2)row.errors.push('horizontal overflow');
 if(row.layout.overflow.length)row.errors.push('text overflow: '+row.layout.overflow.join('; '));
 if(row.layout.missingAnchors.length)row.errors.push('missing anchor: '+row.layout.missingAnchors.join(','));
 if(row.width===390&&row.layout.grids.some(g=>g.columns.trim().split(/\s+/).length>1))row.errors.push('mobile content grid not single column: '+row.layout.grids.filter(g=>g.columns.trim().split(/\s+/).length>1).map(g=>g.class).join(','));
 row.images=await checkImages(page);
 if(row.images.some(i=>!i.loaded||i.src!==i.actual))row.errors.push('image missing/replaced: '+row.images.filter(i=>!i.loaded||i.src!==i.actual).map(i=>i.src).join(','));
 await snap(page,row,'top');
 const links=await page.locator('#main a[href*="/contact.html?projectType="]').evaluateAll(a=>[...new Set(a.map(x=>x.getAttribute('href')))]);
 links.forEach(h=>contactLinks.add(h));
 row.inquiryLinks=links;
 if(row.id==='projects'){
   const cards=page.locator('.nw-field-card>a');if(await cards.count()!==9)row.errors.push('service count changed');
   if(await page.locator('.nw-service-direct nav a').count()!==7)row.errors.push('primary services count');
   row.panels=[];
   for(let i=0;i<9;i++){
    const a=cards.nth(i);await a.click();const panel=page.locator('#nw-field-detail');await panel.waitFor({state:'visible',timeout:7000});
    const actual=await panel.locator('.nw-field-detail-link').evaluate(el=>el.href);
    if(actual!==await a.evaluate(el=>el.href))row.errors.push('panel destination mismatch '+i);
    await page.waitForTimeout(400);
    if(i===0)await snap(page,row,'panel');
    row.panels.push(await a.getAttribute('aria-expanded'));
    await panel.locator('.nw-field-detail-close').click();await panel.waitFor({state:'hidden',timeout:5000});
   }
   await page.locator('.nw-service-direct').scrollIntoViewIfNeeded();await snap(page,row,'direct-services');
 }else if(row.id==='ability'){
   const entries=page.locator('.nw-ability-entry');if(await entries.count()!==15)row.errors.push('ability count changed');
   if(await page.locator('.nw-ability-entry .nw-ability-english').count()!==15)row.errors.push('ability name missing');
   await page.locator('#ability-digital').scrollIntoViewIfNeeded();await snap(page,row,'digital');
 }else if(abilities.includes(row.id)){
   if(await page.locator('.nw-ability-decisions dl>div').count()!==3)row.errors.push('decision rows missing');
   if(await page.locator('.nw-ability-scope-title').count()!==1)row.errors.push('scope heading missing');
   const head=await page.locator('.nw-ability-intro-action a').getAttribute('href'),bottom=await page.locator('.pg-index-note a.pg-button').getAttribute('href');
   if(head!==bottom)row.errors.push('inquiry destination mismatch');
   await page.locator('.nw-ability-decisions').scrollIntoViewIfNeeded();await snap(page,row,'decision');
   await page.locator('.nw-ability-scope-title').scrollIntoViewIfNeeded();await snap(page,row,'scope');
   const proof=page.locator('.nw-ability-evidence');
   if(await proof.count()){await proof.scrollIntoViewIfNeeded();await snap(page,row,'proof')}
 }else{
   const j=page.locator('.pg-jump a[href="#project-scope-title"]');await j.click();await page.waitForTimeout(550);
   if(new URL(page.url()).hash!=='#project-scope-title')row.errors.push('scope navigation not working');
   await snap(page,row,'scope');
 }
}
try{
 const probe=await pageFor(390),deadline=Date.now()+210000;
 while(true){
  await goto(probe,'/ability.html?stage4qa=1');
  if(await probe.locator('link[href*="service-editorial-20261229.css"]').count()&&await probe.locator('.nw-ability-english').count()===15&&await probe.evaluate(()=>[...document.styleSheets].some(s=>s.href?.includes('service-editorial-20261229.css'))))break;
  if(Date.now()>deadline)throw Error('New service deployment not detected');await delay(8000);
 }
 await probe.close();
 const queue=widths.flatMap(width=>ids.map(id=>({id,width})));
 await Promise.all(Array.from({length:6},async()=>{while(queue.length){
  const row={...queue.shift(),errors:[],images:[]};const page=await pageFor(row.width);
  try{await audit(page,row)}catch(e){row.errors.push(String(e).split('\n')[0]);try{await snap(page,row,'error')}catch{}}
  finally{await page.close();report.cases.push(row);console.log(JSON.stringify({id:row.id,width:row.width,images:row.images.length,errors:row.errors}))}
 }}));
 // Verify all distinct existing inquiry categories from the modified pages,
 // including the service hub's combined project options. Never submit.
 const queue2=[...contactLinks];
 await Promise.all(Array.from({length:4},async()=>{while(queue2.length){
  const href=queue2.shift(),row={href,errors:[]};
  const page=await pageFor(390);
  try{
   const codes=new URL(href,base).searchParams.getAll('projectType');const expected=codes.map(x=>expectedValues[x]);
   if(expected.some(x=>!x))throw Error('Unknown existing inquiry code');
   await goto(page,href);
   await page.waitForFunction(values=>values.every(v=>[...document.querySelectorAll('[name=projectType]:checked')].some(i=>i.value===v)),expected,{timeout:10000});
   row.selected=await page.locator('[name=projectType]:checked').evaluateAll(e=>e.map(i=>i.value));
   if(row.selected.length!==expected.length)row.errors.push('extra selected categories');
  }catch(e){row.errors.push(String(e).split('\n')[0])}
  finally{await page.close();report.contact.push(row);console.log('contact',JSON.stringify(row))}
 }}));
}catch(e){report.fatal=String(e)}
finally{await browser.close();report.finished=new Date().toISOString();await writeFile(out+'/report.json',JSON.stringify(report,null,2))}
const failures=report.cases.filter(r=>r.errors.length),contacts=report.contact.filter(r=>r.errors.length);
console.log(JSON.stringify({total:report.cases.length,failed:failures.map(r=>r.id+'-'+r.width),contact:report.contact.length,contactFailed:contacts.length,fatal:report.fatal||null}));
if(report.fatal||failures.length||contacts.length||report.cases.length!==52)process.exitCode=1;
