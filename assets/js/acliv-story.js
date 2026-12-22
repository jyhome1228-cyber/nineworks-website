(()=>{'use strict';
const C='#4E227C', P='#BB9BC8', L='#CBC5DE', D='#231815', base='/assets/images/acliv/';
const symbol="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"202 910 84 84\"><path class=\"ac-piece ac-dark\" fill-rule=\"evenodd\" d=\"M229.4,942.65l.54-.54c4.38-4.2,1.46-10.87,7.93-17.33,4.24-4.24,10.13-5.83,15.61-4.76,1.07,5.48-.52,11.37-4.76,15.61-6.47,6.47-13.13,3.55-17.33,7.93l-.54.55c-2.41,2.46-2.89,4.62-3.45,10.67-.17,1.87-.92,3.7-2.35,5.14-3.16,3.16-8.28,3.16-11.45,0-3.16-3.16-3.16-8.28,0-11.44,1.43-1.43,3.27-2.18,5.13-2.35,6.05-.55,8.2-1.03,10.67-3.45\"/>\n    <path class=\"ac-piece ac-dark\" fill-rule=\"evenodd\" d=\"M251.71,964.96l.54-.55c4.38-4.2,1.46-10.86,7.93-17.33,4.24-4.24,10.13-5.83,15.61-4.76,1.07,5.47-.52,11.37-4.77,15.61-6.47,6.46-13.13,3.55-17.33,7.93l-.55.54c-2.41,2.46-2.89,4.62-3.45,10.67-.17,1.87-.92,3.7-2.35,5.13-3.16,3.16-8.28,3.16-11.44,0-3.16-3.16-3.16-8.29,0-11.45,1.43-1.43,3.26-2.18,5.13-2.35,6.05-.55,8.2-1.04,10.67-3.45\"/>\n    <path class=\"ac-piece ac-light\" fill-rule=\"evenodd\" d=\"M267.77,970.14c2.76,2.76,2.75,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path class=\"ac-piece ac-light\" fill-rule=\"evenodd\" d=\"M225.66,970.14c2.76,2.76,2.75,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path class=\"ac-piece ac-dark\" fill-rule=\"evenodd\" d=\"M225.66,928.03c2.75,2.75,2.76,7.23,0,9.98-2.76,2.75-7.23,2.75-9.98,0-2.75-2.76-2.75-7.23,0-9.98,2.75-2.76,7.23-2.76,9.98,0\"/>\n    <path class=\"ac-piece ac-light\" fill-rule=\"evenodd\" d=\"M248.63,947.76c3.55,3.55,3.55,9.31,0,12.86-3.55,3.55-9.31,3.55-12.86,0-3.55-3.55-3.55-9.31,0-12.86,3.55-3.55,9.31-3.55,12.86,0\"/>\n    <path class=\"ac-piece ac-light\" fill-rule=\"evenodd\" d=\"M266.8,929c2.22,2.22,2.22,5.82,0,8.04-2.22,2.22-5.82,2.22-8.04,0-2.22-2.22-2.22-5.82,0-8.04,2.22-2.22,5.82-2.22,8.04,0\"/>\n  </svg>";
const allImages=[
['4c61d6753f0e9.png'],
['37baf677611f5.png','d2b6948637b03.jpeg','c1eb89ae98dbe.jpeg'],
['15b75339bf243.png','3cc1478058e90.png'],
['9c5e8639c68e3.png','941592c6f8dd7.png','fbbb710588537.png','1c14cbd2952ad.png','6ac39bd6ecd53.png'],
['1be0853b5a3c2.png','05c10d6277b2a.png','9a5591378f39c.png','03efc41ffd44a.png','5fb06c68e6d29.png'],
['48932107f9c83.png','22ad630101041.png']];
const n=(tag,cl='',txt='')=>{let x=document.createElement(tag);if(cl)x.className=cl;if(txt)x.textContent=txt;return x};
function photos(a,i,alt){let group=n('div','ac-photos');allImages[i].forEach((file,j)=>{let f=n('figure'),im=n('img');im.src='https://cdn.imweb.me/upload/S2023030963558ef55ba8e/'+file;im.alt=alt+' '+(j+1);im.loading='lazy';im.decoding='async';f.append(im);group.append(f)});a.append(group)}
function panel(a,cl){let e=n('div','ac-panel '+cl);a.append(e);return e}
function symbolIn(e){let x=n('span','ac-mark');x.innerHTML=symbol;x.setAttribute('aria-hidden','true');e.append(x);return x}
function words(a,lines){let w=panel(a,'ac-words ac-motion');lines.forEach((t,i)=>{let s=n('span','',t);s.style.setProperty('--i',i);w.append(s)});return w}
window.nwAclivCase=(a,copy,hero)=>{
 a.classList.add('bc-acliv');
 const st=n('style');st.textContent=`
.bc-acliv{min-width:0;--ac-primary:#4E227C;--ac-lilac:#BB9BC8}
#main .bc-acliv>:is(.nw-work-hero,.bc-copy,.ac-panel,.ac-photos){box-sizing:border-box;width:100%;max-width:none;margin-inline:0;min-width:0}
#main .bc-acliv>.nw-work-hero{padding:0;margin-bottom:var(--space,48px);aspect-ratio:16/9;overflow:hidden;background:#4E227C}
#main .bc-acliv>.nw-work-hero>img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:contain}
#main .bc-acliv>.ac-photos{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin-bottom:var(--space,48px)}
.bc-acliv .ac-photos figure{margin:0;min-width:0;width:100%;overflow:hidden}
.bc-acliv .ac-photos img{display:block;width:100%;height:auto;max-width:100%;object-fit:contain}
.bc-acliv .ac-panel{position:relative;overflow:hidden;margin:0 0 var(--space,48px);font-family:Pretendard,sans-serif;letter-spacing:-.03em}
.bc-acliv .ac-assembly{display:grid;place-items:center;aspect-ratio:16/9;background:#4E227C;color:white}
.bc-acliv .ac-mark{display:block;width:28%;max-width:240px;aspect-ratio:1;flex-shrink:0}
.bc-acliv .ac-mark svg{display:block;width:100%;height:100%;overflow:visible}
.bc-acliv .ac-dark{fill:var(--ac-ink,#4E227C)}
.bc-acliv .ac-light{fill:var(--ac-soft,#BB9BC8)}
.bc-acliv .ac-assembly,.bc-acliv .ac-pattern{--ac-ink:white;--ac-soft:#BB9BC8}
.bc-acliv .ac-piece{transform-box:fill-box;transform-origin:center;--i:0}
.bc-acliv .ac-piece:nth-child(2){--i:1}.bc-acliv .ac-piece:nth-child(3){--i:2}.bc-acliv .ac-piece:nth-child(4){--i:3}.bc-acliv .ac-piece:nth-child(5){--i:4}.bc-acliv .ac-piece:nth-child(6){--i:5}.bc-acliv .ac-piece:nth-child(7){--i:6}
.bc-acliv .ac-assembly.is-active .ac-piece{animation:acAssemble 4.8s cubic-bezier(.2,.65,.2,1) infinite;animation-delay:calc(var(--i) * .09s)}
@keyframes acAssemble{0%,100%{transform:translate(0,0) scale(1);opacity:1}15%{transform:translate(calc((var(--i) - 3) * 2px),calc((3 - var(--i)) * 2px)) scale(.65);opacity:.55}42%,83%{transform:translate(0,0) scale(1);opacity:1}}
.bc-acliv .ac-assembly small{position:absolute;bottom:6%;left:6%;font:500 clamp(11px,1.3vw,15px)/1.4 Pretendard,sans-serif}
.bc-acliv .ac-variations{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bc-acliv .ac-variations>div{aspect-ratio:1.3;display:grid;place-items:center;overflow:hidden;background:#f3eff7}
.bc-acliv .ac-variations>div:nth-child(2){background:#4E227C;--ac-ink:#fff;--ac-soft:#BB9BC8}
.bc-acliv .ac-variations img{width:48%;display:block}
.bc-acliv .ac-variations .ac-mark{width:44%}
.bc-acliv .ac-words{min-height:clamp(212px,32vw,420px);background:#4E227C;color:white;display:flex;flex-direction:column;justify-content:center;padding:8%;gap:0}
.bc-acliv .ac-words span{display:block;font:600 clamp(29px,6vw,80px)/1.04 Poppins,Pretendard,sans-serif;letter-spacing:-.06em}
.bc-acliv .ac-words.is-active span{animation:acWord 4.8s ease-in-out infinite;animation-delay:calc(var(--i) * .16s)}
@keyframes acWord{0%,100%{opacity:1;transform:translateY(0)}12%{opacity:.4;transform:translateY(12px)}30%,83%{opacity:1;transform:translateY(0)}}
.bc-acliv .ac-colors{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.bc-acliv .ac-colors button{border:0;border-radius:0;padding:14px;min-width:0;min-height:104px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;font:500 13px/1.4 Pretendard,sans-serif;cursor:pointer;overflow-wrap:anywhere}
.bc-acliv .ac-colors button[aria-pressed=true]{outline:2px solid #171717;outline-offset:-4px}
.bc-acliv .ac-color-preview{aspect-ratio:16/7;display:grid;place-items:center;transition:background .35s;color:#fff;margin-bottom:8px}
.bc-acliv .ac-color-preview img{display:block;width:48%;max-width:360px;height:auto}
.bc-acliv .ac-color-preview[data-dark=true] img{filter:brightness(0) invert(1)}
.bc-acliv .ac-color-preview[data-dark=true]{--ac-ink:white;--ac-soft:#CBC5DE}
.bc-acliv .ac-type{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bc-acliv .ac-type>div{padding:7%;min-width:0;background:#4E227C;color:white}
.bc-acliv .ac-type h3{font-size:clamp(22px,3.5vw,48px);font-weight:600;line-height:1.14;margin:24px 0 14px;overflow-wrap:anywhere}
.bc-acliv .ac-type p{font-size:clamp(13px,1.6vw,18px);line-height:1.5;margin:8px 0;overflow-wrap:anywhere}
.bc-acliv .ac-type small{font-size:12px}
.bc-acliv .ac-pattern{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px;background:#4E227C;aspect-ratio:16/8;align-content:center;justify-items:center;padding:5%}
.bc-acliv .ac-pattern .ac-mark{width:80%;max-width:115px;opacity:.8}
.bc-acliv .ac-pattern.is-active .ac-mark{animation:acPattern 4s ease-in-out infinite;animation-delay:calc(var(--i) * .17s)}
@keyframes acPattern{0%,100%{transform:translateY(0) scale(.85);opacity:.5}50%{transform:translateY(-8%) scale(1);opacity:1}}
@media(max-width:959px){#main .bc-acliv>.bc-copy{grid-template-columns:1fr;gap:12px}}
@media(max-width:760px){#main .bc-acliv>.nw-work-hero{margin-top:0}.bc-acliv .ac-assembly{aspect-ratio:4/3}.bc-acliv .ac-assembly .ac-mark{width:38%}.bc-acliv .ac-type{grid-template-columns:1fr}.bc-acliv .ac-colors{grid-template-columns:repeat(2,minmax(0,1fr))}.bc-acliv .ac-colors button{min-height:85px}.bc-acliv .ac-pattern{gap:8px;aspect-ratio:4/3;grid-template-columns:repeat(4,minmax(0,1fr))}.bc-acliv .ac-pattern .ac-mark:nth-child(n+9){display:none}.bc-acliv .ac-variations{gap:6px}.bc-acliv .ac-words span{font-size:clamp(27px,8vw,44px)}}
@media(prefers-reduced-motion:reduce){.bc-acliv *{animation:none!important;transition:none!important}}
`;a.append(st);
 if(hero){let im=n('img');im.src=base+'card.svg';im.alt='ACLIV — Always Clean Live';im.width=1440;im.height=810;hero.replaceChildren(im)}
 copy('Overview','매일 손이 닿는 곳에, 클린 테크의 시각 언어','아클리브는 디스플레이와 손잡이, 공용 접촉면을 위한 보호필름 브랜드입니다.\n일상에서 마주하는 다양한 표면을 생각하며 청결과 기술을 하나의 브랜드 경험으로 전달하도록 시각 체계를 설계했습니다.\n부드러운 곡선과 원형, 보라색의 조합을 중심으로 제품과 공간, 안내물에 일관된 인상을 구축했습니다.');
 photos(a,0,'아클리브 브랜드 소개');
 copy('Identity','작은 원형과 연결되는 곡선이 만드는 심볼','서로 다른 크기의 원형과 유연하게 이어지는 곡선이 하나의 심볼을 이룹니다.\n각 구성 요소는 독립적인 그래픽으로도 활용할 수 있으며, 결합된 형태는 브랜드의 기술적 이미지를 부드럽게 전달합니다.\n각진 워드마크는 유기적인 심볼과 대비를 이루며 작은 크기에서도 이름을 명확하게 읽을 수 있도록 합니다.');
 let as=panel(a,'ac-assembly ac-motion');symbolIn(as);as.append(n('small','','Symbol construction'));
 photos(a,1,'Always Clean Live 브랜드 메시지');
 words(a,['Always','Clean','Live.']);
 copy('Graphic System','원형과 곡선을 활용한 확장 가능한 그래픽','원본 심볼의 외곽선과 채워진 형태는 서로 다른 그래픽 언어로 확장됩니다.\n작은 요소를 반복하거나 크기를 변화시켜 안내물과 제품 비주얼에 공통된 리듬을 부여합니다.');
 let variants=panel(a,'ac-variations');let left=n('div'),right=n('div'),ol=n('img');ol.src=base+'outline.svg';ol.alt='원본 외곽선 심볼';left.append(ol);symbolIn(right);variants.append(left,right);
 photos(a,3,'로고와 심볼 시스템');
 copy('Color System','깊은 보라색과 밝은 라벤더의 대비','짙은 퍼플은 브랜드의 중심을 잡고, 라벤더와 옅은 보라색은 시각적인 여백을 만들어 줍니다.\n화이트와 함께 배치해 기술 정보가 또렷하게 읽히고, 컬러가 달라져도 브랜드가 자연스럽게 인식되도록 구성했습니다.');
 let cb=panel(a,'ac-color-block'),preview=n('div','ac-color-preview'),mark=n('img');mark.src=base+'lockup.svg';mark.alt='ACLIV 로고 배색 미리보기';preview.append(mark);let buttons=n('div','ac-colors');cb.append(preview,buttons);
 [['Deep Purple','#4E227C',true],['Lavender','#BB9BC8',false],['Soft Lilac','#CBC5DE',false],['White','#FFFFFF',false]].forEach(([name,col,dark],i)=>{let b=n('button');b.type='button';b.style.background=col;b.style.color=dark?'#fff':'#231815';b.append(n('span','',name),n('strong','',col));b.setAttribute('aria-pressed','false');const choose=()=>{preview.style.background=col;preview.dataset.dark=String(dark);buttons.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};b.addEventListener('click',choose);buttons.append(b);if(i===0)choose()});
 photos(a,2,'보라색과 실험실 비주얼');
 copy('Typography','기하학적 워드마크와 명료한 정보의 위계','각진 영문 워드마크와 간결한 슬로건은 서로 다른 굵기와 자간으로 브랜드의 인상을 전달합니다.\n아래는 웹 콘텐츠에서 적용할 수 있도록 제안하는 Poppins와 Pretendard의 실제 서체 조합입니다.');
 let type=panel(a,'ac-type');[['Poppins · Medium / Bold','Always Clean Live','ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz 0123456789','Poppins, Pretendard, sans-serif'],['Pretendard · Regular / Bold','매일 마주하는 표면','가나다라마바사 아자차카타파하','일상 속 청결을 위한 브랜드 언어','Pretendard, sans-serif']].forEach(([name,title,abc,body,font])=>{let b=n('div');b.style.fontFamily=font;b.append(n('small','',name),n('h3','',title),n('p','',abc),n('p','',body));type.append(b)});
 let pat=panel(a,'ac-pattern ac-motion');for(let i=0;i<10;i++){let m=symbolIn(pat);m.style.setProperty('--i',i)}
 copy('Applications','제품을 넘어 공간의 접점으로','제품 패키지와 안내 그래픽, 공용 공간에서 동일한 심볼을 활용해 브랜드의 인상을 연결합니다.\n정보와 그래픽을 구분하되 하나의 컬러와 로고 체계로 이어지도록 구성했습니다.\n사용 환경에 따라 로고와 그래픽의 크기를 조절하고 필요한 안내 정보가 먼저 읽히도록 배치합니다.');
 photos(a,4,'제품 및 공간 응용');
 words(a,['Clean','by design.']);
 copy('Brand Archive','기존 시각 자료','제품과 브랜드의 다양한 시각적 응용을 기록한 기존 프로젝트 자료입니다.');
 photos(a,5,'아클리브 기존 작업');
 const stages=a.querySelectorAll('.ac-motion');if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-active',e.isIntersecting)),{threshold:.15});stages.forEach(e=>io.observe(e))}else stages.forEach(e=>e.classList.add('is-active'));
};
})();