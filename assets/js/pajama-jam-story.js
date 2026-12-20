(()=>{
'use strict';
const shapes=[["path",{"class":"st2","d":"M158.82,207.13c-.23,8.29,7.77,14.17,5.41,18.97-.92,1.86-2.69,2.65-4.89,2.41-1.94-.21-3.25-1.66-4.04-3.72l-4.59-12.04c-2.18-5.73-2.4-11.79-1.39-18.09-3.15-9.09-2.98-18.58-.59-27.84.76-2.95,2.74-4.69,5.77-4.11,2.54.48,4.24,3.05,3.5,5.94s-2.03,5.45-1.58,8.77c8.29-8.69,21.86-8.61,29.26.76,6.37,8.06,6.1,20.03-1.43,27.18-6.87,6.52-17.21,6.62-25.44,1.78ZM171.79,201.24c3.08-.29,5.66-1.75,7.3-4.12,3.82-5.52,1.48-13.45-4.75-16.14-7.19-3.1-13.5,3.75-15.38,11.92,2.13,5.04,6.86,8.89,12.83,8.34Z"}],["path",{"class":"st2","d":"M516.22,206.5c-.01,2.75-2.36,4.26-4.45,4.4-2.38.16-5.11-1.26-5.13-4.02l-.17-19.67c-.03-3.96-3.78-7.06-7.3-6.91-3.99.17-7.18,3.29-7.19,7.37l-.04,19.05c0,2.44-2.46,4.03-4.45,4.19-2.3.18-5.14-1.3-5.13-4.02l.03-21.22c.01-6.54,5.27-12.05,10.46-14.01,7-2.64,13.23-.78,18.86,3.44,4.79-4.47,11.63-5.86,17.87-3.57,6.25,2.68,10.8,7.64,10.86,14.41l.19,19.43c.03,2.86-1.6,5.06-4.13,5.47s-5.53-1.08-5.56-3.96l-.24-20.11c-.05-3.87-3.92-6.59-7.25-6.52-3.7.08-7.1,2.96-7.12,6.92l-.1,19.32Z"}],["path",{"class":"st2","d":"M332.08,206.33c-.01,2.79-2.23,4.41-4.43,4.57-2.34.17-5.12-1.25-5.15-4.02l-.23-20.1c-.04-3.82-4-6.61-7.23-6.51-4.04.14-7.17,3.29-7.18,7.41l-.06,19.02c0,2.49-2.44,4.02-4.44,4.17-2.29.17-5.14-1.26-5.14-3.99l.03-21.21c0-6.54,5.32-12.07,10.48-14.01,7.01-2.64,13.42-.78,18.79,3.49,4.8-4.51,11.66-5.9,17.92-3.59,6.27,2.71,10.82,7.65,10.84,14.49l.08,20.55c0,2.53-2.41,4.17-4.42,4.31-2.36.17-5.13-1.29-5.16-4.02l-.15-19.68c-.03-3.8-3.53-6.79-6.84-6.92-3.91-.15-7.61,2.81-7.63,6.87l-.09,19.17Z"}],["path",{"class":"st2","d":"M400.41,207.41c0,2.3-2.61,3.33-3.97,3.45-2.12.19-4.09-.48-5.47-2.61-4.46,2.23-8.97,3.18-13.95,2.44-9.92-1.46-16.87-10.06-16.97-19.71s6.82-18.66,16.98-20.26c11.59-1.83,22.63,6.17,23.4,18.01l-.02,18.68ZM390.83,190.72c0-5.8-4.7-10.5-10.5-10.5s-10.5,4.7-10.5,10.5,4.7,10.5,10.5,10.5,10.5-4.7,10.5-10.5Z"}],["path",{"class":"st2","d":"M294.14,206.72c0,2.03-2.14,3.77-3.56,4.07-2.29.48-4.53-.25-5.93-2.77-11.24,6.48-25.4,1.79-29.74-10.22s2.98-25.14,15.89-27.11c11.95-1.82,22.74,6.66,23.31,18.78l.03,17.24ZM284.44,190.72c0-5.81-4.71-10.51-10.52-10.51s-10.52,4.71-10.52,10.51,4.71,10.51,10.52,10.51,10.52-4.71,10.52-10.51Z"}],["path",{"class":"st2","d":"M478.34,207.5c0,2.25-2.66,3.23-4,3.37-2.09.23-4.04-.54-5.47-2.69-11.32,6.29-25.32,1.46-29.63-10.51-4.26-11.83,2.96-24.94,15.7-26.94,11.63-1.83,22.62,6.16,23.43,18l-.03,18.77ZM468.78,190.72c0-5.8-4.7-10.5-10.51-10.5s-10.51,4.7-10.51,10.5,4.7,10.5,10.51,10.5,10.51-4.7,10.51-10.5Z"}],["path",{"class":"st2","d":"M234.44,206.9c0,2.43-2.38,3.78-3.88,3.96-2.47.3-4.14-.69-5.78-2.74-7.63,4.19-16.57,3.79-23.34-1.67-6.09-4.91-9.04-13.26-6.53-21.77,2.13-7.23,8.78-13.28,17.17-14.11,11.58-1.16,21.81,7.09,22.37,18.85v17.5ZM224.81,190.72c0-5.81-4.71-10.52-10.52-10.52s-10.52,4.71-10.52,10.52,4.71,10.52,10.52,10.52,10.52-4.71,10.52-10.52Z"}],["path",{"class":"st2","d":"M233.4,224.99c-3.43-.03-5.88-1.42-6.09-4.73-.19-3.04,2.15-5.52,5.52-5.2,2.17.21,3.81-.38,5.2-1.64,1.61-1.45,1.96-3.12,1.97-5.51l.16-33.72c.01-2.44,2.74-3.6,4.59-3.69s4.89,1.27,4.89,3.81l-.03,35.95c0,8.87-7.83,14.79-16.21,14.72Z"}],["path",{"class":"st2","d":"M417.33,224.99c-3.81.05-6.18-1.43-6.41-4.73-.21-3.03,2.19-5.54,5.52-5.19,4.13.42,7.24-2.53,7.25-6.63l.09-34.24c0-2.43,2.76-3.61,4.57-3.68,2.02-.08,4.9,1.18,4.9,3.81l-.04,35.93c0,8.62-7.52,14.62-15.89,14.73Z"}],["circle",{"class":"st2","cx":"244.83","cy":"162.04","r":"5.52"}],["circle",{"class":"st2","cx":"428.46","cy":"162.05","r":"5.52"}],["path",{"class":"st3","d":"M154.98,148.77c2.97-.95,5.82.64,6.56,3.07.87,2.84-.5,5.72-3.13,6.66s-5.39-.43-6.5-2.87c-1.19-2.62-.06-5.86,3.07-6.86Z"}],["path",{"class":"st1","d":"M171.79,201.24c-5.97.55-10.7-3.3-12.83-8.34,1.89-8.17,8.19-15.03,15.38-11.92,6.23,2.69,8.57,10.62,4.75,16.14-1.64,2.37-4.22,3.83-7.3,4.12Z"}],["circle",{"class":"st1","cx":"380.33","cy":"190.72","r":"10.5"}],["circle",{"class":"st1","cx":"273.92","cy":"190.72","r":"10.52"}],["circle",{"class":"st1","cx":"458.27","cy":"190.72","r":"10.51"}],["circle",{"class":"st1","cx":"214.29","cy":"190.72","r":"10.52"}]];
const order=[[0,12],[6,16],[7,9],[4,14],[2],[3,13],[8,10],[5,15],[1]];
const el=(tag,cls,txt)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(txt!=null)node.textContent=txt;return node};
const shape=(i)=>{const [tag,a]=shapes[i];return '<'+tag+' class="'+(a.class==='st1'?'pj-hole':a.class==='st3'?'pj-accent':'pj-ink')+'" '+Object.entries(a).filter(([k])=>k!=='class').map(([k,v])=>k+'="'+v+'"').join(' ')+'/>'};
const logo=(mode='')=>order.map((group,i)=>'<g class="'+mode+'" style="--i:'+i+'">'+group.map(shape).join('')+(i===0?'<g class="pj-dot">'+shape(11)+'</g>':'')+'</g>').join('');
const symbol=()=>'<g class="pj-symbol-body">'+shape(0)+shape(12)+'</g><g class="pj-dot">'+shape(11)+'</g>';
const svg=(box,body,label)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+box+'" role="img" aria-label="'+label+'">'+body+'</svg>';
function board(cls,markup,label){const n=el('div','pj-board pj-motion '+cls);n.innerHTML=markup;n.setAttribute('role','img');n.setAttribute('aria-label',label);return n;}
const mark=()=>svg('142 145 55 88',symbol(),'Pajama Jam 심볼');
const word=(m='')=>svg('140 141 410 95',logo(m),'Pajama Jam 워드마크');
const find=(article,label)=>Array.from(article.querySelectorAll(':scope > .bc-copy')).find(n=>n.querySelector('h2')?.textContent===label);
const galleryAfter=n=>n?.nextElementSibling?.matches('.bc-gallery')?n.nextElementSibling:n;
function naturalGalleries(article){
 for(const gallery of article.querySelectorAll(':scope > .bc-gallery')){
   const figures=[...gallery.children].filter(n=>n.matches('figure'));if(!figures.length)continue;gallery.classList.add('pj-natural-gallery');
   for(let i=0;i<figures.length;i+=2){
     const pair=figures.slice(i,i+2),row=el('div','pj-photo-row');row.append(...pair);gallery.append(row);
     if(pair.length===1){row.classList.add('pj-photo-full');continue;}
     const update=()=>{const imgs=pair.map(f=>f.querySelector('img'));if(imgs.some(im=>!im?.naturalWidth||!im?.naturalHeight))return;
       row.style.setProperty('--pj-a',imgs[0].naturalWidth/imgs[0].naturalHeight+'fr');row.style.setProperty('--pj-b',imgs[1].naturalWidth/imgs[1].naturalHeight+'fr');};
     pair.forEach(f=>f.querySelector('img')?.addEventListener('load',update,{once:true}));update();
   }
 }
}
window.nwPajamaCase=({article,hero,copy})=>{
 article.classList.add('bc-pajama');
 if(!document.querySelector('link[data-pj-font]')){
   const font=document.createElement('link');font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=Quicksand:wght@400..700&display=swap';font.dataset.pjFont='';document.head.append(font);
 }
 const overview=find(article,'Overview'),goal=find(article,'Brand Goal'),values=find(article,'Design Values'),concept=find(article,'Brand Concept'),visual=find(article,'Visual Identity'),color=find(article,'Color System'),apps=find(article,'Brand Applications'),experience=find(article,'Brand Experience');
 if(!overview||!goal||!values||!visual||!color)return;
 const addCopy=(anchor,label,title,body)=>{const n=copy(label,title,body).closest('.bc-copy');anchor.after(n);return n};
 const goalPhotos=galleryAfter(goal);
 if(goalPhotos?.matches('.bc-gallery')&&goalPhotos.firstElementChild){const full=el('div','bc-gallery pj-cover-photo');full.append(goalPhotos.firstElementChild);overview.after(full);if(!goalPhotos.children.length)goalPhotos.remove();}
 goal.after(board('pj-purple pj-symbol-pulse',mark(),'노란 포인트와 심볼의 반복 모션'));
 const visualGallery=galleryAfter(visual);
 const symbolStudy=board('pj-lavender pj-symbol-study','<div class="pj-study-grid"></div>'+mark()+'<span class="pj-study-label">Symbol study</span>','원본 심볼 조형 연구 모션');
 const assembly=board('pj-purple pj-assembly',word('pj-letter-appear'),'원본 글자들이 순서대로 완성되는 로고 모션');
 (concept||values).after(symbolStudy);visual.after(assembly);
 const motion=addCopy(assembly,'Motion Identity','소리의 시작과 협업의 리듬','하나의 작은 소리가 다른 소리와 만나 음악을 완성하는 흐름을 모션으로 해석했습니다. 워드마크의 글자들은 개별적으로 움직이다 다시 정렬되고, 옐로우 포인트는 가볍게 튀어 오르며 시각적 악센트를 만듭니다. 모든 움직임은 원본 조형을 유지하고 독립적인 루프로 반복되도록 구성했습니다. 과도한 효과 없이 편안함과 창작의 에너지를 함께 전달하는 것이 모션의 목적입니다.');
 const rhythmic=board('pj-deep pj-rhythm',word('pj-letter-rhythm'),'워드마크 리듬 모션');motion.after(rhythmic);
 const type=addCopy(rhythmic,'Typography','둥글고 경쾌한 영문 커뮤니케이션','영문 활용 서체로는 둥근 획과 기하학적 형태의 Quicksand를 제안합니다. 원본 워드마크의 부드러운 인상을 보완하며, Regular는 설명, Medium은 주요 정보, Bold는 제목과 강조 문구의 위계를 형성하도록 활용할 수 있습니다. 커스텀 로고의 원형을 변경하지 않고 디지털과 인쇄 커뮤니케이션에 적용하는 보조 서체로 구분했습니다. 실제 지정 서체가 아닌 활용 제안입니다.');
 const typeMotion=board('pj-lavender pj-type-motion','<div class="pj-type-inner"><span>Quicksand</span><strong class="pj-aa">Aa</strong><div class="pj-type-lines"><span>Make music together</span><span>abcdefghijklmnopqrstuvwxyz</span><span>0123456789</span></div></div>','Quicksand 타이포그래피 모션');
 const specimen=el('div','cf-type-specimen pj-specimen'),sample=el('div','cf-type-main'),weights=el('div','cf-type-weights');
 sample.innerHTML='<small>Quicksand · English type proposal</small><strong class="cf-type-aa">Aa</strong><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p><p>abcdefghijklmnopqrstuvwxyz</p><p>0123456789</p>';
 for(const [label,w] of [['Bold',700],['Medium',500],['Regular',400]]){const row=el('div','cf-type-weight'),example=el('span','','Make music together'),info=el('span','',label+' '+w);example.style.fontWeight=w;row.append(example,info);weights.append(row);}
 specimen.append(sample,weights);type.after(typeMotion,specimen);
 const palette=el('div','cf-color-tokens pj-palette');
 for(const [name,hex,rgb,fg,role] of [['Pajama Purple','#B063FF','176, 99, 255','#180147','Primary brand color · 메인 배경'],['Deep Purple','#180147','24, 1, 71','#E4CBFF','Logo & typography · 로고 및 텍스트'],['Light Lavender','#E4CBFF','228, 203, 255','#180147','Secondary color · 부드러운 보조 배경'],['Yellow Accent','#FDC808','253, 200, 8','#180147','Accent color · 로고 포인트']]){
   const chip=el('button','cf-color-token');chip.type='button';chip.style.background=hex;chip.style.color=fg;chip.setAttribute('aria-label',hex+' 색상 코드 복사');
   chip.innerHTML='<div class="cf-color-token-top"><span>'+name+'</span><span class="cf-copy-label">Copy HEX</span></div><div class="cf-color-token-detail"><strong>'+hex+'</strong><span>RGB '+rgb+'</span><span class="pj-color-role">'+role+'</span></div>';
   chip.addEventListener('click',async()=>{const label=chip.querySelector('.cf-copy-label');try{await navigator.clipboard.writeText(hex);label.textContent='Copied';setTimeout(()=>label.textContent='Copy HEX',1500)}catch(_){label.textContent=hex}});palette.append(chip);
 }
 const colorMotion=board('pj-color-motion','<div class="pj-color-layer pj-purple">'+word()+'</div><div class="pj-color-layer pj-deep pj-color-reverse">'+word()+'</div>','보라색과 딥 퍼플 로고 반전 모션');color.after(colorMotion,palette);
 const guide=el('div','pj-color-guide');
 guide.innerHTML='<div class="pj-guide-copy"><h3>Color contrast</h3><p>딥 퍼플을 중심으로 명확한 대비를 유지합니다. 옐로우는 넓은 배경보다 작은 포인트에 우선 활용하는 제안입니다.</p></div><div class="pj-contrast-list"><div><span class="pj-contrast-bar pj-purple">Aa</span><span>Purple / Deep Purple</span><strong>5.36:1</strong></div><div><span class="pj-contrast-bar pj-lavender">Aa</span><span>Lavender / Deep Purple</span><strong>12.60:1</strong></div><div><span class="pj-contrast-bar pj-yellow">Aa</span><span>Yellow / Deep Purple</span><strong>11.85:1</strong></div></div>';
 palette.after(guide);
 const appGallery=galleryAfter(apps);
 const motif=addCopy(guide,'Graphic Motif','작은 포인트에서 시작되는 연결','로고 첫 글자의 옐로우 포인트와 둥근 형태를 각각 독립적인 시각 요소로 해석했습니다. 점의 짧은 움직임을 통해 음악의 시작과 참여를 표현하며, 원본 심볼로 다시 연결되는 구성을 제안했습니다. 그래픽은 서비스의 복잡한 정보를 장식하기보다 브랜드가 가진 편안한 리듬을 전달하는 보조 요소로 활용할 수 있습니다.');
 const beat=board('pj-purple pj-beat',svg('142 145 55 88',symbol(),'Pajama Jam 심볼'),'옐로우 포인트의 리듬 모션');motif.after(beat);
 // Divide the final image-heavy chapter into editorial groups around its existing content.
 const finalGallery=galleryAfter(experience);
 if(finalGallery?.matches('.bc-gallery')&&finalGallery.children.length>6){
   const rest=el('div','bc-gallery');while(finalGallery.children.length>6)rest.append(finalGallery.children[6]);finalGallery.after(rest);
 }
 naturalGalleries(article);
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('pj-playing',e.isIntersecting)),{threshold:.08});article.querySelectorAll('.pj-motion').forEach(n=>io.observe(n));}
 else article.querySelectorAll('.pj-motion').forEach(n=>n.classList.add('pj-playing'));
};
})();