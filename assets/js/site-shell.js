(() => {
'use strict';
const header=document.querySelector('.nw-header[data-nw-shell]');
if(!header)return;
const toggle=header.querySelector('.nw-menu'),nav=header.querySelector('.nw-nav');
if(!toggle||!nav)return;
const groups=Array.from(nav.querySelectorAll('details.nw-nav-group'));
const hoverOpenedGroups=new WeakSet();
const desktop=matchMedia('(min-width: 901px)');
const hover=matchMedia('(hover: hover) and (pointer: fine)');
function closeGroup(g){g.open=false;hoverOpenedGroups.delete(g)}
function closeGroups(except=null){groups.forEach(g=>{if(g!==except)closeGroup(g)})}
function closeNav(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','메뉴 열기');closeGroups()}
toggle.addEventListener('click',()=>{if(nav.classList.contains('open')){closeNav();return}nav.classList.add('open');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','메뉴 닫기')});
groups.forEach(g=>{
 const summary=g.querySelector('summary');
 let lastPointerType='';
 summary.addEventListener('pointerdown',e=>{lastPointerType=e.pointerType||''});
 summary.addEventListener('click',e=>{
  const pointerClick=e.detail>0&&(e.pointerType||lastPointerType)!=='touch';
  lastPointerType='';
  // Hover already opened the menu before a pointer click reached the summary.
  // Consume that first click instead of letting native <details> close it again.
  if(desktop.matches&&hover.matches&&pointerClick&&g.open&&hoverOpenedGroups.has(g)){e.preventDefault();hoverOpenedGroups.delete(g);closeGroups(g);return}
  hoverOpenedGroups.delete(g);
  if(!g.open)closeGroups(g);
 });
 g.addEventListener('pointerenter',e=>{if(desktop.matches&&hover.matches&&e.pointerType!=='touch'&&!nav.querySelector('details[open] :focus-visible')){closeGroups(g);if(!g.open){hoverOpenedGroups.add(g);g.open=true}}});
 g.addEventListener('pointerleave',e=>{if(desktop.matches&&hover.matches&&e.pointerType!=='touch'&&!g.contains(document.activeElement))closeGroup(g)});
 g.addEventListener('focusout',e=>{if(desktop.matches&&!g.contains(e.relatedTarget)&&!g.matches(':hover'))closeGroup(g)});
 g.addEventListener('toggle',()=>{if(!g.open)hoverOpenedGroups.delete(g)});
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(!desktop.matches)closeNav();else closeGroups()}));
document.addEventListener('pointerdown',e=>{if(!header.contains(e.target))closeNav()});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const opened=groups.find(g=>g.open);
 if(opened){closeGroup(opened);opened.querySelector('summary').focus();e.preventDefault();return}
 if(nav.classList.contains('open')){closeNav();toggle.focus();e.preventDefault()}
});
desktop.addEventListener?.('change',closeNav);
header.classList.add('is-ready');
})();
