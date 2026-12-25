import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read = p => readFile(new URL('../'+p,import.meta.url),'utf8');
const engine = await read('assets/js/nw-chatbot-engine.js');
const {route,detectServices,brief,payload,choices,services,contactTypes,portfolioLinks,budgetOptions}=await import('data:text/javascript;base64,'+Buffer.from(engine).toString('base64'));

test('project routing: multi-service estimate and current service menu',()=>{
 assert.equal(route('홈페이지와 패키지 제작 비용이 궁금합니다'),'estimate');
 assert.deepEqual(new Set(detectServices('홈페이지와 패키지 제작 비용이 궁금합니다')),new Set(['web','package']));
 for(const [q,expected] of [['새 브랜드를 만들고 싶어요','branding'],['AI 검색 최적화','sv'],['관리자 시스템 개발','system'],['IR 소개서 제작','editorial'],['전시 부스','exhibition'],['상세페이지 디자인','detail'],['커피챗','coffee'],['포트폴리오 피드백','feedback']]) assert.equal(route(q),expected,q);
 for(const key of choices('business')) {assert.ok(services[key]);assert.ok(contactTypes[key]);}
 assert.match(portfolioLinks.package,/filter=package/);assert.equal(route('패키지 포트폴리오 보여줘'),'portfolio');
 assert.equal(route('관심 없는 일반 텍스트'),'unknown');
});

test('assistant payload matches the public Firestore create schema without extra fields',async()=>{
 const rules=await read('firebase/firestore.rules');
 const rule=rules.split('match /inquiries/{documentId}')[1].split('match /partners')[0];
 const required=[...rule.match(/hasAll\(\[([\s\S]*?)\]\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]).sort();
 const data=payload({name:'QA',email:'qa@example.test',company:'Test',message:'요청 내용',audience:'business',service:'web',selected:['web','package'],source:'/contact.html',stamp:'serverTimestamp',budget:budgetOptions[1],deadline:'2027-03-01'});
 assert.deepEqual(Object.keys(data).sort(),required);assert.equal(data.service,'CHATBOT');assert.equal(data.status,'new');assert.equal(data.createdAt,'serverTimestamp');
 assert.match(data.projectType,/웹사이트/);assert.match(data.projectType,/패키지/);assert.match(data.details,/500만원 이하/);assert.match(data.details,/2027-03-01/);assert.doesNotMatch(data.details,/공유 동의한 브랜드 취향/);
 assert.match(payload({taste:'명시 동의'}).details,/명시 동의/);
 assert.equal(payload({message:'a'.repeat(4000)}).message.length,3000);
 assert.match(rule,/allow read, update, delete: if isAdmin\(\)/);
});

test('contact form handoff only carries the editable brief and allowlisted service labels',async()=>{
 const data=brief({services:['web','package','web','unknown'],notes:['신규 제품 출시'],budget:'500만원 이하',deadline:'2027-01-01'});
 assert.deepEqual(data.types,['웹사이트 구축','패키지 디자인']);assert.equal(data.message,'신규 제품 출시');
 assert.deepEqual(Object.keys(data).sort(),['budget','createdAt','deadline','message','types']);
 const contactPage=await read('contact.html');
 for(const name of data.types)assert.ok(contactPage.includes('value="'+name+'"'));
 const form=await read('assets/js/contact-form.js');
 assert.match(form,/sessionStorage\.removeItem\('nw-assistant-brief-v1'\)/);
 assert.match(form,/service: assistantSource \? 'CHATBOT' : 'CONTACT'/);
 assert.match(form,/await addDoc\(collection\(db, 'inquiries'\), makePayload/);
 const bot=await read('assets/js/nw-chatbot.js');
 assert.match(bot,/fs\.addDoc\(fs\.collection\(client\.db,'inquiries'\),data\)/);
 assert.match(bot,/name="privacy" required/);
});

test('shared shell, admin filter and existing backend remain integrated',async()=>{
 const shell=await read('assets/js/site-shell.js');assert.match(shell,/nw-chatbot\.js\?v=20261225\.assistant2/);
 const crm=await read('assets/js/admin-inquiry-crm-20260825.js');
 assert.match(crm,/\['CHATBOT','챗봇 상담'\]/);assert.match(crm,/serviceCounts\.get\('CHATBOT'\)/);assert.match(crm,/collection\(db,'inquiries'\)/);
 assert.match(await read('admin.html'),/data-dashboard-service="CHATBOT"/);
 assert.match(await read('functions/index.js'),/document: 'inquiries\/\{inquiryId\}'/);
});
