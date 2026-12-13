(() => {
'use strict';
const header=document.querySelector('.nw-header[data-nw-shell]');
if(!header)return;
const toggle=header.querySelector('.nw-menu'),nav=header.querySelector('.nw-nav');
if(!toggle||!nav)return;
const groups=Array.from(nav.querySelectorAll('details.nw-nav-group'));
const desktop=matchMedia('(min-width: 761px)');
const hover=matchMedia('(hover: hover) and (pointer: fine)');
function closeGroups(except=null){groups.forEach(g=>{if(g!==except)g.open=false})}
function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','메뉴 열기');closeGroups()}
toggle.addEventListener('click',()=>{if(nav.classList.contains('open')){closeNav();return}nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','메뉴 닫기')});
groups.forEach(g=>{
 const summary=g.querySelector('summary');
 summary.addEventListener('click',()=>{if(!g.open)closeGroups(g)});
 g.addEventListener('pointerenter',e=>{if(desktop.matches&&hover.matches&&e.pointerType!=='touch'&&!nav.querySelector('details[open] :focus-visible')){closeGroups(g);g.open=true}});
 g.addEventListener('pointerleave',e=>{if(desktop.matches&&hover.matches&&e.pointerType!=='touch'&&!g.contains(document.activeElement))g.open=false});
 g.addEventListener('focusout',e=>{if(desktop.matches&&!g.contains(e.relatedTarget)&&!g.matches(':hover'))g.open=false});
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(!desktop.matches)closeNav();else closeGroups()}));
document.addEventListener('pointerdown',e=>{if(!header.contains(e.target))closeNav()});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const opened=groups.find(g=>g.open);
 if(opened){opened.open=false;opened.querySelector('summary').focus();e.preventDefault();return}
 if(nav.classList.contains('open')){closeNav();toggle.focus();e.preventDefault()}
});
desktop.addEventListener?.('change',closeNav);
header.classList.add('is-ready');
})();