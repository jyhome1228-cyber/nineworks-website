/* OUGA — preserve supplied identity and existing project photography. */
(() => {
'use strict';
const paths=["M247.33 53.92C245 51.67 241.28 51.73 239.03 54.06L231.88 61.45C218.14 59.34 158.42 48.6 130.65 18.3V5.87C130.65 2.63 128.02 0 124.78 0C121.54 0 118.91 2.63 118.91 5.87V18.54C91.1598 48.82 31.4498 59.56 17.6998 61.67L10.0898 53.81C7.82978 51.48 4.10978 51.42 1.78978 53.67C-0.540216 55.93 -0.600217 59.64 1.64978 61.97L13.3798 74.09L16.2798 73.73C19.3798 73.35 89.6298 64.31 124.89 29.24C160.27 64.13 230.19 73.12 233.28 73.5L236.18 73.86L247.45 62.21C249.7 59.88 249.64 56.16 247.31 53.91L247.33 53.92Z","M228.16 167.64H146.28C140.88 167.64 136.48 172.04 136.48 177.44V193.76C136.48 197 139.11 199.63 142.35 199.63C145.59 199.63 148.22 197 148.22 193.76V179.39H228.15C231.39 179.39 234.02 176.76 234.02 173.52C234.02 170.28 231.39 167.65 228.15 167.65L228.16 167.64Z","M200.88 81.16H165.59C146.21 81.16 130.44 96.93 130.44 116.31C130.44 135.69 146.21 151.46 165.59 151.46H200.88C220.26 151.46 236.03 135.69 236.03 116.31C236.03 96.93 220.26 81.16 200.88 81.16ZM200.88 139.72H165.59C152.68 139.72 142.18 129.22 142.18 116.31C142.18 103.4 152.68 92.9 165.59 92.9H200.88C213.79 92.9 224.29 103.4 224.29 116.31C224.29 129.22 213.79 139.72 200.88 139.72Z","M183.86 42.69L194.62 45.65L192.27 41.52C190.13 37.76 189.59 33.39 190.74 29.22C191.89 25.05 194.59 21.58 198.35 19.44C206.12 15.04 216.03 17.76 220.43 25.52C222.57 29.28 223.11 33.65 221.96 37.82C220.81 41.99 218.11 45.46 214.35 47.6L210.22 49.95L220.98 52.92L221.17 52.77C225.4 49.53 228.38 45.11 229.79 39.98C231.52 33.72 230.7 27.16 227.49 21.52C220.87 9.86003 206 5.77003 194.34 12.38C188.69 15.59 184.64 20.8 182.91 27.06C181.5 32.19 181.8 37.51 183.76 42.46L183.85 42.69H183.86Z","M80.1899 81.16C76.9499 81.16 74.3199 83.79 74.3199 87.03C74.3199 90.27 76.9499 92.9 80.1899 92.9C88.8999 92.9 94.3299 97.01 97.3499 100.46C101.25 104.92 103.49 110.86 103.49 116.77C103.49 128.83 93.6799 138.64 81.6199 138.64H43.9699C31.9099 138.64 22.0999 128.83 22.0999 116.77C22.0999 109.73 25.5199 103.07 31.2599 98.97C35.6399 95.83 42.6799 94.37 51.0699 94.85C57.1799 95.2 61.4299 97.43 64.8399 102.08C66.7599 104.7 70.4399 105.26 73.0499 103.34C75.6699 101.42 76.2299 97.75 74.3099 95.13C68.8699 87.7 61.2699 83.66 51.7399 83.12C43.9299 82.68 32.8299 83.4 24.4299 89.41C15.6199 95.72 10.3599 105.94 10.3599 116.76C10.3599 135.3 25.4399 150.38 43.9799 150.38H81.6299C100.17 150.38 115.25 135.3 115.25 116.76C115.25 108.05 111.95 99.29 106.2 92.72C99.6699 85.26 90.4299 81.15 80.1999 81.15L80.1899 81.16Z","M106.68 185.31H28.4299V170.74C28.4299 167.52 25.9499 164.72 22.7399 164.62C19.4099 164.52 16.6899 167.19 16.6899 170.49V187.25C16.6899 192.66 21.0799 197.05 25.4899 197.05H105.69C109.13 197.05 111.11 195.07 111.11 192.63V189.73C111.11 187.29 109.13 185.31 106.69 185.31H106.68Z"];
const green='#295520';
const labels=['roof','right-base','right-letter','moon','left-letter','left-base'];
const mark=(color,id='ouga-clip')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 200" style="color:'+color+'"><defs><clipPath id="'+id+'"><rect width="249.12" height="199.63"/></clipPath></defs><g clip-path="url(#'+id+')">'+paths.map((d,i)=>'<path class="'+labels[i]+'" d="'+d+'" fill="currentColor"/>').join('')+'</g></svg>';
class OugaMotion extends HTMLElement{
  connectedCallback(){
    if(!this.shadowRoot){
      const isMoon=this.getAttribute('mode')==='moon';
      const s=this.attachShadow({mode:'open'});
      s.innerHTML='<style>'+
        ':host{display:grid;place-items:center;width:100%;aspect-ratio:16/9;background:'+(isMoon?green:'#fff')+';overflow:hidden;border:'+(isMoon?'0':'1px solid #e4e8e2')+';box-sizing:border-box}svg{display:block;width:23.75%;height:auto;overflow:visible}path{transform-box:fill-box;transform-origin:center;animation-play-state:paused!important}'+
        ':host([playing]) path{animation-play-state:running!important}'+
        (isMoon?'.moon{animation:moon 6.8s ease-in-out infinite}@keyframes moon{0%,12%{opacity:0;transform:translateY(7px)}35%,83%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(7px)}}':
        '.roof{animation:roof 6.8s ease-in-out infinite}.moon{animation:part 6.8s ease-in-out infinite}.left-letter,.left-base{animation:left 6.8s ease-in-out infinite}.right-letter,.right-base{animation:right 6.8s ease-in-out infinite}@keyframes roof{0%,4%{clip-path:inset(0 50% 0 50%);opacity:0}26%,85%{clip-path:inset(0);opacity:1}100%{clip-path:inset(0);opacity:0}}@keyframes part{0%,19%{opacity:0;transform:translateY(7px)}36%,85%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(0)}}@keyframes left{0%,28%{opacity:0;transform:translateY(6px)}48%,85%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(0)}}@keyframes right{0%,40%{opacity:0;transform:translateY(6px)}58%,85%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(0)}}')+
        '@media(max-width:760px){svg{width:29%}}@media(prefers-reduced-motion:reduce){path{animation:none!important;opacity:1!important;transform:none!important;clip-path:none!important}}</style>'+mark(isMoon?'#fff':green);
    }
    if('IntersectionObserver' in window){
      this._observer=new IntersectionObserver(([entry])=>this.toggleAttribute('playing',entry.isIntersecting),{threshold:.08});
      this._observer.observe(this);
    }else this.setAttribute('playing','');
  }
  disconnectedCallback(){this._observer?.disconnect();this.removeAttribute('playing')}
}
if(!customElements.get('nw-ouga-motion'))customElements.define('nw-ouga-motion',OugaMotion);
function make(tag,cls,text){const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node}
function motion(mode,alt){const node=make('nw-ouga-motion','ouga-motion');node.setAttribute('mode',mode);node.setAttribute('role','img');node.setAttribute('aria-label',alt);return node}
function typography(){
  const grid=make('div','ouga-type');
  const groups=[['Noto Serif KR','한옥의 여백, 자연의 시간','국문 제목용 제안 · 400 / 600','가나다라마바사 아자차카타파하'],['Pretendard','자연과 함께 머무는 시간','정보 및 본문용 제안 · 400 / 500','ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789']];
  for(const [font,phrase,description,letters] of groups){
    const panel=make('div','ouga-type-panel');
    panel.append(make('p','ouga-type-label',font+' · '+description),make('p','ouga-type-phrase'+(font==='Noto Serif KR'?' is-serif':''),phrase),make('p','ouga-type-letters'+(font==='Noto Serif KR'?' is-serif':''),letters));
    grid.append(panel);
  }
  if(!document.querySelector('link[data-ouga-font]')){
    const link=document.createElement('link');link.rel='stylesheet';link.dataset.ougaFont='';link.href='https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;600&display=swap&text='+encodeURIComponent(groups[0][1]+groups[0][3]);document.head.append(link);
  }
  return grid;
}
function colors(){
  const grid=make('div','ouga-palette');
  for(const color of [{name:'Bamboo Green',hex:green,rgb:'41, 85, 32',ink:'#fff'},{name:'White',hex:'#FFFFFF',rgb:'255, 255, 255',ink:green}]){
    const panel=make('div','ouga-color');panel.style.background=color.hex;panel.style.color=color.ink;
    panel.append(make('span','ouga-color-name',color.name));
    const art=make('div','ouga-color-mark');art.innerHTML=mark(color.ink,'ouga-palette-'+color.hex.slice(1));art.querySelector('svg').removeAttribute('aria-label');art.setAttribute('aria-hidden','true');
    const tokens=make('div','ouga-color-values');tokens.append(make('strong','',color.hex),make('span','','RGB '+color.rgb));panel.append(art,tokens);grid.append(panel);
  }
  return grid;
}
window.nwOugaCase=({article,copy})=>{
  article.classList.add('bc-ouga');
  article.querySelectorAll('figure img[src$="/19a6a79b0d646.png"],figure img[src$="/3a3c033948e3c.png"]').forEach(img=>img.closest('figure').remove());
  const sections=[...article.querySelectorAll('.bc-copy')];
  const find=label=>sections.find(section=>section.querySelector('h2')?.textContent===label);
  const overview=find('Overview'),roof=find('Roof Identity'),color=find('Bamboo Green'),modern=find('Modern Tradition');
  // Keep the previous hero photograph as an actual image in the editorial flow.
  const original=[...article.querySelectorAll('figure')].find(f=>f.querySelector('img')?.src.includes('/7b326d236b1ba.png'));
  if(original&&overview){
    const gallery=make('div','bc-gallery ouga-original-cover');gallery.append(original);overview.after(gallery);
  }
  const assembly=motion('assemble','한옥의 지붕과 달, 오우가 한글 조형이 순차적으로 완성되는 로고 모션');
  if(roof)roof.after(assembly);else article.append(assembly);
  const typographyCopy=copy('Typography','자연스러운 여백과 명료한 정보 전달','한글 로고의 완만한 곡선과 정갈한 비례에 맞춰 제목은 차분한 명조 계열, 본문과 메뉴 정보는 읽기 쉬운 산세리프 계열을 제안합니다. 한옥의 여백과 전통의 정서를 유지하되 다양한 매체에서 내용을 편안하게 읽을 수 있도록 굵기와 간격을 조절합니다. 아래 서체 표본은 디지털 매체 적용 제안이며 공식 지정 서체를 확정한 것은 아닙니다.').parentElement;
  const type=typography();
  if(color)color.before(typographyCopy,type);else article.append(typographyCopy,type);
  if(color)color.after(colors());else article.append(colors());
  const motionCopy=copy('Motion Identity','지붕 위로 떠오르는 달과 고요한 시간','지붕과 달, 한글 레터링이 이루는 원본 조형을 바탕으로 두 가지 반복 모션을 구성했습니다. 먼저 각 형태가 차례로 나타나 하나의 로고로 완성되고, 마지막에는 달의 움직임으로 한옥의 고요함과 여유를 표현합니다. 과도한 회전이나 변형 없이 원본 로고의 형태와 컬러를 유지했습니다.').parentElement;
  article.append(motionCopy,motion('moon','대나무 그린 배경의 흰색 오우가 로고에서 달이 천천히 떠오르는 반복 모션'));
};
})();
