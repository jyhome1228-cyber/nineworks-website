/* Read-only deployment QA. Run after GitHub Pages has published the branding changes. */
import { chromium } from 'playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
const base=process.env.BRANDING_QA_BASE || 'https://9works.kr';
const galleryScript=(await readFile(new URL('../portfolio-detail.html',import.meta.url),'utf8')).match(/src="([^"]*\/works-gallery\.js\?[^"]+)"/)?.[1];
const sampleIds=new Set(['cfinder','pentagon','ouga-x-monggo','myungwon-museum']);
await mkdir('branding-editorial-screens',{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
const report={base,started:new Date().toISOString(),projects:[],list:null};
const delay=ms=>new Promise(r=>setTimeout(r,ms));
function id(url){return new URL(url).searchParams.get('work')}
async function fresh(){
 const page=await context.newPage();
 // QA visits must not add portfolio view/like events.
 await page.route('**/portfolio-stats.js?*',r=>r.fulfill({contentType:'text/javascript',body:'export function mountPortfolioStats(){}'}));
 await page.route('**/traffic-tracker-v2.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.addInitScript(()=>window.addEventListener('nw:journey-work',e=>e.stopImmediatePropagation(),true));
 return page;
}
async function inspectImages(page,selector){
 return page.evaluate(async selector=>{
   const imgs=[...document.querySelectorAll(selector)].filter(i=>i.getAttribute('src')&&!i.closest('[hidden]')&&!i.src.startsWith('data:'));
   const source=imgs.map(img=>({img,src:img.getAttribute('src')}));
   imgs.forEach(i=>i.loading='eager');
   await Promise.allSettled(imgs.map(i=>Promise.race([i.decode(),new Promise((_,reject)=>setTimeout(()=>reject(Error('timeout')),25000))])));
   return source.map(({img,src})=>({src,loaded:img.complete&&img.naturalWidth>0,resolvedSrc:img.getAttribute('src'),natural:[img.naturalWidth,img.naturalHeight],state:img.dataset.nwAssetState||null}));
 },selector);
}
try{
 const list=await fresh();
 // Wait for the committed quality hook, without guessing a deployment time.
 const deadline=Date.now()+180000;
 const probe=await fresh();
 while(true){
   await probe.goto(base+'/portfolio-detail.html?work=milk-please',{waitUntil:'domcontentloaded'});
   try{await probe.locator('.bc[data-nw-brand-quality="milk-please"]').waitFor({timeout:6000});if(galleryScript&&!await probe.locator('script[src="'+galleryScript+'"]').count())throw Error('Previous deployment still served');break}catch(e){if(Date.now()>deadline)throw Error('Updated branding deployment has not become available');await delay(8000)}
 }
 await probe.close();
 await list.goto(base+'/selected-works.html',{waitUntil:'domcontentloaded'});
 await list.locator('main [data-selected-project]').first().waitFor({timeout:20000});
 await list.waitForFunction(()=>document.querySelectorAll('main [data-selected-project]').length>10,null,{timeout:20000});
 const links=await list.locator('main a[href*="portfolio-detail"]').evaluateAll(nodes=>[...new Set(nodes.map(a=>a.href))]);
 const listImages=await inspectImages(list,'main .nw-selected-card img');
 report.list={count:links.length,images:listImages,failures:listImages.filter(x=>!x.loaded||x.src!==x.resolvedSrc)};
 await list.close();
 // Verify the exact responsive CSS + motion bundle served by the live site.
 const jobs=[...links].sort((a,b)=>Number(sampleIds.has(id(b)))-Number(sampleIds.has(id(a)))), workers=Array.from({length:3},async()=>{
   const page=await fresh();
   while(jobs.length){
     const url=jobs.shift(),row={id:id(url),url,errors:[]};
     try{
       await page.setViewportSize({width:390,height:844});await page.emulateMedia({reducedMotion:'no-preference'});
       await page.goto(url,{waitUntil:'domcontentloaded',timeout:40000});
       await page.locator('.bc[data-nw-brand-quality]').waitFor({timeout:15000});
       row.images=await inspectImages(page,'#main .bc img');
       row.failedImages=row.images.filter(x=>!x.loaded||x.src!==x.resolvedSrc);
       const dimensions=async()=>page.evaluate(()=>({
         editorial:(()=>{
           const article=document.querySelector('.bc[data-nw-brand-quality]');
           const main=document.querySelector('#main');
           const sections=[...article.querySelectorAll(':scope > .bc-copy')];
           const paragraphs=[...article.querySelectorAll('.bc-copy .bc-text > p')];
           const first=sections[0];
           const a=article.getBoundingClientRect(),m=main.getBoundingClientRect();
           return {mainWidth:m.width,articleWidth:a.width,inset:Math.round(a.left-m.left),
             firstColumns:first?getComputedStyle(first).gridTemplateColumns:null,
             firstPadding:first?getComputedStyle(first).paddingTop:null,
             paragraphCount:paragraphs.length,
             overflow:paragraphs.filter(p=>p.clientWidth&&p.scrollWidth>p.clientWidth+2).map(p=>p.textContent.slice(0,70)),
             tiny:paragraphs.filter(p=>p.getClientRects().length&&parseFloat(getComputedStyle(p).fontSize)<14).length};
         })(),
         viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,
         logos:[...document.querySelectorAll('.nw-vqa-board img,.bc img[data-nw-brand-logo]')].filter(i=>i.getClientRects().length>0).map(i=>({src:i.getAttribute('src'),fit:getComputedStyle(i).objectFit,clip:getComputedStyle(i).clipPath})),
         sections:document.querySelectorAll('.bc-copy').length
       }));
       const snapshot=async width=>{
         // Capture a settled live page and the first narrative section below the sticky header.
         if(!sampleIds.has(row.id))return;
         await page.evaluate(()=>window.scrollTo(0,0));
         await page.locator('#nw-brand-entry').waitFor({state:'detached',timeout:12000});
         await page.waitForTimeout(650);
         await page.screenshot({path:'branding-editorial-screens/'+row.id+'-'+width+'-intro.png'});
         const first=page.locator('.bc-copy').first();
         await first.evaluate(e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-84,behavior:'instant'}));
         await page.waitForTimeout(700);
         await page.screenshot({path:'branding-editorial-screens/'+row.id+'-'+width+'-copy.png'});
       };
       row.mobile=await dimensions();
       await snapshot(390);
       await page.setViewportSize({width:1440,height:950});
       await page.waitForTimeout(180);
       row.desktop=await dimensions();
       await snapshot(1440);
       for(const [name,size] of Object.entries({mobile:row.mobile,desktop:row.desktop})){
         if(size.scroll>size.viewport+1)row.errors.push(name+' overflow');
         if(size.editorial.overflow.length)row.errors.push(name+' copy overflow');
         if(name==='mobile'&&size.editorial.firstColumns?.trim().split(/\s+/).length>1)row.errors.push('mobile copy not single-column');
         if(name==='mobile'&&size.editorial.firstPadding&&parseFloat(size.editorial.firstPadding)>30)row.errors.push('mobile copy padding');
         if(size.logos.some(i=>i.fit!=='contain'||i.clip!=='none'))row.errors.push(name+' unsafe logo fit');
       }
       const board=page.locator('.nw-vqa-board');
       if(await board.count()){
         await board.scrollIntoViewIfNeeded();
         await page.waitForFunction(()=>getComputedStyle(document.querySelector('.nw-vqa-card:first-child img')).animationPlayState==='running',null,{timeout:4000});
         await page.emulateMedia({reducedMotion:'reduce'});
         await page.waitForFunction(()=>getComputedStyle(document.querySelector('.nw-vqa-card:first-child img')).animationName==='none',null,{timeout:4000});
         row.motion='visible/reduced passed';
       }
     }catch(e){row.errors.push(String(e).split('\n')[0])}
     report.projects.push(row);
     console.log(row.id, 'images',row.images?.length||0,'failed',row.failedImages?.length||0,'errors',row.errors.join(';'));
   }
   await page.close();
 });
 await Promise.all(workers);
}catch(e){report.fatal=String(e)}
finally{await browser.close();report.finished=new Date().toISOString();await writeFile('branding-live-audit.json',JSON.stringify(report,null,2))}
const failures=report.projects.filter(r=>r.errors.length||r.failedImages?.length);
console.log(JSON.stringify({total:report.projects.length,failed:failures.map(r=>r.id),listFailures:report.list?.failures?.length||0,fatal:report.fatal||null}));
if(report.fatal||failures.length||report.list?.failures?.length||report.projects.length!==report.list?.count)process.exitCode=1;
