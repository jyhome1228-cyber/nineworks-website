import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const root=new URL('../',import.meta.url);
const routes={project:'projects',branding:'selected-works',solutions:'projects'};
for(const [old,current] of Object.entries(routes)){
 const page=read(old+'.html');
 assert.ok(existsSync(new URL(current+'.html',root)));
 assert.ok(page.includes('0;url=/'+current+'.html'));
 assert.ok(page.includes('noindex, follow'));
}
for(const p of readdirSync(root).filter(p=>p.endsWith('.html'))){
 assert.doesNotMatch(read(p),/href=["'](?:\.?\/)?(?:project|branding|solutions)\.html(?:[?#][^"']*)?["']/i,p+' legacy link');
}
assert.match(read('project-lorve.html'),/portfolio-detail\.html\?work=geongangmi/);
const adminPage=read('admin.html');
assert.equal((adminPage.match(/data-crm-connection /g)||[]).length,2);
assert.match(adminPage,/data-journey-retry hidden/);
const source=read('assets/js/admin-inquiry-crm-20260825.js');
// Exercise the actual connection callback with a fake Firestore subscription, without production writes.
const code=source.slice(source.indexOf('function connect(){'),source.indexOf('if(firebaseConfigReady&&auth&&db)'));
let active, stale, errors, clears=0, refreshes=0, stops=0, states=[];
const ctx=vm.createContext({
 console:{error(){}},admin:()=>true,db:{},collection:()=>({}),
 onSnapshot:(_ref,options,next,error)=>{
   assert.equal(options.includeMetadataChanges,true);
   active=next;errors=error;return ()=>stops++;
 },
 clearRecords:()=>{clears++;vm.runInContext('snapshotReady=false;allItems=[]',ctx)},
 connection:(state)=>states.push(state),timestampMs:()=>0,refresh:()=>refreshes++,openTrash:()=>{},
 location:{hash:''}
});
vm.runInContext('let epoch=0,unsubscribe=null,snapshotReady=false,allItems=[];'+code+';connect()',ctx);
const snap=(fromCache,hasPendingWrites=false)=>({metadata:{fromCache,hasPendingWrites},docs:[{id:'legacy-record',data:()=>({status:'new'})}]});
active(snap(true));assert.equal(vm.runInContext('snapshotReady',ctx),false);assert.equal(refreshes,0);
active(snap(false,true));assert.equal(refreshes,0);
active(snap(false));assert.equal(vm.runInContext('snapshotReady',ctx),true);assert.equal(vm.runInContext('allItems[0].id',ctx),'legacy-record');assert.equal(refreshes,1);
active(snap(true));assert.equal(vm.runInContext('snapshotReady',ctx),false);
stale=active;errors(new Error('permission denied'));assert.equal(states.at(-1),'error');
vm.runInContext('connect()',ctx);stale(snap(false));assert.equal(refreshes,1);active(snap(false));assert.equal(refreshes,2);assert.equal(states.at(-1),'live');assert.ok(stops>0&&clears>0);
assert.match(source,/if\(!snapshotReady\|\|!admin\(\)\|\|!form\.reportValidity\(\)\)return/);
assert.match(source,/function lock\(\)\{epoch\+\+;authEpoch\+\+;/);
assert.match(read('assets/js/project-recommendation-ui.js'),/observer\.observe\(detailRoot,\{childList:true\}\)/);
console.log('PASS: redirects, legacy links, server-confirmed CRM state, pending writes, permission failure, manual retry, stale callbacks, authorization and detail observer');
