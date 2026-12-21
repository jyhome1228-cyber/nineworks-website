window.nwMayerContent=(article,copy)=>{
const mark='<svg viewBox="1539 -3810 269 93" fill="currentColor" aria-hidden="true"><path d="M1554.4-3809.72l21.03,46.22,2.37,5.31,1.96-5.06,20.83-46.48h14.23v74.23h-14.75v-48.39l.31-11.81-24.19,54.11h-5.57l-25.64-53.96.31,9.9v50.14h-5.57v-74.23h14.69Z"/><path d="M1669.18-3750.34v14.86h-4.39l-6.91-10.47c-2.79,3.71-5.84,6.6-9.16,8.64-3.32,2.05-7.09,3.07-11.32,3.07-1.89,0-3.68-.28-5.36-.85-1.69-.57-3.16-1.38-4.44-2.45-1.27-1.07-2.28-2.37-3.02-3.92-.74-1.55-1.11-3.3-1.11-5.26,0-2.96.68-5.55,2.04-7.79,1.36-2.24,3.37-4.15,6.04-5.75,2.67-1.6,5.97-2.91,9.9-3.92,3.94-1.01,8.49-1.78,13.64-2.3v-3.61c0-1.89-.15-3.68-.44-5.36-.29-1.68-.82-3.16-1.57-4.44-.76-1.27-1.76-2.29-3.02-3.04-1.26-.76-2.85-1.14-4.77-1.14-1.58,0-3.16.17-4.75.52-1.58.34-3.12.79-4.62,1.34-1.5.55-2.91,1.18-4.23,1.88-1.32.71-2.54,1.44-3.64,2.19l-1.75-4.08c1.44-.93,2.99-1.8,4.64-2.6,1.65-.81,3.39-1.51,5.21-2.11,1.82-.6,3.74-1.08,5.75-1.44,2.01-.36,4.07-.54,6.16-.54,3.85,0,7.11.46,9.78,1.39,2.67.93,4.83,2.26,6.5,4,1.67,1.74,2.88,3.85,3.64,6.35.76,2.49,1.13,5.31,1.13,8.43l.05,18.42ZM1644.06-3741.58c1.13,0,2.22-.15,3.25-.46,1.03-.31,2-.72,2.91-1.24.91-.52,1.77-1.1,2.58-1.75.81-.65,1.57-1.34,2.3-2.06v-15.63c-2.92.31-5.55.83-7.89,1.55-2.34.72-4.32,1.64-5.96,2.76-1.63,1.12-2.88,2.43-3.74,3.95-.86,1.51-1.29,3.22-1.29,5.11,0,2.27.7,4.14,2.11,5.6,1.41,1.46,3.32,2.19,5.73,2.19Z"/><path d="M1712.8-3787.74c0,3.13-.3,6.38-.9,9.75-.6,3.37-1.54,6.78-2.81,10.24-1.27,3.46-2.9,6.9-4.88,10.32-1.98,3.42-4.36,6.75-7.14,9.98l-9.29-40.29h-14.6l13.05,52.26.52,1.91c-1.34,1.68-2.94,3.29-4.8,4.82-1.86,1.53-3.82,2.96-5.88,4.28-2.06,1.32-4.16,2.54-6.29,3.64-1.9.98-3.72,1.82-5.45,2.53h11.95c1.34-1.07,2.65-2.18,3.93-3.35,2.06-1.89,4.13-3.97,6.22-6.24,2.08-2.27,4.34-4.8,6.78-7.58,3.06-3.2,6.09-6.84,9.1-10.91,3.01-4.07,5.73-8.38,8.18-12.92,2.44-4.54,4.45-9.22,6.04-14.06,1.58-4.83,2.48-9.59,2.68-14.26l-6.4-.1Z"/><path d="M1764.58-3777.27c0,3.03-.88,5.69-2.63,8-1.75,2.3-4.14,4.27-7.17,5.91-3.03,1.63-6.58,2.92-10.65,3.87-4.08.95-8.42,1.59-13.03,1.93-.03.45-.06.88-.08,1.29-.02.41-.03.81-.03,1.19,0,2.1.17,4.13.52,6.09.34,1.96.91,3.7,1.7,5.21.79,1.51,1.84,2.72,3.15,3.61,1.31.89,2.92,1.34,4.85,1.34,1.44,0,2.82-.21,4.13-.62,1.31-.41,2.54-.97,3.69-1.68,1.15-.7,2.26-1.53,3.33-2.48,1.07-.95,2.08-1.97,3.04-3.07l2.01,2.22c-1.17,1.34-2.45,2.63-3.84,3.87-1.39,1.24-2.92,2.32-4.59,3.25-1.67.93-3.5,1.68-5.49,2.24-1.99.57-4.2.85-6.6.85-3.34,0-6.25-.52-8.74-1.55-2.49-1.03-4.57-2.47-6.22-4.31-1.65-1.84-2.89-4.02-3.71-6.55s-1.24-5.3-1.24-8.33c0-4.61.79-8.97,2.37-13.08,1.58-4.11,3.77-7.71,6.58-10.81,2.8-3.1,6.12-5.55,9.96-7.38,3.83-1.82,8-2.73,12.51-2.73,2.41,0,4.6.26,6.58.77,1.98.52,3.68,1.27,5.11,2.27,1.43,1,2.54,2.22,3.33,3.66.79,1.44,1.19,3.11,1.19,5ZM1747.14-3784.5c-2.1,0-4.02.7-5.75,2.09-1.74,1.39-3.28,3.21-4.62,5.44-1.34,2.24-2.46,4.74-3.35,7.51-.89,2.77-1.55,5.55-1.96,8.33,6.91-.79,12.04-2.56,15.37-5.31,3.34-2.75,5-6.59,5-11.5,0-2.06-.37-3.67-1.11-4.82-.74-1.15-1.93-1.73-3.59-1.73Z"/><path d="M1798.66-3788.83c1.86,0,3.38.18,4.57.54,1.19.36,2.3.83,3.33,1.42l-1.7,5.78c-1.27-.58-2.55-.99-3.82-1.21-1.27-.22-2.55-.34-3.82-.34-2.34,0-4.47.59-6.4,1.78-1.93,1.19-3.92,3-5.98,5.44l-.67,3.61-6.4,36.32h-14.08l6.6-37.4,2.63-14.86h4.33l5.16,11.14c2.68-4.06,5.34-7.11,7.97-9.16,2.63-2.05,5.39-3.07,8.28-3.07Z"/></svg>';
const style=document.createElement('style');
style.textContent=`
.bc.bc-mayer .nw-work-hero{position:relative;isolation:isolate;background:#904216}
#main .bc.bc-mayer > :is(.nw-work-hero,.bc-meta,.bc-copy,.my-row,.my-swatches,.my-palette),
#main .bc.bc-mayer > .nw-work-hero :is(figure,.nw-work-media,picture,img){
width:100%;max-width:none;box-sizing:border-box;margin-inline:0;padding-inline:0}
#main .bc.bc-mayer > .nw-work-hero {aspect-ratio:16/9;display:grid;place-items:center}
#main .bc.bc-mayer > .nw-work-hero img{width:100%;max-height:none;aspect-ratio:16/9;object-fit:contain}
.bc-mayer .my-panel svg{overflow:visible}
.bc-mayer .my-swatches button{position:relative;overflow:hidden;min-width:0}
.bc-mayer .my-swatches button:before{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,#fff3,transparent 70%);transform:translateX(-110%);pointer-events:none}
@media(prefers-reduced-motion:no-preference){
.bc-mayer .nw-work-hero:before,.bc-mayer .nw-work-hero:after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:#da8a4a;animation:myFold 1.1s cubic-bezier(.76,0,.17,1) both}
.bc-mayer .nw-work-hero:after{background:#c3ada3;animation-duration:.78s}
@keyframes myFold{from{clip-path:inset(0)}to{clip-path:inset(0 0 100%)}}
.bc-mayer .my-swatches button:is(:hover,:focus-visible):before{transform:translateX(110%);transition:transform .78s ease}
}
.bc-mayer .my-row{display:grid;gap:var(--cf-gap);grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);margin-bottom:var(--cf-gap);align-items:center}
.bc-mayer .my-row img{display:block;width:100%;height:auto;aspect-ratio:auto}
.my-panel{display:grid;place-items:center;aspect-ratio:3/2;position:relative;overflow:hidden;background:#393330;color:white;container-type:inline-size}
.my-panel svg{width:36%;position:relative;z-index:1}
.my-panel i{position:absolute;inset:0;transform-origin:bottom}
.my-words{background:#c3ada3;color:#393330;font:italic 16px/1.24 'Blacker Sans Text',Georgia,serif}
.my-words div{font-size:6.2cqw;text-align:center}
.my-words span{display:block}
.my-swatches{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 24px}
.my-swatches button{appearance:none;border:none;padding:clamp(14px,1.6vw,26px);text-align:left;font:inherit;cursor:pointer;display:grid;gap:8px;transform-origin:bottom}
.my-swatches small{font-size:12px;display:flex;justify-content:space-between}
.my-swatches b{font-size:clamp(16px,1.3vw,21px);margin-top:14px}
.my-swatches em{font-style:normal;font-size:12px}
@media(max-width:720px){.bc-mayer .my-row{grid-auto-flow:row;grid-template-columns:100%!important}.my-swatches{grid-template-columns:1fr 1fr;gap:8px}}
`;
article.classList.add('bc-mayer','bc-selit');article.append(style);
const heroImage=article.querySelector('.nw-work-hero img');
if(heroImage){heroImage.style.background='#904216';heroImage.style.boxSizing='border-box';heroImage.style.objectFit='contain';heroImage.style.objectPosition='center';heroImage.style.paddingInline='max(0px, calc(50% - 480px))';}
const files=['앞치마에 새긴 워드마크','세탁용품 선물 세트','봉투와 명함, 패브릭 태그','패키지에 인쇄한 마예르 로고','세 가지 워드마크 포스터','창가에 개어 둔 수건과 세제','오렌지 패키지의 인쇄 디테일','','','세탁용품과 생활 섬유 제품 구성','제품별 패키지의 측면 정보','단색과 반복 인쇄 쇼핑백','베이지와 오렌지 패키지 적층','패키지 색상별 구성','마예르 브랜드 사진'];
function row(...items){
 const r=document.createElement('div');r.className='my-row';
 r.innerHTML=items.map(n=>typeof n==='number'?'<img loading="lazy" src="/assets/images/mayer/'+String(n).padStart(2,'0')+'.webp" alt="'+files[n]+'">':n).join('');
 article.append(r);return r;
}
copy('Overview','일상의 기분 좋은 기록, 마예르','갓 세탁한 침구에 누웠을 때의 포근함, 정돈된 옷장을 열었을 때의 안도감. 마예르는 매일 쓰는 물건에 이런 기분이 조금씩 쌓인다고 생각합니다. 세탁세제와 섬유유연제, 생활 섬유 제품을 아우르는 브랜드의 출발점도 이 짧은 순간들이었습니다.');
row(14);
copy('Brand Essence','감정은 지나가지만 기록은 오래 머뭅니다','빨래를 개고 수건을 가지런히 포개는 동안 손끝에는 부드러운 감촉이, 방 안에는 은은한 향이 남습니다. 우리는 이 경험을 한 장씩 겹쳐지는 색면으로 옮겼습니다. 색이 차례로 쌓이면 그 위에 마예르의 이름이 나타납니다.');
row('<div class="my-panel"><i style="background:#da8a4a"></i><i style="background:#904216"></i>'+mark+'</div>',5);
row(0,'<div class="my-panel my-words" lang="en"><div><span>Record good daily</span><span>experiences in layers</span></div></div>');
copy('Wordmark','한 글자에서 시작해 한 줄로 이어지는 리듬','곧게 선 M과 아래로 길게 내려오는 y가 마예르의 이름에 높낮이를 만듭니다. 포스터에서는 글자를 크게 잘라 쓰거나 여러 줄로 반복하고, 작은 태그와 명함에서는 이름 주위에 여백을 넉넉히 두었습니다.');
row(4,2);
copy('Color System','종이와 섬유에 남는 온도','짙은 브라운은 밝은 종이 위에서 작은 글자를 또렷하게 잡아줍니다. 베이지와 브라운을 바탕으로 오렌지를 더해 나란히 놓인 제품을 구분했습니다.');
const sw=document.createElement('div');sw.className='my-swatches';
['C3ADA3','904216','393330','DA8A4A'].forEach((v,i)=>{
 const b=document.createElement('button');b.type='button';b.style.backgroundColor='#'+v;b.style.color=i===1||i===2?'white':'#211914';
 b.innerHTML='<small>'+['Beige','Brown','Dark Brown','Orange'][i]+'<span>Copy HEX</span></small><b>#'+v+'</b><em>RGB '+v.match(/../g).map(x=>parseInt(x,16)).join(', ')+'</em>';
 b.onclick=async()=>{const t=b.querySelector('span');try{await navigator.clipboard.writeText('#'+v);t.textContent='복사 완료'}catch{t.textContent='#'+v}setTimeout(()=>t.textContent='Copy HEX',1600)};sw.append(b)
});const band=document.createElement('div');
band.className='my-palette';band.setAttribute('aria-hidden','true');
band.style.cssText='height:clamp(68px,9vw,138px);background:#fff;margin-bottom:12px;overflow:hidden';
for(const b of [...sw.children].reverse()){
 const strip=document.createElement('div');strip.className='my-band';
 strip.style.cssText='height:25%;transform-origin:left;background:'+b.style.backgroundColor;
 band.append(strip);
}

article.append(band,sw);
row(12,6).style.gridTemplateColumns='1192fr 1437fr';
copy('Typography','이름과 제품 정보를 읽는 순서','영문 문구에는 Blacker Sans Text의 Book과 Italic을, 한글 설명에는 프리텐다드를 사용했습니다. 패키지 앞면에는 이름과 품목이 먼저 보이도록 하고, 상세 정보는 옆면에 일정한 간격으로 정리했습니다.');
row('<div class="my-panel my-words" style="background:#393330;color:#fff"><div><span style="font-style:normal">Blacker Sans Text</span><span>Make your life layer</span></div></div>','<div class="my-panel my-words" style="font-family:Pretendard,sans-serif;font-style:normal;background:#f7f4f2"><div><span style="font-size:3cqw;margin-bottom:4cqw">Pretendard</span><span style="font-weight:600">일상의 기분 좋은 기록</span></div></div>');
row(3,10);
copy('Packaging','제품을 쓰고 난 뒤의 장면까지','침구를 바꾸는 저녁과 햇빛이 비치는 세탁실을 떠올리며 제품의 색과 사진의 그림자를 맞췄습니다. 상자를 열었을 때는 용기와 수건이 한눈에 들어오고, 제품을 꺼낸 뒤에도 같은 색과 글자가 선반 위에 남습니다.');
row(9);row(13,1);
copy('Applications','좋은 하루는 작은 물건에서 시작됩니다','한 번 크게 새긴 이름과 작은 이름을 여러 겹 반복한 그래픽을 쇼핑백에 나란히 적용했습니다. 손에 들고 돌아가는 순간까지, 하루의 작은 경험을 모아 기록한다는 마예르의 생각을 이어갑니다.');
row(11);
if(!window.IntersectionObserver||!article.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const io=new IntersectionObserver(entries=>entries.forEach(({target:r,isIntersecting:on})=>{
 if(!r.isConnected){io.unobserve(r);return}
 if(!r.effects&&!on)return;
 if(!r.effects){
 r.effects=[];
 const play=(sel,frames,d,lag,repeat)=>r.querySelectorAll(sel).forEach((el,i)=>r.effects.push(el.animate(frames,{duration:d,delay:i*lag,iterations:repeat?Infinity:1,fill:'both',easing:'cubic-bezier(.23,.72,.23,1)'})));
 play('h2,h3,p',[{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'none'}],680,95);
 play('button b,button em',[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],850,60);
 play('i',[{transform:'scaleY(0)'},{transform:'scaleY(1)',offset:.32},{transform:'scaleY(1)',offset:.75},{transform:'scaleY(0)'}],5600,380,true);
 play('path',[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none',offset:.28},{opacity:1,transform:'none',offset:.8},{opacity:0,transform:'translateY(-8px)'}],5600,95,true);
 play('.my-words span',[{clipPath:'inset(0 100% 0 0)',transform:'translateY(12px)'},{clipPath:'inset(0 -5% 0 -5%)',transform:'none'}],1150,230);
 play('.my-band',[{transform:'scaleX(.18)'},{transform:'scaleX(1)',offset:.32},{transform:'scaleX(1)',offset:.72},{transform:'scaleX(.18)'}],5100,185,true);
 play('button',[{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0)'}],800,95);
 }
 r.effects.forEach(a=>{if(a.playState!=='finished')on?a.play():a.pause()});
}),{threshold:.08});
article.querySelectorAll('.my-row,.my-swatches,.my-palette,.bc-copy').forEach(r=>io.observe(r));
};