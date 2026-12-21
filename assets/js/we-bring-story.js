window.nwWeBring=(a,copy)=>{
 a.classList.add('bc-selit','bc-wb');
 const style=document.createElement('style');
 style.textContent=`
.bc.bc-wb{width:100%;max-width:1440px;margin-inline:auto;--wb-gap:clamp(12px,1.5vw,24px)}
.bc-wb>.wb-row{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--wb-gap);margin:0 0 var(--wb-gap);width:100%;box-sizing:border-box}
.wb-row>:only-child{grid-column:1/-1}
.wb-row img{display:block;width:100%;height:auto}
@media(min-width:701px){.wb-row img:not(:only-child){aspect-ratio:3/2;object-fit:cover}.wb-row img[src*="0281bd"],.wb-row img[src*="cd5aff"]{aspect-ratio:16/9}}
.wb-stage{display:grid;place-items:center;aspect-ratio:3/2;background:#fea924;overflow:hidden;color:#323232}
.wb-stage svg{width:35%}
.wb-stage+.wb-stage{background:#323232;color:white;font-size:clamp(20px,3vw,46px);font-weight:600;letter-spacing:-.05em}
.wb-stage span{display:block;overflow:hidden;line-height:1.18em;height:1.18em;color:#fea924}
.wb-stage i{display:block;font-style:normal}
.wb-row .wb-color{background:#fea924;color:#272727;display:flex;align-items:center;justify-content:space-between;gap:12px;border:0;font:500 15px Pretendard,sans-serif;padding:clamp(22px,3.5vw,54px);cursor:pointer}
.wb-row .wb-color+.wb-color{background:#323232;color:white}
.wb-color small{font:inherit;font-size:14px}
.wb-color:hover small{text-decoration:underline}
@media(max-width:700px){.bc.bc-wb>.wb-row{grid-template-columns:1fr}.wb-stage+.wb-stage{font-size:7vw}}
@media(prefers-reduced-motion:no-preference){
.wb-run .wb-stage i{animation:wb-type 6s infinite cubic-bezier(.7,0,.2,1)}
.wb-run .wb-stage svg{animation:wb-pop 3s infinite}
.wb-run .wb-color{animation:wb-swipe .85s both}
.wb-run .wb-color+.wb-color{animation-delay:.15s}
@keyframes wb-pop{0%,65%,100%{transform:none}74%{transform:scale(.9,1.08)}85%{transform:scale(1.1,.94)}}
@keyframes wb-type{0%,25%{transform:none}33%,58%{transform:translateY(-100%)}66%,91%{transform:translateY(-200%)}100%{transform:translateY(-300%)}}
@keyframes wb-swipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
}`;a.append(style);
 const row=html=>{const d=document.createElement('div');d.className='wb-row';d.innerHTML=html;a.append(d);return d};
 const images=["1ea9d679d2bba.png","089fe195a5ec3.png","e84e686793346.png","03fc9885ecd5a.jpeg","05bdf92f6c450.png","68ac1639c209e.png","72f57132702ed.png","cb5ad87f6925b.png","fcb05828398e7.png","be21e71cad89e.png","f1f13adc16377.jpeg","d620cc8d47ae4.png","20558166755fe.png","0281bd8118f14.png","cd5aff497ed3f.png","bac3c2462a504.jpeg","457f81276b2ae.png","8761becff6146.png","08c08d390b5b0.png","c647a385bf724.png","dbbead98c56e8.png","3f93eb5ff0db9.png"];
 const photo=(...items)=>row(items.map(([i,alt])=>'<img loading="lazy" decoding="async" alt="'+alt+'" src="https://cdn.imweb.me/upload/S2023030963558ef55ba8e/'+images[i]+'">').join(''));
 copy('Overview','한국에서 처음 차를 구하는 사람에게','한국에 막 도착해 출퇴근할 차를 구한다면 어떤 질문부터 떠오를까요?\n면허증 외에 어떤 서류가 필요한지, 몇 달만 이용할 수 있는지, 문제가 생겼을 때 어디로 연락해야 하는지 궁금할 겁니다.\n위브링은 국내에 거주하는 외국인을 위한 차량 구독·렌탈·매매 서비스입니다.\n브랜드의 첫인상부터 차량을 인도받는 순간까지, 사용자가 다음에 할 일을 쉽게 알아볼 수 있도록 이름과 그래픽, 안내 화면을 함께 설계했습니다.');
 photo([1,'위브링 앱 시작 화면과 차량 모형'],[0,'WE BRING YOUR CAR 옥외 광고']);
 copy('Naming','We bring 뒤에 이어지는 말','영어로 무언가를 가져다준다는 뜻의 bring 앞에 we를 붙였습니다.\n두 단어만으로도 누가 무엇을 해 주는지 짐작할 수 있는 이름입니다.\n광고에서는 뒤에 your car를 붙여 서비스의 역할을 한 문장으로 완성했습니다.');
 row('<div class="wb-stage"><svg viewBox="0 0 104 62" role="img" aria-label="we 심볼"><path fill="#fff" d="M5 31A30 30 0 0 1 46 3Q56 7 70 6C109 2 110 60 72 56Q56 53 45 59A30 30 0 0 1 5 31"/><g fill="none" stroke="#fea924" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"><path d="M25 22.5 32 39.5 40 23 47 39.5 54 22.5M62 32H81C81 18 62 18 62 31Q63 44 78 38"/></g></svg></div><div class="wb-stage"><div aria-label="WE BRING YOUR CAR"><div>WE BRING</div><span aria-hidden="true"><i>YOUR CAR.</i><i>YOUR KEYS.</i><i>YOUR RIDE.</i><i>YOUR CAR.</i></span></div></div>');
 copy('Brand Identity','두 개의 원이 만나 만든 we','w와 e를 감싼 두 원은 가운데가 부드럽게 이어집니다.\n왼쪽 원을 조금 더 크게 그려 두 글자의 폭을 맞추고, bring의 i 위에도 둥근 점을 남겼습니다.\n작은 앱 아이콘에서는 we만으로 이름을 떠올릴 수 있고, 공간에서는 두 사람이 함께 들 수 있는 크기로 심볼을 키웠습니다.');
 photo([2,'두 사람이 함께 든 we 심볼'],[8,'입체로 만든 위브링 심볼']);
 copy('Color System','멀리서 보이는 오렌지, 가까이서 읽는 차콜','오렌지는 멀리서도 알아보기 쉽도록 부스 상단과 간판에 넓게 사용했습니다.\n화면 안에서는 차량 사진과 조건을 먼저 살펴볼 수 있게 흰 여백을 두고, 다음 단계로 넘어가는 버튼에 오렌지를 모았습니다.\n차량 정보와 계약 조건은 차콜로 또렷하게 구분했습니다.');
 const palette=row('<button class="wb-color" type="button" title="색상 코드 복사">Orange<small>#FEA924</small></button><button class="wb-color" type="button" title="색상 코드 복사">Charcoal<small>#323232</small></button>');
 for(const b of palette.children){const code=b.lastChild.textContent;b.onclick=async()=>{try{await navigator.clipboard.writeText(code);b.lastChild.textContent='복사 완료';setTimeout(()=>b.lastChild.textContent=code,1200)}catch{window.prompt('색상 코드 복사',code)}}}
 photo([5,'반투명 명함의 로고와 정보 배치'],[11,'오렌지색 브랜드 서식과 봉투']);
 copy('Service Design','서류 제출부터 차량 인도까지','차를 고른 다음에는 서류 제출과 심사, 결제, 차량 인도가 이어집니다.\n익숙하지 않은 언어로 이 과정을 따라가는 사람에게는 지금 어느 단계에 있는지가 중요합니다.\n차량을 비교하는 화면에는 사진과 가격을 모으고, 신청 화면에서는 입력할 항목과 확인할 내용을 순서대로 나눴습니다.');
 photo([3,'차량 선택과 계약 정보를 담은 위브링 앱']);photo([13,'앱에서 차량을 탐색하는 과정'],[14,'이용 신청과 정보 확인 화면']);
 copy('Application','열쇠와 서류를 한자리에서','차량을 건네받는 날에는 작은 열쇠와 여러 장의 안내문이 함께 오갑니다.\n보관할 서류는 한 묶음으로 정리하고, 봉투와 안내 카드에 같은 색과 로고를 반복했습니다.\n휴대폰을 내려놓은 뒤에도 앱에서 보던 이름을 손에 든 물건에서 다시 찾을 수 있습니다.');
 photo([9,'차량 키와 안내 인쇄물'],[10,'위브링 인도 키트 구성']);
 copy('Space','행사장에서 상담 공간까지','전시장에서는 통로 쪽으로 로고를 높이 걸고, 그 아래에 휴대폰 화면과 차량을 나란히 놓았습니다.\n방문자가 멀리서는 브랜드 이름을, 가까이에서는 서비스를 이용하는 방법을 읽을 수 있는 배치입니다.');
 photo([4,'위브링 전시 부스'],[12,'로고를 적용한 상담 공간']);
 const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('wb-run',e.isIntersecting)));
 a.querySelectorAll('.wb-row').forEach(d=>io.observe(d));
}