// Read-only browser QA against the published website, not a local mock.
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const base=process.env.PORTFOLIO_QA_BASE||'https://9works.kr', out='portfolio-editorial-audit';
const widths=[390,1440], categories=['package','detailpage','editorial','instagram','ir','event','localbranding'];
const report={base,started:new Date().toISOString(),cases:[]};
await mkdir(out,{recursive:true});
const browser=await chromium.launch();
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function pageFor(width){
 const page=await browser.newPage({viewport:{width,height:width===390?844:950},deviceScaleFactor:1});
 await page.route('**/portfolio-stats.js?*',r=>r.fulfill({contentType:'text/javascript',body:'export function mountPortfolioStats(){}'}));
 await page.route('**/traffic-tracker-v2.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.addInitScript(()=>window.addEventListener('nw:journey-work',e=>e.stopImmediatePropagation(),true));
 return page;
}
async function goto(page,path){await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:45000});}
async function images(page,sel,max=6){
 return page.evaluate(async ({sel,max})=>{
   const nodes=[...document.querySelectorAll(sel)].filter(i=>i.getAttribute('src')&&!i.closest('[hidden]')&&i.getClientRects().length&&!i.src.startsWith('data:')).slice(0,max);
   const initial=nodes.map(i=>i.getAttribute('src'));
   nodes.forEach(i=>i.loading='eager');
   await Promise.allSettled(nodes.map(i=>Promise.race([i.decode(),new Promise((_,r)=>setTimeout(()=>r(Error('image timeout')),18000))])));
   return nodes.map((i,n)=>({src:initial[n],loaded:i.complete&&i.naturalWidth>0,resolved:i.getAttribute('src')}));
 },{sel,max});
}
async function layout(page,selector){return page.evaluate(selector=>{
 const el=document.querySelector(selector), root=document.documentElement, r=el?.getBoundingClientRect();
 return {viewport:root.clientWidth,scroll:root.scrollWidth,columns:el?getComputedStyle(el).gridTemplateColumns:null,display:el?getComputedStyle(el).display:null,width:r?.width,
  textOverflow:[...document.querySelectorAll('main h1,main h2,main p')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+3&&!e.closest('[aria-hidden="true"]')).map(e=>e.textContent.trim().slice(0,70)).slice(0,12)};
},selector)}
function checkLayout(row,metrics,one=false,two=false){
 if(metrics.scroll>metrics.viewport+2)row.errors.push('document overflow');
 if(one&&metrics.display==='grid'&&metrics.columns?.split(/\s+/).length>1)row.errors.push('mobile columns');
 if(two&&metrics.display==='grid'&&metrics.columns?.split(/\s+/).length!==2)row.errors.push('desktop columns');
 if(metrics.textOverflow.length)row.warnings.push({textOverflow:metrics.textOverflow});
}
function checkImages(row,items){row.images.push(...items);if(items.some(i=>!i.loaded||i.src!==i.resolved))row.errors.push('sample image load/source failure')}
async function snap(page,row,suffix){await page.waitForTimeout(600);await page.screenshot({path:out+'/'+row.id+'-'+row.width+'-'+suffix+'.png'});}
async function archive(page,row){
 await goto(page,'/portfolio.html?filter='+row.id);
 await page.locator('[data-work-grid] :is(.nw-work-card,.nw-work-empty)').first().waitFor({timeout:20000});
 row.cards=await page.locator('[data-work-grid] .nw-work-card').count();
 row.layout=await layout(page,'[data-work-grid]');checkLayout(row,row.layout,row.width===390);
 checkImages(row,await images(page,'[data-work-grid] .nw-work-card img'));
 await snap(page,row,'list');
 const activation=page.locator('[data-work-grid] a[data-work-id][aria-haspopup="dialog"]').first();
 if(await activation.count()){
   await activation.click();const dialog=page.locator('dialog[open]').first();await dialog.waitFor({timeout:12000});
   await dialog.locator('img').first().waitFor({timeout:15000});checkImages(row,await images(page,'dialog[open] img',2));
   row.modal=await dialog.evaluate(e=>{const r=e.getBoundingClientRect(), c=e.querySelector('.nw-package-content'), x=e.querySelector('.nw-package-close');return {width:r.width,height:r.height,left:r.left,right:r.right,viewport:innerWidth,contentWidth:c?.clientWidth,contentScroll:c?.scrollWidth,closeWidth:x?.getBoundingClientRect().width}});
   if(row.modal.left<-2||row.modal.right>row.modal.viewport+2)row.errors.push('modal outside viewport');
   if(row.modal.contentScroll>row.modal.contentWidth+3)row.errors.push('modal horizontal overflow');
   await snap(page,row,'modal');
   if(row.width===390&&await dialog.locator('.nw-package-info').count()){
     const action=dialog.locator('.nw-package-info :is(button,a[href])').last();
     if(await action.count()){await action.scrollIntoViewIfNeeded();await snap(page,row,'modal-bottom');}
   }
   await page.keyboard.press('Escape');
   await dialog.waitFor({state:'hidden',timeout:5000});row.closed=true;
 }else if(row.cards){
   const a=page.locator('[data-work-grid] a[data-work-id]').first();
   row.detail=await a.getAttribute('href');
   if(row.detail?.includes('portfolio-detail')){await a.click();await page.locator('#main .nw-work-layout,#main .bc').first().waitFor({timeout:18000});row.detailLayout=await layout(page,'#main .nw-general-case');checkLayout(row,row.detailLayout,row.width===390);checkImages(row,await images(page,'#main .nw-work-story img,#main .bc img',3));await snap(page,row,'detail')}
 }
}
async function development(page,row){
 if(row.id==='development'){
   await goto(page,'/development-projects.html');
   await page.locator('.nw-dev-case').first().waitFor({timeout:12000});
   row.cards=await page.locator('.nw-dev-case').count();if(row.cards!==2)row.errors.push('approved development case scope changed');
   row.layout=await layout(page,'.nw-dev-case-grid');checkLayout(row,row.layout,row.width===390);
   checkImages(row,await images(page,'.nw-dev-case img'));await snap(page,row,'list');return;
 }
 const path=row.id==='fineb'?'/works/fineb/':row.id==='tne-epc'?'/works/tne-epc/':'/portfolio-detail.html?work='+row.id+'&from=projects&type=website';
 const dedicated=row.id==='fineb'||row.id==='tne-epc';
 // REL:IM and KEKOMI are existing hybrid website/branding stories, not dedicated development cases.
 const selector=dedicated?'#main.nw-dev-case-detail .nw-work-layout':'#main :is(.nw-general-case,.bc)';
 await goto(page,path);
 await page.locator(selector).first().waitFor({timeout:18000});
 row.layout=await layout(page,selector);checkLayout(row,row.layout,dedicated&&row.width===390,dedicated&&row.width===1440);
 checkImages(row,await images(page,'#main .nw-work-story img,#main .bc img',5));await snap(page,row,'overview');
 if(row.id==='fineb'){
   await page.locator('#fb-page-picker').selectOption('/production.html');
   await page.waitForFunction(()=>document.querySelector('#fb-view-url')?.textContent.includes('production.html'),null,{timeout:7000});
   await page.locator('[data-view-mode="mobile"]').click();
   await page.waitForFunction(()=>document.querySelector('[data-view-mode="mobile"]')?.getAttribute('aria-pressed')==='true');
   await page.waitForFunction(()=>!document.querySelector('.fb-view-stage')?.classList.contains('is-loading'),null,{timeout:15000});
   row.interaction='page selection and mobile preview';row.viewerStatus=await page.locator('#fb-view-status').textContent();
   if(!row.viewerStatus.includes('읽기 전용'))row.warnings.push({externalViewer:row.viewerStatus});
   await snap(page,row,'viewer');
 }else if(row.id==='tne-epc'){
   const tab=page.locator('#region-tabs [data-region="incheon"]');
   await tab.click();await page.waitForFunction(()=>document.querySelector('#region-info')?.textContent.includes('인천'),null,{timeout:6000});
   row.interaction='interactive map region change';await snap(page,row,'map');
   await page.locator('#result').scrollIntoViewIfNeeded();await snap(page,row,'result');
 }
}
try{
 const probe=await pageFor(390);const deadline=Date.now()+210000;
 while(true){
   await goto(probe,'/portfolio.html?filter=package');
   if(await probe.locator('link[href*="portfolio-editorial-20261229.css"]').count()&&await probe.evaluate(()=>[...document.styleSheets].some(s=>s.href?.includes('portfolio-editorial-20261229.css'))))break;
   if(Date.now()>deadline)throw Error('New editorial deployment not detected');await delay(8000);
 }
 await probe.close();
 const queue=widths.flatMap(width=>[...categories.map(id=>({id,width,kind:'archive'})),...['development','fineb','tne-epc','relim','kekomi'].map(id=>({id,width,kind:'development'}))]);
 await Promise.all(Array.from({length:4},async()=>{while(queue.length){
   const row={...queue.shift(),errors:[],warnings:[],images:[]};const page=await pageFor(row.width);
   try{await (row.kind==='archive'?archive:development)(page,row)}catch(e){row.errors.push(String(e).split('\n')[0]);try{await snap(page,row,'error')}catch{}}
   finally{await page.close();report.cases.push(row);console.log(JSON.stringify({id:row.id,width:row.width,cards:row.cards,images:row.images.length,errors:row.errors,warnings:row.warnings}))}
 }}));
}catch(e){report.fatal=String(e)}
finally{await browser.close();report.finished=new Date().toISOString();await writeFile(out+'/report.json',JSON.stringify(report,null,2))}
const failures=report.cases.filter(r=>r.errors.length);console.log(JSON.stringify({total:report.cases.length,failed:failures.map(r=>r.id+'-'+r.width),fatal:report.fatal||null}));
if(report.fatal||failures.length||report.cases.length!==24)process.exitCode=1;
