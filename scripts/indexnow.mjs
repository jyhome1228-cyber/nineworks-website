import fs from 'node:fs';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
const origin='https://9works.kr/', key='8529d3a3bd0385ed7d8fc20e5aa54a94';
const bootstrap=["","branding-projects.html","company-build-projects.html","service-creation-projects.html","package-projects.html","website-projects.html","system-projects.html","editorial-projects.html","content-projects.html","exhibition-projects.html","projects.html","portfolio.html","selected-works.html","ability.html","development-projects.html","magazine.html","design-agency-en.html"].map(p=>origin+p);
const sitemapFiles=['sitemap.xml','sitemap-services.xml'];
const locs=s=>[...s.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].replaceAll('&amp;','&'));
const byFile=Object.fromEntries(sitemapFiles.map(p=>[p,locs(fs.readFileSync(p,'utf8'))]));
const listed=[...new Set(Object.values(byFile).flat())];
for(const [p,u] of Object.entries(byFile)){assert.equal(new Set(u).size,u.length,p);assert.ok(u.every(x=>new URL(x).origin===new URL(origin).origin),p);}
assert.equal(fs.readFileSync(key+'.txt','utf8').trim(),key);
const pathFor=u=>{const p=new URL(u).pathname.slice(1);return p.endsWith('/')||!p?p+'index.html':p;};
const canonical=h=>h.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i)?.[1];
const eligible=listed.filter(u=>{const x=new URL(u);if(x.search||x.hash)return false;const p=pathFor(u);if(!fs.existsSync(p))return false;const h=fs.readFileSync(p,'utf8');return canonical(h)===u&&!/<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(h);});
const diff=()=>{const b=process.env.BEFORE_SHA||'';if(!/^[0-9a-f]{40}$/.test(b)||/^0+$/.test(b))return [];return execFileSync('git',['diff','--name-only',b,'HEAD'],{encoding:'utf8'}).trim().split('\n').filter(Boolean);};
const changed=diff();
const init=process.env.INDEXNOW_MODE==='bootstrap'||changed.includes('scripts/indexnow.mjs')||changed.includes('.github/workflows/indexnow.yml');
const selected=init?bootstrap:eligible.filter(u=>changed.includes(pathFor(u)));
const urls=[...new Set(selected)].filter(u=>eligible.includes(u));
for(const u of urls){const h=fs.readFileSync(pathFor(u),'utf8');for(const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);}
console.log('Sitemap: '+listed.length+' unique URLs; '+eligible.length+' static canonical/indexable URLs; '+urls.length+' changed or bootstrap targets. Query-driven portfolio URLs omitted pending canonical verification.');
if(process.argv.includes('--test'))process.exit(0);
if(!urls.length){console.log('No eligible changed page; no IndexNow request sent.');process.exit(0);}
const req=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(20000),redirect:'error',cache:'no-store'});assert.equal(r.status,200,u);return r.text();};
const faqPaths=bootstrap.filter(u=>u.endsWith('-projects.html')&&u!==origin+'development-projects.html');
async function ready(){
assert.equal((await req(origin+key+'.txt')).trim(),key,'public key');
for(const p of sitemapFiles)assert.deepEqual(locs(await req(origin+p)).sort(),[...byFile[p]].sort(),p);
const robots=await req(origin+'robots.txt');for(const p of sitemapFiles)assert.ok(robots.includes('Sitemap: '+origin+p));
assert.ok((await req(origin+'llms.txt')).includes('NINEWORKS'));
for(const u of [...new Set([...urls,...faqPaths])]){if(!eligible.includes(u))continue;const local=fs.readFileSync(pathFor(u),'utf8'),html=await req(u);assert.equal(canonical(html),u,u);assert.equal(html.match(/<title>([\s\S]*?)<\/title>/)?.[1],local.match(/<title>([\s\S]*?)<\/title>/)?.[1],u+' title');const faq=local.match(/<script type="application\/ld\+json">(\{"@context":"https:\/\/schema.org","@type":"FAQPage"[\s\S]*?)<\/script>/)?.[1];if(faq){assert.ok(html.includes(faq),u+' FAQ');assert.ok(html.includes('id="project-faq-title"'),u+' visible FAQ');}const cases=local.match(/<section\b[^>]*aria-labelledby="(?:project-case-title|cases-title)"[^>]*>[\s\S]*?<\/section>/)?.[0];if(cases){assert.ok(html.includes(cases),u+' portfolio case markup');}}
console.log('Verified production key, both sitemaps, robots, llms, selected canonical pages and current FAQ markup.');
}
for(let i=1;;i++){try{await ready();break;}catch(e){if(i===12)throw e;console.log('Waiting for production deployment '+i+'/12: '+e.message);await new Promise(r=>setTimeout(r,30000));}}
const r=await fetch('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:'9works.kr',key,keyLocation:origin+key+'.txt',urlList:urls}),signal:AbortSignal.timeout(30000)});
console.log('IndexNow HTTP '+r.status+' for '+urls.length+' changed public URLs');
if(![200,202].includes(r.status))console.error((await r.text()).replaceAll(key,'[key]').slice(0,1000));
assert.ok([200,202].includes(r.status));
