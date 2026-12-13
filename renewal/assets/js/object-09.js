(() => {
'use strict';
const stage=document.querySelector('[data-object-stage]');
const canvas=stage?.querySelector('canvas');
const control=stage?.querySelector('[data-object-control]');
if(!canvas||!control)return;
const ctx=canvas.getContext('2d');
if(!ctx)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,visible=true,frame=0,elapsed=1.8,last=0,lastDraw=0,w=0,h=0;
const TAU=Math.PI*2;
const v=(x,y,z)=>({x,y,z});
const sub=(a,b)=>v(a.x-b.x,a.y-b.y,a.z-b.z);
const cross=(a,b)=>v(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);
const norm=a=>{const l=Math.hypot(a.x,a.y,a.z)||1;return v(a.x/l,a.y/l,a.z/l)};
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z;
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=x=>x*x*(3-2*x);
function rotate(p,x,y,z){
 const a=v(p.x,p.y*Math.cos(x)-p.z*Math.sin(x),p.y*Math.sin(x)+p.z*Math.cos(x));
 const b=v(a.x*Math.cos(y)+a.z*Math.sin(y),a.y,-a.x*Math.sin(y)+a.z*Math.cos(y));
 return v(b.x*Math.cos(z)-b.y*Math.sin(z),b.x*Math.sin(z)+b.y*Math.cos(z),b.z);
}
function measure(){
 const rect=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.65);
 w=rect.width;h=rect.height;if(!w||!h)return;
 canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
}
function draw(t){
 if(!w||!h)return;
 ctx.clearRect(0,0,w,h);
 const compact=!!document.querySelector('.nw-header[data-nw-shell]')&&w<=720;
 const scale=compact?Math.min(w*.28,h*.36):Math.min(w*.235,h*.31),cy=h*.49,cx=w*.5;
 const phase=(t%12)/12;
 const pulse=smooth(Math.pow(Math.sin(Math.PI*phase),2));
 const separation=.035+.26*pulse;
 const spin=t*.18;
 const rotX=.64+.2*Math.sin(t*.33),rotY=.42*Math.sin(spin),rotZ=spin*.64-.18;
 const shadow=ctx.createRadialGradient(cx,h*.79,0,cx,h*.79,scale*1.8);
 shadow.addColorStop(0,'rgba(40,40,38,.17)');shadow.addColorStop(.48,'rgba(50,50,48,.07)');shadow.addColorStop(1,'rgba(60,60,58,0)');
 ctx.save();ctx.translate(cx,h*.79);ctx.scale(1,.16);ctx.translate(-cx,-h*.79);ctx.fillStyle=shadow;ctx.fillRect(cx-scale*2,h*.79-scale*2,scale*4,scale*4);ctx.restore();
 const faces=[],steps=22,sides=16,eye=4.8;
 const project=p=>{const k=eye/(eye-p.z);return {x:cx+p.x*scale*k,y:cy-p.y*scale*k}};
 const light=norm(v(-.55,.85,1)),rim=norm(v(.8,.25,.7));
 for(let i=0;i<9;i++){
   const mid=i*TAU/9+Math.PI/2,half=TAU/18-.033,grid=[];
   for(let a=0;a<=steps;a++){
     const u=a/steps,theta=mid+mix(-half,half,u);
     const taper=.12+.88*Math.pow(Math.sin(Math.PI*u),.34);
     const rad=1+separation+.065*Math.sin(theta*3+t*.4);
     const z=.23*Math.sin(theta*3+phase*TAU);
     const twist=theta*1.5+Math.sin(u*Math.PI)*.8;
     const row=[];
     for(let b=0;b<=sides;b++){
       const phi=b/sides*TAU;
       const radial=(Math.cos(phi)*.23*Math.cos(twist)-Math.sin(phi)*.125*Math.sin(twist))*taper;
       const depth=(Math.cos(phi)*.23*Math.sin(twist)+Math.sin(phi)*.125*Math.cos(twist))*taper;
       row.push(rotate(v((rad+radial)*Math.cos(theta),(rad+radial)*Math.sin(theta),z+depth),rotX,rotY,rotZ));
     }
     grid.push(row);
   }
   for(let a=0;a<steps;a++)for(let b=0;b<sides;b++){
     const p=[grid[a][b],grid[a+1][b],grid[a+1][b+1],grid[a][b+1]];
     let n=norm(cross(sub(p[1],p[0]),sub(p[3],p[0])));
     if(n.z<0)n=v(-n.x,-n.y,-n.z);
     const depth=p.reduce((s,q)=>s+q.z,0)/4;
     const diffuse=Math.max(0,dot(n,light)),spec=Math.pow(Math.max(0,dot(n,rim)),14);
     const reflection=.5+.5*Math.cos(12*n.y+2.8*n.x+1.2*n.z);
     const tone=Math.max(22,Math.min(255,45+diffuse*103+reflection*78+spec*80));
     faces.push({p:p.map(project),depth,tone});
   }
 }
 faces.sort((a,b)=>a.depth-b.depth);
 for(const f of faces){
   const c=Math.round(f.tone);
   ctx.fillStyle='rgb('+c+','+c+','+Math.min(255,c+2)+')';
   ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.65;
   ctx.beginPath();ctx.moveTo(f.p[0].x,f.p[0].y);
   for(let i=1;i<f.p.length;i++)ctx.lineTo(f.p[i].x,f.p[i].y);
   ctx.closePath();ctx.fill();ctx.stroke();
 }
}
function tick(now){
 frame=0;if(paused||!visible||document.hidden)return;
 if(!last)last=now;
 elapsed+=Math.min((now-last)/1000,.07);last=now;
 if(now-lastDraw>31){draw(elapsed);lastDraw=now}
 frame=requestAnimationFrame(tick);
}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0}
function start(){if(!frame&&!paused&&visible&&!document.hidden){last=0;frame=requestAnimationFrame(tick)}}
function updateControl(){control.textContent=paused?'모션 재생':'모션 정지';control.setAttribute('aria-label',paused?'조형물 모션 재생':'조형물 모션 정지')}
function refresh(){measure();draw(elapsed)}
refresh();stage.classList.add('has-motion');control.hidden=false;updateControl();
control.addEventListener('click',()=>{paused=!paused;updateControl();paused?stop():start()});
if(typeof ResizeObserver!=='undefined')new ResizeObserver(refresh).observe(stage);else addEventListener('resize',refresh);
if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;visible?start():stop()},{threshold:.05}).observe(stage);
document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
reduced.addEventListener?.('change',event=>{paused=event.matches;updateControl();paused?stop():start()});
start();
})();
