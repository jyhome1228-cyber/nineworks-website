(() => {
'use strict';
const root=document.querySelector('[data-business-explorer]');
if(!root)return;
const tabs=Array.from(root.querySelectorAll('[role="tab"]'));
const panels=Array.from(root.querySelectorAll('[role="tabpanel"]'));
if(!tabs.length||tabs.length!==panels.length)return;
const lookup=new Map(panels.map(panel=>[panel.id,panel]));
if(!tabs.every(tab=>lookup.has(tab.getAttribute('aria-controls'))))return;
const hover=matchMedia('(hover: hover) and (pointer: fine)');
let active=-1;
function select(index,focus=false){
 if(index<0||index>=tabs.length)return;
 if(index!==active){
  tabs.forEach((tab,i)=>{
   const selected=i===index;
   tab.setAttribute('aria-selected',String(selected));
   tab.tabIndex=selected?0:-1;
   lookup.get(tab.getAttribute('aria-controls')).hidden=!selected;
  });
  active=index;
 }
 if(focus)tabs[index].focus();
}
tabs.forEach((tab,index)=>{
 tab.addEventListener('click',()=>select(index));
 tab.addEventListener('pointerenter',event=>{
  if(hover.matches&&event.pointerType!=='touch'&&!root.querySelector('[role="tab"]:focus-visible'))select(index);
 });
 tab.addEventListener('keydown',event=>{
  let next;
  switch(event.key){
   case 'ArrowDown':case 'ArrowRight':next=(index+1)%tabs.length;break;
   case 'ArrowUp':case 'ArrowLeft':next=(index+tabs.length-1)%tabs.length;break;
   case 'Home':next=0;break;
   case 'End':next=tabs.length-1;break;
   default:return;
  }
  event.preventDefault();select(next,true);
 });
});
select(0);
root.classList.add('is-enhanced');
})();