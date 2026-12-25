import fs from 'node:fs';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';

// Use the real baseline and saved-work modules, with only browser and Firestore I/O mocked.
const storage = new Map(), docs = new Map();
globalThis.localStorage = {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value))
};
globalThis.location = {origin:'https://9works.kr'};
globalThis.window = new EventTarget();
globalThis.crypto ??= webcrypto;
globalThis.CustomEvent ??= class extends Event {
  constructor(type, options){super(type);this.detail=options.detail}
};
let now = 1800000000000;
Date.now = () => now;

const state = {
  doc: (db,...parts) => parts.join('/'),
  getDocFromServer: async ref => ({exists:()=>docs.has(ref),data:()=>docs.get(ref)}),
  serverTimestamp: () => new Date(now)
};
let queue = Promise.resolve();
state.runTransaction = (db, fn) => {
  const task = queue.then(async () => {
    const writes = [];
    const result = await fn({get:state.getDocFromServer,set:(ref,value)=>writes.push([ref,value])});
    for (const [ref,value] of writes) docs.set(ref,value);
    return result;
  });
  queue = task.catch(()=>{});
  return task;
};
globalThis.mock = state;

class Element extends EventTarget {
  constructor(tag){
    super();
    this.tag=tag;
    this.children=[];
    this.attributes={};
    this.dataset={};
    this.style={setProperty:(key,value)=>{this.style[key]=value}};
    this.hidden=false;
    this.isConnected=true;
  }
  setAttribute(key,value){this.attributes[key]=String(value)}
  getAttribute(key){return this.attributes[key] ?? null}
  append(...items){for(const item of items){this.children.push(item);item.parent=this}}
  querySelector(selector){
    for(const item of this.children){
      const matched = selector.startsWith('.') ? item.className?.split(' ').includes(selector.slice(1)) : item.tag===selector;
      if(matched) return item;
      const result=item.querySelector(selector);
      if(result) return result;
    }
    return null;
  }
  remove(){
    if(this.parent)this.parent.children=this.parent.children.filter(child=>child!==this);
    this.isConnected=false;
  }
  click(){if(!this.disabled)this.dispatchEvent(new Event('click'))}
  focus(){document.activeElement=this}
  getBoundingClientRect(){return {left:5,width:this.tag==='svg'?17:240}}
}
globalThis.document={
  head:new Element('head'),
  querySelector:selector=>selector==='[data-nw-portfolio-stats-style]' ? document.head.querySelector('link') : null,
  createElement:tag=>new Element(tag),
  createElementNS:(ns,tag)=>new Element(tag)
};

const read = file => fs.readFileSync(new URL('../assets/js/'+file,import.meta.url),'utf8');
const moduleUrl = source => 'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
const baselineURL = moduleUrl(read('portfolio-stat-baseline.js'));
const likesURL = moduleUrl(read('portfolio-likes.js'));
const {estimateLegacyViews,legacyViewSettings,estimateLegacyLikes,legacyLikeSettings,isConceptBaseline}=await import(baselineURL);
const {likeState,likedWorks}=await import(likesURL);
for(const id of ["1616-brunch-coffee","1plan","acliv","aesost","aesost-branding","archive-package-1","archive-package-10","archive-package-11","archive-package-12","archive-package-13","archive-package-14","archive-package-15","archive-package-16","archive-package-17","archive-package-18","archive-package-2","archive-package-20","archive-package-21","archive-package-22","archive-package-23","archive-package-24","archive-package-25","archive-package-26","archive-package-27","archive-package-28","archive-package-29","archive-package-3","archive-package-30","archive-package-31","archive-package-32","archive-package-33","archive-package-34","archive-package-35","archive-package-36","archive-package-37","archive-package-38","archive-package-39","archive-package-4","archive-package-40","archive-package-41","archive-package-42","archive-package-43","archive-package-44","archive-package-45","archive-package-46","archive-package-47","archive-package-48","archive-package-49","archive-package-5","archive-package-50","archive-package-51","archive-package-52","archive-package-53","archive-package-54","archive-package-55","archive-package-56","archive-package-57","archive-package-58","archive-package-59","archive-package-6","archive-package-60","archive-package-61","archive-package-62","archive-package-63","archive-package-64","archive-package-65","archive-package-66","archive-package-67","archive-package-68","archive-package-69","archive-package-7","archive-package-70","archive-package-71","archive-package-72","archive-package-73","archive-package-74","archive-package-75","archive-package-76","archive-package-77","archive-package-78","archive-package-79","archive-package-8","archive-package-80","archive-package-81","archive-package-82","archive-package-83","archive-package-84","archive-package-85","archive-package-86","archive-package-87","archive-package-88","archive-package-89","archive-package-9","archive-package-90","archive-package-91","archive-package-92","archive-package-93","archive-package-94","archive-package-95","archive-package-96","archive-package-97","aromachemi","beauness-dailyb","blondy","botanical","breeze-coffee","cafood","cfinder","chajang","chapter","cocos-matcha","demassia","dev-coffee","doctor-tips","dreamhanger","eat","fineb","fulim","geongangmi","gong-cha","greedy-scent","healthd","helibean","hi-protein","hollys","hollys-coffee-home","hurbi","jadam","jewood","jincheon-tigre","kekomi","kidsten","laff","leanbody-lab","lorve","make-pasta","mayer","miel","milk-please","modicus","mohb","muscovy-duvet","must-it","myv","ouga","package-261218-0","package-261218-1","package-261218-10","package-261218-11","package-261218-12","package-261218-14","package-261218-15","package-261218-16","package-261218-18","package-261218-19","package-261218-2","package-261218-20","package-261218-21","package-261218-22","package-261218-23","package-261218-26","package-261218-27","package-261218-28","package-261218-29","package-261218-30","package-261218-33","package-261218-34","package-261218-35","package-261218-36","package-261218-37","package-261218-38","package-261218-4","package-261218-8","package-261218-b00","package-261218-b01","package-261218-b02","package-261218-b03","package-261218-b04","package-261218-b05","package-261218-b06","package-261218-b07","package-261218-b08","package-261218-b09","package-261218-b10","package-261218-b11","package-261218-b12","package-261218-b13","package-261218-b14","package-261218-b15","package-261218-b16","package-261218-b17","package-261218-b18","package-261218-b19","package-261218-b20","package-261218-b21","package-261218-b22","package-261218-b23","package-261218-b24","package-261218-b25","package-261218-b26","package-261218-b27","package-261218-b28","package-261218-b29","package-261218-b30","package-261218-c00","package-261218-c01","package-261218-c02","package-261218-c03","package-261218-c04","package-261218-c05","package-261218-c06","package-261218-c07","package-261218-c08","package-261218-c09","package-261218-c10","package-261218-c11","package-261218-c12","package-261218-c13","package-261218-c14","package-261218-c15","package-261218-d00","package-261218-d01","package-261218-d02","package-261218-d03","package-261218-d04","package-261218-d05","package-261218-d06","package-261218-d08","package-261218-d09","package-261218-d10","package-261218-d11","package-261218-d13","package-261218-d14","package-261218-d15","package-261218-d16","package-261218-d17","package-cold-brew-20261217","package-drink-20261217","package-hollys-vanilla-tumbler","package-pump-care-20261217","package-purple-20261217","package-shortbread-20261217","package-stick-20261217","package-toylub","pajama-jam","pausenality","pentagon","pizza-mama","pour-and-bake","privion","pudada","puur","quest-school","recelleclore","relim","relim-branding","roasting-visor","selit","seolgadang","somsomlike","steapin","taepyung-branding","the-petrichor","the-spa","thomastone","tne-epc","toylub","trestle-corp","umer","vaquer","we-bring","wiggly-yum","wooje-stay","world-cross","yoriko"]) {
 const v=estimateLegacyViews(id);
 assert(v>=8000&&v<=16000);
 assert.equal(v,estimateLegacyViews(id));
 assert.deepEqual(legacyViewSettings(id),{legacyViews:v,legacyViewsEstimated:true});
 const l=estimateLegacyLikes(id);assert(l>=500&&l<=2000);assert.equal(l,estimateLegacyLikes(id));assert.deepEqual(legacyLikeSettings(id),{legacyLikes:l,legacyLikesEstimated:true});
}
assert.equal(estimateLegacyViews('future-project'),0);
assert.equal(estimateLegacyLikes('future-project'),0);
assert.equal(isConceptBaseline('future-project'),false);
assert.equal(isConceptBaseline('cfinder'),false);
const concepts = [
  ['blackpool-fc',15600,1920],
  ['reading-fc',14400,830],
  ['west-bromwich-albion',8500,790],
  ['coventry-city-fc',14500,1620],
  ['tythonic-industries',11500,1530]
];
for(const [id,views,likes] of concepts){
  assert.equal(isConceptBaseline(id),true);
  assert.deepEqual(legacyViewSettings(id),{legacyViews:views,legacyViewsEstimated:true});
  assert.deepEqual(legacyLikeSettings(id),{legacyLikes:likes,legacyLikesEstimated:true});
}
for(const id of ['cfinder','coventry-city-fc']){
  for(const legacyLikes of [0,234])assert.deepEqual(legacyLikeSettings(id,{legacyLikes}),{legacyLikes,legacyLikesEstimated:false});
  for(const legacyViews of [0,1234])assert.deepEqual(legacyViewSettings(id,{legacyViews}),{legacyViews,legacyViewsEstimated:false});
}

const source=read('portfolio-stats.js')
  .replace(/^import .*? from 'https:\/\/www\.gstatic\.com\/[^']+firebase-firestore\.js';$/m,
    'const {doc,getDocFromServer,runTransaction,serverTimestamp}=globalThis.mock;')
  .replace(/^import .*? from '\.\/firebase-client\.js';$/m,'const db={},firebaseConfigReady=true,firebaseInitError=null;')
  .replace(/'\.\/portfolio-likes\.js[^']*'/,JSON.stringify(likesURL))
  .replace(/'\.\/portfolio-stat-baseline\.js[^']*'/,JSON.stringify(baselineURL));
assert.doesNotMatch(source,/^import .*? from '(?:https?:|\.\/)/m);
const {recordView,mountPortfolioStats}=await import(moduleUrl(source));

async function waitFor(condition,description){
  // The public counter is intentionally asynchronous after the immediate local save.
  for(let i=0;i<200;i++){
    if(condition())return;
    await delay(5);
  }
  assert.fail('Timed out waiting for '+description);
}
const events = id => [...docs.keys()].filter(key=>key.startsWith('portfolioStats/'+id+'/events/'));
const format = value => value.toLocaleString('ko-KR');
async function mount(host,id,item){
  await mountPortfolioStats(host,id,item);
  await recordView(id);
  await delay(0);
  assert.equal(host.children.length,1);
  const wrap=host.querySelector('.nw-portfolio-stats');
  const metrics=wrap.querySelector('.nw-portfolio-stats-metrics');
  assert.equal(metrics.children.length,2);
  const [view,like]=metrics.children;
  return {wrap,view,like,viewText:view.querySelector('span'),likeText:like.querySelector('span'),
    hint:wrap.querySelector('.nw-portfolio-taste-hint'),note:wrap.querySelector('.nw-portfolio-stat-status')};
}

const host=new Element('div');
const item={title:'C-Finder',url:'/portfolio-detail.html?work=cfinder',image:'/assets/images/cfinder/cover.svg'};
docs.set('portfolioStatSettings/cfinder',{legacyViews:40,legacyLikes:3,showViews:true,showLikes:true});
await Promise.all([recordView('cfinder'),recordView('cfinder'),recordView('cfinder')]);
// A separate module instance shares the browser ID and server receipts, but has fresh in-memory caches.
const otherTab=await import(moduleUrl(source+'\n// second tab'));
await otherTab.recordView('cfinder');
assert.equal(docs.get('portfolioStats/cfinder').views,1);
assert.equal(events('cfinder').length,1);

let ui=await mount(host,'cfinder',item);
assert.equal(ui.viewText.textContent,'41');
assert.equal(ui.likeText.textContent,'3');
assert.equal(ui.note.hidden,true);
assert.equal(ui.hint.hidden,false);
assert.equal(ui.hint.querySelector('a').href,'/my.html#taste');
ui.hint.querySelector('.nw-portfolio-taste-close').click();
assert.equal(ui.hint.hidden,true);
assert.equal(document.activeElement,ui.like);
assert.equal(ui.like.getAttribute('aria-pressed'),'false');
ui.like.click();
assert.equal(likeState('cfinder'),true);
assert.equal(likedWorks()[0].url,item.url);
assert.equal(ui.like.getAttribute('aria-pressed'),'true');
assert.equal(ui.like.disabled,false);
await waitFor(()=>ui.likeText.textContent==='4','first public like');
assert.equal(docs.get('portfolioStats/cfinder').likes,1);
ui.like.click();
assert.equal(ui.like.getAttribute('aria-pressed'),'false');
assert.equal(likeState('cfinder'),false);
assert.deepEqual(likedWorks(),[]);
assert.equal(ui.likeText.textContent,'4');
const firstWrap=ui.wrap;
ui=await mount(host,'cfinder',item);
assert.equal(firstWrap.isConnected,false);
assert.equal(firstWrap._likeController.signal.aborted,true);
assert.equal(ui.like.getAttribute('aria-pressed'),'false');
ui.like.click();
assert.equal(likeState('cfinder'),true);
assert.equal(likedWorks().length,1);
ui=await mount(host,'cfinder',item);
assert.equal(ui.like.getAttribute('aria-pressed'),'true');
assert.equal(ui.likeText.textContent,'4');
assert.equal(ui.like.disabled,false);
assert.equal(docs.get('portfolioStats/cfinder').likes,1);
assert.equal(docs.get('portfolioStats/cfinder').views,1);
assert.equal(events('cfinder').length,2);

docs.set('portfolioStatSettings/mohb',{legacyViews:0,legacyLikes:0,showViews:false,showLikes:false});
const hidden=await mount(new Element('div'),'mohb');
assert.equal(hidden.wrap.hidden,true);
assert.equal(hidden.view.hidden,true);
assert.equal(hidden.like.hidden,true);
assert.equal(hidden.hint.hidden,true);
assert.equal(docs.get('portfolioStats/mohb').views,1);
await assert.rejects(recordView('../x'));
assert.equal([...docs.keys()].filter(key=>key.includes('/events/')).length,3);
now+=60000;
await recordView('cfinder');
assert.equal(docs.get('portfolioStats/cfinder').views,2);
assert.equal(events('cfinder').length,3);
console.log('PASS: view deduplication across tabs, expiry, like/unlike/re-like, remount, visibility and invalid IDs');

const pkg='package-drink-20261217';
const packageUI=await mount(host,pkg);
assert.equal(packageUI.viewText.textContent,format(estimateLegacyViews(pkg)+1));
assert.equal(packageUI.likeText.textContent,format(estimateLegacyLikes(pkg)));
assert.equal(packageUI.note.hidden,false);
assert.equal(packageUI.note.textContent,'공개 포트폴리오 집계 합산 · 기준치 포함');
packageUI.like.click();
await waitFor(()=>packageUI.likeText.textContent===format(estimateLegacyLikes(pkg)+1),'package like');
assert.equal(docs.get('portfolioStats/'+pkg).likes,1);
assert.equal(packageUI.like.disabled,false);
for(const [id,views,likes] of concepts){
  const concept=await mount(host,id);
  assert.equal(concept.viewText.textContent,format(views+1));
  assert.equal(concept.likeText.textContent,format(likes));
  assert.equal(concept.note.hidden,false);
  assert.equal(concept.note.textContent,'임의 기준치 포함 · 실제 누적 별도');
  assert.equal(docs.get('portfolioStats/'+id).views,1);
  assert.equal(docs.get('portfolioStats/'+id).likes,0);
}
assert.equal(document.head.children.length,1);
assert([...docs.keys()].filter(key=>key.includes('/events/')).every(key=>/\/[a-f0-9]{64}$/.test(key)));
console.log('PASS: legacy totals, administrator overrides including zero, independent concept starting values, UI disclosures and separate live counters');
