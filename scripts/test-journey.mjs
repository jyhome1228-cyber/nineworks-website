import assert from 'node:assert/strict';
import {eventShape,eventId,serviceCode,sessionFor,sessionMs,dayForTime} from '../assets/js/journey-core.js';
import {aggregateJourney} from '../assets/js/admin-journey-core.js';
import {relatedRank,tasteRank} from '../assets/js/portfolio-discovery.js';
const a='a'.repeat(32),b='b'.repeat(32),c='c'.repeat(32),d='d'.repeat(32);
const now=new Date('2026-12-26T13:30:00Z'),time=delta=>new Date(+now-delta);
const valid=eventShape('portfolio_view',a,'cfinder','');
assert.equal(eventId(valid),a+'_portfolio_view_cfinder_');
assert.equal(eventShape('portfolio_view',a,'x@example.com',''),null);
assert.equal(eventShape('visit',a,'cfinder',''),null);
assert.equal(eventShape('chat_service',a,'','web').service,'web');
assert.equal(eventShape('service_success',a,'','free-text'),null);
assert.equal(serviceCode('브랜딩'),'branding'); assert.equal(serviceCode('coffee'),'consulting');assert.equal(serviceCode('email@example.com'),'');
const old=sessionFor(null,+now,()=>a);
assert.equal(sessionFor(old,+now+1000,()=>b).id,a);
assert.equal(sessionFor(old,+now+sessionMs,()=>b).id,b);
assert.equal(dayForTime(Date.parse('2026-12-26T15:01:00Z')),'2026-12-27');
const row=(id,kind,work='',service='',delta=3600000)=>({...eventShape(kind,id,work,service),createdAt:time(delta)});
const events=[
 row(a,'visit'),row(a,'portfolio_view','cfinder'),row(a,'like_add','cfinder'),row(a,'recommend_click','chapter'),
 row(a,'contact_form'),row(a,'contact_started'),row(a,'service_interest','','branding'),row(a,'contact_success'),row(a,'service_success','','branding'),
 row(b,'visit'),row(b,'chat_open'),row(b,'chat_service','','package'),row(b,'chat_form'),row(b,'chat_success'),row(b,'service_success','','package'),
 row(c,'visit'),row(c,'chat_open'),row(c,'chat_service','','package'),
 row(d,'visit'),row(d,'chat_open','','',1000),row(d,'chat_form','','',1000),
 row(a,'portfolio_view','cfinder'), // duplicate event
 row('e'.repeat(32),'visit','','',9*86400000),
];
let r=aggregateJourney(events,'week',now);
assert.equal(r.n,4);assert.equal(r.detail,1);assert.equal(r.liked,1);assert.equal(r.reco,1);assert.equal(r.completed,2);assert.equal(r.conversion,50);assert.equal(r.chat,3);assert.equal(r.chatForm,2);assert.equal(r.chatDone,1);assert.equal(r.noForm,1);assert.equal(r.noSuccess,0);assert.equal(r.view[0][1],1);assert.equal(r.fields.find(x=>x.key==='package').ratio,50);
assert.equal(aggregateJourney([],'week',now).conversion,null);
const items=[{id:'chapter',client:'CHAPTER',primaryCategory:'branding',kind:'project'},{id:'cfinder',client:'C-Finder',primaryCategory:'branding',kind:'project'},{id:'geongangmi',client:'GEONGANGMI',primaryCategory:'branding',kind:'project'},{id:'privion',client:'PRIVION',primaryCategory:'branding',kind:'project'}];
const rec=relatedRank(items[0],items,3,[{id:'cfinder',active:true}]);
assert(rec.every(x=>x.item.id!=='chapter'&&items.some(p=>p.id===x.item.id)));assert.equal(rec.length,3);
const taste=tasteRank(items,[{id:'cfinder',active:true}]);assert.equal(taste.items.length,items.length);
console.log('PASS phase7: session expiration + field allowlist + dedupe + funnel + period filters + recommendation visibility');
