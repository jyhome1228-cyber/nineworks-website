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
let source=fs.readFileSync('assets/js/portfolio-stats.js','utf8').replace(/^import .*?;$/gm,'');
source='const {doc,getDocFromServer,runTransaction,serverTimestamp}=globalThis.mock;const db={},firebaseConfigReady=true,firebaseInitError=null;\n'+source;
const {recordView,mountPortfolioStats}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const host=new Element('div');
docs.set('portfolioStatSettings/cfinder',{legacyViews:40,legacyLikes:3,showViews:true,showLikes:true});
await Promise.all([recordView('cfinder'),recordView('cfinder'),recordView('cfinder')]);
assert.equal(docs.get('portfolioStats/cfinder').views,1);
await mountPortfolioStats(host,'cfinder');
let wrap=host.children[0],metrics=wrap.children[0],view=metrics.children[0],like=metrics.children[1],note=metrics.children[2];
assert.equal(view.children[1].textContent,'41');
assert.equal(like.children[1].textContent,'3');
assert.equal(note.textContent,'Behance 실적 포함');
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
