/* PENTAGON — restrained orange/white identity case; one independent assembly loop. */
(()=>{
'use strict';
const make=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=value;return n};
const base='/assets/images/pentagon/';
const artwork="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1280 720\" aria-hidden=\"true\"><g transform=\"translate(469 198.8) scale(4.89)\"><path class=\"piece piece-0\" style=\"--n:0\" d=\"M55.6195 24.8289C58.89 24.524 62.1473 24.0866 65.3653 23.3974C66.3635 23.1853 66.6919 21.8864 65.8775 21.2767C65.8513 21.2634 65.8381 21.2502 65.8119 21.2237L38.5709 1.26248C36.2855 -0.420828 33.1857 -0.420828 30.9003 1.26248L17.6607 10.9647C16.9121 11.5214 17.0434 12.6878 17.8972 13.0457C27.0388 16.8762 36.2723 20.5079 45.6635 23.636C48.8683 24.7096 52.257 25.1337 55.6326 24.8156L55.6195 24.8289Z\" fill=\"#FFFFFF\"/><path class=\"piece piece-1\" style=\"--n:1\" d=\"M21.8246 17.9231C19.5654 17.1146 17.2932 16.3326 15.0078 15.5903C14.443 15.4048 13.9045 15.9879 14.154 16.5446C15.9272 20.574 17.7529 24.5768 19.6048 28.5664C21.575 32.8211 23.6109 37.0492 25.7387 41.2376C26.7763 43.2788 29.4295 43.8753 31.2157 42.4438C36.2331 38.441 41.0666 34.2128 45.7031 29.7593C46.5963 28.8978 46.3204 27.3603 45.1777 26.8698C37.5072 23.596 29.679 20.7198 21.8246 17.9231Z\" fill=\"#FFFFFF\"/><path class=\"piece piece-2\" style=\"--n:2\" d=\"M17.648 65.8648C15.1262 65.8648 18.1997 61.6101 18.6069 61.1197C30.7432 46.5531 33.6721 44.2336 44.9941 34.2927C45.9792 33.4312 47.0037 32.6094 48.1201 31.9202C48.7112 31.5623 49.3153 31.5358 49.7882 32.1455C50.4449 32.9938 50.4449 34.4385 50.5894 35.4591L51.2199 39.6873C52.3494 47.2158 53.6235 54.7046 54.7662 62.2198C54.8975 63.0814 55.0814 64.1815 54.5429 64.9502C54.1489 65.5069 53.5053 65.6527 52.8748 65.6527C47.8312 65.7057 42.7875 65.6527 37.7438 65.6925C34.0662 65.719 30.4017 65.7588 26.724 65.7853C24.1496 65.8118 21.5884 65.825 19.014 65.8515C18.5543 65.8515 18.0946 65.8515 17.6218 65.8515L17.648 65.8648Z\" fill=\"#FFFFFF\"/><path class=\"piece piece-3\" style=\"--n:3\" d=\"M59.4291 58.2299C59.0482 59.4227 57.3407 59.3035 57.1174 58.0708C57.0517 57.6997 56.986 57.3418 56.9335 57.0104C55.5018 48.5011 54.2935 39.9652 53.3872 31.3896C53.2427 29.9714 54.2015 28.6592 55.5938 28.3809C59.5998 27.5723 63.619 26.9494 67.6907 26.7108C68.5181 26.6578 69.1355 27.4796 68.8728 28.2748L59.4291 58.2299Z\" fill=\"#FFFFFF\"/><path class=\"piece piece-4\" style=\"--n:4\" d=\"M13.0771 62.3916C16.4396 58.3888 19.7101 54.3064 22.7967 50.0915C24.0707 48.3419 24.3334 46.0489 23.4928 44.0608C22.7441 42.2847 21.9692 40.5218 21.1943 38.759C17.9894 31.6679 14.6533 24.6298 11.1595 17.6844C10.8311 17.0217 9.99053 16.8229 9.38634 17.2603L2.20177 22.5356C0.336665 23.914 -0.451406 26.3396 0.257858 28.5531L10.9362 61.7024C10.9756 61.8217 11.015 61.941 11.0676 62.047C11.4091 62.8953 12.5124 63.0809 13.0903 62.3916H13.0771Z\" fill=\"#FFFFFF\"/></g></svg>";
class PentagonAssembly extends HTMLElement{
 connectedCallback(){
  if(this._dispose)return;
  this.setAttribute('role','img');this.setAttribute('aria-label','다섯 조각이 순차적으로 나타나 펜타곤 심볼을 완성하는 반복 모션');
  const shadow=this.shadowRoot||this.attachShadow({mode:'open'});
  shadow.innerHTML='<style>:host{display:block;width:100%;aspect-ratio:16/9;background:#FE8424;overflow:hidden}svg{display:block;width:100%;height:100%}.piece{transform-box:fill-box;transform-origin:center;animation:assemble 6.8s ease-in-out infinite;animation-delay:calc(var(--n)*.21s)}.piece-0{--x:0px;--y:-9px}.piece-1{--x:-8px;--y:-4px}.piece-2{--x:0px;--y:10px}.piece-3{--x:9px;--y:2px}.piece-4{--x:-9px;--y:5px}@keyframes assemble{0%,4%{opacity:0;transform:translate(var(--x),var(--y)) scale(.88)}20%,84%{opacity:1;transform:translate(0,0) scale(1)}96%,100%{opacity:0;transform:translate(0,0) scale(1)}}:host(:not([data-in-view])) .piece{animation-play-state:paused}@media(prefers-reduced-motion:reduce){.piece{animation:none;opacity:1;transform:none}}</style>'+artwork;
  const observer=new IntersectionObserver(([entry])=>this.toggleAttribute('data-in-view',entry.isIntersecting),{threshold:.03});observer.observe(this);
  this._dispose=()=>{observer.disconnect();this.removeAttribute('data-in-view')};
 }
 disconnectedCallback(){this._dispose?.();this._dispose=null}
}
if(!customElements.get('nw-pentagon-assembly'))customElements.define('nw-pentagon-assembly',PentagonAssembly);
function figure(item,cls='cf-application-slot',hero=false){
 const src=typeof item==='string'?item:item?.src;
 if(!src)return null;
 let url;try{url=new URL(src,location.origin);if(!/^https?:$/.test(url.protocol))return null}catch(_){return null}
 const f=make('figure',cls),img=make('img');
 img.src=url.href;img.alt=item.alt||'PENTAGON 브랜드 시각자료';img.loading=hero?'eager':'lazy';img.decoding='async';
 if(hero){img.width=1280;img.height=720;img.fetchPriority='high';f.append(img)}
 else{img.width=900;img.height=600;const a=make('a');a.href=url.href;a.target='_blank';a.rel='noopener';a.append(img);f.append(a)}
 return f;
}
function board(name,alt){return {src:base+name,alt}}
function grid(items){const frames=items.map(x=>figure(x)).filter(Boolean);if(!frames.length)return null;const row=make('div','cf-image-row'+(frames.length===1?' is-single':''));row.append(...frames);return row}
function specimen(){
 const panel=make('div','pt-specimen'),a=make('div','pt-specimen-col'),b=make('div','pt-specimen-col');
 a.append(make('span','pt-specimen-label','Pretendard'),make('strong','pt-specimen-sample','Aa 가나'),make('p','','ABCDEFGHIJKLMNOPQRSTUVWXYZ'),make('p','','abcdefghijklmnopqrstuvwxyz'),make('p','','0123456789'));
 b.append(make('span','pt-specimen-label','Digital type proposal'));
 for(const [label,weight] of [['Bold',700],['Medium',500],['Regular',400]]){
  const row=make('div','pt-specimen-weight'),s=make('span','','가나다라마바사');s.style.fontWeight=weight;row.append(s,make('span','',label+' '+weight));b.append(row)
 }
 panel.append(a,b);return panel
}
function palette(){
 const g=make('div','pt-palette');
 for(const [name,hex,rgb] of [['Orange','#FE8424','254, 132, 36'],['Yellow','#FFB500','255, 181, 0'],['White','#FFFFFF','255, 255, 255']]){
  const b=make('button','pt-palette-item');b.type='button';b.setAttribute('aria-label',hex+' 색상 코드 복사');
  const chip=make('span','pt-palette-chip');chip.style.backgroundColor=hex;
  const info=make('span','pt-palette-info');const copy=make('span','pt-palette-copy','HEX 복사');
  info.append(make('span','pt-palette-name',name),make('strong','',hex),make('span','pt-palette-rgb','RGB '+rgb),copy);b.append(chip,info);
  b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(hex);copy.textContent='복사됨';setTimeout(()=>copy.textContent='HEX 복사',1400)}catch(_){copy.textContent=hex}});g.append(b)
 }
 return g
}
window.nwPentagonCase=({article,hero,data})=>{
 article.classList.add('bc-pentagon');
 const cover=figure(board('cover-orange.svg','오렌지 배경의 백색 펜타곤 영문 로고'),'pt-cover cf-motion-hero',true);
 if(hero)hero.replaceWith(cover);else article.prepend(cover);
 const find=s=>[...article.querySelectorAll('.bc-copy')].find(n=>n.querySelector('h2')?.textContent===s);
 const photos=data.applicationImages||[],photo=i=>grid(Array.isArray(photos[i])?photos[i]:photos[i]?[photos[i]]:[]);
 const insert=(label,...items)=>{const section=find(label);const nodes=items.filter(Boolean);if(section)section.after(...nodes)};
 // A clean static sequence, with one final symbol assembly motion.
 find('Graphic Motif')?.remove();find('Brand Applications')?.remove();
 const motion=find('Motion Identity');if(motion)article.append(motion);
 insert('Overview',grid([board('symbol-board-white.svg','화이트 배경의 펜타곤 컬러 심볼'),board('symbol-board-orange.svg','오렌지 배경의 백색 펜타곤 심볼')]),photo(0));
 insert('Brand Goal',photo(1));
 insert('Design Values',photo(2));
 const construction=figure(board('structure-white.svg','펜타곤 심볼 조형 구조 분석'),'pt-construction',true);
 insert('Brand Concept',construction,photo(3));
 insert('Visual Identity',grid([board('english-board-white.svg','화이트 배경의 펜타곤 영문 로고'),board('korean-board-orange.svg','오렌지 배경의 백색 국문 설명형 로고')]),photo(4));
 insert('Typography',specimen(),photo(5));
 insert('Color System',palette(),photo(6));
 const assembly=make('nw-pentagon-assembly','cf-motion-block pt-assembly');
 insert('Motion Identity',assembly);
};
})();
