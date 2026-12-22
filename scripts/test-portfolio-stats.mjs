import fs from 'node:fs';
import assert from 'node:assert/strict';
const docs=new Map();
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
const state={doc:(db,...parts)=>parts.join('/'),getDocFromServer:async r=>({exists:()=>docs.has(r),data:()=>docs.get(r)}),serverTimestamp:()=>new Date()};
let queue=Promise.resolve();
state.runTransaction=(db,fn)=>{const task=queue.then(async()=>{const writes=[];const result=await fn({get:state.getDocFromServer,set:(r,v)=>writes.push([r,v])});for(const [r,v] of writes)docs.set(r,v);return result});queue=task.catch(()=>{});return task};
globalThis.mock=state;
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.listeners={};this.hidden=false;this.isConnected=true}
 setAttribute(k,v){this.attributes[k]=v}
 append(...v){for(const el of v){this.children.push(el);el.parent=this}}
 querySelector(selector){return this.children.find(v=>'.'+v.className===selector)||null}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);this.isConnected=false}
 addEventListener(name,fn){this.listeners[name]=fn}
}
globalThis.document={querySelector:()=>true,createElement:tag=>new Element(tag),createElementNS:(ns,tag)=>new Element(tag)};
const baseline=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('assets/js/portfolio-stat-baseline.js','utf8')).toString('base64'));
globalThis.mockLegacyViewSettings=baseline.legacyViewSettings;
globalThis.mockLegacyLikeSettings=baseline.legacyLikeSettings;
const {estimateLegacyViews,legacyViewSettings,estimateLegacyLikes,legacyLikeSettings}=baseline;
for(const id of ["1616-brunch-coffee","1plan","acliv","aesost","aesost-branding","archive-package-1","archive-package-10","archive-package-11","archive-package-12","archive-package-13","archive-package-14","archive-package-15","archive-package-16","archive-package-17","archive-package-18","archive-package-2","archive-package-20","archive-package-21","archive-package-22","archive-package-23","archive-package-24","archive-package-25","archive-package-26","archive-package-27","archive-package-28","archive-package-29","archive-package-3","archive-package-30","archive-package-31","archive-package-32","archive-package-33","archive-package-34","archive-package-35","archive-package-36","archive-package-37","archive-package-38","archive-package-39","archive-package-4","archive-package-40","archive-package-41","archive-package-42","archive-package-43","archive-package-44","archive-package-45","archive-package-46","archive-package-47","archive-package-48","archive-package-49","archive-package-5","archive-package-50","archive-package-51","archive-package-52","archive-package-53","archive-package-54","archive-package-55","archive-package-56","archive-package-57","archive-package-58","archive-package-59","archive-package-6","archive-package-60","archive-package-61","archive-package-62","archive-package-63","archive-package-64","archive-package-65","archive-package-66","archive-package-67","archive-package-68","archive-package-69","archive-package-7","archive-package-70","archive-package-71","archive-package-72","archive-package-73","archive-package-74","archive-package-75","archive-package-76","archive-package-77","archive-package-78","archive-package-79","archive-package-8","archive-package-80","archive-package-81","archive-package-82","archive-package-83","archive-package-84","archive-package-85","archive-package-86","archive-package-87","archive-package-88","archive-package-89","archive-package-9","archive-package-90","archive-package-91","archive-package-92","archive-package-93","archive-package-94","archive-package-95","archive-package-96","archive-package-97","aromachemi","beauness-dailyb","blondy","botanical","breeze-coffee","cafood","cfinder","chajang","chapter","cocos-matcha","demassia","dev-coffee","doctor-tips","dreamhanger","eat","fineb","fulim","geongangmi","gong-cha","greedy-scent","healthd","helibean","hi-protein","hollys","hollys-coffee-home","hurbi","jadam","jewood","jincheon-tigre","kekomi","kidsten","laff","leanbody-lab","lorve","make-pasta","mayer","miel","milk-please","modicus","mohb","muscovy-duvet","must-it","myv","ouga","package-261218-0","package-261218-1","package-261218-10","package-261218-11","package-261218-12","package-261218-14","package-261218-15","package-261218-16","package-261218-18","package-261218-19","package-261218-2","package-261218-20","package-261218-21","package-261218-22","package-261218-23","package-261218-26","package-261218-27","package-261218-28","package-261218-29","package-261218-30","package-261218-33","package-261218-34","package-261218-35","package-261218-36","package-261218-37","package-261218-38","package-261218-4","package-261218-8","package-261218-b00","package-261218-b01","package-261218-b02","package-261218-b03","package-261218-b04","package-261218-b05","package-261218-b06","package-261218-b07","package-261218-b08","package-261218-b09","package-261218-b10","package-261218-b11","package-261218-b12","package-261218-b13","package-261218-b14","package-261218-b15","package-261218-b16","package-261218-b17","package-261218-b18","package-261218-b19","package-261218-b20","package-261218-b21","package-261218-b22","package-261218-b23","package-261218-b24","package-261218-b25","package-261218-b26","package-261218-b27","package-261218-b28","package-261218-b29","package-261218-b30","package-261218-c00","package-261218-c01","package-261218-c02","package-261218-c03","package-261218-c04","package-261218-c05","package-261218-c06","package-261218-c07","package-261218-c08","package-261218-c09","package-261218-c10","package-261218-c11","package-261218-c12","package-261218-c13","package-261218-c14","package-261218-c15","package-261218-d00","package-261218-d01","package-261218-d02","package-261218-d03","package-261218-d04","package-261218-d05","package-261218-d06","package-261218-d08","package-261218-d09","package-261218-d10","package-261218-d11","package-261218-d13","package-261218-d14","package-261218-d15","package-261218-d16","package-261218-d17","package-cold-brew-20261217","package-drink-20261217","package-hollys-vanilla-tumbler","package-pump-care-20261217","package-purple-20261217","package-shortbread-20261217","package-stick-20261217","package-toylub","pajama-jam","pausenality","pentagon","pizza-mama","pour-and-bake","privion","pudada","puur","quest-school","recelleclore","relim","relim-branding","roasting-visor","selit","seolgadang","somsomlike","steapin","taepyung-branding","the-petrichor","the-spa","thomastone","tne-epc","toylub","trestle-corp","umer","vaquer","we-bring","wiggly-yum","wooje-stay","world-cross","yoriko"]) {
 const v=estimateLegacyViews(id);
 assert(v>=8000&&v<=16000);
 assert.equal(v,estimateLegacyViews(id));
 assert.deepEqual(legacyViewSettings(id),{legacyViews:v,legacyViewsEstimated:true});
 const l=estimateLegacyLikes(id);assert(l>=500&&l<=2000);assert.equal(l,estimateLegacyLikes(id));assert.deepEqual(legacyLikeSettings(id),{legacyLikes:l,legacyLikesEstimated:true});
}
assert.equal(estimateLegacyViews('future-project'),0);
assert.equal(estimateLegacyLikes('future-project'),0);
assert.equal(estimateLegacyLikes('coventry-city-fc'),0);
assert.deepEqual(legacyLikeSettings('cfinder',{legacyLikes:0}),{legacyLikes:0,legacyLikesEstimated:false});
assert.deepEqual(legacyLikeSettings('cfinder',{legacyLikes:234}),{legacyLikes:234,legacyLikesEstimated:false});
assert.equal(estimateLegacyViews('coventry-city-fc'),0);
assert.deepEqual(legacyViewSettings('cfinder',{legacyViews:0}),{legacyViews:0,legacyViewsEstimated:false});
assert.deepEqual(legacyViewSettings('cfinder',{legacyViews:1234}),{legacyViews:1234,legacyViewsEstimated:false});
let source=fs.readFileSync('assets/js/portfolio-stats.js','utf8').replace(/^import .*?;$/gm,'');
source='const {doc,getDocFromServer,runTransaction,serverTimestamp}=globalThis.mock;const legacyViewSettings=globalThis.mockLegacyViewSettings;const legacyLikeSettings=globalThis.mockLegacyLikeSettings;const db={},firebaseConfigReady=true,firebaseInitError=null;\n'+source;
const {recordView,mountPortfolioStats}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const host=new Element('div');
docs.set('portfolioStatSettings/cfinder',{legacyViews:40,legacyLikes:3,showViews:true,showLikes:true});
await Promise.all([recordView('cfinder'),recordView('cfinder'),recordView('cfinder')]);
assert.equal(docs.get('portfolioStats/cfinder').views,1);
await mountPortfolioStats(host,'cfinder');
let wrap=host.children[0],metrics=wrap.children[0],view=metrics.children[0],like=metrics.children[1];
assert.equal(view.children[1].textContent,'41');
assert.equal(like.children[1].textContent,'3');
assert.equal(metrics.children.length,2);
assert.equal(view.children[2].hidden,true);
assert.equal(like.children[2].hidden,true);
await like.listeners.click();
assert.equal(like.children[1].textContent,'4');
assert.equal(like.disabled,true);
await mountPortfolioStats(host,'cfinder');
assert.equal(docs.get('portfolioStats/cfinder').likes,1);
assert.equal(docs.get('portfolioStats/cfinder').views,1);
assert.equal(host.children[0].children[0].children[1].attributes['aria-pressed'],'true');
await recordView('mohb');
assert.equal(docs.get('portfolioStats/mohb').views,1);
docs.set('portfolioStatSettings/mohb',{legacyViews:0,legacyLikes:0,showViews:false,showLikes:false});
await mountPortfolioStats(new Element('div'),'mohb');
const invalid=recordView('../x');await assert.rejects(invalid);
const events=[...docs.keys()].filter(x=>x.includes('/events/'));
assert.equal(events.length,3);
assert(events.every(s=>/\/[a-f0-9]{64}$/.test(s)));
console.log('PASS: historical sum, single receipt per view window, one like, repeat mount, distinct project, hidden settings, invalid ID, hashed receipts');

const estimateHost=new Element('div');
await mountPortfolioStats(estimateHost,'package-drink-20261217');
const estimateMetrics=estimateHost.children[0].children[0];
assert.equal(estimateMetrics.children[0].children[1].textContent,(estimateLegacyViews('package-drink-20261217')+1).toLocaleString('ko-KR'));
assert.equal(estimateMetrics.children[1].children[1].textContent,estimateLegacyLikes('package-drink-20261217').toLocaleString('ko-KR'));
assert.equal(estimateMetrics.children.length,2);
assert.equal(estimateMetrics.children[0].children[2].textContent,'추정');
assert.equal(estimateMetrics.children[0].children[2].hidden,false);
assert.equal(estimateMetrics.children[1].children[2].textContent,'추정');
assert.equal(estimateMetrics.children[1].children[2].hidden,false);
await estimateMetrics.children[1].listeners.click();
assert.equal(estimateMetrics.children[1].children[1].textContent,(estimateLegacyLikes('package-drink-20261217')+1).toLocaleString('ko-KR'));
assert.equal(docs.get('portfolioStats/package-drink-20261217').likes,1);
assert.equal(estimateMetrics.children[1].disabled,true);
await mountPortfolioStats(estimateHost,'package-drink-20261217');
assert.equal(estimateHost.children[0].children[0].children[1].attributes['aria-pressed'],'true');
assert.equal(docs.get('portfolioStats/package-drink-20261217').likes,1);
console.log('PASS: 275 fixed legacy estimates, measured override including zero, new work excluded, estimated public label and separate actual counters');
