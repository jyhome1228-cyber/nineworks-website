import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {buildPayload,validate,readPartner,filterPartners,safePortfolio,SERVICE,fields} from '../assets/js/partner-network-core.js';
const input={name:'Test',email:'example@example.invalid',workType:'프리랜서',experience:'3~5년',primary:'UX/UI·웹 디자인',skills:['웹·앱·시스템 개발','브랜딩'],mode:'원격 협업',availability:'협업 가능',introduction:'test\n활동 형태: 허위',consent:true,portfolio:'https://example.invalid/portfolio'};
test('existing inquiry schema and service preserved',()=>{
 const rules=readFileSync(new URL('../firebase/firestore.rules',import.meta.url),'utf8');
 const expected=[...rules.match(/match \/inquiries\/\{documentId\}[\s\S]*?hasOnly\(\[([\s\S]*?)\]\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]).sort();
 const stamp={sentinel:true},p=buildPayload(input,stamp);
 assert.deepEqual(Object.keys(p).sort(),expected);assert.equal(p.status,'new');assert.equal(p.createdAt,stamp);assert.equal(p.service,SERVICE);assert.equal(p.source,'/partner-network.html');
});
test('new application normalizes with all compound skill labels intact',()=>{
 const r=readPartner({id:'new',...buildPayload(input,new Date('2026-12-26'))});
 assert.equal(r.primary,input.primary);assert.deepEqual(r.skills,[input.primary,...input.skills]);assert.equal(r.workType,input.workType);assert.equal(r.review,'pending');assert.equal(r.isNew,true);assert.equal(r.introduction,input.introduction);
 assert.equal(filterPartners([r],{skill:'웹·앱·시스템 개발',search:'example'}).length,1);
});
test('legacy applications survive missing modern fields and approval remains explicit',()=>{
 const original={id:'old',status:'done',service:SERVICE,source:'/#freelancer-registration',contactName:'Legacy',projectType:'그래픽·편집 디자인',portfolioUrl:'https://example.invalid/old',region:'경기',availableFrom:'2026-11-15',meetingAvailable:true,details:'협업 분야: 그래픽·편집 디자인\n경력·협업 가능 업무: 기존 원문'};
 const copy=structuredClone(original),r=readPartner(original);
 assert.deepEqual(original,copy);assert.equal(r.review,'legacy');assert.equal(r.collaboration,'unknown');assert.equal(r.portfolio,original.portfolioUrl);assert.equal(r.region,'경기');assert.equal(r.skills[0],original.projectType);assert.equal(r.isNew,false);
 assert.equal(readPartner({...original,partnerReview:'approved'}).review,'approved');assert.equal(readPartner({...original,status:'open'}).review,'review');
 assert.equal(filterPartners([r],{source:'legacy'}).length,1);assert.equal(filterPartners([r],{review:'approved'}).length,0);
 const archived=readPartner({...original,trashedAt:1});assert.equal(filterPartners([archived],{}).length,0);assert.equal(filterPartners([archived],{source:'archived'}).length,1);
});
test('validation, untrusted links and all UI skill options',()=>{
 assert.equal(validate({...input,consent:false}).errors.length,1);assert.throws(()=>buildPayload({...input,portfolio:'javascript:alert(1)'},{}));assert.equal(safePortfolio('data:text/html,x'),'');assert.equal(safePortfolio('https://user:pass@example.invalid'),'');
 const html=readFileSync(new URL('../partner-network.html',import.meta.url),'utf8');
 for(const f of fields)assert.ok(html.includes('name="skills" value="'+f+'"'));
});
