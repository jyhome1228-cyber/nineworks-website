import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync,readdirSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('assets/css/site-shell.css'),js=read('assets/js/site-shell.js');
const pages=readdirSync(new URL('../',import.meta.url)).filter(f=>f.endsWith('.html')).map(f=>[f,read(f)]).filter(([,html])=>/<header\b[^>]*data-nw-shell/.test(html)&&html.includes('site-shell.css')&&html.includes('site-shell.js'));
test('public templates reference one matching current shell and preserve footer',()=>{
 assert.ok(pages.length>=60);
 for(const [file,html] of pages){
  assert.equal((html.match(/<header\b[^>]*data-nw-shell/g)||[]).length,1,file);
  assert.equal((html.match(/<footer\b[^>]*data-nw-shell/g)||[]).length,1,file);
  assert.equal((html.match(/site-shell\.css\?v=20261226\.system1/g)||[]).length,1,file);
  assert.equal((html.match(/site-shell\.js\?v=20261226\.system1/g)||[]).length,1,file);
  assert.ok(html.indexOf('site-shell.css?v=20261226.system1')>html.lastIndexOf('rel="stylesheet" href=',html.indexOf('site-shell.css?v=20261226.system1')-1),file);
 }
});
test('layout and JavaScript switch at identical responsive threshold',()=>{
 assert.ok(css.includes('max-width:1024px'));assert.ok(css.includes('min-width:1025px'));
 assert.ok(js.includes("matchMedia('(min-width:1025px)')"));
 assert.ok(css.includes('--nw-page-gutter:16px'));assert.ok(css.includes('--nw-page-width:calc(100% - var(--nw-page-gutter) - var(--nw-page-gutter))'));
 assert.ok(css.includes('--nw-header-height:60px'));
});
test('About disclosure, keyboard, touch and account destinations remain connected',()=>{
 for(const s of ['aria-controls="nw-about-submenu"','aria-expanded="false"','setSubmenu(false, true)','pointerenter','pointerleave','lockMenuScroll','visualViewport','/partner-network.html','/my.html','/join.html','/register.html','/designer.html','/designer-consulting.html','/contact.html'])assert.ok(js.includes(s),s);
 assert.ok(css.includes('.nw-nav-group.is-submenu-open>.nw-nav-submenu'));
 assert.ok(css.includes('body:has(.nw-header.has-open-menu)'));
});
test('brand-specific design exception and existing assistant remain scoped',()=>{
 assert.ok(css.includes('body.nw-about-film-page :is(.nw-header[data-nw-shell],.nw-footer[data-nw-shell])'));
 assert.ok(css.includes('--nw-paper:#080808'));assert.ok(css.includes('prefers-reduced-motion'));
 assert.ok(js.includes('nw-chatbot.js?v=20261226.partner1'));
 assert.ok(read('assets/css/magazine-detail.css').includes('var(--nw-header-height,72px)'));
 assert.ok(!read('assets/css/magazine-detail.css').includes('.nw-nav-submenu'));
});
