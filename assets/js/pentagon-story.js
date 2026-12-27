/* Pentagon identity and motion */
(()=>{
'use strict';
const make=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=value;return n};
const base='/assets/images/pentagon/';
const artwork="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1280 720\" aria-hidden=\"true\"><g transform=\"translate(521 248) scale(3.4)\"><path class=\"piece piece-0\" style=\"--n:0\" d=\"M55.6195 24.8289C58.89 24.524 62.1473 24.0866 65.3653 23.3974C66.3635 23.1853 66.6919 21.8864 65.8775 21.2767C65.8513 21.2634 65.8381 21.2502 65.8119 21.2237L38.5709 1.26248C36.2855 -0.420828 33.1857 -0.420828 30.9003 1.26248L17.6607 10.9647C16.9121 11.5214 17.0434 12.6878 17.8972 13.0457C27.0388 16.8762 36.2723 20.5079 45.6635 23.636C48.8683 24.7096 52.257 25.1337 55.6326 24.8156L55.6195 24.8289Z\" fill=\"#FFFFFF\"/><path class=\"piece piece-1\" style=\"--n:1\" d=\"M21.8246 17.9231C19.5654 17.1146 17.2932 16.3326 15.0078 15.5903C14.443 15.4048 13.9045 15.9879 14.154 16.5446C15.9272 20.574 17.7529 24.5768 19.6048 28.5664C21.575 32.8211 23.6109 37.0492 25.7387 41.2376C26.7763 43.2788 29.4295 43.8753 31.2157 42.4438C36.2331 38.441 41.0666 34.2128 45.7031 29.7593C46.5963 28.8978 46.3204 27.3603 45.1777 26.8698C37.5072 23.596 29.679 20.7198 21.8246 17.9231Z\" fill=\"#FFFFFF\"/><path class=\"piece piece-2\" style=\"--n:2\" d=\"M17.648 65.8648C15.1262 65.8648 18.1997 61.6101 18.6069 61.1197C30.7432 46.5531 33.6721 44.2336 44.9941 34.2927C45.9792 33.4312 47.0037 32.6094 48.1201 31.9202C48.7112 31.5623 49.3153 31.5358 49.7882 32.1455C50.4449 32.9938 50.4449 34.4385 50.5894 35.4591L51.2199 39.6873C52.3494 47.2158 53.6235 54.7046 54.7662 62.2198C54.8975 63.0814 55.0814 64.1815 54.5429 64.9502C54.1489 65.5069 53.5053 65.6527 52.8748 65.6527C47.8312 65.7057 42.7875 65.6527 37.7438 65.6925C34.0662 65.719 30.4017 65.7588 26.724 65.7853C24.1496 65.8118 21.5884 65.825 19.014 65.8515C18.5543 65.8515 18.0946 65.8515 17.6218 65.8515L17.648 65.8648Z\" fill=\"#FFFFFF\"/><path class=\"piece piece-3\" style=\"--n:3\" d=\"M59.4291 58.2299C59.0482 59.4227 57.3407 59.3035 57.1174 58.0708C57.0517 57.6997 56.986 57.3418 56.9335 57.0104C55.5018 48.5011 54.2935 39.9652 53.3872 31.3896C53.2427 29.9714 54.2015 28.6592 55.5938 28.3809C59.5998 27.5723 63.619 26.9494 67.6907 26.7108C68.5181 26.6578 69.1355 27.4796 68.8728 28.2748L59.4291 58.2299Z\" fill=\"#FFFFFF\"/><path class=\"piece piece-4\" style=\"--n:4\" d=\"M13.0771 62.3916C16.4396 58.3888 19.7101 54.3064 22.7967 50.0915C24.0707 48.3419 24.3334 46.0489 23.4928 44.0608C22.7441 42.2847 21.9692 40.5218 21.1943 38.759C17.9894 31.6679 14.6533 24.6298 11.1595 17.6844C10.8311 17.0217 9.99053 16.8229 9.38634 17.2603L2.20177 22.5356C0.336665 23.914 -0.451406 26.3396 0.257858 28.5531L10.9362 61.7024C10.9756 61.8217 11.015 61.941 11.0676 62.047C11.4091 62.8953 12.5124 63.0809 13.0903 62.3916H13.0771Z\" fill=\"#FFFFFF\"/></g></svg>";
class PentagonAssembly extends HTMLElement{
 connectedCallback(){
  if(this._dispose)return;
  this.setAttribute('role','img');this.setAttribute('aria-label','다섯 조각이 순차적으로 나타나 펜타곤 심볼을 완성하는 반복 모션');
  const shadow=this.shadowRoot||this.attachShadow({mode:'open'});
  shadow.innerHTML='<style>:host{display:block;width:100%;aspect-ratio:16/9;background:#FE8424;overflow:hidden}svg{display:block;width:100%;height:100%}.piece{transform-box:fill-box;transform-origin:center;animation:assemble 4.6s ease-in-out infinite;animation-delay:calc(var(--n)*.11s)}.piece-0{--x:0px;--y:-9px}.piece-1{--x:-8px;--y:-4px}.piece-2{--x:0px;--y:10px}.piece-3{--x:9px;--y:2px}.piece-4{--x:-9px;--y:5px}@keyframes assemble{0%,100%{transform:translate(calc(var(--x)*2),calc(var(--y)*2)) rotate(-24deg) scale(.72)}27%,66%{transform:translate(0,0) rotate(0) scale(1)}78%{transform:translate(var(--x),var(--y)) rotate(8deg) scale(.92)}}:host(:not([data-in-view])) .piece{animation-play-state:paused}@media(prefers-reduced-motion:reduce){.piece{animation:none;opacity:1;transform:none}}</style>'+artwork;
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
 cover.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" role="img" aria-label="Pentagon"><rect width="1280" height="720" fill="#FE8424"/><g transform="translate(435.2 307.2) scale(1.6)"><path d="M55.6195 24.8289C58.89 24.524 62.1473 24.0866 65.3653 23.3974C66.3635 23.1853 66.6919 21.8864 65.8775 21.2767C65.8513 21.2634 65.8381 21.2502 65.8119 21.2237L38.5709 1.26248C36.2855 -0.420828 33.1857 -0.420828 30.9003 1.26248L17.6607 10.9647C16.9121 11.5214 17.0434 12.6878 17.8972 13.0457C27.0388 16.8762 36.2723 20.5079 45.6635 23.636C48.8683 24.7096 52.257 25.1337 55.6326 24.8156L55.6195 24.8289Z" fill="#FFFFFF"/><path d="M21.8246 17.9231C19.5654 17.1146 17.2932 16.3326 15.0078 15.5903C14.443 15.4048 13.9045 15.9879 14.154 16.5446C15.9272 20.574 17.7529 24.5768 19.6048 28.5664C21.575 32.8211 23.6109 37.0492 25.7387 41.2376C26.7763 43.2788 29.4295 43.8753 31.2157 42.4438C36.2331 38.441 41.0666 34.2128 45.7031 29.7593C46.5963 28.8978 46.3204 27.3603 45.1777 26.8698C37.5072 23.596 29.679 20.7198 21.8246 17.9231Z" fill="#FFFFFF"/><path d="M17.648 65.8648C15.1262 65.8648 18.1997 61.6101 18.6069 61.1197C30.7432 46.5531 33.6721 44.2336 44.9941 34.2927C45.9792 33.4312 47.0037 32.6094 48.1201 31.9202C48.7112 31.5623 49.3153 31.5358 49.7882 32.1455C50.4449 32.9938 50.4449 34.4385 50.5894 35.4591L51.2199 39.6873C52.3494 47.2158 53.6235 54.7046 54.7662 62.2198C54.8975 63.0814 55.0814 64.1815 54.5429 64.9502C54.1489 65.5069 53.5053 65.6527 52.8748 65.6527C47.8312 65.7057 42.7875 65.6527 37.7438 65.6925C34.0662 65.719 30.4017 65.7588 26.724 65.7853C24.1496 65.8118 21.5884 65.825 19.014 65.8515C18.5543 65.8515 18.0946 65.8515 17.6218 65.8515L17.648 65.8648Z" fill="#FFFFFF"/><path d="M59.4291 58.2299C59.0482 59.4227 57.3407 59.3035 57.1174 58.0708C57.0517 57.6997 56.986 57.3418 56.9335 57.0104C55.5018 48.5011 54.2935 39.9652 53.3872 31.3896C53.2427 29.9714 54.2015 28.6592 55.5938 28.3809C59.5998 27.5723 63.619 26.9494 67.6907 26.7108C68.5181 26.6578 69.1355 27.4796 68.8728 28.2748L59.4291 58.2299Z" fill="#FFFFFF"/><path d="M13.0771 62.3916C16.4396 58.3888 19.7101 54.3064 22.7967 50.0915C24.0707 48.3419 24.3334 46.0489 23.4928 44.0608C22.7441 42.2847 21.9692 40.5218 21.1943 38.759C17.9894 31.6679 14.6533 24.6298 11.1595 17.6844C10.8311 17.0217 9.99053 16.8229 9.38634 17.2603L2.20177 22.5356C0.336665 23.914 -0.451406 26.3396 0.257858 28.5531L10.9362 61.7024C10.9756 61.8217 11.015 61.941 11.0676 62.047C11.4091 62.8953 12.5124 63.0809 13.0903 62.3916H13.0771Z" fill="#FFFFFF"/><path d="M87.6413 45.2432V17.5282H97.0062C98.8187 17.5282 100.369 17.7403 101.656 18.1644C102.93 18.5886 103.981 19.1717 104.782 19.8875C105.583 20.6165 106.174 21.4515 106.542 22.3926C106.91 23.3336 107.093 24.3277 107.093 25.3616C107.093 26.4749 106.883 27.5353 106.476 28.5426C106.069 29.55 105.425 30.438 104.572 31.22C103.718 31.9888 102.628 32.6117 101.301 33.0756C99.9877 33.5396 98.4116 33.7781 96.599 33.7781H93.8013V30.4115H96.0999C97.3345 30.4115 98.3853 30.279 99.2522 30.0006C100.119 29.7355 100.828 29.3777 101.367 28.9403C101.905 28.5029 102.299 27.9859 102.536 27.3895C102.772 26.793 102.904 26.1701 102.904 25.5339C102.904 24.8977 102.785 24.2747 102.536 23.718C102.286 23.1481 101.918 22.6577 101.406 22.2468C100.894 21.8359 100.224 21.5045 99.4098 21.2792C98.5954 21.0539 97.6103 20.9346 96.4545 20.9346H91.8837V43.1093L87.615 45.283L87.6413 45.2432Z" fill="#FFFFFF"/><path d="M119.913 45.2436C115.973 45.2436 113.044 44.3422 111.113 42.5528C109.195 40.7634 108.237 37.9534 108.237 34.136C108.237 32.5321 108.46 31.0873 108.906 29.8016C109.353 28.5159 110.036 27.4157 110.942 26.5011C111.849 25.5866 112.991 24.8841 114.384 24.4069C115.763 23.9297 117.391 23.6779 119.256 23.6779C121.122 23.6779 122.776 23.9297 124.116 24.4201C125.456 24.9106 126.559 25.6263 127.413 26.5542C128.267 27.482 128.91 28.5954 129.317 29.9077C129.725 31.2199 129.935 32.7044 129.935 34.348V35.4217H112.426C112.426 36.3363 112.558 37.1978 112.807 37.9931C113.057 38.7884 113.504 39.4909 114.108 40.0874C114.712 40.6839 115.552 41.1478 116.603 41.4792C117.654 41.8105 118.981 41.9696 120.596 41.9696C121.896 41.9696 123.039 41.8901 123.998 41.7178C124.957 41.5587 125.758 41.3731 126.402 41.1611C127.15 40.9357 127.781 40.6706 128.319 40.3658V43.759C127.781 44.0374 127.111 44.2759 126.323 44.488C125.653 44.6603 124.786 44.8327 123.735 44.9785C122.671 45.1243 121.397 45.2038 119.913 45.2038V45.2436ZM125.942 32.4261C125.942 31.6573 125.824 30.9415 125.6 30.2655C125.377 29.5895 124.996 29.0063 124.471 28.4894C123.945 27.9857 123.249 27.5748 122.396 27.2699C121.542 26.9651 120.452 26.8193 119.151 26.8193C116.971 26.8193 115.342 27.3362 114.252 28.3568C113.162 29.3907 112.558 30.7427 112.426 32.4261H125.942Z" fill="#FFFFFF"/><path d="M132.378 24.155H135.95V27.5615H136.108C136.266 27.1241 136.542 26.6735 136.936 26.2228C137.33 25.7721 137.868 25.3612 138.551 24.9768C139.234 24.6057 140.048 24.2876 140.994 24.049C141.94 23.8104 143.056 23.6779 144.33 23.6779C145.788 23.6779 147.023 23.8237 148.021 24.1285C149.019 24.4334 149.821 24.8973 150.438 25.5601C151.055 26.2228 151.489 27.0711 151.738 28.1182C151.988 29.1654 152.119 30.4511 152.119 31.9754V43.5204L148.008 45.2303V31.9357C148.008 31.0873 147.929 30.3583 147.772 29.7618C147.614 29.1654 147.351 28.6749 146.97 28.2906C146.589 27.9062 146.051 27.6278 145.355 27.4555C144.659 27.2832 143.779 27.2037 142.702 27.2037C140.521 27.2037 138.945 27.7206 137.96 28.7677C136.975 29.8149 136.476 31.1404 136.476 32.7442V43.5204L132.365 45.2303V24.1418L132.378 24.155Z" fill="#FFFFFF"/><path d="M153.643 24.1554H157.478C157.557 23.5325 157.635 22.8697 157.714 22.1407C157.767 21.5178 157.806 20.8153 157.846 20.0068C157.885 19.2115 157.898 18.3765 157.898 17.5282H161.589V24.1554H166.895V27.3762H161.589V37.0652C161.589 38.8016 161.681 40.1933 161.852 41.2536C162.035 42.314 162.219 43.1358 162.43 43.7322C162.666 44.4347 162.929 44.9384 163.231 45.2432H158.857C158.594 45.0311 158.371 44.607 158.161 43.9708C157.977 43.4274 157.819 42.6321 157.675 41.585C157.53 40.5379 157.465 39.1197 157.465 37.3436V27.3895H153.629V24.1687L153.643 24.1554Z" fill="#FFFFFF"/><path d="M168.406 39.1595C168.406 38.1521 168.576 37.2375 168.905 36.4025C169.233 35.5674 169.745 34.8517 170.441 34.2552C171.138 33.6455 172.018 33.1815 173.108 32.8369C174.198 32.5055 175.485 32.3332 176.969 32.3332C177.889 32.3332 178.716 32.373 179.425 32.4658C180.148 32.5586 180.752 32.6646 181.264 32.7971C181.855 32.9562 182.368 33.1153 182.801 33.3008V31.127C182.801 29.4172 182.302 28.2905 181.317 27.7205C180.332 27.1506 178.795 26.8722 176.733 26.8722C175.63 26.8722 174.658 26.965 173.791 27.1373C172.937 27.3229 172.215 27.5084 171.623 27.7205C170.927 27.9856 170.336 28.2772 169.824 28.6086V25.2816C170.363 25.0033 171.019 24.7249 171.781 24.4731C172.451 24.261 173.278 24.0887 174.264 23.9296C175.249 23.7706 176.418 23.691 177.784 23.691C179.544 23.691 181.028 23.8634 182.197 24.1947C183.379 24.5261 184.311 25.043 184.994 25.719C185.691 26.4083 186.177 27.2699 186.479 28.317C186.768 29.3641 186.925 30.5836 186.925 31.9753V45.2302H183.313L183.116 41.7044H182.959C182.775 42.1684 182.525 42.6323 182.21 43.0962C181.895 43.5601 181.461 43.971 180.923 44.3422C180.384 44.7 179.714 45.0049 178.926 45.2302C178.138 45.4556 177.179 45.5749 176.089 45.5749C173.502 45.5749 171.571 44.9916 170.31 43.8252C169.049 42.6588 168.406 41.0947 168.406 39.133V39.1595ZM177.626 34.8517C175.63 34.8517 174.237 35.236 173.436 35.9916C172.635 36.7604 172.241 37.7147 172.241 38.8811C172.241 40.0476 172.609 40.9091 173.357 41.5719C174.106 42.2346 175.301 42.566 176.969 42.566C178.834 42.566 180.279 42.0756 181.29 41.0682C182.302 40.0741 182.801 38.6823 182.801 36.9062V35.6204C182.446 35.4614 182.013 35.3421 181.501 35.236C181.067 35.13 180.529 35.0372 179.885 34.9709C179.241 34.9047 178.493 34.8517 177.626 34.8517Z" fill="#FFFFFF"/><path d="M236.259 24.155H239.832V27.5615H239.989C240.147 27.1241 240.423 26.6735 240.817 26.2228C241.211 25.7721 241.749 25.3612 242.432 24.9768C243.115 24.6057 243.93 24.2876 244.875 24.049C245.821 23.8104 246.937 23.6779 248.211 23.6779C249.669 23.6779 250.904 23.8237 251.902 24.1285C252.9 24.4334 253.702 24.8973 254.319 25.5601C254.936 26.2228 255.37 27.0711 255.619 28.1182C255.869 29.1654 256 30.4511 256 31.9754V43.5204L251.889 45.2303V31.9357C251.889 31.0873 251.81 30.3583 251.653 29.7618C251.495 29.1654 251.232 28.6749 250.851 28.2906C250.471 27.9062 249.932 27.6278 249.236 27.4555C248.54 27.2832 247.66 27.2037 246.583 27.2037C244.402 27.2037 242.826 27.7206 241.841 28.7677C240.856 29.8149 240.357 31.1404 240.357 32.7442V43.5204L236.246 45.2303V24.1418L236.259 24.155Z" fill="#FFFFFF"/><path d="M210.766 34.1361C210.766 30.8489 211.698 28.2775 213.55 26.4085C215.402 24.5396 218.213 23.5985 221.983 23.5985C223.769 23.5985 225.332 23.8371 226.672 24.3275C227.998 24.818 229.115 25.5072 229.995 26.4218C230.875 27.3364 231.532 28.4498 231.978 29.7488C232.412 31.0478 232.635 32.5058 232.635 34.1361C232.635 37.6222 231.742 40.3527 229.969 42.3144C228.182 44.2761 225.49 45.257 221.878 45.257C218.266 45.257 215.324 44.2761 213.511 42.3144C211.698 40.3527 210.779 37.6354 210.779 34.1361H210.766ZM215.074 34.2157C215.074 35.3556 215.192 36.416 215.442 37.3703C215.678 38.3247 216.072 39.1465 216.611 39.8357C217.149 40.525 217.845 41.0552 218.699 41.4396C219.553 41.824 220.617 42.0095 221.865 42.0095C223.112 42.0095 224.163 41.824 224.991 41.4396C225.818 41.0552 226.488 40.525 227 39.8357C227.512 39.1465 227.88 38.3247 228.09 37.3703C228.3 36.416 228.419 35.3689 228.419 34.2157C228.419 33.0625 228.314 32.0419 228.09 31.1405C227.867 30.2392 227.512 29.4572 227.013 28.8077C226.514 28.1582 225.844 27.6678 225.017 27.3231C224.189 26.9785 223.139 26.8062 221.891 26.8062C220.643 26.8062 219.579 26.9785 218.699 27.3231C217.832 27.6678 217.123 28.1582 216.584 28.8077C216.046 29.4572 215.652 30.2392 215.415 31.1405C215.166 32.0419 215.048 33.0758 215.048 34.2157H215.074Z" fill="#FFFFFF"/><path d="M231.65 22.9893C233.166 22.9893 234.395 21.7668 234.395 20.2588C234.395 18.7508 233.166 17.5283 231.65 17.5283C230.134 17.5283 228.905 18.7508 228.905 20.2588C228.905 21.7668 230.134 22.9893 231.65 22.9893Z" fill="#FFFFFF"/><path d="M199.075 39.2263C201.991 39.3721 205.183 38.4575 206.943 35.9656C208.046 34.4015 208.572 32.3072 208.375 30.3853C208.27 29.4177 207.954 28.5428 207.442 27.7343C207.35 27.5885 206.089 25.7726 206.01 25.9184L208.309 22.0745H203.975L202.674 24.4736C202.569 24.4471 202.451 24.4206 202.306 24.3808C199.706 23.6783 196.698 24.0627 194.255 25.1629C190.341 26.9258 189.146 32.1084 191.313 35.727C191.405 35.8861 191.51 36.0451 191.615 36.1909C193.296 38.5105 196.409 39.0805 199.075 39.2263ZM203.239 35.1438C202.832 35.5414 202.359 35.8595 201.794 36.0584C200.257 36.5886 198.511 36.4958 196.974 36.0054C194.688 35.2763 193.703 32.3603 194.334 30.1865C194.623 29.1658 195.28 28.1187 196.225 27.615C197.998 26.6739 200.52 26.6739 202.346 27.4825C205.262 28.7814 205.314 33.0893 203.239 35.157V35.1438Z" fill="#FFFFFF"/><path d="M199.364 48.9809C193.979 48.9809 189.592 44.9249 189.592 39.9279H193.257C193.257 42.8704 195.989 45.2696 199.364 45.2696C202.74 45.2696 205.472 42.8704 205.472 39.9279H209.136C209.136 44.9117 204.749 48.9809 199.364 48.9809Z" fill="#FFFFFF"/></g></svg>`;
 const ptStyle=make('style');
 ptStyle.textContent=`
.bc-pentagon .cf-application-slot:has(img[src*="-board-orange.svg"]){background:#FE8424}
.bc-pentagon .cf-application-slot:has(img[src*="-board-white.svg"]){background:white;outline:1px solid #eee;outline-offset:-1px}
.bc-pentagon .cf-application-slot img[src*="-board-"]{clip-path:none;object-fit:contain;scale:.7}
.bc-pentagon .cf-application-slot img[src*="symbol-board-"]{scale:.79}
@media(prefers-reduced-motion:no-preference){
.bc-pentagon .pt-in img[src*="-board-"]{animation:ptShow .88s ease-out backwards}
.bc-pentagon .pt-in figure:nth-child(2) img[src*="-board-"]{animation-delay:.18s}
@keyframes ptShow{from{opacity:0;translate:0 14px}to{opacity:1;translate:0 0}}
}
.pt-cover svg{display:block;width:100%;height:auto}
.pt-cover path{transform-box:fill-box;transform-origin:center}
.bc-pentagon .pt-assembly{display:block;width:100%}
@media(prefers-reduced-motion:no-preference){
.pt-cover path:nth-child(-n+5){animation:ptEnter .94s cubic-bezier(.2,.76,.22,1.1) var(--delay) backwards}
.pt-cover path:nth-child(n+6){animation:ptWord .65s ease-out .85s backwards}

.pt-in .pt-palette-chip{animation:ptChip .7s ease-out var(--delay) backwards}
.pt-in.pt-construction{animation:ptDraw 1.1s ease-out backwards}
.pt-in.pt-specimen .pt-specimen-weight{animation:ptWord .65s ease-out var(--delay) backwards}
@keyframes ptEnter{from{opacity:0;transform:translate(var(--x),var(--y)) rotate(-60deg) scale(.4)}}
@keyframes ptWord{from{opacity:0;transform:translateX(18px)}}
@keyframes ptChip{from{transform:scale(.25) rotate(45deg);opacity:0}}
@keyframes ptDraw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
}`;
 article.append(ptStyle);
 cover.querySelectorAll('path:nth-child(-n+5)').forEach((part,i)=>{
   const angle=i*Math.PI*2/5-Math.PI/2;
   part.style.setProperty('--x',Math.cos(angle)*60+'px');
   part.style.setProperty('--y',Math.sin(angle)*60+'px');
   part.style.setProperty('--delay',(.14+i*.09)+'s');
 });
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
 const appear=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('pt-in');appear.unobserve(e.target)}}));
 article.querySelectorAll('.pt-construction,.pt-specimen,.pt-palette,.cf-image-row:has(img[src*="-board-"])').forEach(node=>{
  node.querySelectorAll('.pt-palette-chip,.pt-specimen-weight').forEach((x,i)=>x.style.setProperty('--delay',i*.14+'s'));
  appear.observe(node);
 });
};
})();
