// Public deployment only. Never submit a registration or send an email.
import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const base=process.env.ABOUT_QA_BASE||'https://9works.kr',out='about-editorial-audit';
const ids=['about','designer','partner-network','designer-consulting'], widths=[390,1440];
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const report={base,started:new Date().toISOString(),cases:[]};
async function newPage(width){
 const page=await browser.newPage({viewport:{width,height:width===390?844:950},deviceScaleFactor:1,isMobile:width===390,hasTouch:width===390});
 await page.route('**/traffic-tracker-v2.js*',r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.route('**/portfolio-stats.js*',r=>r.fulfill({contentType:'text/javascript',body:'export function mountPortfolioStats(){}'}));
 return page;
}
async function goto(page,id){
 const res=await page.goto(new URL('/'+id+'.html?stage5qa=20261229',base).href,{waitUntil:'domcontentloaded',timeout:45000});
 if(!res?.ok())throw Error('HTTP '+res?.status()+' '+id);
}
async function snap(page,row,suffix){await page.waitForTimeout(500);await page.screenshot({path:out+'/'+row.id+'-'+row.width+'-'+suffix+'.png',timeout:15000})}
function assert(row,cond,msg){if(!cond)row.errors.push(msg)}
async function visibleAt(page,selector){await page.locator(selector).evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));await page.waitForTimeout(750)}
async function audit(page,row){
 await goto(page,row.id);
 await page.waitForFunction(()=>[...document.styleSheets].some(s=>s.href?.includes('about-editorial-20261229.css')),null,{timeout:15000});
 await page.waitForTimeout(700);
 row.layout=await page.evaluate(()=>{
  const root=document.documentElement,main=document.querySelector('#main');
  const texts=[...main.querySelectorAll('h1,h2,h3,p,dd,dt,li,legend,label')].filter(el=>el.getClientRects().length&&el.clientWidth>0);
  return {viewport:root.clientWidth,scroll:root.scrollWidth,overflow:texts.filter(el=>el.scrollWidth>el.clientWidth+3).map(el=>el.textContent.trim().slice(0,80)),missingAnchors:[...main.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href')).filter(h=>h.length>1&&!document.getElementById(decodeURIComponent(h.slice(1))))};
 });
 assert(row,row.layout.scroll<=row.layout.viewport+2,'horizontal overflow');
 assert(row,!row.layout.overflow.length,'text overflow '+row.layout.overflow.join(';'));
 assert(row,!row.layout.missingAnchors.length,'missing anchors '+row.layout.missingAnchors.join(','));
 await snap(page,row,'top');
 if(row.id==='about'){
  const scenes=page.locator('[data-film-scene]'),dots=page.locator('[data-film-progress] button');
  await dots.first().waitFor({state:'attached'});
  assert(row,await scenes.count()===6&&await dots.count()===6,'film scene count changed');
  row.scenes=[];
  if(row.width===1440){
   await page.mouse.move(600,400);await page.mouse.wheel(0,500);await page.waitForTimeout(1000);
   assert(row,await dots.nth(1).getAttribute('aria-current')==='true','wheel did not move to scene 2');
  }
  for(let i=0;i<6;i++){
   await dots.nth(i).click();await page.waitForTimeout(1500);
   const scene=scenes.nth(i),box=await scene.boundingBox();
   const current=await dots.nth(i).getAttribute('aria-current');
   row.scenes.push({id:await scene.getAttribute('id'),current,top:box?.y,height:box?.height});
   assert(row,box&&box.y<150&&box.y+box.height>300,'scene not visible '+i);
   assert(row,current==='true','progress not activated '+i);
   if(i===4){
    const imgs=scene.locator('img');await imgs.evaluateAll(async els=>{els.forEach(e=>e.loading='eager');await Promise.allSettled(els.map(e=>Promise.race([e.decode(),new Promise(r=>setTimeout(r,10000))])))});
    row.images=await imgs.evaluateAll(els=>els.map(e=>({src:e.getAttribute('src'),width:e.naturalWidth})));
    assert(row,row.images.length===3&&row.images.every(e=>e.width>0),'case images missing');
    assert(row,await scene.locator('.nw-film-case').count()===3,'case count changed');
   }
   await snap(page,row,'scene-'+(i+1));
  }
  assert(row,await page.locator('.nw-film-cta').getAttribute('href')==='/portfolio.html','portfolio CTA changed');
  assert(row,await page.locator('.nw-film-secondary a').count()===2,'secondary links missing');
  await page.emulateMedia({reducedMotion:'reduce'});await dots.first().click();await page.waitForTimeout(600);
  assert(row,await dots.first().getAttribute('aria-current')==='true','reduced motion navigation');
 }else if(row.id==='designer'){
  assert(row,await page.locator('.nd-profile-nav a').count()===6,'profile navigation missing');
  await page.locator('.nd-profile-nav a[href="#designer-research"]').click();await page.waitForTimeout(1000);
  assert(row,new URL(page.url()).hash==='#designer-research','research anchor failed');
  await snap(page,row,'research');
  await visibleAt(page,'.nd-record-group:last-of-type');await snap(page,row,'papers');
  assert(row,await page.locator('.nd-record-group').count()===2,'book/paper groups missing');
  assert(row,await page.locator('a[href="https://doi.org/10.18852/bdak.2025.23.1.251"]').count()===1,'DOI missing');
  assert(row,(await page.locator('#designer-research').innerText()).includes('2025.02'),'degree date missing');
  await visibleAt(page,'#designer-projects');await snap(page,row,'projects');
  assert(row,await page.locator('.nd-projects>div').count()===6,'previous projects lost');
  await visibleAt(page,'#designer-contact');await snap(page,row,'contact');
 }else if(row.id==='partner-network'){
  await page.locator('.pn-intro .pn-link').click();await page.waitForTimeout(700);await snap(page,row,'form');
  const form=page.locator('#partnerApply');
  assert(row,await form.locator('[name=skills]').count()===12,'skill options changed');
  assert(row,await form.locator('[required]').count()===9,'required field count changed');
  assert(row,await form.evaluate(f=>!f.checkValidity()),'empty form valid');
  await form.locator('[name=name]').fill('화면 검수');
  await form.locator('[name=email]').fill('qa@example.invalid');
  for(const name of ['workType','experience','primary','mode','availability'])await form.locator('[name='+name+']').selectOption({index:1});
  assert(row,await form.locator('[name=skills][value="브랜딩"]').isChecked(),'primary auto selection');
  await form.locator('.pn-choices label').nth(1).click();
  assert(row,await form.locator('[name=skills]').nth(1).isChecked(),'additional skill selection');
  await visibleAt(page,'.pn-skills');await snap(page,row,'skills');
  await form.locator('[name=introduction]').fill('화면 검수용 입력');
  assert(row,(await form.locator('#pn-count').innerText()).startsWith('9'),'character count incorrect');
  assert(row,await form.evaluate(f=>!f.checkValidity()),'consent not required');
  await form.locator('#pn-privacy').check();
  assert(row,await form.evaluate(f=>f.checkValidity()),'valid fields rejected');
  assert(row,await form.locator('#pn-submit').isEnabled(),'registration button unavailable');
  await visibleAt(page,'.pn-consent-info');await snap(page,row,'consent');
  row.submitted=false;await form.evaluate(f=>f.reset());
 }else{
  assert(row,await page.locator('.dc-grid article').count()===3,'program count changed');
  row.mailtos=await page.locator('.dc-grid .dc-cta').evaluateAll(els=>els.map(el=>{const u=new URL(el.href);return {address:u.pathname,subject:u.searchParams.get('subject'),body:u.searchParams.get('body')}}));
  assert(row,row.mailtos.every(m=>m.address==='info@9works.kr'&&m.subject&&m.body),'mailto fields missing');
  const cards=page.locator('.dc-grid article');
  for(let i=0;i<3;i++){
   await visibleAt(page,'#'+await cards.nth(i).getAttribute('id'));await snap(page,row,'program-'+(i+1));
   const t=await cards.nth(i).innerText();assert(row,i===2?t.includes('1:1')&&!t.includes('비용은 없습니다'):t.includes('별도 비용은 없습니다'),'program terms changed '+i);
  }
  await page.locator('.dc-program-nav a[href="#dc-training"]').click();await page.waitForTimeout(800);
  assert(row,new URL(page.url()).hash==='#dc-training','training navigation failed');
  assert(row,await page.locator('.dc-status').innerText()==='준비 중','training availability changed');
  await snap(page,row,'training');
 }
}
try{
 const probe=await newPage(390),deadline=Date.now()+210000;
 while(true){
  await goto(probe,'designer');
  if(await probe.locator('#designer-research').count()&&await probe.evaluate(()=>[...document.styleSheets].some(s=>s.href?.includes('about-editorial-20261229.css'))))break;
  if(Date.now()>deadline)throw Error('New deployment not detected');await probe.waitForTimeout(8000);
 }
 await probe.close();
 const queue=widths.flatMap(width=>ids.map(id=>({id,width})));
 await Promise.all(Array.from({length:4},async()=>{while(queue.length){
  const row={...queue.shift(),errors:[]},page=await newPage(row.width);
  try{await audit(page,row)}catch(e){row.errors.push(String(e).split('\n')[0]);try{await snap(page,row,'error')}catch{}}
  finally{await page.close();report.cases.push(row);console.log(JSON.stringify({id:row.id,width:row.width,errors:row.errors}))}
 }}));
}catch(e){report.fatal=String(e)}
finally{await browser.close();report.finished=new Date().toISOString();await writeFile(out+'/report.json',JSON.stringify(report,null,2))}
if(report.fatal||report.cases.length!==8||report.cases.some(r=>r.errors.length))process.exitCode=1;
