/* Public portfolio UI. Source records remain unchanged. */
(() => {
  'use strict';
  const root = document.querySelector('[data-works-root]');
  if (!root) return;
  const initialView = root.cloneNode(true);
  const hub = window.NW_PORTFOLIO_HUB;
  // One cache-busting recovery per navigation; never bypass the visibility gate.
  const retryKey = 'nw_load_retry';
  const reloadFresh = () => { const url = new URL(location.href); url.searchParams.set(retryKey, String(Date.now())); location.replace(url.href); };
  const recoverOnce = () => { if (new URL(location.href).searchParams.has(retryKey)) return false; reloadFresh(); return true; };
  const clearRecovery = () => { const url = new URL(location.href); if(url.searchParams.has(retryKey)){url.searchParams.delete(retryKey);history.replaceState(history.state,'',url.href);} };
  let catalog = window.NW_PORTFOLIO_CATALOG;
  const INDEX_PATH = '/portfolio.html';
  const DETAIL_PATH = '/portfolio-detail.html';
  const projectGuides = {
    branding: { href: '/branding-projects.html', title: '브랜드 구축·리브랜딩' },
    website: { href: '/website-projects.html', title: '웹사이트·커머스' },
    system: { href: '/system-projects.html', title: '업무 시스템' },
    package: { href: '/package-projects.html', title: '패키지·제품 출시' },
    content: { href: '/content-projects.html', title: '콘텐츠 디자인' },
    editorial: { href: '/editorial-projects.html', title: '편집·IR 디자인' },
    exhibition: { href: '/exhibition-projects.html', title: '엑시비션 디자인' },
    company: { href: '/company-build-projects.html', title: '컴퍼니 빌드' },
    service: { href: '/service-creation-projects.html', title: '서비스 크리에이팅' },
    operation: { href: '/ongoing-projects.html', title: '브랜드·디지털 지속 운영' }
  };
  const PAGE_SIZE = 24;
  // Load statistics only for a successfully opened project, not card impressions.
  function activateStats(host,id,item={}){
    if(!host||!id)return;
    window.dispatchEvent(new CustomEvent('nw:journey-work',{detail:{id}}));
    host.dataset.nwStatsWork=id;const previous=host.querySelector('.nw-portfolio-stats');previous?._likeController?.abort();previous?.remove();
    import('/assets/js/portfolio-stats.js?v=20261224.report1').then(stats=>{
      if(host.isConnected&&host.dataset.nwStatsWork===id)stats.mountPortfolioStats(host,id,item);
    }).catch(error=>console.warn('[Portfolio stats] module unavailable',error.message));
  }
  // Package portfolio renewal: one cover per project; append alternate visuals to photos.
  // Descriptive names are provisional where an exact brand name is not yet supplied.
  const packageCDN = '/assets/images/package/261218/';
  const packagePhoto = file => /^https?:\/\//i.test(file) || file.startsWith("/") ? file : packageCDN + file;
  const packageProjects = [
{
  "id": "healthd",
  "title": "헬씨드 비오틴 판토텐산",
  "photos": [
    "https://cdn.imweb.me/upload/S2023030963558ef55ba8e/ecd36ff1896a8.png"
  ],
  "feature": "브랜드 컬러와 제품 정보의 위계를 정리한 건강기능식품 패키지",
  "keywords": [
    "Healthd",
    "헬씨드",
    "비오틴",
    "판토텐산"
  ],
  "details": {
    "brand": "Healthd 헬씨드",
    "product": "비오틴 판토텐산",
    "form": "단상자",
    "description": [
      "화이트 바탕과 선명한 그린 컬러로 제품의 정보를 구분했습니다.",
      "제품명, 주요 정보, 브랜드 요소가 읽기 쉽게 이어지도록 배치했습니다."
    ],
    "palette": [
      "#FFFFFF",
      "#91B842",
      "#426D19"
    ]
  }
},
  {
    "id": "hollys",
    "title": "할리스 바닐라 딜라이트 스틱",
    "photos": [
      "09.webp"
    ],
    "keywords": [
      "HOLLYS 바닐라 딜라이트"
    ],
    "details": {
      "brand": "할리스",
      "product": "바닐라 딜라이트 스틱",
      "form": "단상자 · 스틱",
      "description": [
        "할리스 바닐라 딜라이트를 한 잔씩 즐기는 스틱커피입니다.",
        "바닐라의 부드러운 풍미를 골드 톤으로 표현했습니다.",
        "앞면의 숫자 30은 한 상자에 든 스틱 수를 알려 줍니다.",
        "낱개로도 맛을 구분하도록 스틱에 이름을 길게 넣었습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "2도 (골드·브라운)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#E5A747",
        "#74421F",
        "#B3232A"
      ]
    },
    "feature": "한 잔씩 타서 즐기는 바닐라 커피 30포"
  },
  {
    "id": "gong-cha",
    "title": "Gongcha 공차 우유 앙빵",
    "photos": [
      "03.webp"
    ],
    "keywords": [
      "Gongcha 공차우유앙빵"
    ],
    "details": {
      "brand": "Gongcha 공차",
      "product": "우유 앙빵",
      "form": "단상자",
      "description": [
        "공차 우유 앙빵은 속재료가 다른 세 가지 빵입니다.",
        "빵을 반으로 갈라 안에 든 앙금을 보여 줍니다.",
        "단면의 색을 상자 아래쪽 띠에도 이어 썼습니다.",
        "공차 로고 아래에서 원하는 맛을 골라 볼 수 있습니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "palette": [
        "#F5EDDF",
        "#956138",
        "#B32232"
      ]
    },
    "feature": "세 가지 앙금을 골라 즐기는 우유 앙빵"
  },
  {
    "id": "package-drink-20261217",
    "title": "연세대학교 연세생활건강 헬씨드 캔위드",
    "photos": [
      "25.webp"
    ],
    "keywords": [
      "연세대학교 연세생활건강 헬씨드 캔위드"
    ],
    "details": {
      "brand": "연세대학교 연세생활건강",
      "product": "헬씨드 캔위드",
      "form": "캡형 음료팩",
      "description": [
        "캔위드는 한 팩씩 마시는 헬씨드 균형영양식입니다.",
        "상단에 뚜껑을 단 음료팩으로 휴대성을 살렸습니다.",
        "흰 바탕에 짙은 파란색으로 이름을 크게 썼습니다.",
        "팩을 손에 들어도 위쪽의 제품명이 잘 보입니다."
      ],
      "material": "음료팩용 복합 원지",
      "print": "4도 (CMYK)",
      "finish": "외면 보호 코팅",
      "palette": [
        "#244982",
        "#ECF2FA",
        "#162B54"
      ]
    },
    "feature": "한 팩씩 마시는 균형영양식"
  },
  {
    "id": "package-hollys-vanilla-tumbler",
    "title": "할리스 바닐라 딜라이트 텀블러 기프트",
    "photos": [
      "07.webp"
    ],
    "keywords": [
      "HOLLYS VANILLA DELIGHT"
    ],
    "details": {
      "brand": "할리스",
      "product": "바닐라 딜라이트 텀블러 기프트",
      "form": "선물 상자",
      "description": [
        "바닐라 딜라이트와 텀블러를 함께 담은 선물 세트입니다.",
        "상자에 창을 내어 텀블러의 색과 모양을 보여 줍니다.",
        "창 옆에는 커피 한 잔을 담아 구성품을 소개했습니다.",
        "포장을 열지 않아도 선물의 구성을 알 수 있습니다."
      ],
      "material": "백판지 · 투명 PET 창",
      "print": "4도 (CMYK)",
      "finish": "창 접착 · 무광 코팅",
      "palette": [
        "#C69C70",
        "#F3E8D8",
        "#A8272F"
      ]
    },
    "feature": "바닐라 커피와 전용 텀블러를 담은 선물세트"
  },
  {
    "id": "package-261218-b21",
    "title": "연세대학교 키즈텐 밀크",
    "photos": [
      "b21.webp"
    ],
    "keywords": [
      "연세대학교 키즈텐 밀크"
    ],
    "details": {
      "brand": "연세대학교",
      "product": "키즈텐 밀크",
      "form": "단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "description": [
        "어린이를 위한 연세대학교 키즈텐 밀크입니다.",
        "우유를 떠올리는 흰색을 제품명 뒤에 남겼습니다.",
        "파란 테두리로 밀크 제품을 구분했습니다.",
        "아이에게 익숙한 캐릭터를 상자 아래에 모았습니다."
      ],
      "palette": [
        "#A9CCE9",
        "#FAFEFF",
        "#365C86"
      ]
    },
    "feature": "어린이를 위한 키즈텐 밀크 음료"
  },
  {
    "id": "package-cold-brew-20261217",
    "title": "할리스 콜드브루",
    "photos": [
      "05.webp"
    ],
    "keywords": [
      "HOLLYS COLD BREW"
    ],
    "details": {
      "brand": "할리스",
      "product": "콜드브루",
      "form": "보틀 라벨",
      "description": [
        "할리스 콜드브루 커피원액의 보틀 패키지입니다.",
        "차갑게 내린 커피의 인상을 짙은 청색에 담았습니다.",
        "갈색 병 위에서 붉은 왕관 로고가 도드라집니다.",
        "녹색 디카페인과 나란히 두면 색으로 구분됩니다."
      ],
      "material": "백색 PP 라벨",
      "print": "2도 (네이비·레드)",
      "finish": "무광 라미네이팅",
      "palette": [
        "#1C293C",
        "#B52A39",
        "#E8E5DD"
      ]
    },
    "feature": "차갑게 추출해 취향껏 희석하는 커피 원액"
  },
  {
    "id": "package-261218-b23",
    "title": "연세대학교 연세생활건강 키즈텐 어린이 종합비타민 미네랄",
    "photos": [
      "b23.webp"
    ],
    "keywords": [
      "연세대학교연세생활건강 키즈텐 어린이 종합비타민 미네랄"
    ],
    "details": {
      "brand": "연세대학교 연세생활건강",
      "product": "키즈텐 어린이 종합비타민 미네랄",
      "form": "단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "description": [
        "키즈텐의 어린이용 종합비타민 미네랄입니다.",
        "밀크 제품과 같은 캐릭터로 시리즈를 연결했습니다.",
        "연두색 풀밭이 비타민 제품을 구분하는 표식입니다.",
        "보호자가 성분을 읽기 쉽도록 이름 주변을 비웠습니다."
      ],
      "palette": [
        "#B3D347",
        "#FFFFF5",
        "#254581"
      ]
    },
    "feature": "비타민과 미네랄을 함께 담은 어린이 영양제"
  },
  {
    "id": "package-261218-b04",
    "title": "HOLLYS COFFEE 할리스 바닐라 딜라이트 에디션",
    "photos": [
      "b04.webp"
    ],
    "keywords": [
      "HOLLYSCOFFEE 바닐라딜라이트 에디션"
    ],
    "details": {
      "brand": "HOLLYS COFFEE 할리스",
      "product": "바닐라 딜라이트 에디션",
      "form": "선물 상자",
      "material": "합지용 인쇄지 · 보드지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "할리스 바닐라 딜라이트의 에디션 패키지입니다.",
        "바닐라의 부드러운 풍미를 따뜻한 골드로 표현했습니다.",
        "세로 띠에 커피 잔을 담아 음료의 인상을 살렸습니다.",
        "넓은 상자에서도 잔과 로고가 먼저 눈에 들어옵니다."
      ],
      "palette": [
        "#DF9640",
        "#FFF2DA",
        "#A9252B"
      ]
    },
    "feature": "바닐라의 부드러운 풍미를 담은 홈카페 에디션"
  },
  {
    "id": "package-261218-26",
    "title": "연세대학교 연세생활건강 어린이 루테인 비타민A 플러스",
    "photos": [
      "26.webp"
    ],
    "keywords": [
      "연세대학교연세생활건강 어린이 루테인 비타민A 플러스"
    ],
    "details": {
      "brand": "연세대학교 연세생활건강",
      "product": "어린이 루테인 비타민A 플러스",
      "form": "단상자 · 스틱",
      "description": [
        "어린이용 루테인과 비타민 A를 한 포에 담았습니다.",
        "상자 앞면에 두 성분을 함께 표시했습니다.",
        "아이들은 파란 테두리와 캐릭터로 제품을 알아봅니다.",
        "개별 스틱에도 같은 캐릭터를 세로로 배치했습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#405B9A",
        "#EFF3FF",
        "#F5D345"
      ]
    },
    "feature": "루테인과 비타민 A를 한 포에 담은 어린이 제품"
  },
  {
    "id": "hollys-coffee-home",
    "title": "할리스 마이 홈 카페 에디션",
    "photos": [
      "06.webp"
    ],
    "keywords": [
      "HOLLYS MY HOME CAFE EDITION"
    ],
    "details": {
      "brand": "할리스",
      "product": "마이 홈 카페 에디션",
      "form": "손잡이형 선물 상자",
      "description": [
        "집에서 즐기는 할리스 홈카페 선물 세트입니다.",
        "손잡이와 상자를 한 가지 하늘색으로 연결했습니다.",
        "커피 잔을 닮은 도형을 측면까지 이어 그렸습니다.",
        "선물을 들고 이동할 때도 옆면의 패턴이 보입니다."
      ],
      "material": "합지용 인쇄지 · 골판지",
      "print": "2도 (블루·네이비)",
      "finish": "무광 라미네이팅",
      "palette": [
        "#AEBFDB",
        "#253D70",
        "#EDD2A2"
      ]
    },
    "feature": "집에서 즐기는 할리스 커피 선물세트"
  },
  {
    "id": "package-261218-b17",
    "title": "동원 훈제연어 페퍼스테이크",
    "photos": [
      "b17.webp"
    ],
    "keywords": [
      "동원 동원 훈제연어 페퍼스테이크"
    ],
    "details": {
      "brand": "동원",
      "product": "훈제연어 페퍼스테이크",
      "form": "가로형 단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "유광 코팅",
      "description": [
        "동원의 훈제연어 페퍼스테이크 패키지입니다.",
        "잘 구운 연어의 결이 보이는 사진을 골랐습니다.",
        "검은 접시 위로 연어의 주황빛이 선명해집니다.",
        "제품명 아래에 완성된 한 접시를 함께 보여 줍니다."
      ],
      "palette": [
        "#3D1E18",
        "#BF5127",
        "#F0D6A4"
      ]
    },
    "feature": "후추로 풍미를 더한 100g 훈제연어 스테이크"
  },
  {
    "id": "package-toylub",
    "title": "토일럽 오일 & 젤",
    "photos": [
      "toylub.webp"
    ],
    "keywords": [
      "토일럽",
      "TOYLUB",
      "오일",
      "젤",
      "듀얼 펌프"
    ],
    "feature": "오일과 젤을 한 병에 나눠 담은 듀얼 펌프",
    "details": {
      "brand": "토일럽",
      "product": "오일 & 젤",
      "form": "단상자 · 듀얼 펌프 용기",
      "material": "백판지 · 백색 PP 라벨",
      "print": "2도 (라이트 블루·블루)",
      "finish": "무광 라미네이팅",
      "description": [
        "상자 앞면에 두 갈래로 나뉜 펌프의 윤곽을 그려 한 병에 두 제형이 담긴 구조를 보여줍니다.",
        "용기 위쪽에는 각 펌프의 위치에 맞춰 Oil과 Gel을 나란히 표기했습니다.",
        "상자 옆면에는 TOYLUB의 알파벳을 흩어 놓아 장난스러운 인상을 더했습니다.",
        "연한 하늘색 위에 흰색과 파란색 글자를 번갈아 배치해 패턴에 리듬을 주었습니다."
      ],
      "palette": [
        "#C8DCF0",
        "#7198C4",
        "#F5F7FB"
      ]
    }
  },
  {
    "id": "package-261218-27",
    "title": "연세대학교 연세생활건강 헬씨드 초임계 알티지 오메가3",
    "photos": [
      "27.webp"
    ],
    "keywords": [
      "연세대학교연세생활건강 헬씨드 초임계 알티지 오메가3"
    ],
    "details": {
      "brand": "연세대학교 연세생활건강",
      "product": "헬씨드 초임계 알티지 오메가3",
      "form": "단상자",
      "description": [
        "헬씨드 초임계 알티지 오메가3 패키지입니다.",
        "금빛 캡슐을 그려 내용물의 형태를 보여 줍니다.",
        "캡슐에서 따온 주황색을 아래쪽 띠에 이어 썼습니다.",
        "푸른색 루테인 제품과 함께 두어도 구분됩니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "palette": [
        "#F9FAF5",
        "#F2AF2F",
        "#533827"
      ]
    },
    "feature": "초임계 추출 방식의 알티지 오메가3 캡슐"
  },
  {
    "id": "package-261218-8",
    "title": "할리스 디카페인 커피원액",
    "photos": [
      "08.webp"
    ],
    "keywords": [
      "HOLLYS 디카페인 커피원액"
    ],
    "details": {
      "brand": "할리스",
      "product": "디카페인 커피원액",
      "form": "보틀 라벨",
      "description": [
        "할리스의 디카페인 커피원액입니다.",
        "일반 콜드브루와 구분하도록 짙은 녹색을 썼습니다.",
        "라벨 중앙에 DECAF를 크게 밝혔습니다.",
        "바로 아래에는 한글로도 디카페인을 표시했습니다."
      ],
      "material": "백색 PP 라벨",
      "print": "2도 (딥그린·레드)",
      "finish": "무광 라미네이팅",
      "palette": [
        "#193C32",
        "#A62732",
        "#E6DED1"
      ]
    },
    "feature": "카페인을 줄인 디카페인 콜드브루 원액"
  },
  {
    "id": "package-261218-b24",
    "title": "연세대학교 연세생활건강 헬씨드 초임계 루테인 아스타잔틴",
    "photos": [
      "b24.webp"
    ],
    "keywords": [
      "연세대학교연세생활건강 헬씨드 초임계 루테인 아스타잔틴"
    ],
    "details": {
      "brand": "연세대학교 연세생활건강",
      "product": "헬씨드 초임계 루테인 아스타잔틴",
      "form": "단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "부분 유광 코팅",
      "description": [
        "헬씨드의 초임계 루테인 아스타잔틴 제품입니다.",
        "두 원료의 이름을 앞면에서 함께 읽도록 나눴습니다.",
        "푸른 캡슐 그림으로 내용물의 형태를 보여 줍니다.",
        "같은 시리즈의 주황색 오메가3와 색으로 구분합니다."
      ],
      "palette": [
        "#FAFBFD",
        "#3979B9",
        "#223859"
      ]
    },
    "feature": "루테인과 아스타잔틴을 한 캡슐에"
  },
  {
    "id": "package-261218-10",
    "title": "할리스 아메리카노 선물세트",
    "photos": [
      "10.webp"
    ],
    "keywords": [
      "HOLLYS 아메리카노 선물세트"
    ],
    "details": {
      "brand": "할리스",
      "product": "아메리카노 선물세트",
      "form": "선물 상자",
      "description": [
        "할리스 아메리카노를 담은 가로형 선물 세트입니다.",
        "검은 상자로 블랙커피의 진한 인상을 살렸습니다.",
        "한쪽에 원두 모양을 반복해 리본처럼 둘렀습니다.",
        "반대편의 붉은 왕관이 할리스 커피임을 알려 줍니다."
      ],
      "material": "합지용 인쇄지 · 골판지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "palette": [
        "#252424",
        "#D6BCA8",
        "#933533"
      ]
    },
    "feature": "한 잔씩 나눠 즐기는 아메리카노 선물세트"
  },
  {
    "id": "package-261218-b22",
    "title": "연세대학교 연세생활건강 샤인미 리포좀 글루타치온 화이트",
    "photos": [
      "b22.webp"
    ],
    "keywords": [
      "연세대학교연세생활건강 샤인미 리포좀 글루타치온 화이트"
    ],
    "details": {
      "brand": "연세대학교 연세생활건강",
      "product": "샤인미 리포좀 글루타치온 화이트",
      "form": "단상자 · 스틱",
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "단상자 부분 UV",
      "description": [
        "샤인미 리포좀 글루타치온 화이트 스틱입니다.",
        "리포좀을 감싸는 막을 겹겹의 원으로 표현했습니다.",
        "긴 원료명은 두 줄로 나눠 한눈에 읽히게 했습니다.",
        "한 포에도 상자와 같은 연한 청색을 적용했습니다."
      ],
      "palette": [
        "#F8FAFF",
        "#9DC5E7",
        "#47648A"
      ]
    },
    "feature": "한 포씩 챙기는 리포좀 글루타치온"
  },
  {
    "id": "package-261218-38",
    "title": "헬씨드 관절업옵티MSM2000",
    "photos": [
      "38.webp"
    ],
    "keywords": [
      "헬씨드 관절업옵티MSM2000"
    ],
    "details": {
      "brand": "헬씨드",
      "product": "관절업옵티MSM2000",
      "form": "단상자 · 원통형 용기",
      "description": [
        "헬씨드의 관절업옵티 MSM 2000 패키지입니다.",
        "관절 그림에서 해당 부위를 붉은색으로 짚었습니다.",
        "그 옆에 원료명 MSM과 숫자 2000을 함께 놓았습니다.",
        "상자를 벗겨도 병에서 같은 정보를 확인할 수 있습니다."
      ],
      "material": "백판지 · PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#192C48",
        "#F7F5F3",
        "#AA303D"
      ]
    },
    "feature": "MSM을 담은 관절 건강용 영양제"
  },
  {
    "id": "package-261218-c11",
    "title": "가평잣만주 잣만주 선물세트",
    "photos": [
      "c11.webp"
    ],
    "feature": "가평 특산물인 잣을 넣은 지역 간식",
    "keywords": [
      "가평잣만주"
    ],
    "details": {
      "brand": "가평잣만주",
      "product": "잣만주 선물세트",
      "form": "덮개형 상자 · 쇼핑백",
      "material": "보드지 · 종이 쇼핑백",
      "print": "1도 (브라운)",
      "finish": "무광 합지",
      "description": [
        "가평의 특산물인 잣을 담은 만주 선물세트입니다.",
        "둥근 만주 곁에 잣을 그려 재료를 소개했습니다.",
        "짙은 색의 받침과 흰 뚜껑으로 선물 상자를 구성했습니다.",
        "쇼핑백에도 그림을 이어 받아 지역 이름을 알립니다."
      ],
      "palette": [
        "#E9E2D6",
        "#47382E",
        "#97734A"
      ]
    }
  },
  {
    "id": "package-261218-c15",
    "title": "흑생 흑삼 선물세트",
    "photos": [
      "c15.webp"
    ],
    "feature": "병과 파우치로 구성한 흑삼 선물세트",
    "keywords": [
      "흑생"
    ],
    "details": {
      "brand": "흑생",
      "product": "흑삼 선물세트",
      "form": "선물 상자 · 병 · 파우치",
      "material": "보드지 · 유리병 · 복합 필름",
      "print": "2도 (검정·레드)",
      "finish": "은박 · 무광 합지",
      "description": [
        "흑삼을 병과 파우치에 나눠 담은 선물세트입니다.",
        "먹이 번지듯 그린 산수로 흑삼의 짙은 빛을 담았습니다.",
        "흰 붓글씨 곁에는 붉은 인장을 찍었습니다.",
        "병과 파우치에도 같은 산세가 이어집니다."
      ],
      "palette": [
        "#21201E",
        "#9E322F",
        "#C4A375"
      ]
    }
  },
  {
    "id": "package-261218-c09",
    "title": "sn2fruit 스노베리 냉동 딸기",
    "photos": [
      "c09.webp"
    ],
    "feature": "한 봉에 1kg을 담은 냉동 딸기",
    "keywords": [
      "sn2fruit Frozen Strawberry스노베리"
    ],
    "details": {
      "brand": "sn2fruit",
      "product": "스노베리 냉동 딸기",
      "form": "지퍼형 스탠드 파우치",
      "material": "냉동용 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "스노베리는 딸기를 담은 냉동 과일 제품입니다.",
        "분홍색 하늘 아래 눈이 쌓인 언덕을 그렸습니다.",
        "흰 눈 위의 빨간 딸기로 과일과 보관 방식을 알립니다.",
        "상단에는 다시 닫을 수 있는 지퍼를 적용했습니다."
      ],
      "palette": [
        "#ED8288",
        "#FFF5ED",
        "#386336"
      ]
    }
  },
  {
    "id": "package-261218-c06",
    "title": "GENDFOCUS GF 마이크로바이옴 밸런스",
    "photos": [
      "c06.webp"
    ],
    "feature": "마이크로바이옴 밸런스와 스포어 프로 2종",
    "keywords": [
      "GENDFOCUS GF 마이크로비옴밸런스"
    ],
    "details": {
      "brand": "GENDFOCUS",
      "product": "GF 마이크로바이옴 밸런스",
      "form": "단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "부분 UV",
      "description": [
        "GF 마이크로바이옴 밸런스와 스포어 프로입니다.",
        "작은 면이 모여 하나의 고리를 이루도록 그렸습니다.",
        "파랑과 주황으로 두 제품을 멀리서도 구분했습니다.",
        "아래쪽 아이콘에는 제품별 주요 정보를 모았습니다."
      ],
      "palette": [
        "#F6F7F9",
        "#3679AC",
        "#DF7928"
      ]
    }
  },
  {
    "id": "package-261218-c14",
    "title": "순창메주 전통 메주",
    "photos": [
      "c14.webp"
    ],
    "feature": "콩으로 빚은 순창의 장 담그기용 메주",
    "keywords": [
      "순창메주"
    ],
    "details": {
      "brand": "순창메주",
      "product": "전통 메주",
      "form": "단상자",
      "material": "백판지",
      "print": "2도 (브라운·검정)",
      "finish": "무광 코팅",
      "description": [
        "전통 장을 담글 때 쓰는 순창 메주입니다.",
        "끈에 매달아 말리는 메주의 모습을 선으로 그렸습니다.",
        "콩을 닮은 담갈색을 상자 옆면까지 둘렀습니다.",
        "정면의 세로 글씨와 그림 사이에 여백을 남겼습니다."
      ],
      "palette": [
        "#EEE5D7",
        "#896948",
        "#302A23"
      ]
    }
  },
  {
    "id": "package-261218-c08",
    "title": "PUREPULSE Cold Pressed Juice",
    "photos": [
      "c08.webp"
    ],
    "feature": "원재료의 빛깔이 드러나는 착즙 주스 5종",
    "keywords": [
      "PUREPULSE"
    ],
    "details": {
      "brand": "PUREPULSE",
      "product": "Cold Pressed Juice",
      "form": "투명 보틀 · 라벨",
      "material": "PET 병 · 백색 PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "라벨 무광 코팅",
      "description": [
        "과일과 채소의 색을 그대로 보여 주는 착즙 주스입니다.",
        "투명한 병 자체가 다섯 가지 맛을 구분합니다.",
        "흰 라벨 가운데에는 원재료를 가는 선으로 그렸습니다.",
        "색이 비슷한 주스도 그림을 보고 고를 수 있습니다."
      ],
      "palette": [
        "#BC3531",
        "#AEB853",
        "#FBF5EB"
      ]
    }
  },
  {
    "id": "package-261218-c05",
    "title": "FLURE Blending Flower Tea",
    "photos": [
      "c05.webp"
    ],
    "feature": "꽃을 블렌딩한 개별 포장 차 세트",
    "keywords": [
      "FLURE BLENGING FLOWER TEA"
    ],
    "details": {
      "brand": "FLURE",
      "product": "Blending Flower Tea",
      "form": "선물 상자 · 개별 봉투",
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "상자 무광 코팅",
      "description": [
        "꽃을 블렌딩한 플루르의 차 선물 세트입니다.",
        "상자 아래에 꽃이 피어나는 풍경을 그렸습니다.",
        "짙은 녹색 바탕 위에 가는 꽃잎 윤곽이 드러납니다.",
        "차 한 봉에도 같은 풍경을 작게 담았습니다."
      ],
      "palette": [
        "#315653",
        "#E1EBE6",
        "#819F92"
      ]
    }
  },
  {
    "id": "package-261218-d00",
    "title": "agosto MOSCATO",
    "photos": [
      "d00.webp"
    ],
    "feature": "보틀과 파우치, 컵으로 만나는 모스카토",
    "keywords": [
      "agosto"
    ],
    "details": {
      "brand": "agosto",
      "product": "MOSCATO",
      "form": "보틀 · 파우치 · 컵",
      "material": "투명 라벨 · 복합 필름",
      "print": "1도 (블랙)",
      "finish": "라벨 무광 코팅",
      "description": [
        "모스카토 한 병과 한 잔을 야자수 그림으로 연결했습니다.",
        "보틀과 파우치에는 풍경을 가는 사각 틀 안에 담았습니다.",
        "투명한 병에서는 선 사이로 내용물이 비칩니다.",
        "작은 컵에는 야자수 한 그루만 남겨 곡면에서도 그림이 한눈에 들어옵니다."
      ],
      "palette": [
        "#F5F4EF",
        "#33322D",
        "#A4A49B"
      ]
    }
  },
  {
    "id": "package-261218-d01",
    "title": "ANTI-VIRUS Screen Protector",
    "photos": [
      "d01.webp"
    ],
    "feature": "스마트폰 화면에 부착하는 보호 필름",
    "keywords": [
      "ANTI VIRUS Screen Protector"
    ],
    "details": {
      "brand": "ANTI-VIRUS",
      "product": "Screen Protector",
      "form": "걸이형 단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "description": [
        "매대에 걸었을 때 보이는 긴 세로 면을 활용했습니다.",
        "왼쪽 가장자리에 제품명을 세로로 세웠습니다.",
        "중앙에는 휴대폰과 필름을 겹쳐 부착 위치를 보여줍니다.",
        "하늘색과 흰색, 보라색 배경으로 제품을 구분했습니다."
      ],
      "palette": [
        "#B4CDEB",
        "#8C69AC",
        "#F8F7FA"
      ]
    }
  },
  {
    "id": "package-261218-d02",
    "title": "CARFOOD 버거볼",
    "photos": [
      "d02.webp"
    ],
    "feature": "한 손에 들고 먹는 컵 타입 버거볼",
    "keywords": [
      "CARFOOD 버거볼"
    ],
    "details": {
      "brand": "CARFOOD",
      "product": "버거볼",
      "form": "뚜껑형 컵",
      "material": "식품용 코팅지",
      "print": "4도 (CMYK)",
      "finish": "외면 무광 코팅",
      "description": [
        "손에 들면 컵 아래쪽이 가려지는 점을 고려했습니다.",
        "뚜껑 바로 아래에 버거 그림과 제품명을 모았습니다.",
        "컵을 돌려도 재료 그림이 이어지도록 옆면까지 활용했습니다.",
        "브라운과 옐로로 맛을 구분해 주문한 메뉴를 찾기 쉽게 했습니다."
      ],
      "palette": [
        "#D99447",
        "#703823",
        "#FFF4DE"
      ]
    }
  },
  {
    "id": "package-261218-d03",
    "title": "CHAPTER 베이커리 세트",
    "photos": [
      "d03.webp"
    ],
    "feature": "커피와 구움과자를 함께 담는 테이크아웃 세트",
    "keywords": [
      "CHAPTER"
    ],
    "details": {
      "brand": "CHAPTER",
      "product": "베이커리 세트",
      "form": "손잡이 상자 · 트레이 · 컵",
      "material": "식품용 판지 · 컵지",
      "print": "1도 (브라운)",
      "finish": "트레이 내유 처리",
      "description": [
        "크루아상 한 개와 긴 파운드케이크에 필요한 포장 크기가 다릅니다.",
        "파운드케이크는 낮은 트레이에 담아 윗면의 아이싱을 드러냈습니다.",
        "여러 개를 담는 상자는 윗면을 접어 손잡이로 연결했습니다.",
        "갈색 바탕에 흰 글자를 남겨 컵과 상자를 한 세트로 묶었습니다."
      ],
      "palette": [
        "#645247",
        "#E4DACB",
        "#39291E"
      ]
    }
  },
  {
    "id": "package-261218-d04",
    "title": "COCO'S MATCHA",
    "photos": [
      "d04.webp"
    ],
    "feature": "말차 음료와 말차 파우더를 아우르는 카페 시리즈",
    "keywords": [
      "COCO'S MATCHA"
    ],
    "details": {
      "brand": "COCO'S",
      "product": "MATCHA",
      "form": "컵 · 지퍼 파우치",
      "material": "컵지 · 복합 필름",
      "print": "2도 (핑크·그린)",
      "finish": "파우치 무광 라미네이팅",
      "description": [
        "말차의 초록빛이 돋보이도록 분홍색을 짝지었습니다.",
        "투명 컵에는 음료 자체가 배경색이 됩니다.",
        "종이컵에는 작은 잎 모양을 반복해 어느 방향에서도 무늬가 보입니다.",
        "파우치에는 잎을 크게 확대해 제품명 주위를 감쌌습니다."
      ],
      "palette": [
        "#EEABBA",
        "#297D52",
        "#FFF5EF"
      ]
    }
  },
  {
    "id": "package-261218-d05",
    "title": "Demassia Hempseed 커피",
    "photos": [
      "d05.webp"
    ],
    "feature": "햄프시드를 더한 병 커피",
    "keywords": [
      "Demassia Hempseed 커피"
    ],
    "details": {
      "brand": "Demassia",
      "product": "Hempseed 커피",
      "form": "원통형 보틀",
      "material": "미색 라벨지",
      "print": "1도 (블랙)",
      "finish": "라벨 무광 코팅",
      "description": [
        "커피와 햄프시드의 조합을 씨앗 빛깔의 라벨에 담았습니다.",
        "중앙의 가는 선 그림이 원료에 시선을 모읍니다.",
        "병의 둥근 면을 따라 배경 무늬가 이어집니다.",
        "짙은 하단 띠에 제품 정보를 모아 그림과 구분했습니다."
      ],
      "palette": [
        "#BD956E",
        "#33251B",
        "#E9CFAC"
      ]
    }
  },
  {
    "id": "package-261218-d06",
    "title": "FULIM 약산성 고체 클렌징",
    "photos": [
      "d06.webp",
      "d07.webp"
    ],
    "feature": "고체 세정제와 펌프형 클렌저로 구성한 세정 라인",
    "keywords": [
      "FULIM 진정 제어 고체 클렌징 약산성"
    ],
    "details": {
      "brand": "FULIM",
      "product": "약산성 고체 클렌징",
      "form": "단상자 · 펌프 보틀",
      "material": "백판지 · PP 라벨",
      "print": "2도 (올리브·먹색)",
      "finish": "단상자 무광 코팅",
      "description": [
        "고체 제품의 납작한 상자와 긴 펌프 용기를 함께 구성했습니다.",
        "두 상자는 올리브와 아이보리로 바탕을 달리했습니다.",
        "상자 아랫단을 따라 영문 이름을 넓게 배치했습니다.",
        "펌프 용기는 나란히 두었을 때 제품명이 같은 높이에서 읽힙니다."
      ],
      "palette": [
        "#85884B",
        "#F1EAD7",
        "#433F27"
      ]
    }
  },
  {
    "id": "package-261218-d08",
    "title": "GREEDY SCENT",
    "photos": [
      "d08.webp"
    ],
    "feature": "두 가지 크기의 실버 튜브에 담은 향 제품",
    "keywords": [
      "GREEDY SCENT"
    ],
    "details": {
      "brand": "GREEDY",
      "product": "SCENT",
      "form": "튜브 · 단상자",
      "material": "금속 튜브 · 미색 판지",
      "print": "1도 (블랙)",
      "finish": "단상자 무광 코팅",
      "description": [
        "빛을 반사하는 튜브와 빛을 흡수하는 종이의 질감을 대비했습니다.",
        "튜브 중앙에 흰 라벨을 둘러 반사광 속에서도 이름이 읽힙니다.",
        "상자에는 같은 폭의 글줄로 향에 관한 설명을 담았습니다.",
        "작은 동봉 카드에는 이름만 남겨 여백을 넓혔습니다."
      ],
      "palette": [
        "#D4D2CA",
        "#FAF9F5",
        "#232425"
      ]
    }
  },
  {
    "id": "package-261218-d09",
    "title": "MOHB 원두 컬렉션",
    "photos": [
      "d09.webp"
    ],
    "feature": "블렌드별로 골라 담는 커피 원두",
    "keywords": [
      "MOHB"
    ],
    "details": {
      "brand": "MOHB",
      "product": "원두 컬렉션",
      "form": "원두 봉투 · 보틀",
      "material": "복합 필름 · 점착지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "검은 봉투 앞에 여러 블렌드를 구별할 수 있는 색 표지를 붙였습니다.",
        "둥근 테두리 안에 이름과 원두 정보를 모았습니다.",
        "병에서는 투명한 면을 넓게 남겨 볶은 원두의 색이 보입니다.",
        "서로 다른 용량을 비교할 때도 같은 모양의 표지가 기준이 됩니다."
      ],
      "palette": [
        "#1E201F",
        "#355860",
        "#AC693C"
      ]
    }
  },
  {
    "id": "package-261218-d10",
    "title": "Oralift 오랄 케어 세트",
    "photos": [
      "d10.webp"
    ],
    "feature": "휴대용 원형 케이스를 갖춘 구강 관리 세트",
    "keywords": [
      "Oralift"
    ],
    "details": {
      "brand": "Oralift",
      "product": "오랄 케어 세트",
      "form": "싸바리 상자 · 원형 케이스",
      "material": "회색판지 · 표지용 인쇄지",
      "print": "2도 (차콜·브라운)",
      "finish": "은박",
      "description": [
        "보관할 때와 휴대할 때의 형태를 나눠 설계했습니다.",
        "긴 상자에는 가는 곡선을 겹쳐 뚜껑 가장자리로 흐르게 했습니다.",
        "어두운 바탕 위에 밝은 글자를 올려 이름이 먼저 읽힙니다.",
        "원형 케이스는 여닫는 방향에 맞춰 이름을 가운데 놓았습니다."
      ],
      "palette": [
        "#312C28",
        "#926951",
        "#E4E0D7"
      ]
    }
  },
  {
    "id": "package-261218-d11",
    "title": "PUUR PROTEIN BAR",
    "photos": [
      "d11.webp"
    ],
    "feature": "한 개씩 꺼내 먹는 개별 포장 단백질 바",
    "keywords": [
      "PUUR PROTEIN BAR"
    ],
    "details": {
      "brand": "PUUR",
      "product": "PROTEIN BAR",
      "form": "진열 상자 · 낱개 포장",
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "상자 덮개를 세우면 제품 안내판이 됩니다.",
        "세로로 쓴 굵은 이름이 좁은 상자 측면까지 이어집니다.",
        "낱개 포장은 바의 단면과 제품 정보를 양쪽으로 나눴습니다.",
        "상자에서 한 개만 꺼내도 어떤 맛인지 확인할 수 있습니다."
      ],
      "palette": [
        "#FAF9F3",
        "#211C19",
        "#85533C"
      ]
    }
  },
  {
    "id": "package-261218-d13",
    "title": "STHEAPHIN 스테아핀",
    "photos": [
      "https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/d4505e36cb0ba.jpg",
      "d13.webp"
    ],
    "feature": "여섯 정씩 나눠 담은 블리스터 포장",
    "keywords": [
      "STHEAPHIN스테아핀"
    ],
    "details": {
      "brand": "STHEAPHIN",
      "product": "스테아핀",
      "form": "단상자 · 블리스터",
      "material": "백판지 · 알루미늄 포일",
      "print": "2도 (블루·블랙)",
      "finish": "단상자 무광 코팅",
      "description": [
        "한 판에 여섯 정이 보이도록 위아래에 세 정씩 배열했습니다.",
        "가운데 남은 공간에 파란 띠를 두어 이름을 표시했습니다.",
        "상자에서는 같은 파란색을 영문 이름에만 사용했습니다.",
        "복용 전 살펴볼 정보는 가로선으로 구분해 차례로 읽히게 했습니다."
      ],
      "palette": [
        "#F9FAFA",
        "#356293",
        "#222831"
      ]
    }
  },
  {
    "id": "package-261218-d14",
    "title": "THE SPA 샤워기 세트",
    "photos": [
      "d14.webp"
    ],
    "feature": "샤워 헤드와 교체용 필터를 담은 욕실 세트",
    "keywords": [
      "THE SPA"
    ],
    "details": {
      "brand": "THE SPA",
      "product": "샤워기 세트",
      "form": "본품 상자 · 필터 상자",
      "material": "미색 판지",
      "print": "1도 (차콜)",
      "finish": "무광 코팅",
      "description": [
        "긴 손잡이와 둥근 헤드에 맞춰 가로로 긴 상자를 썼습니다.",
        "필터 상자는 부품별 크기에 맞춰 분리했습니다.",
        "흰색 제품 옆에 놓이는 종이는 한 톤 따뜻하게 골랐습니다.",
        "짧은 영문 이름을 여러 줄로 쌓아 작은 포장에도 같은 형태로 담았습니다."
      ],
      "palette": [
        "#EEE8DD",
        "#4C443B",
        "#FDFCF9"
      ]
    }
  },
  {
    "id": "package-261218-d15",
    "title": "김영란 섬야초",
    "photos": [
      "d15.webp"
    ],
    "feature": "한 포씩 휴대하는 섬야초 스틱",
    "keywords": [
      "김영란 섬야초"
    ],
    "details": {
      "brand": "김영란",
      "product": "섬야초",
      "form": "단상자 · 스틱",
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "섬의 능선과 물가의 풀을 여러 겹의 녹색으로 그렸습니다.",
        "상자 아래쪽에 풍경을 모아 위쪽의 이름과 거리를 뒀습니다.",
        "폭이 좁은 스틱에서는 한글 이름을 세로로 돌렸습니다.",
        "낱개를 나란히 놓으면 포장 아래로 물가 풍경이 이어집니다."
      ],
      "palette": [
        "#56604C",
        "#A6B39B",
        "#263524"
      ]
    }
  },
  {
    "id": "package-261218-d16",
    "title": "동의명가 홍삼정 스틱",
    "photos": [
      "d16.webp"
    ],
    "feature": "한 포씩 짜 먹는 홍삼정",
    "keywords": [
      "동의명가 홍삼정 스틱"
    ],
    "details": {
      "brand": "동의명가",
      "product": "홍삼정 스틱",
      "form": "단상자 · 스틱",
      "material": "백판지 · 복합 필름",
      "print": "2도 (블랙·골드)",
      "finish": "단상자 금박",
      "description": [
        "검은 상자 아래에 뿌리의 잔선을 어두운 금색으로 담았습니다.",
        "제품명 뒤에는 밝은 금색 띠를 놓아 작은 글씨의 대비를 높였습니다.",
        "스틱에도 같은 띠를 둘러 낱개로 꺼냈을 때 이름이 보입니다.",
        "상단의 문장과 하단의 뿌리 그림이 긴 포장의 중심을 잡습니다."
      ],
      "palette": [
        "#212020",
        "#B59860",
        "#F0DAB1"
      ]
    }
  },
  {
    "id": "package-261218-d17",
    "title": "오우가 × 몽고간장 협업 패키지",
    "photos": [
      "d17.webp"
    ],
    "feature": "간장병과 테이크아웃 컵으로 만나는 두 브랜드",
    "keywords": [
      "오우가x몽고간장"
    ],
    "details": {
      "brand": "오우가 × 몽고간장",
      "product": "협업 패키지",
      "form": "보틀 · 종이컵",
      "material": "점착 라벨 · 컵지",
      "print": "2도 (옐로·블랙)",
      "finish": "라벨 유광 코팅",
      "description": [
        "간장병과 카페 컵을 같은 노란색으로 연결했습니다.",
        "크기가 다른 두 병에는 몸통 너비에 맞춰 라벨 폭을 조절했습니다.",
        "검은 글자 위아래로 두 브랜드의 표식을 배치했습니다.",
        "컵에서는 흰 뚜껑과 바닥 사이에 노란 띠를 남겨 병과 짝을 이룹니다."
      ],
      "palette": [
        "#F8C735",
        "#281A13",
        "#FFFFEE"
      ]
    }
  },
  {
    "id": "package-261218-c00",
    "title": "CNC COFFEE THEBROBEAN",
    "photos": [
      "c00.webp"
    ],
    "feature": "원두 모티프를 두른 커피 선물세트",
    "keywords": [
      "CNC COFFEE THEBROBEAN"
    ],
    "details": {
      "brand": "CNC COFFEE",
      "product": "THEBROBEAN",
      "form": "슬리브형 상자",
      "material": "크라프트지 · 백판지",
      "print": "2도 (브라운·검정)",
      "finish": "무광 코팅",
      "description": [
        "더브로빈의 커피를 담은 가로형 선물 상자입니다.",
        "원두의 둥근 윤곽을 크게 확대해 옆면까지 둘렀습니다.",
        "밝은 띠에는 작은 원두 심벌과 이름만 남겼습니다.",
        "상자를 포개면 갈색 무늬와 띠가 반복됩니다."
      ],
      "palette": [
        "#A78C74",
        "#553D2D",
        "#D9CBB8"
      ]
    }
  },
  {
    "id": "package-261218-c01",
    "title": "DAILY KETO 데일리 키토 커피",
    "photos": [
      "c01.webp"
    ],
    "feature": "컵과 스틱으로 즐기는 키토 커피",
    "keywords": [
      "DAILY KETO"
    ],
    "details": {
      "brand": "DAILY KETO",
      "product": "데일리 키토 커피",
      "form": "단상자 · 스틱 · 컵",
      "material": "백판지 · 복합 필름 · 코팅 원지",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅",
      "description": [
        "한 잔씩 타서 마시는 데일리 키토 커피입니다.",
        "위에서 본 커피 잔을 세 가지 포장에 담았습니다.",
        "컵에는 그림을 넓게 펼치고 스틱에는 일부를 확대했습니다.",
        "한 포만 꺼내도 남색 바탕과 잔이 눈에 들어옵니다."
      ],
      "palette": [
        "#1B2A3C",
        "#C6B18F",
        "#8F5330"
      ]
    }
  },
  {
    "id": "package-261218-c02",
    "title": "DAVID COFFEE Cold Brew Coffee",
    "photos": [
      "c02.webp"
    ],
    "feature": "두 가지 색으로 구분한 콜드브루 커피",
    "keywords": [
      "DAVID COFFEE"
    ],
    "details": {
      "brand": "DAVID COFFEE",
      "product": "Cold Brew Coffee",
      "form": "단상자",
      "material": "백판지",
      "print": "1도 (딥그린)",
      "finish": "금박 · 무광 코팅",
      "description": [
        "데이비드 커피의 콜드브루 시리즈입니다.",
        "짙은 녹색과 흰색을 짝지어 두 제품을 구분했습니다.",
        "상단에서 뻗어 나온 가는 선이 옆면까지 이어집니다.",
        "하단의 금빛 글씨로 콜드브루임을 알렸습니다."
      ],
      "palette": [
        "#1D302C",
        "#ECE7DE",
        "#9A8966"
      ]
    }
  },
  {
    "id": "package-261218-c03",
    "title": "ETHIOPIAN YEGACHEV G2 커피 셀렉션",
    "photos": [
      "c03.webp"
    ],
    "feature": "에티오피아 짐마·예가체프와 플럼 블렌드 3종",
    "keywords": [
      "ETHIOPLAN YEGACHEV G2 2",
      "에티오피아 예가체프"
    ],
    "details": {
      "brand": "ETHIOPIAN YEGACHEV G2",
      "product": "커피 셀렉션",
      "form": "단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "description": [
        "산지별 커피 두 종과 블렌드 한 종을 담았습니다.",
        "원두 이름 아래에 각 커피의 향미를 적었습니다.",
        "같은 도형도 조합과 색에 따라 다른 무늬가 됩니다.",
        "세 상자를 나란히 두면 무늬로 종류를 고를 수 있습니다."
      ],
      "palette": [
        "#E5AD7E",
        "#D6BAAF",
        "#26252B"
      ]
    }
  },
  {
    "id": "package-261218-c04",
    "title": "ETHIOPIAN YEGACHEV G2 원두 파우치",
    "photos": [
      "c04.webp"
    ],
    "feature": "예가체프와 플럼 블렌드 두 가지 원두",
    "keywords": [
      "ETHIOPLAN YEGACHEV G2",
      "에티오피아 예가체프"
    ],
    "details": {
      "brand": "ETHIOPIAN YEGACHEV G2",
      "product": "원두 파우치",
      "form": "각대형 원두 봉투",
      "material": "복합 필름",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "예가체프와 플럼 블렌드를 담은 원두 봉투입니다.",
        "상자의 기하학 무늬를 긴 봉투에 맞춰 재구성했습니다.",
        "접히는 윗부분을 피해 그 아래에 원두명을 놓았습니다.",
        "옆면에도 무늬가 보여 좁은 선반에서 구분하기 쉽습니다."
      ],
      "palette": [
        "#F8F6F4",
        "#DBC1AD",
        "#29282B"
      ]
    }
  },
  {
    "id": "package-261218-c07",
    "title": "N&B FOOD 코코스틱 허니버터맛",
    "photos": [
      "c07.webp"
    ],
    "feature": "허니버터 맛을 입힌 개별 포장 스틱 과자",
    "keywords": [
      "N&B FOOD 코코스틱 허니버터맛"
    ],
    "details": {
      "brand": "N&B FOOD",
      "product": "코코스틱 허니버터맛",
      "form": "스틱 봉투",
      "material": "식품용 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "유광 라미네이팅",
      "description": [
        "허니버터 맛을 더한 코코스틱입니다.",
        "꿀과 버터를 연상시키는 노란색을 봉투에 입혔습니다.",
        "길쭉한 과자의 모습을 제품명 바로 아래에 보여 줍니다.",
        "한 개씩 꺼낼 때마다 하단의 캐릭터가 보입니다."
      ],
      "palette": [
        "#F5D33C",
        "#784E30",
        "#F4ECD1"
      ]
    }
  },
  {
    "id": "package-261218-c10",
    "title": "wellgun 콜라보채 보약잡곡",
    "photos": [
      "c10.webp"
    ],
    "feature": "12가지 곡물에 인삼과 대추를 더한 잡곡",
    "keywords": [
      "wellgun 콜라보채"
    ],
    "details": {
      "brand": "wellgun",
      "product": "콜라보채 보약잡곡",
      "form": "단상자 · 스틱",
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "상자 무광 코팅",
      "description": [
        "밥을 지을 때 한 포씩 더하는 혼합잡곡입니다.",
        "그릇을 위에서 본 사진에 곡물의 모양과 색을 담았습니다.",
        "숫자 12를 강조해 몇 가지 곡물이 들었는지 알립니다.",
        "좁은 스틱에도 그릇을 크게 넣어 내용물을 보여 줍니다."
      ],
      "palette": [
        "#F6F6F0",
        "#425C44",
        "#C9B68E"
      ]
    }
  },
  {
    "id": "package-261218-c12",
    "title": "미소 실크펩",
    "photos": [
      "c12.webp"
    ],
    "feature": "한 포씩 휴대하는 실크펩 스틱",
    "keywords": [
      "미소 실크펩"
    ],
    "details": {
      "brand": "미소",
      "product": "실크펩",
      "form": "단상자 · 스틱",
      "material": "백판지 · 복합 필름",
      "print": "2도 (레드·검정)",
      "finish": "상자 부분 UV",
      "description": [
        "개별 스틱으로 구성한 미소 실크펩입니다.",
        "검은 상자에 붉은 영문 이름을 세로로 길게 넣었습니다.",
        "한글 이름과 한 포의 정보는 오른쪽에 모았습니다.",
        "스틱을 나란히 두면 양 끝의 붉은 띠가 이어집니다."
      ],
      "palette": [
        "#202020",
        "#AE2930",
        "#E8E3DB"
      ]
    }
  },
  {
    "id": "package-261218-c13",
    "title": "바다정원 맛별 개별 포장 시리즈",
    "photos": [
      "c13.webp"
    ],
    "feature": "아몬드·초콜릿·커피 등 일곱 가지 맛",
    "keywords": [
      "바다정원"
    ],
    "details": {
      "brand": "바다정원",
      "product": "맛별 개별 포장 시리즈",
      "form": "개별 봉투 · 띠지",
      "material": "식품용 복합 필름 · 종이 띠지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "바다정원의 일곱 가지 맛을 개별 포장했습니다.",
        "커피와 아몬드처럼 맛을 떠올릴 소재를 무늬로 그렸습니다.",
        "중앙의 검은 띠에는 맛 이름을 세로로 적었습니다.",
        "여러 개를 나란히 놓으면 무늬와 색으로 구분됩니다."
      ],
      "palette": [
        "#231F20",
        "#BD5862",
        "#589596"
      ]
    }
  },
  {
    "id": "package-261218-b00",
    "title": "%eat PREMIUM MEAL",
    "photos": [
      "b00.webp"
    ],
    "keywords": [
      "%eat PREMIUM MEAL"
    ],
    "details": {
      "brand": "%eat",
      "product": "PREMIUM MEAL",
      "form": "파우치 · 단상자",
      "material": "크라프트지 · 백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "description": [
        "%eat의 반려동물용 프리미엄 식사 패키지입니다.",
        "산과 물이 이어지는 풍경에 발자국을 더했습니다.",
        "파우치에는 반려동물 실루엣으로 급여 대상을 표시했습니다.",
        "상자를 열어도 개별 식사의 정보를 확인할 수 있습니다."
      ],
      "palette": [
        "#C5AF92",
        "#292A29",
        "#DCCB9C"
      ]
    },
    "feature": "한 끼씩 나눠 담은 반려동물용 식사"
  },
  {
    "id": "package-261218-b01",
    "title": "ALLDAY ZULO PREMIUM BATH BRAND",
    "photos": [
      "b01.webp"
    ],
    "keywords": [
      "ALLDAY ZULO PREMIUM BATH BRAND"
    ],
    "details": {
      "brand": "ALLDAY ZULO",
      "product": "PREMIUM BATH BRAND",
      "form": "튜브 · 단상자",
      "material": "PE 튜브 · 백판지",
      "print": "2도 (브라운·베이지)",
      "finish": "단상자 무광 코팅",
      "description": [
        "ALLDAY ZULO의 목욕용 스크럽 패키지입니다.",
        "장미수와 호두껍질 등 원료를 앞면에 소개합니다.",
        "장미를 닮은 꽃잎으로 향을 먼저 떠올리게 했습니다.",
        "욕실에 두는 튜브에도 같은 꽃잎을 남겼습니다."
      ],
      "palette": [
        "#F9F2EA",
        "#966D57",
        "#CFB3A2"
      ]
    },
    "feature": "장미수와 호두껍질을 담은 보디 스크럽"
  },
  {
    "id": "package-261218-b02",
    "title": "BLENDING BLACK 공정무역 캡슐커피 기다린 캡슐 블랙",
    "photos": [
      "b02.webp"
    ],
    "keywords": [
      "BLENDING BLACK 공정무역 캡슐커피 기다린 캡슐 블랙"
    ],
    "details": {
      "brand": "BLENDING BLACK",
      "product": "공정무역 캡슐커피 기다린 캡슐 블랙",
      "form": "단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "description": [
        "공정무역 원두를 담은 블랙 캡슐커피입니다.",
        "커피 산지의 풍경을 여러 겹의 능선으로 그렸습니다.",
        "갈색의 농담으로 블랙커피의 깊이를 표현했습니다.",
        "산지 이야기 아래에 제품명과 캡슐 정보를 모았습니다."
      ],
      "palette": [
        "#F6F2EA",
        "#B28567",
        "#4B3932"
      ]
    },
    "feature": "공정무역 원두로 즐기는 블랙 캡슐커피"
  },
  {
    "id": "package-261218-b03",
    "title": "EASY US 일회용 마스크",
    "photos": [
      "b03.webp"
    ],
    "keywords": [
      "EASY US 일회용 마스크"
    ],
    "details": {
      "brand": "EASY US",
      "product": "일회용 마스크",
      "form": "걸이형 파우치",
      "material": "복합 필름",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "매일 한 장씩 꺼내 쓰는 일회용 마스크입니다.",
        "포장을 열기 전에 모양과 색을 볼 수 있게 했습니다.",
        "펼친 마스크 사진에 주름과 귀걸이가 드러납니다.",
        "뒷면에는 착용 순서를 세 컷으로 나눠 담았습니다."
      ],
      "palette": [
        "#E7F4FF",
        "#76A4CB",
        "#354A65"
      ]
    },
    "feature": "귀에 걸어 쓰는 주름형 마스크"
  },
  {
    "id": "package-261218-b05",
    "title": "K-GINSENG COFFEE",
    "photos": [
      "b05.webp"
    ],
    "keywords": [
      "K GINSENG COFFEE"
    ],
    "details": {
      "brand": "K-GINSENG",
      "product": "COFFEE",
      "form": "선물 상자 · 스틱",
      "material": "백판지 · 복합 필름",
      "print": "2도 (브라운·골드)",
      "finish": "금박",
      "description": [
        "인삼과 커피를 함께 즐기는 스틱커피 세트입니다.",
        "짙은 갈색 바탕은 커피의 색에서 가져왔습니다.",
        "금빛 선으로 전통 문양을 그려 인삼의 이미지를 더했습니다.",
        "낱개 스틱에도 두 재료를 떠올릴 색을 이어 썼습니다."
      ],
      "palette": [
        "#44251C",
        "#B99757",
        "#E5D8BF"
      ]
    },
    "feature": "인삼과 커피를 한 포에 담은 스틱커피"
  },
  {
    "id": "package-261218-b06",
    "title": "Lean Body 아미율 다이어트",
    "photos": [
      "b06.webp"
    ],
    "keywords": [
      "Lean Body 아미율 다이어트"
    ],
    "details": {
      "brand": "Lean Body",
      "product": "아미율 다이어트",
      "form": "덮개형 세트 상자 · 소형 단상자",
      "material": "보드지 · 백판지",
      "print": "2도 (로즈·브라운)",
      "finish": "무광 합지",
      "description": [
        "아미율 다이어트 제품을 소포장으로 구성한 세트입니다.",
        "덮개를 열면 세 상자가 한눈에 들어옵니다.",
        "개별 상자를 하나씩 꺼내기 좋게 칸을 나눴습니다.",
        "따로 두어도 로즈 톤의 옆면으로 한 세트임을 알 수 있습니다."
      ],
      "palette": [
        "#BA8F83",
        "#744F40",
        "#F4E5DC"
      ]
    },
    "feature": "소포장 세 상자로 구성한 다이어트 세트"
  },
  {
    "id": "package-261218-b07",
    "title": "mamame TEMPEH CHIPS",
    "photos": [
      "b07.webp"
    ],
    "keywords": [
      "mamame TEMPEHCHIPS",
      "템페칩",
      "발효 대두",
      "비건 스낵"
    ],
    "details": {
      "brand": "mamame",
      "product": "TEMPEH CHIPS",
      "form": "스낵 봉투형 파우치",
      "material": "식품용 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "발효 대두로 만든 마마메의 비건 템페칩입니다.",
        "콩알이 보이는 얇은 칩을 포개 바삭한 식감을 살렸습니다.",
        "칩 사진 둘레에는 원료와 영양 정보를 짚어 주었습니다.",
        "뒷면에는 템페 소개와 영양성분표를 나란히 담았습니다."
      ],
      "palette": [
        "#E2C399",
        "#422118",
        "#F8EBDC"
      ]
    },
    "feature": "발효 대두로 만든 바삭한 비건 템페칩"
  },
  {
    "id": "package-261218-b08",
    "title": "Mayer 마예르 얼룩제거제 프로틴",
    "photos": [
      "b08.webp"
    ],
    "keywords": [
      "Mayer 마예르 얼룩제거제 프로틴",
      "마에르"
    ],
    "details": {
      "brand": "Mayer 마예르",
      "product": "얼룩제거제 프로틴",
      "form": "노즐형 리필 파우치",
      "material": "복합 필름",
      "print": "2도 (네이비·검정)",
      "finish": "무광 라미네이팅",
      "description": [
        "마예르의 단백질 얼룩용 세탁 보조제입니다.",
        "얼룩 부위에 소량씩 덜어 쓰는 긴 노즐이 특징입니다.",
        "앞면에는 어떤 얼룩에 쓰는지 그림으로 안내했습니다.",
        "사용 순서와 주의 사항은 뒷면에서 따로 찾을 수 있습니다."
      ],
      "palette": [
        "#FAFBFD",
        "#223756",
        "#85A1BC"
      ]
    },
    "feature": "긴 노즐로 얼룩에 직접 바르는 세탁 보조제"
  },
  {
    "id": "package-261218-b09",
    "title": "MEDIMARINE MELTING NANO SHEET",
    "photos": [
      "b09.webp"
    ],
    "keywords": [
      "MEDIMARINE MELTING NANO SHEET"
    ],
    "details": {
      "brand": "MEDIMARINE",
      "product": "MELTING NANO SHEET",
      "form": "평면 파우치",
      "material": "복합 필름",
      "print": "4도 (CMYK)",
      "finish": "부분 유광 코팅",
      "description": [
        "메디마린의 멜팅 나노 시트 패키지입니다.",
        "얇은 시트가 겹쳐지는 모습을 원형으로 표현했습니다.",
        "가장자리에 빛을 더해 막의 두께를 짐작하게 했습니다.",
        "녹색 바탕에 흰 시트가 떠오르듯 보입니다."
      ],
      "palette": [
        "#89A789",
        "#DDE8D7",
        "#45654B"
      ]
    },
    "feature": "한 장씩 꺼내 쓰는 얇은 멜팅 시트"
  },
  {
    "id": "package-261218-b10",
    "title": "PYRAMID Flake Salt",
    "photos": [
      "b10.webp"
    ],
    "keywords": [
      "PYRAMID Flake Salt"
    ],
    "details": {
      "brand": "PYRAMID",
      "product": "Flake Salt",
      "form": "단상자",
      "material": "백판지",
      "print": "1도 (검정)",
      "finish": "무광 코팅",
      "description": [
        "피라미드 모양의 얇은 소금 결정을 담은 패키지입니다.",
        "소금 한 알의 각진 윤곽을 산 모양 심벌로 옮겼습니다.",
        "흰 바탕에는 소금 결정의 맑은 인상을 담았습니다.",
        "심벌 아래에 플레이크 소금임을 영문으로 밝혔습니다."
      ],
      "palette": [
        "#F2F3F4",
        "#27282A",
        "#A1A5A6"
      ]
    },
    "feature": "피라미드 모양으로 얇게 맺힌 소금 결정"
  },
  {
    "id": "package-261218-b11",
    "title": "Roasting Visor 커피 원두와 테이크아웃 컵",
    "photos": [
      "b11.webp"
    ],
    "keywords": [
      "Roasting Visor"
    ],
    "details": {
      "brand": "Roasting Visor",
      "product": "커피 원두와 테이크아웃 컵",
      "form": "원두 봉투 · 종이컵",
      "material": "크라프트 복합지 · 코팅 원지",
      "print": "1도 (브라운)",
      "finish": "컵 외면 수성 코팅",
      "description": [
        "로스팅 바이저의 원두 봉투와 테이크아웃 컵입니다.",
        "봉투에는 원두를 고를 때 필요한 정보를 모았습니다.",
        "손에 쥐는 컵에는 커피를 닮은 갈색 면을 둘렀습니다.",
        "원두를 살 때와 커피를 마실 때 같은 색을 만납니다."
      ],
      "palette": [
        "#B49570",
        "#62462D",
        "#F7F0E1"
      ]
    },
    "feature": "원두 한 봉지부터 테이크아웃 한 잔까지"
  },
  {
    "id": "package-261218-b12",
    "title": "Romhealth",
    "photos": [
      "b12.webp",
      "d12.webp"
    ],
    "keywords": [
      "Romhealth"
    ],
    "details": {
      "brand": "패키지 디자인",
      "product": "Romhealth",
      "form": "원통형 보틀",
      "material": "백색 PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "롬헬스의 반려견 관절 영양제 패키지입니다.",
        "사슴과 산을 그려 뉴질랜드의 자연을 담았습니다.",
        "하단의 개 아이콘으로 급여 대상을 분명히 했습니다.",
        "관절용 제품이라는 문구를 아이콘 옆에 붙였습니다."
      ],
      "palette": [
        "#F9F8F2",
        "#6C8C52",
        "#49362A"
      ]
    },
    "feature": "반려견을 위한 관절 영양제"
  },
  {
    "id": "package-261218-b13",
    "title": "THEMIEL HONEY",
    "photos": [
      "b13.webp"
    ],
    "keywords": [
      "THEMIEL HONEY"
    ],
    "details": {
      "brand": "THEMIEL",
      "product": "HONEY",
      "form": "원형 병 · 라벨",
      "material": "점착지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "description": [
        "다섯 종류의 꿀을 한 시리즈로 선보인 더미엘입니다.",
        "짙은 병을 나란히 놓아도 색 띠로 종류를 구분합니다.",
        "위아래에 같은 색을 둘러 옆에서도 알아보기 쉽습니다.",
        "가운데는 흰 로고를 남겨 한 브랜드로 묶었습니다."
      ],
      "palette": [
        "#202020",
        "#D4AB32",
        "#C33134"
      ]
    },
    "feature": "다섯 가지 꿀을 색으로 구분한 시리즈"
  },
  {
    "id": "package-261218-b14",
    "title": "THEMIEL WHITE HONEY",
    "photos": [
      "b14.webp"
    ],
    "keywords": [
      "THEMIEL WHITEHONEY"
    ],
    "details": {
      "brand": "THEMIEL",
      "product": "WHITE HONEY",
      "form": "유리병 · 단상자",
      "material": "백판지 · 점착지",
      "print": "1도 (검정)",
      "finish": "무광 코팅",
      "description": [
        "더미엘 화이트 허니의 밝은 빛깔을 담았습니다.",
        "병 너머로 보이는 꿀의 색을 상자까지 이어 썼습니다.",
        "옅은 바탕에 WHITE HONEY를 넓게 펼쳤습니다.",
        "상자만 보아도 일반 꿀과 다른 색을 떠올릴 수 있습니다."
      ],
      "palette": [
        "#F5F2E8",
        "#22201C",
        "#C5A55F"
      ]
    },
    "feature": "크림빛이 특징인 화이트 허니"
  },
  {
    "id": "package-261218-b15",
    "title": "골든퀸",
    "photos": [
      "b15.webp"
    ],
    "keywords": [
      "골든퀸"
    ],
    "details": {
      "brand": "패키지 디자인",
      "product": "골든퀸",
      "form": "스탠드 봉투",
      "material": "복합지",
      "print": "2도 (브라운·레드)",
      "finish": "무광 코팅",
      "description": [
        "골든퀸 쌀 10kg을 담는 대용량 포대입니다.",
        "밝은 포대 아래에 논이 이어지는 풍경을 그렸습니다.",
        "세로로 쓴 품종명이 긴 포대의 중심을 잡습니다.",
        "중량은 품종명 아래에 숫자로 따로 표시했습니다."
      ],
      "palette": [
        "#F6EFE2",
        "#634F40",
        "#BAA98C"
      ]
    },
    "feature": "10kg 한 포대에 담은 골든퀸 쌀"
  },
  {
    "id": "package-261218-b16",
    "title": "금고깃집 통돼지김치찌개",
    "photos": [
      "b16.webp"
    ],
    "keywords": [
      "금고깃집 통돼지김치찌개"
    ],
    "details": {
      "brand": "금고깃집",
      "product": "통돼지김치찌개",
      "form": "트레이 · 종이 슬리브",
      "material": "백판지 · PP 트레이",
      "print": "4도 (CMYK)",
      "finish": "슬리브 무광 코팅",
      "description": [
        "금고깃집의 통돼지김치찌개를 담은 간편식입니다.",
        "뚝배기에 담긴 찌개로 한 끼의 모습을 보여 줍니다.",
        "매장에서 익숙한 메뉴명을 사진 가까이에 두었습니다.",
        "조리할 때는 왼편에서 필요한 정보를 찾을 수 있습니다."
      ],
      "palette": [
        "#FFFCF4",
        "#21201B",
        "#C66A36"
      ]
    },
    "feature": "통돼지고기와 김치를 함께 끓인 간편식"
  },
  {
    "id": "package-261218-b18",
    "title": "몽그리",
    "photos": [
      "b18.webp"
    ],
    "keywords": [
      "몽그리"
    ],
    "details": {
      "brand": "패키지 디자인",
      "product": "몽그리",
      "form": "지퍼형 스탠드 파우치",
      "material": "복합 필름",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "몽그리의 초코맛과 플레인맛을 담은 간식입니다.",
        "반으로 자른 간식의 겉과 속을 함께 그렸습니다.",
        "초코는 갈색, 플레인은 노란색으로 구분합니다.",
        "봉투를 접어도 아래쪽 띠에서 맛을 알아볼 수 있습니다."
      ],
      "palette": [
        "#FAF8F1",
        "#5C3331",
        "#EEB83E"
      ]
    },
    "feature": "다크초코와 플레인 두 가지 맛의 한입 간식"
  },
  {
    "id": "package-261218-b19",
    "title": "미친스킨 CRAZYSKIN CICA DENTAL",
    "photos": [
      "b19.webp"
    ],
    "keywords": [
      "미친스킨 CRAZYSKIN CICA DENTAL"
    ],
    "details": {
      "brand": "미친스킨 CRAZYSKIN",
      "product": "CICA DENTAL",
      "form": "튜브 · 단상자",
      "material": "PE 튜브 · 백판지",
      "print": "2도 (그린·검정)",
      "finish": "단상자 무광 코팅",
      "description": [
        "크레이지스킨의 시카 덴탈 치약 패키지입니다.",
        "시카 라인을 상징하는 녹색을 상자에 넓게 썼습니다.",
        "튜브에는 같은 색을 뚜껑과 윗부분에 남겼습니다.",
        "세면대에 세워 두면 흰 면에서 이름이 또렷이 보입니다."
      ],
      "palette": [
        "#82B6A5",
        "#F7F9F6",
        "#315F57"
      ]
    },
    "feature": "매일 양치할 때 쓰는 튜브형 시카 치약"
  },
  {
    "id": "package-261218-b20",
    "title": "연곶감",
    "photos": [
      "b20.webp"
    ],
    "keywords": [
      "연곶감"
    ],
    "details": {
      "brand": "패키지 디자인",
      "product": "연곶감",
      "form": "덮개형 선물 상자",
      "material": "싸개지 · 보드지",
      "print": "2도 (오렌지·브라운)",
      "finish": "무광 합지",
      "description": [
        "곶감의 빛깔을 그대로 살린 연곶감 선물 상자입니다.",
        "잘 익은 감의 주황빛을 뚜껑 전체에 입혔습니다.",
        "작은 곶감 그림으로 안에 든 선물을 귀띔합니다.",
        "뚜껑 아래 짙은 받침은 말린 감의 색을 닮았습니다."
      ],
      "palette": [
        "#CE572C",
        "#683023",
        "#FAE1BD"
      ]
    },
    "feature": "잘 익은 감을 말려 담은 곶감 선물세트"
  },
  {
    "id": "package-261218-b25",
    "title": "완벽하군",
    "photos": [
      "b25.webp"
    ],
    "keywords": [
      "완벽하군"
    ],
    "details": {
      "brand": "패키지 디자인",
      "product": "완벽하군",
      "form": "원통형 병",
      "material": "백색 PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "완벽하군은 반려동물을 위한 영양제입니다.",
        "노란색 라벨에 급여 대상을 그림으로 표시했습니다.",
        "짙은 띠에 영양제라는 품목을 분명히 밝혔습니다.",
        "병을 돌리면 급여할 때 참고할 정보가 이어집니다."
      ],
      "palette": [
        "#D0A34C",
        "#583623",
        "#F0D497"
      ]
    },
    "feature": "반려동물의 식사에 곁들이는 영양제"
  },
  {
    "id": "package-261218-b26",
    "title": "위글리염 애사비젤리 사과",
    "photos": [
      "b26.webp"
    ],
    "keywords": [
      "위글리염 애사비젤리 사과"
    ],
    "details": {
      "brand": "위글리염",
      "product": "애사비젤리 사과",
      "form": "단상자",
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "부분 유광 코팅",
      "description": [
        "사과초모식초를 젤리로 즐기는 위글리염 애사비젤리입니다.",
        "사과 껍질의 붉은색을 상자 전체에 입혔습니다.",
        "둥근 글자로 말랑한 젤리의 질감을 표현했습니다.",
        "하단의 작은 사과가 원료와 맛을 알려 줍니다."
      ],
      "palette": [
        "#BF3024",
        "#F4CC54",
        "#FFF5E5"
      ]
    },
    "feature": "사과초모식초를 젤리로 즐기는 간식"
  },
  {
    "id": "package-261218-b27",
    "title": "유기농홍삼 배농축액",
    "photos": [
      "b27.webp"
    ],
    "keywords": [
      "유기농홍삼 배농축액"
    ],
    "details": {
      "brand": "유기농홍삼",
      "product": "배농축액",
      "form": "선물 상자",
      "material": "합지용 인쇄지 · 보드지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "유기농 홍삼과 배농축액을 담은 선물 상자입니다.",
        "한옥 지붕과 먼 산으로 한국의 풍경을 담았습니다.",
        "부드러운 배의 이미지를 미색 여백에 살렸습니다.",
        "세로로 쓴 이름에서 두 원료를 함께 읽을 수 있습니다."
      ],
      "palette": [
        "#F3E8D8",
        "#B49372",
        "#5D3D2E"
      ]
    },
    "feature": "유기농 홍삼과 배농축액을 담은 선물세트"
  },
  {
    "id": "package-261218-b28",
    "title": "지리산 604 야생화 스틱꿀",
    "photos": [
      "b28.webp"
    ],
    "keywords": [
      "지리산604 야생화 스틱꿀"
    ],
    "details": {
      "brand": "지리산 604",
      "product": "야생화 스틱꿀",
      "form": "단상자",
      "material": "백판지",
      "print": "2도 (블루·검정)",
      "finish": "무광 코팅",
      "description": [
        "지리산 야생화 꿀을 한 포씩 담은 스틱 제품입니다.",
        "꽃이 피는 산비탈을 푸른 곡선으로 그렸습니다.",
        "능선 사이에 흩어진 꽃으로 밀원을 표현했습니다.",
        "세로로 긴 상자에서 스틱의 형태가 연상됩니다."
      ],
      "palette": [
        "#98CAE9",
        "#F7FAFC",
        "#3B6495"
      ]
    },
    "feature": "지리산 야생화 꿀을 한 포씩 즐기는 스틱형 꿀"
  },
  {
    "id": "package-261218-b29",
    "title": "진천네 빨간 약호박즙",
    "photos": [
      "b29.webp"
    ],
    "keywords": [
      "진천네 빨간 약호박즙"
    ],
    "details": {
      "brand": "진천네",
      "product": "빨간 약호박즙",
      "form": "손잡이 상자 · 파우치",
      "material": "골판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "상자 무광 코팅",
      "description": [
        "진천네 빨간 약호박즙의 상자와 개별 파우치입니다.",
        "주황색 손잡이 아래로 호박밭을 펼쳤습니다.",
        "모양이 다른 호박을 그려 주원료를 소개했습니다.",
        "한 포만 꺼내도 같은 그림으로 맛을 알아볼 수 있습니다."
      ],
      "palette": [
        "#E67833",
        "#F9EDCA",
        "#D8452C"
      ]
    },
    "feature": "빨간 약호박을 한 포씩 담은 호박즙"
  },
  {
    "id": "package-261218-b30",
    "title": "진천네 햇살사과 주스",
    "photos": [
      "b30.webp"
    ],
    "keywords": [
      "진천네 햇살사과 주스"
    ],
    "details": {
      "brand": "진천네",
      "product": "햇살사과 주스",
      "form": "손잡이 상자 · 스파우트 파우치",
      "material": "골판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "상자 무광 코팅",
      "description": [
        "진천네 햇살사과 주스의 휴대용 파우치 세트입니다.",
        "손잡이 상자에 큼직한 빨간 사과를 그렸습니다.",
        "마시는 입구 아래에도 같은 사과를 담았습니다.",
        "여러 주스가 섞여 있어도 그림으로 사과를 찾을 수 있습니다."
      ],
      "palette": [
        "#EEDDB6",
        "#B33228",
        "#466136"
      ]
    },
    "feature": "뚜껑을 돌려 바로 마시는 파우치형 사과주스"
  },
  {
    "id": "package-pump-care-20261217",
    "title": "쥬드 무츄얼릭 핸드 클렌저",
    "photos": [
      "31.webp"
    ],
    "keywords": [
      "쥬드 무츄얼릭 핸드 클렌저",
      "JEWOOD"
    ],
    "details": {
      "brand": "쥬드",
      "product": "무츄얼릭 핸드 클렌저",
      "form": "펌프형 보틀",
      "description": [
        "쥬드 무츄얼릭은 펌프형 핸드 클렌저입니다.",
        "세면대 위에 오래 두는 물건이라 색을 차콜로 통일했습니다.",
        "흰 글자에 농도 차이를 줘 이름과 설명을 구분했습니다.",
        "손을 씻을 때 눈에 들어오는 높이에 제품명을 놓았습니다."
      ],
      "material": "차콜색 PET 용기",
      "print": "1도 (백색)",
      "finish": "무광 표면 처리",
      "palette": [
        "#34322F",
        "#EBEBE7",
        "#88847F"
      ]
    },
    "feature": "한 손으로 눌러 쓰는 펌프형 핸드 워시"
  },
  {
    "id": "package-stick-20261217",
    "title": "Pour&Bake 아메리카노",
    "photos": [
      "17.webp"
    ],
    "keywords": [
      "Pour&Bake 아메리카노"
    ],
    "details": {
      "brand": "Pour&Bake",
      "product": "아메리카노",
      "form": "단상자 · 스틱",
      "description": [
        "푸어앤베이크 아메리카노 스틱커피입니다.",
        "짙은 바탕에 블랙커피의 깊은 색을 담았습니다.",
        "붉은 곡선과 푸른 원으로 모카골드와 구분했습니다.",
        "스틱만 꺼내 놓아도 두 맛을 색으로 고를 수 있습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#35232A",
        "#CB4942",
        "#727BB4"
      ]
    },
    "feature": "한 잔 분량씩 나눈 블랙 스틱커피"
  },
  {
    "id": "package-shortbread-20261217",
    "title": "modicus ZETTE SHORT BREAD COOKIES",
    "photos": [
      "13.webp"
    ],
    "keywords": [
      "modicus ZETTE SHORT BREAD COOKIES",
      "제때 쇼트 브레드 쿠키"
    ],
    "details": {
      "brand": "modicus",
      "product": "ZETTE SHORT BREAD COOKIES",
      "form": "단상자",
      "description": [
        "제때 쇼트브레드 쿠키의 단상자 패키지입니다.",
        "쿠키를 포개어 구운 빛깔과 두께를 보여 줍니다.",
        "노릇한 가장자리에서 따온 색으로 상자를 둘렀습니다.",
        "맛을 고를 때는 쿠키 이름 바로 위를 보면 됩니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "palette": [
        "#F8F3EA",
        "#DC8D46",
        "#493426"
      ]
    },
    "feature": "도톰하게 구워낸 쇼트브레드 쿠키"
  },
  {
    "id": "package-purple-20261217",
    "title": "밸류드 케어시스 바이오랩로지 스칼프 앰플",
    "photos": [
      "24.webp"
    ],
    "keywords": [
      "밸류드 케어시스 바이오랩로지 스칼프 앰플"
    ],
    "details": {
      "brand": "밸류드 케어시스",
      "product": "바이오랩로지 스칼프 앰플",
      "form": "단상자",
      "description": [
        "밸류드 케어시스의 바이오랩로지 두피 앰플입니다.",
        "모발 한 올처럼 가는 곡선을 상자에 둘렀습니다.",
        "두 규격에 맞춰 곡선이 그리는 고리의 폭을 달리했습니다.",
        "보라색 위로 두피용 앰플이라는 이름이 드러납니다."
      ],
      "material": "백판지",
      "print": "1도 (퍼플)",
      "finish": "무광 코팅 · 부분 UV",
      "palette": [
        "#8C6DA7",
        "#4D306C",
        "#D2B8DC"
      ]
    },
    "feature": "두 가지 용량으로 만나는 두피 케어 앰플"
  },
  {
    "id": "package-261218-0",
    "title": "1plan 산양유 단백질분말",
    "photos": [
      "00.webp"
    ],
    "keywords": [
      "1plan 산양유 단백질분말"
    ],
    "details": {
      "brand": "1plan",
      "product": "산양유 단백질분말",
      "form": "원통형 용기",
      "description": [
        "1plan 산양유 단백질분말의 원통형 용기입니다.",
        "흰 용기에 산양유의 뽀얀 색을 살렸습니다.",
        "산양의 실루엣과 능선으로 원료를 표현했습니다.",
        "매일 꺼내 쓰는 병의 정면에 원료명을 모았습니다."
      ],
      "material": "백색 PP 라벨",
      "print": "2도 (남색·회색)",
      "finish": "무광 코팅",
      "palette": [
        "#F6F7FA",
        "#293349",
        "#9BA4AD"
      ]
    },
    "feature": "필요한 만큼 덜어 먹는 산양유 단백질 파우더"
  },
  {
    "id": "package-261218-1",
    "title": "BEAUNESS 데일비 데일리로 비우다",
    "photos": [
      "01.webp"
    ],
    "keywords": [
      "BEAUNESS 데일비 데일리로 비우다"
    ],
    "details": {
      "brand": "BEAUNESS",
      "product": "데일비 데일리로 비우다",
      "form": "단상자",
      "description": [
        "카카오와 차전자를 담은 데일비의 30포 패키지입니다.",
        "원료를 담은 그릇을 가는 선으로 그렸습니다.",
        "그 아래에 ‘데일리로 비우다’라는 이름을 붙였습니다.",
        "한 포 5g과 한 상자 30포를 나란히 표시했습니다."
      ],
      "material": "백판지",
      "print": "2도 (브라운·아이보리)",
      "finish": "무광 코팅",
      "palette": [
        "#786B60",
        "#B8A995",
        "#EEE1CB"
      ]
    },
    "feature": "카카오와 차전자를 담은 분말 30포"
  },
  {
    "id": "package-261218-2",
    "title": "DOCTOR TIPS AC Calming & Moisture",
    "photos": [
      "02.webp"
    ],
    "keywords": [
      "DOCTOR TIPS ACCalming & Moisture"
    ],
    "details": {
      "brand": "DOCTOR TIPS",
      "product": "AC Calming & Moisture",
      "form": "단상자 · 크림 튜브 · 토너 패드 용기",
      "description": [
        "닥터팁스의 진정·보습 라인 크림과 토너 패드입니다.",
        "민트색 두 줄이 튜브와 패드 용기를 잇습니다.",
        "크림은 긴 튜브 아래쪽에 품목을 표시했습니다.",
        "낮은 원형 용기에는 토너 패드 이름을 가로로 펼쳤습니다."
      ],
      "material": "백판지 · PE 튜브 · PP 용기",
      "print": "2도 (민트·검정)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#84BFB9",
        "#F7FAF8",
        "#293F41"
      ]
    },
    "feature": "진정과 보습을 위한 크림과 토너 패드"
  },
  {
    "id": "package-261218-4",
    "title": "HELIBEAN Brazil Cerrado",
    "photos": [
      "04.webp"
    ],
    "keywords": [
      "HELIBEAN Brazil Cerrado"
    ],
    "details": {
      "brand": "HELIBEAN",
      "product": "Brazil Cerrado",
      "form": "스탠드 파우치",
      "description": [
        "헬리빈의 브라질 세라도 원두 패키지입니다.",
        "원두를 고를 때 산지 이름이 먼저 읽히게 했습니다.",
        "나무와 지평선으로 세라도의 풍경을 담았습니다.",
        "봉투를 뒤집으면 원두의 상세 정보가 이어집니다."
      ],
      "material": "복합 필름",
      "print": "2도 (검정·회색)",
      "finish": "무광 라미네이팅",
      "palette": [
        "#F7F6F3",
        "#333231",
        "#909090"
      ]
    },
    "feature": "브라질 세라도 지역에서 재배한 커피 원두"
  },
  {
    "id": "package-261218-11",
    "title": "Le Behitz",
    "photos": [
      "11.webp"
    ],
    "keywords": [
      "Le Behitz"
    ],
    "details": {
      "brand": "패키지 디자인",
      "product": "Le Behitz",
      "form": "단상자",
      "description": [
        "Le Behitz의 프리미엄 세탁세제 패키지입니다.",
        "깨끗하게 세탁한 흰옷을 떠올리며 바탕을 비웠습니다.",
        "은은한 대리석 무늬가 상자 옆면까지 이어집니다.",
        "이니셜 아래에는 세탁세제임을 영문으로 밝혔습니다."
      ],
      "material": "백판지",
      "print": "1도 (검정)",
      "finish": "무광 코팅",
      "palette": [
        "#FDFBF7",
        "#232121",
        "#C9C2B9"
      ]
    },
    "feature": "의류 세탁을 위한 프리미엄 세제"
  },
  {
    "id": "package-261218-12",
    "title": "Mayer 마에르 레이어링 세탁세제 & 섬유유연제",
    "photos": [
      "12.webp"
    ],
    "keywords": [
      "Mayer 마에르 레이어링 세탁세제&섬유유연제"
    ],
    "details": {
      "brand": "Mayer 마에르",
      "product": "레이어링 세탁세제 & 섬유유연제",
      "form": "단상자 · 보틀",
      "description": [
        "마에르의 레이어링 세탁세제와 섬유유연제입니다.",
        "세탁 순서에 따라 꺼내 쓰는 두 제품을 색으로 나눴습니다.",
        "갈색과 주황색을 각 상자와 용기에 짝지었습니다.",
        "포장을 벗긴 뒤에도 색으로 용도를 구분할 수 있습니다."
      ],
      "material": "백판지 · PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "라벨 무광 라미네이팅",
      "palette": [
        "#F8F3E8",
        "#C8732E",
        "#563428"
      ]
    },
    "feature": "함께 사용하는 세탁세제와 섬유유연제"
  },
  {
    "id": "package-261218-14",
    "title": "orts moonlight mood gel",
    "photos": [
      "14.webp"
    ],
    "keywords": [
      "orts moonlight mood gel"
    ],
    "details": {
      "brand": "orts",
      "product": "moonlight mood gel",
      "form": "단상자",
      "description": [
        "오르츠 문라이트 무드 젤은 무향 젤 제품입니다.",
        "전면에 pH 5.5와 무향 표기를 함께 모았습니다.",
        "120ml 용량은 상자 아래에서 확인할 수 있습니다.",
        "옅은 로고와 짙은 글자로 제품 정보에 눈길을 모았습니다."
      ],
      "material": "백판지",
      "print": "2도 (베이지·검정)",
      "finish": "무광 코팅",
      "palette": [
        "#EDE5D8",
        "#8B725C",
        "#44362D"
      ]
    },
    "feature": "향을 더하지 않은 pH 5.5 젤 120ml"
  },
  {
    "id": "package-261218-15",
    "title": "Pour&Bake coffee",
    "photos": [
      "15.webp"
    ],
    "keywords": [
      "Pour&Bake coffee"
    ],
    "details": {
      "brand": "Pour&Bake",
      "product": "coffee",
      "form": "테이크아웃 컵",
      "description": [
        "푸어앤베이크의 테이크아웃 커피 컵입니다.",
        "손에 쥐고 돌려 보는 컵의 곡면에 맞춰 그렸습니다.",
        "한쪽에는 로고를, 반대쪽에는 색면을 펼쳤습니다.",
        "스틱커피의 추상 패턴을 매장 음료까지 이어 갔습니다."
      ],
      "material": "식품용 코팅 원지",
      "print": "4도 (CMYK)",
      "finish": "외면 수성 코팅",
      "palette": [
        "#CC3764",
        "#54A6CA",
        "#EB9046"
      ]
    },
    "feature": "테이크아웃으로 즐기는 푸어앤베이크 커피"
  },
  {
    "id": "package-261218-16",
    "title": "Pour&Bake 모카골드",
    "photos": [
      "16.webp"
    ],
    "keywords": [
      "Pour&Bake 모카골드"
    ],
    "details": {
      "brand": "Pour&Bake",
      "product": "모카골드",
      "form": "단상자",
      "description": [
        "푸어앤베이크 모카골드 스틱커피입니다.",
        "우유와 커피가 섞이는 모습을 곡선으로 그렸습니다.",
        "크림색과 갈색이 가로 상자 위에서 맞닿습니다.",
        "짙은색 아메리카노와 대비돼 맛을 구분하기 쉽습니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "palette": [
        "#CE9E54",
        "#733823",
        "#F8EBD1"
      ]
    },
    "feature": "부드러운 모카를 한 잔씩 즐기는 스틱커피"
  },
  {
    "id": "package-261218-18",
    "title": "YORIKO 요리코 치즈케이크 그릭요거트",
    "photos": [
      "18.webp"
    ],
    "keywords": [
      "YORIKO 요리코 치즈케이크 그릭요거트"
    ],
    "details": {
      "brand": "YORIKO 요리코",
      "product": "치즈케이크 그릭요거트",
      "form": "컵 · 뚜껑",
      "description": [
        "요리코 치즈케이크 그릭요거트의 컵 패키지입니다.",
        "뚜껑을 위에서 보고 맛을 고르는 장면에 맞췄습니다.",
        "일곱 가지 맛마다 배경색과 재료 그림을 바꿨습니다.",
        "컵을 모아 두어도 가운데 로고는 같은 자리에 보입니다."
      ],
      "material": "PP 컵 · 실링 필름",
      "print": "4도 (CMYK)",
      "finish": "열접착 실링",
      "palette": [
        "#DD5B31",
        "#263F7A",
        "#A5BE33"
      ]
    },
    "feature": "일곱 가지 맛으로 즐기는 컵 그릭요거트"
  },
  {
    "id": "package-261218-19",
    "title": "광천골드맛김",
    "photos": [
      "19.webp"
    ],
    "keywords": [
      "광천골드맛김"
    ],
    "details": {
      "brand": "패키지 디자인",
      "product": "광천골드맛김",
      "form": "손잡이형 상자",
      "description": [
        "광천골드맛김을 담은 손잡이형 선물 상자입니다.",
        "바다를 떠올리는 남색을 손잡이와 옆면에 썼습니다.",
        "밝은 앞면에는 작은 그림을 고루 흩어 놓았습니다.",
        "선물을 들었을 때 정면 아래에 이름이 보입니다."
      ],
      "material": "인쇄지 · 골판지",
      "print": "1도 (네이비)",
      "finish": "무광 라미네이팅",
      "palette": [
        "#F0EFEB",
        "#202F49",
        "#ABBAC8"
      ]
    },
    "feature": "손잡이 상자에 담은 광천 맛김 선물세트"
  },
  {
    "id": "package-261218-20",
    "title": "광천금메달 SALTED SEAFOOD",
    "photos": [
      "20.webp"
    ],
    "keywords": [
      "광천금메달 SALTED SEAFOOD"
    ],
    "details": {
      "brand": "광천금메달",
      "product": "SALTED SEAFOOD",
      "form": "병 라벨",
      "description": [
        "광천금메달의 젓갈 세 종류를 담은 병입니다.",
        "투명한 병 위쪽으로 내용물의 빛깔을 보여 줍니다.",
        "종류마다 라벨의 색과 무늬를 달리했습니다.",
        "냉장고에 나란히 두면 세로 이름표로 구분됩니다."
      ],
      "material": "백색 PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "유광 라미네이팅",
      "palette": [
        "#638150",
        "#B87442",
        "#963B42"
      ]
    },
    "feature": "종류별로 골라 먹는 병 젓갈 3종"
  },
  {
    "id": "package-261218-21",
    "title": "광천금메달 오젓",
    "photos": [
      "21.webp"
    ],
    "keywords": [
      "광천금메달 오젓"
    ],
    "details": {
      "brand": "광천금메달",
      "product": "오젓",
      "form": "단상자 · 원형 용기",
      "description": [
        "광천금메달 오젓은 새우젓의 한 종류입니다.",
        "새우 그림과 오젓이라는 이름을 붙여 배치했습니다.",
        "낮은 용기의 폭에 맞춰 그림을 가로로 펼쳤습니다.",
        "겉상자에도 같은 그림을 넣어 내용물을 알렸습니다."
      ],
      "material": "백판지 · PP 라벨",
      "print": "2도 (브라운·검정)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#F4E9D9",
        "#5D4635",
        "#B4977A"
      ]
    },
    "feature": "새우를 소금에 절여 담근 오젓"
  },
  {
    "id": "package-261218-22",
    "title": "드림팜 진천네 대추를 품은 노루궁뎅이 버섯즙",
    "photos": [
      "22.webp"
    ],
    "keywords": [
      "드림팜 진천네 대추를 품은 노루궁뎅이 버섯즙"
    ],
    "details": {
      "brand": "드림팜 진천네",
      "product": "대추를 품은 노루궁뎅이 버섯즙",
      "form": "단상자",
      "description": [
        "대추와 노루궁뎅이버섯을 담은 진천네 버섯즙입니다.",
        "붉은 대추와 흰 버섯을 한 줄기처럼 연결했습니다.",
        "낯선 버섯의 생김새를 그림으로 먼저 보여 줍니다.",
        "두 원료의 이름은 그림 아래 두 줄로 나눴습니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "palette": [
        "#F2E5D1",
        "#913930",
        "#462D23"
      ]
    },
    "feature": "대추와 노루궁뎅이버섯을 함께 담은 건강즙"
  },
  {
    "id": "package-261218-23",
    "title": "밥상도 풍년 건강한 식탁을 만들다",
    "photos": [
      "23.webp"
    ],
    "keywords": [
      "밥상도 풍년 건강한 식탁을 만들다"
    ],
    "details": {
      "brand": "밥상도 풍년",
      "product": "건강한 식탁을 만들다",
      "form": "선물 상자",
      "description": [
        "밥상도 풍년의 식품 선물 패키지입니다.",
        "상자를 펼친 논처럼 보고 들판을 가로로 그렸습니다.",
        "가까운 밭에서 먼 산까지 초록빛이 옅어집니다.",
        "그 위에 ‘건강한 식탁을 만들다’를 담았습니다."
      ],
      "material": "합지용 인쇄지 · 골판지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "palette": [
        "#ACC55D",
        "#355630",
        "#F0EBD6"
      ]
    },
    "feature": "우리 식탁을 위한 먹거리 선물세트"
  },
  {
    "id": "package-261218-28",
    "title": "이든센 센텔라콜라겐",
    "photos": [
      "28.webp"
    ],
    "keywords": [
      "이든센 센텔라콜라겐"
    ],
    "details": {
      "brand": "이든센",
      "product": "센텔라콜라겐",
      "form": "단상자",
      "description": [
        "이든센 센텔라콜라겐의 원료를 그림으로 풀었습니다.",
        "둥근 병풀 잎이 상자의 두 면에 걸쳐 펼쳐집니다.",
        "잎이 겹치는 부분은 녹색의 농도를 달리했습니다.",
        "밝은 여백에 센텔라와 콜라겐을 함께 표기했습니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "palette": [
        "#A9CC87",
        "#F3F5E9",
        "#487736"
      ]
    },
    "feature": "병풀과 콜라겐을 함께 담은 제품"
  },
  {
    "id": "package-261218-29",
    "title": "자담인 고려홍삼절편",
    "photos": [
      "29.webp"
    ],
    "keywords": [
      "자담인 고려홍삼절편"
    ],
    "details": {
      "brand": "자담인",
      "product": "고려홍삼절편",
      "form": "단상자",
      "description": [
        "홍삼을 얇게 썰어 만든 자담인 고려홍삼절편입니다.",
        "겹겹이 포갠 절편을 산의 능선으로 표현했습니다.",
        "짙은 남색 위로 금빛 선이 층을 이룹니다.",
        "세로로 쓴 이름이 산 그림과 상단 문양을 잇습니다."
      ],
      "material": "백판지",
      "print": "1도 (네이비)",
      "finish": "금박 · 무광 코팅",
      "palette": [
        "#18263E",
        "#B69860",
        "#7285A1"
      ]
    },
    "feature": "홍삼을 얇게 썰어 한 조각씩 즐기는 간식"
  },
  {
    "id": "package-261218-30",
    "title": "자담인 홍삼엑기스",
    "photos": [
      "30.webp"
    ],
    "keywords": [
      "자담인 홍삼엑기스"
    ],
    "details": {
      "brand": "자담인",
      "product": "홍삼엑기스",
      "form": "단상자 · 스틱",
      "description": [
        "자담인 홍삼엑기스를 한 포씩 담은 스틱 제품입니다.",
        "붉은 바탕과 짙은 중앙 면으로 농축액의 색을 담았습니다.",
        "좁은 스틱에 맞춰 이름을 세로로 길게 썼습니다.",
        "남색 홍삼절편과 색으로 제형을 구분했습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "2도 (레드·검정)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#882024",
        "#231B1D",
        "#CCAA71"
      ]
    },
    "feature": "한 포씩 휴대하는 스틱형 홍삼 농축액"
  },
  {
    "id": "package-261218-33",
    "title": "지리산 604 아카시아 꿀",
    "photos": [
      "33.webp"
    ],
    "keywords": [
      "지리산 604 아카시아 꿀"
    ],
    "details": {
      "brand": "지리산 604",
      "product": "아카시아 꿀",
      "form": "선물 상자 · 병",
      "description": [
        "지리산 604 아카시아 꿀 세 병을 담은 선물 세트입니다.",
        "뚜껑을 열면 병마다 꿀의 빛깔이 드러납니다.",
        "라벨 폭을 줄여 투명한 유리 면을 남겼습니다.",
        "짙은 받침 위에 세 병의 흰 이름표가 나란히 놓입니다."
      ],
      "material": "싸개지 · 보드지 · 유리병",
      "print": "2도 (오렌지·검정)",
      "finish": "무광 코팅 · 합지",
      "palette": [
        "#EA732A",
        "#312521",
        "#F3EBDD"
      ]
    },
    "feature": "지리산 아카시아 꿀 세 병을 담은 선물세트"
  },
  {
    "id": "package-261218-34",
    "title": "진천군 Jincheon Tiger",
    "photos": [
      "34.webp"
    ],
    "keywords": [
      "진천군 Jincheon Tiger"
    ],
    "details": {
      "brand": "진천군",
      "product": "Jincheon Tiger",
      "form": "선물 상자",
      "description": [
        "진천의 호랑이 문양을 담은 지역 기념 과자입니다.",
        "뚜껑에 그린 호랑이를 과자 표면에서도 만납니다.",
        "한 칸에 한 개씩 담아 무늬가 가려지지 않습니다.",
        "황금빛 뚜껑은 노릇하게 구운 과자의 색을 닮았습니다."
      ],
      "material": "인쇄지 · 골판지",
      "print": "2도 (황토색·검정)",
      "finish": "무광 코팅 · 칸막이 조립",
      "palette": [
        "#DCAB4C",
        "#74431D",
        "#FCE4A4"
      ]
    },
    "feature": "진천의 호랑이 문양을 새긴 지역 기념 과자"
  },
  {
    "id": "package-261218-35",
    "title": "진천네 호박팥차",
    "photos": [
      "35.webp"
    ],
    "keywords": [
      "진천네 진천네 호박팥차"
    ],
    "details": {
      "brand": "진천네",
      "product": "호박팥차",
      "form": "단상자",
      "description": [
        "호박과 팥을 함께 우려 마시는 진천네 호박팥차입니다.",
        "커다란 호박 곁에 작은 팥알을 모아 그렸습니다.",
        "두 재료의 크기 차이가 한눈에 드러납니다.",
        "팥에서 가져온 적갈색이 주황빛 호박을 돋보이게 합니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅",
      "palette": [
        "#88372E",
        "#3D2622",
        "#D98641"
      ]
    },
    "feature": "호박과 팥을 함께 우려 마시는 차"
  },
  {
    "id": "package-261218-36",
    "title": "푸다다 히알루룬산푸룬젤리스틱",
    "photos": [
      "36.webp"
    ],
    "keywords": [
      "푸다다 히알루룬산푸룬젤리스틱"
    ],
    "details": {
      "brand": "푸다다",
      "product": "히알루룬산푸룬젤리스틱",
      "form": "단상자 · 스틱",
      "description": [
        "푸룬농축액과 히알루론산을 담은 푸다다 젤리입니다.",
        "푸룬 껍질의 보라색을 상자와 스틱에 입혔습니다.",
        "앞면에는 한 포에 담긴 두 원료의 함량을 모았습니다.",
        "낱개 스틱에는 영문 브랜드명을 길게 펼쳤습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "2도 (퍼플·딥퍼플)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#73529B",
        "#BBA4D4",
        "#452F67"
      ]
    },
    "feature": "푸룬농축액과 히알루론산을 담은 젤리"
  },
  {
    "id": "package-261218-37",
    "title": "하이프로틴 젤리스틱",
    "photos": [
      "37.webp"
    ],
    "keywords": [
      "하이프로틴 젤리스틱"
    ],
    "details": {
      "brand": "하이프로틴",
      "product": "젤리스틱",
      "form": "단상자 · 스틱",
      "description": [
        "하이프로틴은 한 포씩 즐기는 단백질 젤리입니다.",
        "상자를 열면 개별 스틱의 hi 로고가 이어집니다.",
        "두 제품을 연두색과 분홍색으로 구분했습니다.",
        "한 포만 꺼내도 상자와 같은 색으로 맛을 찾습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅",
      "palette": [
        "#B7D95C",
        "#EF9899",
        "#263D26"
      ]
    },
    "feature": "한 포씩 즐기는 스틱형 단백질 젤리"
  }
];
  if(root.dataset.worksRoot==='library'){
    window.nwPackages=packageProjects.map(p=>({id:p.id,title:p.title,image:packagePhoto(p.photos[0]),colors:p.details.palette}));
    return;
  }
  function packagePortfolio(records) {
    const base = new Map(records.map(p => [p.id,p]));
    const curated = packageProjects.map((project, index) => {
      const original = base.get(project.id);
      const photos = [...new Set(project.photos)].map(packagePhoto);
      return { ...original, id: project.id, title: project.title, client: original?.client || '',
        keywords: [...new Set([...list(original?.keywords),...list(project.keywords)])],
        primaryCategory: original?.primaryCategory || 'package', filters: [...new Set([...list(original?.filters),'package'])],
        categories: [...new Set([...list(original?.categories),'package'])], kind: 'project',
        subtitle: project.feature, scope: '패키지 디자인', thumbnail: photos[0], packageGallery: photos, packageDetails: project.details || null,
        packageOnly: !original, sortOrder: -packageProjects.length - 100 + index };
    });
    const curatedIds = new Set(curated.map(p => p.id));
    // The rebuilt package selection is authoritative on the public index.
    // Preserve legacy multi-category projects under their other fields, without
    // exposing their retired package classification in the All view.
    const remaining = records.filter(p => !curatedIds.has(p.id)).flatMap(p => {
      const tags = [...new Set([p.primaryCategory, ...list(p.filters), ...list(p.categories)].filter(Boolean))];
      if (!tags.includes('package')) return [p];
      const activeTags = tags.filter(tag => tag !== 'package');
      if (!activeTags.length) return [];
      return [{ ...p, primaryCategory: p.primaryCategory === 'package' ? activeTags[0] : p.primaryCategory,
        filters: list(p.filters).filter(tag => tag !== 'package'), categories: list(p.categories).filter(tag => tag !== 'package') }];
    });
    return [...curated, ...remaining];
  }
  const presentationCovers = {'ouga-x-monggo':'/assets/images/ouga-x-monggo/cover.svg','myungwon-museum':'/assets/images/myungwon-museum/cover.svg',haveaseat:'/assets/images/haveaseat/cover.svg',alsole:'/assets/images/alsole/cover.svg',viva:'/assets/images/viva/cover.svg','world-cross':'/assets/images/world-cross/cover.svg','muscovy-duvet':'/assets/images/muscovy-duvet/cover.svg?v=guide-system','milk-please':'/assets/images/milk-please/card.svg',pausenality:'/assets/images/pausenality/card.svg','leanbody-lab':'/assets/images/leanbody-lab/card.svg','make-pasta':'/assets/images/make-pasta/card.svg','pizza-mama':'/assets/images/pizza-mama/card.svg',yoriko:'/assets/images/yoriko/card-v3.svg','1616-brunch-coffee':'/assets/images/1616/card.svg','hi-protein':'/assets/images/hi-protein/card.svg?v=2','roasting-visor':'/assets/images/roasting-visor/card.svg','dreamhanger':'/assets/images/dreamhanger/card.svg','acliv':'/assets/images/acliv/card.svg','terracle':'/assets/images/terracle/card.svg','dev-coffee':'/assets/images/dev-coffee/card.svg',mohb:'/assets/images/mohb/card.svg?v=2',aromachemi:'/assets/images/aromachemi/card.svg','blackpool-fc':'/assets/images/blackpool-fc/cover.svg','reading-fc':'/assets/images/reading-fc/cover.svg?v=reading6','west-bromwich-albion':'/assets/images/west-bromwich-albion/cover.svg?v=vector2','tythonic-industries':'/assets/images/tythonic/cover.svg','coventry-city-fc':'/assets/images/coventry/cover.svg',botanical:'/assets/images/botanical/cover.svg','greedy-scent':'/assets/images/greedy-scent/cover.svg','quest-school':'/assets/images/quest-school/cover.svg',mayer:'/assets/images/mayer/cover.svg',
    'recelleclore': 'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/a08094c7ef94e.png',
    'ouga': '/assets/images/ouga/cover-green.svg',
    'somsomlike': '/assets/images/somsomlike/cover-blue.svg',
    'pajama-jam': '/assets/images/pajama-jam/cover-purple.svg',
    'wooje-stay': '/assets/images/wooje-stay/cover.svg',
    'aesost-branding': '/assets/images/aesost/cover.svg',
    'relim-branding': '/assets/images/relim/cover.svg',
    chapter: '/assets/images/chapter/cover.svg',
    '1plan': '/assets/images/1plan/cover.svg',
    'taepyung-branding':'/assets/images/taepyung/identity.svg',
    privion:'/assets/images/privion/cover.svg',
    blondy:'/assets/images/blondy/cover.svg',
    selit: '/assets/images/selit/cover.svg?v=20261220.51',
    fulim: '/assets/images/fulim/cover.svg'
  };
  // Approved representative stills for logo-first branding cards. Leave photo-only cards unchanged.
  const presentationPreviews = {'ouga-x-monggo':'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/34776e47646ad.png','myungwon-museum':"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/e2077cb6c2a5a.png",haveaseat:'/assets/images/haveaseat/02.jpg',alsole:"https://nineworksdatabase.planus253.workers.dev/cdn/uncategorized/20261202-021931-0k8a2922-844a5da7.webp",viva:'/assets/images/viva/mockups/city-billboard.webp','world-cross':'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/a0b3f45f7103d.png','muscovy-duvet':'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d3559db284483.png','milk-please':'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/214073ab81ba1.png',pausenality:'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/95cbed01e9290.png','leanbody-lab':'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/502a37fac317b.png','make-pasta':'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/44f015c81f66d.png','pizza-mama':'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/eef218ae49446.png',yoriko:'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/3ad11424e6677.png','1616-brunch-coffee':'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/8f2a2a999d18d.png','hi-protein':'/assets/images/hi-protein/12.webp','roasting-visor':'/assets/images/package/261218/b11.webp','dreamhanger':'/assets/images/dreamhanger/package.svg','acliv':"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/4c61d6753f0e9.png",'terracle':'/assets/images/terracle/portfolio/terracle-09.webp','dev-coffee':'/assets/images/dev-coffee/photo-00.webp',mohb:'/assets/images/mohb/portfolio/mohb-05.webp',aromachemi:'/assets/images/aromachemi/portfolio/aroma-work-07.webp','blackpool-fc':'/assets/images/blackpool-fc/home-crest.webp','reading-fc':'/assets/images/reading-fc/kit-crest.webp','west-bromwich-albion':'/assets/images/west-bromwich-albion/throstle-panel.svg?v=vector2','tythonic-industries':'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/10c910299ace5.png','coventry-city-fc':'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/517bd95e4a6e8.jpg',botanical:'/assets/images/botanical/pump.jpg','greedy-scent':'/assets/images/greedy-scent/4e.jpg','quest-school':'/assets/images/quest-school/friends.svg',mayer:'/assets/images/mayer/01.webp',
    cfinder: '/assets/images/cfinder/characters-display.webp',
    pentagon: '/assets/images/pentagon/symbol-board-white.svg',
    ouga: 'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/7b326d236b1ba.png',
    somsomlike: 'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/e6fadd1e58467.png',
    'pajama-jam': '/assets/images/pajama-jam/logo-sign.webp',
    'wooje-stay': '/assets/images/wooje-stay/lobby.webp',
    'aesost-branding': '/assets/images/aesost/interior.webp',
    'relim-branding': 'https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/1c2d0d8d3c1e6.png',
    chapter: '/assets/images/chapter/bag-and-boxes.webp',
    '1plan': 'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/d9d41269d7313.jpeg',
    'taepyung-branding':'https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/3f0fd784cf0df.png',
    privion:'/assets/images/privion/radar.webp',
    blondy:'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/54b3db912601b.png',
    selit: '/assets/images/selit/exterior-sign.webp',
    fulim: '/assets/images/fulim/store-interior.webp'
  };
  const labels = { ...(catalog?.labels || {}) };
  // Branding belongs to Main Projects; Portfolio opens on package work.
  delete labels.branding;
  delete labels.all;
  // Website and system implementation cases are being curated separately
  // under Development Projects; keep their records and direct links intact.
  delete labels.website;
  delete labels.system;
  // Hide only Product / Brand Visual from the public category menu.
  delete labels.content;
  const featuredIds = catalog?.featuredIds || [];
  const featured = new Map(featuredIds.map((id, index) => [id, index]));
  // Temporary portfolio renewal hold: preserve source/CMS data and direct detail URLs.
  const isWebsiteWork = work => [work?.primaryCategory, ...(Array.isArray(work?.categories) ? work.categories : []), ...(Array.isArray(work?.filters) ? work.filters : [])].some(category => category === 'website' || category === 'develop');
  const allowed = p => p && p.id && p.id !== 'nineworks-crm' && !p.private && !p.hidden && !p.isPrivate;
  const list = value => Array.isArray(value) ? value : [];
  const text = value => typeof value === 'string' ? value.trim() : '';
  const norm = value => String(value || '').normalize('NFKC').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9가-힣]/g, '');
  function el(tag, cls, value) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value != null && value !== '') node.textContent = String(value);
    return node;
  }
  function safeUrl(value) {
    try {
      if (!text(value)) return '';
      const address = new URL(value, location.origin + '/');
      return /^https?:$/.test(address.protocol) ? address.href : '';
    } catch (_) { return ''; }
  }
  function link(label, href, cls = 'nw-link') {
    const anchor = el('a', cls, label);
    anchor.href = href;
    return anchor;
  }
  function button(label, cls, handler) {
    const node = el('button', cls, label);
    node.type = 'button';
    if (handler) node.addEventListener('click', handler);
    return node;
  }
  function image(src, alt, loading = 'lazy') {
    const node = el('img');
    node.alt = alt;
    node.loading = loading;
    node.decoding = 'async';
    if (src) node.src = src;
    return node;
  }
  const imageSource = value => typeof value === 'string' ? value : value?.src || value?.url;
  const coverSource = p => ['ouga-x-monggo','myungwon-museum','haveaseat','alsole','viva','world-cross','muscovy-duvet','milk-please','pausenality','leanbody-lab','make-pasta','pizza-mama','yoriko'].includes(p.id)?presentationCovers[p.id]:p.id==='1616-brunch-coffee'?presentationCovers[p.id]:p.id==='hi-protein'?presentationCovers[p.id]:p.id==='roasting-visor'?presentationCovers[p.id]: p.id==='dreamhanger'?presentationCovers[p.id]: p.id==='west-bromwich-albion'?presentationCovers[p.id]: p.id==='tythonic-industries'?presentationCovers[p.id]: p.id==='geongangmi'?'/assets/images/geongangmi/card.svg':p.id==='toylub'?'/assets/images/toylub/card.svg':p.id==='jewood'?'/assets/images/jewood/card.svg':p.id==='eat'?'/assets/images/eat/percent-coral.svg':p.id==='hurbi'?'/assets/images/hurbi/cover.svg':p.id==='we-bring'?'/assets/images/we-bring/signature.svg':p.id==='chajang'?'/assets/images/chajang/card.svg':p.id==='seolgadang'?'/assets/images/seolgadang/seol-card.svg':p.id==='breeze-coffee'?'/assets/images/breeze-coffee/card.svg':p.id==='botanical'?'/assets/images/botanical/card.svg':['wooje-stay','aesost-branding','relim-branding','1plan','fulim','greedy-scent','quest-school','botanical'].includes(p.id) ? presentationCovers[p.id] : list(p.packageGallery)[0] || (p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, 'thumbnail') ? p.cmsData.thumbnail : presentationCovers[p.id] || p.thumbnail || p.image || imageSource(list(p.images)[0]));
  const imageUrl = p => safeUrl(coverSource(p));
  // Case rendering must use the source taxonomy, not the navigation's visible tabs.
  const projectCategories = p => [...new Set([p.primaryCategory, ...list(p.filters), ...list(p.categories)])].filter(Boolean);
  const isConceptWork = p => window.nwIsConceptWork?.(p) === true;
  const isBrandCase = p => isConceptWork(p) || ['geongangmi','toylub','jewood','eat','west-bromwich-albion','hurbi','tythonic-industries','coventry-city-fc','cfinder','pentagon','ouga','somsomlike','pajama-jam','wooje-stay'].includes(p.id) || projectCategories(p).some(key => key === 'branding' || key === 'localbranding');
  const visibleFilters = p => [...new Set([p.primaryCategory, ...list(p.filters)])].filter(key => labels[key] && key !== 'all');
  const categoryText = p => projectCategories(p).filter(key => key !== 'all' && catalog?.labels?.[key]).slice(0, 3).map(key => catalog.labels[key]).join(' · ');
  function contextParams() {
    const current = new URLSearchParams(location.search), result = new URLSearchParams();
    ['filter', 'q', 'page', 'color', 'sort'].forEach(key => { if (current.get(key)) result.set(key, current.get(key)); });
    if (['home', 'selected', 'projects', 'about', 'lab', 'development', 'concept'].includes(current.get('from'))) result.set('from', current.get('from'));
    if (isConceptWork(current.get('work'))) { result.set('from', 'concept'); ['filter','q','page','color','sort'].forEach(key => result.delete(key)); }
    if (result.get('from') === 'projects' && Object.prototype.hasOwnProperty.call(projectGuides, current.get('type'))) result.set('type', current.get('type'));
    return result;
  }
  function detailHref(p) {
    const params = contextParams();
    params.set('work', p.id);
    if (isConceptWork(p)) params.set('from', 'concept');
    return DETAIL_PATH + '?' + params.toString();
  }
  function backHref(project) {
    const id = project.id;
    const params = contextParams();
    if (params.get('from') === 'home') return '/';
    if (params.get('from') === 'about') return '/about.html';
    if (params.get('from') === 'lab') return '/lab.html';
    if (params.get('from') === 'concept' || isConceptWork(id)) return '/concept.html' + (id ? '#work-' + encodeURIComponent(id) : '');
    if (params.get('from') === 'development') return '/development-projects.html';
    if (params.get('from') === 'selected') { const selected = new URLSearchParams(); ['q','sort'].forEach(key => { if (params.has(key)) selected.set(key, params.get(key)); }); return '/selected-works.html' + (selected.toString() ? '?' + selected.toString() : '') + (id ? '#work-' + encodeURIComponent(id) : ''); }
    if (params.get('from') === 'projects') return projectGuides[params.get('type')]?.href || '/projects.html';
    const filter = visibleFilters(project)[0];
    if (filter && !params.has('filter')) params.set('filter', filter);
    return INDEX_PATH + (params.toString() ? '?' + params.toString() : '') + (id ? '#work-' + encodeURIComponent(id) : '');
  }
  function backLabel(full = false) {
    const params = contextParams();
    const source = params.get('from');
    const guide = source === 'projects' && Object.prototype.hasOwnProperty.call(projectGuides, params.get('type')) ? projectGuides[params.get('type')] : null;
    if (guide) return guide.title + (full ? ' 안내로 돌아가기' : ' 안내');
    const names = {concept: ['콘셉트', '콘셉트로 돌아가기'], development: ['Develop', 'Develop로 돌아가기'], home: ['메인', '메인으로 돌아가기'], selected: ['브랜딩', '브랜딩으로 돌아가기'], projects: ['프로젝트 안내', '프로젝트 안내로 돌아가기'], about: ['나인웍스 소개', '나인웍스 소개로 돌아가기'], lab: ['NINEWORKS LAB', 'NINEWORKS LAB으로 돌아가기']};
    return (names[source] || ['서브 포트폴리오', '서브 포트폴리오로 돌아가기'])[full ? 1 : 0];
  }
  function contactHref(project, viewerFilter = '') {
    const params = new URLSearchParams();
    const context = contextParams();
    const categories = { branding: 'branding', localbranding: 'branding', package: 'package', detailpage: 'detailpage', content: 'visual', website: 'website', system: 'system', editorial: 'editorial', ir: 'editorial', instagram: 'content' };
    const type = viewerFilter ? categories[viewerFilter] : context.get('type') || categories[project.primaryCategory];
    if (['package','detailpage','localbranding','instagram','editorial'].includes(viewerFilter)) params.set('view', viewerFilter);
    if (type) params.set('projectType', type);
    params.set('work', project.id);
    return '/contact.html?' + params.toString();
  }
  function externalLink(label, href, cls = 'nw-link') {
    const anchor = link(label, href, cls);
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.setAttribute('aria-label', label + ' (새 창)');
    return anchor;
  }
  let indexController = null, started = false, painting = false, paintAgain = false, hubRevision = 0;
  function failure(message) {
    let restoreFocus = root.contains(document.activeElement);

    indexController?.destroy();
    indexController = null;
    if (root.dataset.worksRoot === 'detail') resetDetailMeta();
    const box = el('div', 'nw-work-connection-error');
    box.setAttribute('role', 'alert');
    const retry = button('다시 불러오기', 'nw-work-more', async () => {
      retry.disabled = true; retry.textContent = '연결 확인 중';
      try {
        if (hub?.retryPublic && hub.state.source === 'snapshot') { await hub.retryPublic(); await showCurrent(); }
        else reloadFresh();
      } catch (_) { failure('작업 목록에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.'); }
      finally { retry.disabled = false; retry.textContent = '다시 불러오기'; }
    });
    box.append(el('h2', '', '작업 목록에 연결하지 못했습니다.'), el('p', '', message), retry);
    root.replaceChildren(box);
    root.setAttribute('aria-busy', 'false');
    if (restoreFocus) retry.focus({ preventScroll: true });
  }
  if (!hub) { if (!recoverOnce()) failure('프로젝트 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'); return; }
  function collection() {
    if (typeof hub.getWorks === 'function') return hub.getWorks().filter(allowed);
    const collections = hub.getCollections();
    const projects = hub.getProjects().filter(allowed).map(p => ({ ...p, kind: 'project' }));
    const archives = [
      ...list(collections.visual).filter(p => !list(p.filters).includes('instagram')),
      ...list(collections.detailPages), ...list(collections.localBranding), ...list(collections.instagram)
    ].filter(allowed).map(p => ({ ...p, kind: 'archive' }));
    return [...new Map([...projects, ...archives].map(p => [p.id, p])).values()];
  }
  const detailInfo = {
  "detail-1": {
    "brand": "동국제약",
    "product": "마데카프라임",
    "feature": "집에서 사용하는 피부 관리 디바이스",
    "type": "뷰티 디바이스",
    "focus": "기능과 사용법",
    "description": [
      "집에서도 혼자 다룰 수 있을까?",
      "얼굴에 헤드를 대는 장면으로 사용 난이도에 답합니다.",
      "기기를 쥔 손과 버튼을 보여 조작법을 짚습니다.",
      "앰플을 함께 쓰는 순서까지 평소 관리 습관과 연결합니다."
    ]
  },
  "detail-2": {
    "brand": "할리스커피",
    "product": "디저트",
    "feature": "커피와 곁들이는 할리스 디저트 메뉴",
    "type": "카페 디저트",
    "focus": "케이크 단면과 크기",
    "description": [
      "한 조각을 잘랐을 때 어떤 맛이 보일까?",
      "당근 시트와 크림이 겹친 단면으로 촉촉함을 전합니다.",
      "케이크의 지름과 높이로 함께 먹을 양을 가늠하게 합니다.",
      "구성품과 먹는 방법까지 보여 선물할 때의 궁금증을 풉니다."
    ]
  },
  "detail-3": {
    "brand": "동국제약",
    "product": "테카티놀 앰플 & 토너",
    "feature": "토너와 앰플로 이어지는 두 단계 스킨케어",
    "type": "스킨케어",
    "focus": "제품별 역할",
    "description": [
      "토너와 앰플, 둘 다 필요할까?",
      "두 제품을 함께 보여 주고 각각의 역할을 구분합니다.",
      "제형을 비교해 손끝에서 느낄 차이를 설명합니다.",
      "사용 순서에 따라 내게 필요한 단계를 고르게 합니다."
    ]
  },
  "detail-4": {
    "brand": "토일럽",
    "product": "토일럽",
    "feature": "일상 속 사용 장면으로 보는 토일럽",
    "type": "브랜드 소개",
    "focus": "제품 사용 장면",
    "description": [
      "토일럽을 내 일상에 들이면 무엇이 달라질까?",
      "제품을 처음 마주하는 순간보다 쓰는 순간에 주목합니다.",
      "손에 닿는 부분과 사용 동작을 한 장면으로 연결합니다.",
      "구성품마다 어떤 상황에서 필요한지 짚습니다."
    ]
  },
  "detail-5": {
    "brand": "모브커피",
    "product": "모브커피",
    "feature": "한 잔의 향과 맛으로 고르는 커피",
    "type": "커피",
    "focus": "향미와 음용법",
    "description": [
      "첫 모금에서 어떤 향이 날까?",
      "원두의 특징을 한 잔에서 느낄 맛으로 풀어냅니다.",
      "향과 여운을 구분해 취향을 대입하게 합니다.",
      "평소 커피를 마시는 방식에 맞춰 선택을 돕습니다."
    ]
  },
  "detail-6": {
    "brand": "오믹셀",
    "product": "오믹셀",
    "feature": "오믹셀의 제품 구성과 사용 가이드",
    "type": "제품 소개",
    "focus": "구성과 사용법",
    "description": [
      "오믹셀을 처음 쓴다면 무엇부터 살펴볼까?",
      "한 세트의 구성을 펼쳐 각 부분의 쓰임을 짚습니다.",
      "낯선 기능은 실제로 사용하는 동작과 연결합니다.",
      "처음부터 혼자 쓸 수 있을지 판단하게 합니다."
    ]
  },
  "detail-7": {
    "brand": "솜솜라이크",
    "product": "피크닉매트",
    "feature": "야외에 펼쳐 쓰는 휴대용 피크닉매트",
    "type": "아웃도어",
    "focus": "크기와 휴대성",
    "description": [
      "둘이 앉고 도시락까지 펼칠 수 있을까?",
      "매트 위에 소지품을 놓아 여유 공간을 보여 줍니다.",
      "앉을 때 닿는 표면은 질감이 보이도록 확대합니다.",
      "접었을 때의 부피까지 비교해 휴대성을 짚습니다."
    ]
  },
  "detail-8": {
    "brand": "보태니컬",
    "product": "안티헤어로스 샴푸",
    "feature": "두피와 모발을 함께 씻는 데일리 샴푸",
    "type": "헤어 케어",
    "focus": "세정과 사용법",
    "description": [
      "매일 두피에 직접 닿는 샴푸, 무엇을 볼까?",
      "보태니컬이라는 이름을 실제 원료 이야기로 풀어냅니다.",
      "손에 덜어낸 제형과 거품을 연결해 사용감을 전합니다.",
      "두피와 모발을 씻는 과정에서 제품의 쓰임을 보여 줍니다."
    ]
  },
  "detail-9": {
    "brand": "무벅",
    "product": "버그프리 기피제",
    "feature": "야외 활동 전 챙기는 벌레 기피제",
    "type": "야외용품",
    "focus": "기피 대상과 분사 방식",
    "description": [
      "모기와 진드기, 한 번에 대비할 수 있을까?",
      "두 벌레를 아이콘으로 구분해 기피 대상을 먼저 알립니다.",
      "이카리딘 성분 설명에 미스트 분사 장면을 이어 붙입니다.",
      "야외 활동별 사용법과 주의 사항까지 안내합니다."
    ]
  },
  "detail-10": {
    "brand": "머스코비",
    "product": "듀벳",
    "feature": "침대 위를 감싸는 포근한 이불",
    "type": "침구",
    "focus": "소재와 사이즈",
    "description": [
      "침대에 덮으면 양옆으로 얼마나 내려올까?",
      "이불이 침대 가장자리를 감싸는 모습으로 폭을 전합니다.",
      "접힌 모서리에서 두께와 포근한 볼륨을 보여 줍니다.",
      "내 침대에 맞는 규격을 고를 수 있게 연결합니다."
    ]
  },
  "detail-11": {
    "brand": "아르테포맨",
    "product": "아르테포맨",
    "feature": "남성의 일상에 맞춘 그루밍 제품",
    "type": "남성 케어",
    "focus": "일상 관리",
    "description": [
      "바쁜 아침에도 꾸준히 쓸 수 있을까?",
      "매일 반복하는 관리 순서에 제품을 대입합니다.",
      "단계별로 무엇을 언제 쓰는지 짧게 짚습니다.",
      "평소 습관에 더할 수 있는 관리법을 제안합니다."
    ]
  },
  "detail-12": {
    "brand": "바노바기 & 네오메딕스",
    "product": "피포뮬러",
    "feature": "두 브랜드가 함께 선보인 피포뮬러",
    "type": "공동 브랜드",
    "focus": "제품 구성",
    "description": [
      "두 브랜드가 함께 만든 이유는 무엇일까?",
      "바노바기와 네오메딕스의 만남을 출발점으로 삼습니다.",
      "피포뮬러의 구성에서 협업의 특징을 짚습니다.",
      "이름만으로 알기 어려운 제품의 쓰임까지 설명합니다."
    ]
  },
  "detail-13": {
    "brand": "마데카 더마 에스테클리닉",
    "product": "스킨 마이크로바이옴 앰플",
    "feature": "마이크로바이옴을 주제로 한 스킨케어 앰플",
    "type": "스킨케어",
    "focus": "성분과 제형",
    "description": [
      "마이크로바이옴, 앰플을 고를 때 왜 눈여겨볼까?",
      "낯선 용어를 피부 관리에 관한 질문으로 바꿉니다.",
      "원료의 특징과 피부에 닿는 제형을 구분해 설명합니다.",
      "평소 관리 순서에서 언제 사용하는지 짚습니다."
    ]
  },
  "detail-14": {
    "brand": "할리스",
    "product": "레드 벨벳",
    "feature": "붉은 시트와 크림이 어우러진 케이크",
    "type": "카페 디저트",
    "focus": "단면과 풍미",
    "description": [
      "붉은 시트 사이, 크림은 얼마나 들어 있을까?",
      "레드 벨벳을 자른 단면으로 시트와 크림의 비율을 전합니다.",
      "두 층을 한입에 먹을 때의 식감을 떠올리게 합니다.",
      "커피와 함께 즐길 디저트를 고르는 장면으로 이어갑니다."
    ]
  },
  "detail-15": {
    "brand": "쥬드",
    "product": "클렌저",
    "feature": "손을 씻을 때 쓰는 펌프형 클렌저",
    "type": "핸드 케어",
    "focus": "제형과 세정",
    "description": [
      "매일 세면대에 두고 쓸 클렌저라면?",
      "펌프를 한 손으로 누르는 동작에서 시작합니다.",
      "덜어낸 제형이 거품으로 바뀌는 과정을 보여 줍니다.",
      "세면대 위에서 차지하는 공간도 함께 가늠하게 합니다."
    ]
  },
  "detail-16": {
    "brand": "동국제약",
    "product": "마데카 그린 리얼 포어 패드",
    "feature": "한 장씩 꺼내 쓰는 피부결 관리 패드",
    "type": "스킨케어",
    "focus": "패드와 사용법",
    "description": [
      "패드 한 장으로 볼을 얼마나 덮을 수 있을까?",
      "얼굴 위에 올린 모습으로 한 장의 크기를 보여 줍니다.",
      "표면을 확대해 피부에 닿는 결을 살펴보게 합니다.",
      "꺼내는 순간부터 닦아 내는 동작까지 연결합니다."
    ]
  },
  "detail-17": {
    "brand": "수퍼 리퀴드",
    "product": "더마 밸런스 젤",
    "feature": "피부에 펴 바르는 젤 타입 케어 제품",
    "type": "피부 관리",
    "focus": "젤의 질감",
    "description": [
      "젤을 얇게 펴면 어떤 느낌일까?",
      "한 방울이 형태를 유지하는 모습에서 시작합니다.",
      "손끝으로 펼친 뒤의 투명감과 두께를 비교합니다.",
      "말로 설명하기 어려운 질감을 사용 장면으로 전합니다."
    ]
  },
  "detail-18": {
    "brand": "카푸드",
    "product": "버거볼",
    "feature": "버거의 재료를 한 그릇에 담은 메뉴",
    "type": "식품",
    "focus": "재료와 구성",
    "description": [
      "버거를 한 그릇에 담으면 어떻게 달라질까?",
      "위에서 내려다본 버거볼로 익숙한 재료를 보여 줍니다.",
      "한 그릇에 담긴 재료의 비율로 양을 가늠하게 합니다.",
      "한입에 어떤 조합을 맛볼 수 있을지 떠올리게 합니다."
    ]
  },
  "detail-19": {
    "brand": "메카버스",
    "product": "아이패드 케이스",
    "feature": "아이패드 본체에 맞춰 끼우는 보호 케이스",
    "type": "태블릿 액세서리",
    "focus": "장착과 호환성",
    "description": [
      "케이스를 끼워도 버튼과 카메라가 잘 맞을까?",
      "장착한 상태에서 카메라 주변의 여유 공간을 짚습니다.",
      "모서리를 감싸는 깊이는 측면에서 보여 줍니다.",
      "주문 전 내 아이패드의 기종과 대조하게 합니다."
    ]
  },
  "detail-20": {
    "brand": "쥬드",
    "product": "데일리 케어",
    "feature": "매일 사용하는 쥬드의 케어 라인",
    "type": "데일리 케어",
    "focus": "라인업",
    "description": [
      "쥬드 라인에서 내게 필요한 제품은 무엇일까?",
      "제품을 나란히 놓고 용기와 쓰임을 연결합니다.",
      "하루 중 언제 손이 가는지 장면별로 나눕니다.",
      "함께 쓸 제품과 따로 쓸 제품을 고르게 합니다."
    ]
  },
  "detail-21": {
    "brand": "아클리브",
    "product": "아이패드 필름",
    "feature": "기종별로 고르는 아이패드 화면 보호 필름",
    "type": "태블릿 액세서리",
    "focus": "부착과 호환성",
    "description": [
      "화면 끝까지 맞을까, 혼자 붙일 수 있을까?",
      "카메라와 필름 가장자리가 만나는 부분을 짚습니다.",
      "처음 위치를 잡는 순간부터 부착 순서를 안내합니다.",
      "기종과 화면 크기를 확인해 선택 실수를 줄입니다."
    ]
  },
  "detail-22": {
    "brand": "여주",
    "product": "여주 주스",
    "feature": "여주를 음료로 즐기는 주스",
    "type": "음료",
    "focus": "원료와 음용",
    "description": [
      "여주를 주스로 마시면 어떤 맛일까?",
      "여주 특유의 쌉싸름한 맛에서 호기심을 이끌어 냅니다.",
      "원물과 잔에 담긴 주스를 함께 보여 색을 비교합니다.",
      "처음 맛볼 때 참고할 음용 정보를 이어서 안내합니다."
    ]
  },
  "detail-23": {
    "brand": "컬리올리",
    "product": "속눈썹",
    "feature": "눈매에 맞춰 고르는 속눈썹",
    "type": "아이 메이크업",
    "focus": "컬과 길이",
    "description": [
      "눈을 떴을 때 컬이 얼마나 올라올까?",
      "옆모습에서 속눈썹이 휘어지는 각도를 보여 줍니다.",
      "정면에서는 모의 간격과 길이에 따른 차이를 짚습니다.",
      "원하는 눈매에 맞춰 컬을 고르도록 돕습니다."
    ]
  },
  "detail-24": {
    "brand": "하이 프로틴",
    "product": "젤리",
    "feature": "한 포씩 휴대하는 스틱형 단백질 젤리",
    "type": "간식",
    "focus": "맛과 포장",
    "description": [
      "단백질을 음료 대신 젤리로 즐긴다면?",
      "스틱 끝으로 드러난 젤리의 질감에 시선을 모읍니다.",
      "포장 색으로 맛을 구분해 원하는 제품을 찾게 합니다.",
      "한 포 분량과 상자 구성을 비교해 구매량을 가늠합니다."
    ]
  },
  "detail-25": {
    "brand": "Raine Lab",
    "product": "도마",
    "feature": "주방 조리대 위에서 쓰는 도마",
    "type": "주방용품",
    "focus": "작업 면과 크기",
    "description": [
      "재료를 썰고 옆에 모아 둘 공간이 충분할까?",
      "칼과 식재료를 함께 놓아 실제 작업 폭을 보여 줍니다.",
      "옆면의 두께와 칼이 닿는 표면을 따로 살핍니다.",
      "씻고 보관할 자리까지 고려해 크기를 고르게 합니다."
    ]
  },
  "detail-26": {
    "brand": "상주 으뜸농원",
    "product": "곶감",
    "feature": "상주에서 말린 곶감 선물세트",
    "type": "지역 먹거리",
    "focus": "산지와 선물 구성",
    "description": [
      "선물 상자 안의 곶감은 얼마나 실할까?",
      "한 알을 갈라 말린 겉면과 촉촉한 속살을 대비합니다.",
      "크기와 빛깔을 보여 준 뒤 상주 산지 이야기로 잇습니다.",
      "받는 사람이 처음 보게 될 포장 구성도 확인하게 합니다."
    ]
  },
  "detail-27": {
    "brand": "더 페트리셔",
    "product": "본 마탱 센텔라 캄 토너",
    "feature": "병풀을 담은 데일리 토너",
    "type": "스킨케어",
    "focus": "원료와 사용감",
    "description": [
      "세안 직후 첫 단계에 어떤 토너를 쓸까?",
      "센텔라를 친숙한 이름인 병풀로 풀어 소개합니다.",
      "원료에 대한 관심을 손에 덜어 낸 토너로 옮깁니다.",
      "아침에 바르는 장면으로 사용감을 떠올리게 합니다."
    ]
  },
  "detail-28": {
    "brand": "더 페트리셔",
    "product": "히알루론 딥 컴포트 토너",
    "feature": "수분 관리에 초점을 둔 히알루론 토너",
    "type": "스킨케어",
    "focus": "보습과 제형",
    "description": [
      "수분 토너는 피부 위에서 어떻게 퍼질까?",
      "히알루론 성분에 대한 설명을 제형과 연결합니다.",
      "손에 덜었을 때와 얇게 펼쳤을 때를 비교합니다.",
      "원하는 수분감과 질감에 맞는지 판단하게 합니다."
    ]
  },
  "detail-29": {
    "brand": "더 페트리셔",
    "product": "퓨어 더스트 풋크림",
    "feature": "발과 뒤꿈치에 펴 바르는 풋크림",
    "type": "풋 케어",
    "focus": "크림과 사용 부위",
    "description": [
      "건조한 뒤꿈치에 크림이 어떻게 발릴까?",
      "튜브에서 짜낸 크림이 모양을 유지하는 모습을 짚습니다.",
      "발뒤꿈치에 펴 바르는 동작으로 밀도를 전합니다.",
      "샤워 뒤 관리 습관에 더하는 방법까지 안내합니다."
    ]
  },
  "detail-30": {
    "brand": "더 페트리셔",
    "product": "클라우드 엔자임 파우더 워시",
    "feature": "물과 만나 거품이 되는 가루 세안제",
    "type": "클렌징",
    "focus": "제형 변화",
    "description": [
      "고운 가루이 어떻게 거품으로 바뀔까?",
      "마른 파우더와 물을 머금은 거품을 대비합니다.",
      "손바닥에 물을 더하고 문지르는 순서를 짚습니다.",
      "가루 세안제를 처음 쓰는 사람도 따라 하게 합니다."
    ]
  },
  "detail-31": {
    "brand": "Future Way",
    "product": "마스크",
    "feature": "얼굴을 감싸는 일상용 마스크",
    "type": "생활용품",
    "focus": "형태와 착용",
    "description": [
      "내 얼굴에는 어디까지 덮일까?",
      "마스크를 펼친 모습과 착용한 얼굴을 연결합니다.",
      "코와 턱을 감싸는 범위는 옆모습으로 보여 줍니다.",
      "실제 착용 모습과 제품 크기를 대조하게 합니다."
    ]
  },
  "detail-32": {
    "brand": "더 페트리셔",
    "product": "레인리프 멀티 시카 젤크림",
    "feature": "젤과 크림의 질감을 함께 담은 시카 케어",
    "type": "스킨케어",
    "focus": "제형과 사용감",
    "description": [
      "젤일까, 크림일까?",
      "덜어냈을 때의 볼륨과 바른 뒤의 투명감을 대비합니다.",
      "서로 다른 두 질감으로 젤크림이라는 이름을 설명합니다.",
      "시카 성분과 사용감을 각각 살펴보게 합니다."
    ]
  },
  "detail-33": {
    "brand": "더스파",
    "product": "더스파",
    "feature": "욕실에서 사용하는 더스파 제품 가이드",
    "type": "욕실용품",
    "focus": "구조와 사용법",
    "description": [
      "우리 집 욕실에서도 쓰기 편할까?",
      "욕실 안에서 손이 닿는 위치에 주목합니다.",
      "제품을 쥔 모습과 세부 구조를 연결해 보여 줍니다.",
      "설치 공간과 사용 환경을 떠올리며 고르게 합니다."
    ]
  },
  "detail-34": {
    "brand": "마음이든",
    "product": "마음이든",
    "feature": "마음이든의 제품 구성과 선택 가이드",
    "type": "브랜드 소개",
    "focus": "상품 구성",
    "description": [
      "어떤 구성이 내게 가장 잘 맞을까?",
      "마음이든의 제품을 한자리에 펼쳐 차이를 짚습니다.",
      "구성품별로 필요한 상황을 짝지어 소개합니다.",
      "선택한 구성에 무엇이 포함되는지 다시 확인하게 합니다."
    ]
  },
  "detail-35": {
    "brand": "모비스",
    "product": "모비스",
    "feature": "모비스 제품의 외형과 주요 기능 안내",
    "type": "제품 소개",
    "focus": "기능과 사용 환경",
    "description": [
      "내가 자주 쓰는 기능은 어디에 있을까?",
      "제품의 전체 모습에서 해당 부분으로 시선을 좁힙니다.",
      "기능 이름을 실제 사용하는 순간과 연결합니다.",
      "사용 환경에서 필요한 조건을 확인하게 합니다."
    ]
  },
  "detail-36": {
    "brand": "더 페트리셔",
    "product": "듀베일 핸드크림",
    "feature": "손을 씻은 뒤 바르는 보습 크림",
    "type": "핸드 케어",
    "focus": "보습과 사용감",
    "description": [
      "손을 씻은 뒤 바로 바르면 어떤 느낌일까?",
      "손등 위에 덜어낸 크림의 농도부터 보여 줍니다.",
      "얇게 펴 바르는 장면으로 발림성을 전합니다.",
      "손에 쥔 크기로 휴대할 때의 부피도 짚습니다."
    ]
  },
  "detail-37": {
    "brand": "아이패드",
    "product": "아이패드",
    "feature": "화면과 본체를 함께 살펴보는 태블릿 가이드",
    "type": "태블릿",
    "focus": "화면과 외형",
    "description": [
      "화면은 넓게 보이면서 손에 들기 편할까?",
      "정면에서는 화면과 테두리의 비율을 보여 줍니다.",
      "옆면과 손에 든 모습을 이어 두께를 가늠하게 합니다.",
      "책상에서 볼 때와 이동할 때의 쓰임을 비교합니다."
    ]
  }
};
  function localBrandingPreview(p) {
    if (!list(p.filters).includes('localbranding')) return p;
    const gallery = [...new Set([imageUrl(p), ...list(p.images).map(x => safeUrl(imageSource(x)))].filter(Boolean))];
    if (!gallery.length) return p;
    return {...p, detailGallery:gallery, detailInfo:{
      id:p.id, shareable:true, storyTitle:'프로젝트 설명', brand:'GROW FARMERS', product:p.title,
      facts:[['프로젝트 파트너','GROW FARMERS'],['프로젝트 분야','로컬 푸드 브랜딩'],['디자인 범위','브랜드 비주얼 · 패키지 디자인'],['주요 적용','제품 패키지 · 선물세트']],
      description:['지역의 원물과 제품이 가진 고유한 특성을 분석하고, 소비자에게 전달되는 브랜드 이미지와 패키지 경험으로 연결했습니다.','제품의 특성과 판매 환경을 고려해 시각적 차별성과 상품성을 함께 설계했습니다.']
    }};
  }
  function detailPreview(p) {
    if (p.id === 'centellian-24') {
      const withoutDetail = tags => list(tags).filter(t => t !== 'detailpage');
      return {...p, filters:withoutDetail(p.filters), categories:withoutDetail(p.categories)};
    }
    if (!list(p.filters).includes('detailpage')) return p;
    const data = detailInfo[p.id] || detailInfo[p.canonicalId];
    const gallery = [...new Set([imageUrl(p), ...list(p.images).map(x=>safeUrl(imageSource(x)))].filter(Boolean))];
    if (!gallery.length) return p;
    const feature = data?.feature || p.subtitle || p.title;
    return {...p, subtitle:feature, detailGallery: gallery, detailInfo:{
      brand:data && data.brand !== data.product ? data.brand : data?.type || p.client || '상세페이지',
      product:data?.product || p.title,
      facts:[['제품군',data?.type],['작업 유형','상품 상세페이지'],['주요 내용',data?.focus],['시안 이미지',gallery.length+'장']],
      description:data?.description || [feature]
    }};
  }
  function orderItems(items) {
    return items.map((p, index) => ({ p, index })).sort((a, b) => {
      const ar = a.p.featured ? (featured.get(a.p.id) ?? 1000) : 2000;
      const br = b.p.featured ? (featured.get(b.p.id) ?? 1000) : 2000;
      return (a.p.sortOrder || 0) - (b.p.sortOrder || 0) || ar - br || (a.p.kind === b.p.kind ? 0 : a.p.kind === 'project' ? -1 : 1) || a.index - b.index;
    }).map(entry => entry.p);
  }
  function socialRatio(img) {
    const ratio = img.naturalWidth / img.naturalHeight;
    // Include the original 1920 × 2214 portrait series as well as 4:5 posts.
    return Math.abs(ratio / .8 - 1) <= .035 || Math.abs(ratio - 1920 / 2214) < .002;
  }
  function socialSources(p) { return [...new Set([imageUrl(p), ...list(p.images).map(v=>safeUrl(typeof v==='string'?v:v?.src||v?.url))].filter(Boolean))]; }
  const isKnownSocial = p => /^(s2h|aimingj)-social-/.test(p.id) || p.id === 'instagram-feed-06';
  function card(p, index, openPackage) {
    const article = el('article', 'nw-card nw-work-card');
    article.id = 'work-' + p.id;
    const socialMode = Boolean(openPackage && visibleFilters(p).includes('instagram'));
    const packageMode = Boolean(openPackage && (socialMode || p.detailGallery || p.packageGallery || visibleFilters(p).includes('package') || visibleFilters(p).includes('localbranding')));
    const anchor = link('', p.packageOnly ? imageUrl(p) : detailHref(p), 'nw-work-card-link');
    anchor.dataset.workId = p.id;
    if (packageMode) {
      if (p.packageDetails || p.detailInfo || socialMode) anchor.href = previewUrl(p);
      if (!socialMode) article.classList.add('nw-package-card');
      anchor.setAttribute('aria-haspopup','dialog');
      anchor.setAttribute('aria-label', p.title + ' 이미지 확대 보기');
      anchor.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (openPackage(p, anchor)) event.preventDefault();
      });
    } else anchor.addEventListener('click', () => { anchor.href = detailHref(p); });
    const media = el('div', 'nw-image nw-work-thumbnail');
    const filters = visibleFilters(p), src = ['mohb','aromachemi'].includes(p.id) ? `/assets/images/${p.id}/thumbnail.svg` : imageUrl(p);
    if (filters.includes('detailpage')) media.classList.add('is-detail-preview');
    else if (p.kind === 'archive') media.classList.add('is-contained');
    else if (filters.includes('website')) media.classList.add('is-web-preview');
    if (filters.includes('instagram')) media.classList.add('is-social-preview');
    function fallback() {
      media.classList.add('is-text');
      const copy = el('div', 'nw-work-text');
      copy.append(el('span', 'nw-work-text-category', categoryText(p)), el('strong', '', p.title));
      if (p.systemCard && list(p.features).length) {
        const features = el('ul');
        p.features.slice(0, 3).forEach(value => features.append(el('li', '', value)));
        copy.append(features);
      } else if (p.subtitle) copy.append(el('p', '', p.subtitle));
      media.replaceChildren(copy);
    }
    if (src) {
      const firstRow = innerWidth > 900 ? 3 : innerWidth > 560 ? 2 : 1;
      const defer = index >= firstRow && window.nwLoadNear;
      const picture = image('', p.title, index < firstRow ? 'eager' : 'lazy');
      if (defer) defer(picture,src);
      else if (window.nwSetCardImage) window.nwSetCardImage(picture,src);
      else picture.src = src;
      picture.width = 800;
      picture.height = 600;
      if (socialMode) {
        picture.width=800; picture.height=1000;
        const sources=socialSources(p); let candidate=0;
        function advance(){candidate++;if(candidate>=sources.length){article.hidden=true;return}picture.src=sources[candidate]}
        function confirmRatio(){if(!socialRatio(picture))advance()}
        picture.addEventListener('load',confirmRatio);
        picture.addEventListener('error',advance);
        if(picture.complete && picture.naturalWidth>0)confirmRatio();
      } else picture.addEventListener('error', fallback, { once: true });
      media.append(picture);
      if (!packageMode && isBrandCase(p)) {
        const hoverSrc = safeUrl(['ouga-x-monggo','myungwon-museum','haveaseat','alsole','viva','world-cross','muscovy-duvet','milk-please','pausenality','leanbody-lab','make-pasta','pizza-mama','yoriko'].includes(p.id)?presentationPreviews[p.id]:p.id==='1616-brunch-coffee'?presentationPreviews[p.id]:p.id==='hi-protein'?presentationPreviews[p.id]:p.id==='geongangmi'?'/assets/images/geongangmi/portfolio/ggm-01.webp':p.id==='toylub'?'/assets/images/toylub/studio1.webp':p.id==='jewood'?'/assets/images/jewood/0.webp':p.id==='eat'?'/assets/images/eat/eat-0.webp':p.id==='hurbi'?'/assets/images/hurbi/hurbi-3.webp':p.id==='we-bring'?'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/089fe195a5ec3.png':p.id==='chajang'?'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/5141a6fc25a19.png':p.id==='seolgadang'?'/assets/images/seolgadang/04.webp':p.id==='breeze-coffee'?'/assets/images/breeze-coffee/sign.webp':['wooje-stay','aesost-branding','relim-branding','1plan','fulim','greedy-scent','quest-school','botanical'].includes(p.id) ? presentationPreviews[p.id] : p.cmsData?.hoverImage || p.hoverImage || presentationPreviews[p.id]);
        if (hoverSrc && hoverSrc !== src && matchMedia('(hover:hover) and (pointer:fine)').matches) {
          const preview = image('', '', 'lazy');
          preview.className = 'nw-work-hover-preview';
          preview.setAttribute('aria-hidden', 'true');
          preview.addEventListener('load', () => media.classList.add('is-hover-preview-ready'), {once:true});
          preview.addEventListener('error', () => {preview.remove();media.classList.remove('is-hover-preview-ready')}, {once:true});
          media.append(preview);
          if (window.nwLoadNear) window.nwLoadNear(preview,hoverSrc,true);
          else preview.src = hoverSrc;
        }
      }
    } else fallback();
    const meta = el('div', 'nw-card-meta nw-work-card-meta');
    meta.append(el('h3', '', p.title));
    if (p.subtitle && !packageMode && !repeatedCategory(p, p.subtitle)) meta.append(el('p', 'nw-work-card-description', p.subtitle));
    if (packageMode && !socialMode) meta.append(el('p', 'nw-work-card-category', p.subtitle || p.title));
    else if (categoryText(p)) meta.append(el('p', 'nw-work-card-category', categoryText(p)));
    anchor.append(media, meta);
    article.append(anchor);
    return article;
  }
  const packageIds=new Set(packageProjects.map(p=>p.id));
  function repeatedCategory(project, value) {
    const category = norm(categoryText(project));
    return category && (norm(value) === category || norm(value) === category + '디자인');
  }
  function previewFilter(project) {
    const filters = visibleFilters(project);
    return project.packageGallery ? 'package' : filters.includes('instagram') ? 'instagram'
      : filters.includes('localbranding') ? 'localbranding' : 'detailpage';
  }
  // Opening in a new tab, sharing and saving a like must reopen the same viewer.
  function previewUrl(project) {
    const filter = previewFilter(project);
    const key = filter === 'localbranding' ? 'local' : filter === 'package' ? 'package' : 'preview';
    return INDEX_PATH + '?' + new URLSearchParams({ filter, [key]: project.id });
  }
  function packageTools(info,details,inquiry,shareItem=details){
    const shareable=Boolean(shareItem?.url);
    if(!inquiry&&!shareable)return;
    const chart=el('section','nw-colors');
    const strip=el('div','nw-swatches');
    strip.setAttribute('role','group');
    strip.setAttribute('aria-label','주요 색상 · 목업 기준 화면용 HEX 참고값');
    for(const color of list(details?.palette)){
      const chip=button('','nw-chip',()=>{
        chip.focus({preventScroll:true});
        chip.toggleAttribute('data-show');
      });
      chip.addEventListener('blur',()=>chip.removeAttribute('data-show'));
      chip.setAttribute('aria-label','색상 '+color);
      chip.style.backgroundColor=color;
      chip.append(el('code','',color));strip.append(chip);
    }
    const actions=el('div','nw-collect'),status=el('div','nw-save-status');
    status.setAttribute('role','status');
    actions.setAttribute('role','group');
    actions.setAttribute('aria-label','프로젝트 문의 및 공유');
    if(inquiry)actions.append(link('이 작업으로 문의',inquiry,'nw-discovery-view-inquiry'));
    if(shareable){
    const share=button('공유하기','nw-package-share',async()=>{
      const url=new URL(shareItem.url,location.href).href;
      status.replaceChildren();
      if(navigator.share){
        try{await navigator.share({title:shareItem.title,url});return}
        catch(e){if(e.name==='AbortError')return}
      }
      try{await navigator.clipboard.writeText(url);status.textContent='공유 링크를 복사했습니다.'}
      catch{
        const field=el('input');field.readOnly=true;field.value=url;field.setAttribute('aria-label','공유 링크');
        status.append('링크를 복사해 주세요.',field);field.focus();field.select();
      }
    });
    actions.append(share);
    }
    if(strip.childElementCount)chart.append(strip);
    chart.append(actions);info.append(chart);
    if(shareable)info.append(status);
  }
  function renderIndex(items) {
    const tabs = root.querySelector('[data-work-filters]');
    const input = root.querySelector('[data-work-search]');
    const grid = root.querySelector('[data-work-grid]');
    const count = root.querySelector('[data-work-count]');
    const more = root.querySelector('[data-work-more]');
    const pagination = more?.closest('.nw-work-pagination');
    const reset = root.querySelector('[data-work-reset]');
    const sortSelect = root.querySelector('[data-work-sort]');
    const sortNote = root.querySelector('[data-work-sort-note]');
    let sortMode = 'default', discovery = null, discoveryLoading = null, discoveryFailed = false;
    function loadDiscovery() {
      if (!discoveryLoading) discoveryLoading = import('/assets/js/portfolio-discovery.js?v=20261226.journey7').then(module => { discovery=module; if (!disposed && sortMode === 'match') render(); }).catch(() => { discoveryFailed=true; if (!disposed && sortMode === 'match' && sortNote) { sortNote.hidden=false; sortNote.textContent='취향 정보를 불러오지 못했습니다. 기본 순서로 표시합니다.'; } });
      return discoveryLoading;
    }
    const clear = root.querySelector('[data-work-clear]');
    const explanation = el('p', 'nw-work-category-description');
    explanation.setAttribute('aria-live', 'polite');
    tabs.after(explanation);
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', '수행 분야');
    let category = 'package', page = 1, filtered = [], debounce, anchorFrame = 0, waitingModal = null, composing = false, disposed = false;
    let records = [], renewalRecords = [], searchIndex = new Map(), packageLightbox = null, socialLightbox = null;
    const tones=[
      ['red','레드','#CC353B'],['orange','오렌지','#EF802B'],['yellow','옐로·골드','#F3C441'],
      ['green','그린','#438755'],['mint','민트','#65C9BD'],['blue','블루','#4485D8'],
      ['navy','네이비','#203661'],['purple','퍼플','#8756AB'],['pink','핑크','#E68BAA'],
      ['brown','브라운','#855539'],['beige','베이지','#E8D6BB'],['white','화이트','#FFFFFF'],
      ['gray','그레이','#96999B'],['black','블랙','#191919']
    ];
    function toneOf(hex){
      if(!/^#[0-9a-f]{6}$/i.test(hex))return '';
      const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255);
      const hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo,l=(hi+lo)/2;
      if(l<.11)return 'black';
      if(d<.052||l>.955)return l>.89?'white':l<.23?'black':'gray';
      const h=(360+60*(hi===r?(g-b)/d:hi===g?2+(b-r)/d:4+(r-g)/d))%360;
      if(h>=15&&h<58&&l>.68&&d<.4)return 'beige';
      if(h>=10&&h<51&&l<.49)return 'brown';
      if(h<15||h>=345)return l>.66?'pink':'red';
      if(h<34)return 'orange';
      if(h<68)return 'yellow';
      if(h<158)return 'green';
      if(h<192)return 'mint';
      if(h<252)return l<.35?'navy':'blue';
      return h<316?'purple':'pink';
    }
    let tone='';
    const bar=el('div','nw-tone-bar');
    bar.setAttribute('role','group');bar.setAttribute('aria-label','패키지 주요 색상');
    const caption=el('span','','패키지 색상');
    bar.append(caption);
    count.parentElement.prepend(bar);
    const chips=tones.map(([key,name,color])=>{
      const chip=button('','nw-tone',()=>{
        clearTimeout(debounce);tone=tone===key?'':key;page=1;updateUrl();render();
      });
      chip.title=name;chip.setAttribute('aria-label',name);chip.style.setProperty('--tone',color);
      bar.append(chip);return chip;
    });
    function openPackage(p, anchor) {
      if (visibleFilters(p).includes('instagram')) {
        socialLightbox ||= socialViewer();
        return socialLightbox.open(p, anchor);
      }
      const urls = p.detailGallery || (list(p.packageGallery).length ? p.packageGallery : [imageUrl(p)]);
      const entries = urls.map((url,index) => ({src:safeUrl(url),alt:p.title + (urls.length > 1 ? ' · ' + (index+1) + ' / ' + urls.length : '')})).filter(entry => entry.src);
      if (!entries.length) return false;
      packageLightbox ||= viewer(true);
      const url = previewUrl(p);
      const details = p.packageDetails || p.detailInfo;
      const inquiry = contactHref(p, p.packageGallery ? 'package' : visibleFilters(p).includes('localbranding') ? 'localbranding' : visibleFilters(p).includes('detailpage') ? 'detailpage' : visibleFilters(p).includes('editorial') ? 'editorial' : '');
      return packageLightbox.openSet(anchor, entries, details && {...details,id:p.id,title:p.title,url,shareable:true},p.id,{title:p.title,image:entries[0].src,url},inquiry);
    }
    function indexRecords(next) {
      records = orderItems(next.filter(p => !isWebsiteWork(p) && !isConceptWork(p)).map(detailPreview).map(localBrandingPreview));
      renewalRecords = orderItems(packagePortfolio(records));
      searchIndex = new Map([...records,...renewalRecords].map(p => [p.id, norm([
        p.id, p.title, p.client, p.subtitle, p.scope, categoryText(p),
        ...list(p.aliases), ...list(p.keywords), ...list(p.filters)
      ].filter(Boolean).join(' '))]));
    }
    indexRecords(items);
    function readState() {
      const params = new URLSearchParams(location.search);
      const requested = catalog?.categoryId(params.get('filter')) || params.get('filter');
      category = Object.prototype.hasOwnProperty.call(labels, requested) ? requested : 'package';
      tone=['all','package'].includes(category)&&tones.some(t=>t[0]===params.get('color'))?params.get('color'):'';
      input.value = params.get('q') || '';
      sortMode = ['name','match'].includes(params.get('sort')) ? params.get('sort') : 'default';
      if (sortSelect) sortSelect.value=sortMode;
      page = Math.max(1, Math.min(100, Number.parseInt(params.get('page'), 10) || 1));
    }
    function updateUrl(push = false) {
      const address = new URL(location.href);
      address.hash = '';
      address.searchParams.delete('package');address.searchParams.delete('preview');address.searchParams.delete('local');
      if(tone)address.searchParams.set('color',tone);else address.searchParams.delete('color');
      address.searchParams.delete('saved');
      if(sortMode !== 'default')address.searchParams.set('sort',sortMode);else address.searchParams.delete('sort');
      category === 'all' ? address.searchParams.delete('filter') : address.searchParams.set('filter', category);
      input.value.trim() ? address.searchParams.set('q', input.value.trim()) : address.searchParams.delete('q');
      page > 1 ? address.searchParams.set('page', String(page)) : address.searchParams.delete('page');
      history[push ? 'pushState' : 'replaceState'](null, '', address.href);
    }
    function matchesCategory(p) {
      if (category === 'package') return list(p.packageGallery).length > 0;
      if (category === 'all' && p.id === 'centellian-24') return false;
      return category === 'all' || list(p.filters).includes(category);
    }
    const itemsPerPage = () => category === 'instagram' ? 60 : PAGE_SIZE;
    function revealCard(id) {
      const pos = filtered.findIndex(item => 'work-' + item.id === id);
      if (pos >= page * itemsPerPage()) {
        page = Math.floor(pos / itemsPerPage()) + 1;
        render();
      }
      return document.getElementById(id);
    }
    function render(append = false, moveFocus = false) {
      if (disposed) return;
      const previousCount = grid.children.length;
      const focusedCard = document.activeElement?.closest?.('[data-work-id]');
      const focusedId = focusedCard && grid.contains(focusedCard) ? focusedCard.dataset.workId : '';
      const focusedIndex = focusedId ? [...grid.querySelectorAll('[data-work-id]')].indexOf(focusedCard) : -1;
      const query = input.value.trim(), wholeQuery = norm(query);
      const words = query.split(/\s+/).map(norm).filter(Boolean);
      const source = category === 'all' || category === 'package' ? renewalRecords : records;
      const categoryRecords = source.filter(matchesCategory);
      // Exclude the four retired entries once, before narrowing the visible archive by keyword.
      const visible = category === 'editorial' ? categoryRecords.slice(4) : categoryRecords;
      filtered = visible.filter(p => {
        if (!words.length) return true;
        const haystack = norm([searchIndex.get(p.id), p.title, p.client, p.subtitle, p.scope, ...list(p.keywords)].filter(Boolean).join(' '));
        return haystack.includes(wholeQuery) || words.every(word => haystack.includes(word));
      });
      bar.hidden=!['all','package'].includes(category);
      const groups=filtered.map(p=>list(p.packageDetails?.palette).map(toneOf));
      const available=new Set(groups.flat());
      chips.forEach((chip,i)=>{
        const key=tones[i][0];
        chip.setAttribute('aria-pressed',String(tone===key));
        chip.disabled=tone!==key&&!available.has(key);
      });
      if(tone)filtered=filtered.filter((p,i)=>groups[i].includes(tone));
      if(sortNote){sortNote.hidden=sortMode!=='match';sortNote.textContent='';}
      if(sortMode==='name') filtered.sort((a,b)=>String(a.title||a.id).localeCompare(String(b.title||b.id),'ko',{numeric:true,sensitivity:'base'}));
      else if(sortMode==='match'){
        if(discovery){const rank=discovery.tasteRank(filtered);filtered=rank.items;if(sortNote)sortNote.textContent=discovery.tasteMessage(rank);}
        else if(discoveryFailed){if(sortNote)sortNote.textContent='취향 정보를 불러오지 못했습니다. 기본 순서로 표시합니다.';}
        else {if(sortNote)sortNote.textContent='좋아요 기반 취향을 확인하고 있습니다.';loadDiscovery();}
      }
      caption.textContent=tone?tones.find(t=>t[0]===tone)[1]+' · '+filtered.length+'개':'패키지 색상';
      const pageSize = itemsPerPage();
      const maxPage = Math.max(1, Math.ceil(filtered.length / pageSize));
      page = Math.min(page, maxPage);
      const end = Math.min(page * pageSize, filtered.length);
      tabs.querySelectorAll('button').forEach(tab => {
        const key = tab.dataset.filter;
        tab.setAttribute('aria-pressed', String(key === category));
        tab.setAttribute('aria-label', labels[key]);
      });
      explanation.textContent = catalog?.categories.find(item => item.id === category)?.description || '분야를 선택하거나 브랜드명으로 필요한 작업을 찾아보세요.';
      grid.dataset.category = category;
      count.textContent = (query ? '“' + query + '” 검색 결과 ' : '전체 ') + filtered.length + '건' + (end < filtered.length ? ' · ' + end + '건 표시' : '');
      count.hidden = false;
      count.parentElement.hidden = false;
      const fragment = document.createDocumentFragment();
      const start = append ? previousCount : 0;
      filtered.slice(start, end).forEach((p, index) => fragment.append(card(p, start + index, category === 'instagram' || category === 'package' || category === 'localbranding' || category === 'editorial' || p.packageGallery || p.detailGallery ? openPackage : null)));
      if (!filtered.length) {
        const empty = el('div', 'nw-work-empty');
        empty.setAttribute('role', 'status');
        empty.append(el('h2', '', '검색 결과가 없습니다.'), el('p', '', '브랜드명이나 다른 분야로 다시 찾아보세요.'), button('검색 조건 초기화', 'nw-work-reset', resetAll));
        fragment.append(empty);
      }
      append ? grid.append(fragment) : grid.replaceChildren(fragment);
      if (append) grid.querySelectorAll('[data-work-id]:not([aria-haspopup])').forEach(anchor => { anchor.href = detailHref({ id: anchor.dataset.workId }); });
      more.hidden = end >= filtered.length;
      if (pagination) pagination.hidden = more.hidden;
      more.textContent = '프로젝트 더 보기 (' + Math.min(pageSize, Math.max(0, filtered.length-end)) + '건)';
      if (reset) reset.hidden = !query && !tone && sortMode==='default';
      if (clear) clear.hidden = !query;
      root.setAttribute('aria-busy', 'false');
      if ((moveFocus || (more.hidden && document.activeElement === more)) && grid.children[previousCount]) {
        grid.children[previousCount].querySelector('a')?.focus({ preventScroll: true });
      } else if (!append && focusedId) {
        const anchors = [...grid.querySelectorAll('[data-work-id]')];
        const target = anchors.find(anchor => anchor.dataset.workId === focusedId) || anchors[Math.min(focusedIndex, anchors.length - 1)] || grid.querySelector('button');
        target?.focus({ preventScroll: true });
      }
    }
    function resetAll() {
      clearTimeout(debounce);
      tone=''; input.value = ''; sortMode='default'; if(sortSelect)sortSelect.value=sortMode; page = 1;
      updateUrl(); render(); input.focus({ preventScroll: true });
    }
    Object.entries(labels).forEach(([key, label]) => {
      const tab = button(label, 'nw-work-filter', () => {
        clearTimeout(debounce); category = key; if(!['all','package'].includes(key))tone=''; page = 1; updateUrl(); render();
      });
      tab.dataset.filter = key;
      tabs.append(tab);
    });
    function scheduleSearch() {
      clearTimeout(debounce);
      debounce = setTimeout(() => { page = 1; updateUrl(); render(); }, 160);
    }
    input.addEventListener('compositionstart', () => { composing = true; clearTimeout(debounce); });
    input.addEventListener('compositionend', () => { composing = false; scheduleSearch(); });
    input.addEventListener('input', event => {
      if (composing || event.isComposing) return;
      scheduleSearch();
    });
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !composing && !event.isComposing && event.keyCode !== 229) { event.preventDefault(); clearTimeout(debounce); page = 1; updateUrl(); render(); }
    });
    clear?.addEventListener('click', () => { clearTimeout(debounce); input.value = ''; page = 1; updateUrl(); render(); input.focus(); });
    reset?.addEventListener('click', resetAll);
    if(sortSelect){sortSelect.disabled=false;sortSelect.addEventListener('change',()=>{clearTimeout(debounce);sortMode=sortSelect.value;page=1;updateUrl();render();});}
    const refreshTaste=()=>{if(sortMode==='match' && !document.querySelector('dialog[open]'))render();};
    window.addEventListener('nw:likes',refreshTaste);
    more.addEventListener('click', event => { page++; updateUrl(); render(true, event.detail === 0); });
    const onPopState = () => { clearTimeout(debounce); readState(); render(); restoreAnchor(); };
    window.addEventListener('popstate', onPopState);
    function afterModalClose() { waitingModal = null; restoreAnchor(); }
    function restoreAnchor() {
      let id;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
      if (!id.startsWith('work-')) return;
      cancelAnimationFrame(anchorFrame);
      anchorFrame = requestAnimationFrame(() => {
        if (disposed) return;
        const modal = document.querySelector('dialog[open]');
        if (modal) {
          if (waitingModal !== modal) {
            waitingModal?.removeEventListener('close', afterModalClose);
            waitingModal = modal;
            modal.addEventListener('close', afterModalClose, { once: true });
          }
          return;
        }
        waitingModal?.removeEventListener('close', afterModalClose);
        waitingModal = null;
        const target = revealCard(id);
        target?.scrollIntoView({ block: 'center', behavior: 'instant' });
        target?.querySelector('a')?.focus({ preventScroll: true });
      });
    }
    readState(); render(); restoreAnchor();
    function sharedProject(){
      if(disposed)return;
      const params=new URLSearchParams(location.search),preview=params.get('preview'),local=params.get('local'),id=preview||local||params.get('package');
      if(!id)return;
      const notice=document.querySelector('dialog[open]');
      if(notice){notice.addEventListener('close',sharedProject,{once:true});return}
      // Earlier detail-page cards used the package parameter even for non-package work.
      const isPackage = !preview && !local && packageIds.has(id);
      const item = isPackage ? renewalRecords.find(p=>p.id===id) :
        records.find(p=>p.id===id&&(p.detailInfo||visibleFilters(p).includes('instagram')));
      if(!item)return;
      const filter = previewFilter(item);
      if (filter !== category) { category=filter; tone=''; page=1; render(); }
      const link=revealCard('work-'+id)?.querySelector('a');
      link?.scrollIntoView({block:'center'});
      if(openPackage(item,link))updateUrl();
    }
    requestAnimationFrame(sharedProject);
    return {
      update(next) { indexRecords(next); if (!composing) render(); },
      destroy() { disposed = true; bar.remove(); packageLightbox?.destroy(); socialLightbox?.destroy(); clearTimeout(debounce); cancelAnimationFrame(anchorFrame); waitingModal?.removeEventListener('close', afterModalClose); window.removeEventListener('popstate', onPopState); window.removeEventListener('nw:likes',refreshTaste); }
    };
  }
  // Keep authored paragraph breaks, not viewport-dependent forced sentence breaks.
  function copyParagraph(value, cls = '') {
    return el('p', cls, value.replace(/\s*\n\s*/g, ' ').trim());
  }
  function editorialParts(value) {
    return value.split(/\n\s*\n/).map(part=>part.replace(/\s*\n\s*/g,' ').trim()).filter(Boolean).flatMap(part=>{
      const sentences=part.split(/(?<=[가-힣][.!?。])\s+|(?<=[가-힣][.!?。][”’"'])\s+|(?<=[가-힣]\.)(?=[가-힣A-Z])/u);
      // Preserve short thought groups and authored paragraph boundaries. Long sections
      // become two balanced paragraphs rather than one forced line per sentence.
      if(sentences.length<2 || part.length<120)return [part];
      if(sentences.length===2)return sentences.every(x=>x.length>=55)&&part.length>=150 ? sentences : [part];
      const groups=[];
      for(let i=0;i<sentences.length;){
        const remaining=sentences.length-i;
        const count=remaining===3 ? (sentences[i].length>=55 ? 1 : 3) : Math.min(2,remaining);
        groups.push(sentences.slice(i,i+count).join(' '));i+=count;
      }
      return groups;
    });
  }
  function appendCopy(parent, value, cls = '', breakParagraphs = false) {
    if (!text(value)) return;
    const parts = (breakParagraphs || parent.classList.contains('bc-text')) ? editorialParts(value) : value.split(/\n\s*\n/).filter(text);
    parts.forEach(paragraph => parent.append(copyParagraph(paragraph, cls)));
  }
  function completeSummary(value) {
    const copy = text(value);
    if (!copy || /[.!?。][”’"']?$/.test(copy)) return copy;
    const endings = [...copy.matchAll(/[.!?。](?:[”’"'])?(?=\s|$)/g)];
    if (!endings.length) return copy.length < 100 ? copy : '';
    const last = endings[endings.length - 1];
    return copy.slice(0, last.index + last[0].length);
  }
  const viewerMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  function socialViewer() {
    const dialog=el('dialog','nw-work-viewer nw-package-viewer nw-social-viewer nw-social-rolling nw-social-sleek');
    const close=button('×','nw-package-close',()=>dialog.close());close.setAttribute('aria-label','팝업 닫기');
    const stage=el('div','nw-social-rolling-stage');stage.setAttribute('aria-label','SNS 콘텐츠 이미지, 좌우로 드래그하여 이동');stage.tabIndex=0;
    const footer=el('div','nw-social-rolling-footer');
    const title=el('h2','nw-social-popup-title');
    const dots=el('div','nw-social-dots');dots.setAttribute('role','group');dots.setAttribute('aria-label','콘텐츠 선택');
    const prev=button('','nw-social-arrow nw-social-arrow-prev',()=>move(-1)),next=button('','nw-social-arrow nw-social-arrow-next',()=>move(1));
    prev.setAttribute('aria-label','이전 이미지');next.setAttribute('aria-label','다음 이미지');
    const media=el('div','nw-social-media');
    const actionSlot=el('div','nw-social-actions-slot');
    media.append(stage,prev,next);
    footer.append(title,dots,actionSlot);dialog.append(close,media,footer);document.body.append(dialog);
    let opener=null,workId='',disposed=false,urls=[],index=0,timer=0,paused=false,version=0,hovered=false,drag=null;
    function stop(){clearInterval(timer);timer=0}
    function respectMotion(){if(viewerMotion.matches){paused=true;stop()}}
    viewerMotion?.addEventListener?.('change',respectMotion);
    function sync(){
      const single=urls.length<2;prev.hidden=next.hidden=dots.hidden=single;prev.disabled=next.disabled=single;
      [...dots.children].forEach((dot,i)=>{dot.setAttribute('aria-current',i===index?'true':'false');dot.tabIndex=i===index?0:-1});
    }
    function buildDots(){
      dots.replaceChildren(...urls.map((_,i)=>{
        const dot=button('','nw-social-dot',()=>{show(i,i>index?1:-1);start()});
        dot.setAttribute('aria-label',(i+1)+'번째 이미지');return dot
      }));sync()
    }
    function start(){stop();if(dialog.open&&!paused&&!hovered&&!drag&&urls.length>1)timer=setInterval(()=>{if(!document.hidden)show(index+1,1)},5000)}
    function move(delta){if(urls.length<2)return;show(index+delta,delta);start()}
    function show(i,direction=0){
      if(!urls.length)return;index=(i+urls.length)%urls.length;sync();
      const src=urls[index],current=version,displayIndex=index,im=image(src,title.textContent+' 콘텐츠 '+(index+1),'eager');
      im.draggable=false;
      const render=()=>{if(!disposed&&dialog.open&&current===version&&displayIndex===index){
        im.style.setProperty('--nw-social-offset',direction===0?'0px':direction>0?'18px':'-18px');stage.replaceChildren(im)
      }};
      im.addEventListener('load',render,{once:true});im.addEventListener('error',()=>{if(current===version&&displayIndex===index){stage.replaceChildren(el('p','','이미지를 불러오지 못했습니다.'))}},{once:true});
      if(im.complete&&im.naturalWidth>0)render();
      if(urls.length>1){const preload=new Image();preload.src=urls[(index+1)%urls.length]}
    }
    stage.addEventListener('mouseenter',()=>{hovered=true;stop()});
    stage.addEventListener('mouseleave',()=>{hovered=false;start()});
    stage.addEventListener('dragstart',e=>e.preventDefault());
    stage.addEventListener('pointerdown',e=>{
      if(urls.length<2||!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,start:performance.now()};stop();
      stage.classList.add('is-dragging');
      try{stage.setPointerCapture(e.pointerId)}catch(_){}
    });
    stage.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;drag.dx=e.clientX-drag.x;
      const im=stage.querySelector('img');
      if(im)im.style.transform='translateX('+Math.max(-stage.clientWidth*.45,Math.min(stage.clientWidth*.45,drag.dx))+'px)';
    });
    function finishDrag(e,cancel=false){
      if(!drag||drag.id!==e.pointerId)return;const d=drag;drag=null;stage.classList.remove('is-dragging');
      const im=stage.querySelector('img');if(im)im.style.transform='';
      try{if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId)}catch(_){}
      const horizontal=Math.abs(d.dx)>Math.abs(e.clientY-d.y);
      const fast=performance.now()-d.start<300;
      if(!cancel&&horizontal&&Math.abs(d.dx)>(fast?28:Math.min(72,stage.clientWidth*.17)))move(d.dx<0?1:-1);else start()
    }
    stage.addEventListener('pointerup',e=>finishDrag(e));
    stage.addEventListener('pointercancel',e=>finishDrag(e,true));
    stage.addEventListener('lostpointercapture',e=>finishDrag(e,true));
    function release(){if(!document.querySelector('.nw-work-viewer[open]'))document.documentElement.classList.remove('nw-image-viewer-open')}
    dialog.addEventListener('close',()=>{if(dialog.open)return;version++;stop();drag=null;hovered=false;stage.classList.remove('is-dragging');release();if(!disposed)(opener?.isConnected?opener:document.getElementById('work-'+workId)?.querySelector('a'))?.focus({preventScroll:true});opener=null;stage.replaceChildren()});
    dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()});
    dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const dotFocused=dots.contains(document.activeElement);move(e.key==='ArrowLeft'?-1:1);if(dotFocused)dots.children[index]?.focus({preventScroll:true})}else if(e.key===' '&&document.activeElement===stage){e.preventDefault();paused=!paused;start()}});
    return {
      open(p,anchor){
        if(disposed||typeof dialog.showModal!=='function')return false;
        const candidates=socialSources(p);if(!candidates.length)return false;
        version++;const current=version;opener=anchor;workId=p.id;title.textContent=p.title;actionSlot.replaceChildren();packageTools(actionSlot,null,contactHref(p,'instagram'),{title:p.title,url:previewUrl(p)});dialog.setAttribute('aria-label',p.title+' SNS 콘텐츠');
        urls=[];index=0;hovered=false;drag=null;paused=Boolean(viewerMotion?.matches);buildDots();stage.replaceChildren(el('p','','이미지를 불러오는 중입니다.'));
        try{if(!dialog.open)dialog.showModal()}catch(_){return false}
        document.documentElement.classList.add('nw-image-viewer-open');close.focus({preventScroll:true});
        footer.scrollTop=0;
        activateStats(footer,p.id,{title:p.title,image:candidates[0],url:previewUrl(p)});
        const ready=valid=>{if(disposed||!dialog.open||current!==version)return;urls=valid;buildDots();if(!urls.length){stage.replaceChildren(el('p','','표시할 세로형 이미지가 없습니다.'));return}show(0);start()};
        if(isKnownSocial(p))ready(candidates);
        else Promise.all(candidates.map(src=>new Promise(resolve=>{const im=new Image();im.onload=()=>resolve(socialRatio(im)?src:null);im.onerror=()=>resolve(null);im.src=src}))).then(values=>ready(values.filter(Boolean)));
        return true;
      },
      destroy(){disposed=true;version++;stop();viewerMotion?.removeEventListener?.('change',respectMotion);if(dialog.open)dialog.close();dialog.remove();release()}
    };
  }
  function viewer(packageMode = false) {
    const entries = [];
    const dialog = el('dialog', 'nw-work-viewer');
    dialog.setAttribute('aria-label', '프로젝트 이미지 확대 보기');
    if (packageMode) {
      dialog.classList.add('nw-package-viewer');
      dialog.tabIndex = -1;
      dialog.setAttribute('aria-description','팝업 바깥을 누르거나 ESC 키를 눌러 닫을 수 있습니다.');
    }
    const toolbar = el('div', 'nw-work-viewer-toolbar');
    const caption = el('p', 'nw-work-viewer-caption', '이미지 확대');
    const open = externalLink('원본 보기', '#', 'nw-work-viewer-original');
    const close = button('닫기', 'nw-work-viewer-close', () => { if (dialog.open) dialog.close(); });
    toolbar.append(caption, open, close);
    const stage = el('div', 'nw-work-viewer-stage');
    stage.tabIndex = 0;
    stage.setAttribute('role', 'region');
    stage.setAttribute('aria-label', '확대 이미지');
    const loading = el('p', 'nw-work-viewer-loading', '이미지를 불러오는 중입니다.'); loading.hidden = true;
    loading.setAttribute('role', 'status');
    const error = el('p', 'nw-work-viewer-error', packageMode ? '이미지를 불러오지 못했습니다. 팝업을 닫고 다시 열어 주세요.' : '이미지를 불러오지 못했습니다. 원본 보기를 이용해 주세요.'); error.hidden = true;
    error.setAttribute('role', 'status');
    stage.append(loading, error);
    let current = 0, picture = null, opener = null, disposed = false;
    let rollingTimer = 0, rollingPaused = false, centred = false;
    function stopRolling() { if (rollingTimer) clearInterval(rollingTimer); rollingTimer = 0; }
    function startRolling() {
      stopRolling();
      if (!packageMode || rollingPaused || !dialog.open || entries.length < 2) return;
      rollingTimer = setInterval(() => { if (dialog.open && !document.hidden) show(current + 1); }, 5000);
    }
    function show(index) {
      if (!entries.length || disposed) return;
      current = (index + entries.length) % entries.length;
      const entry = entries[current];
      const nextPicture = image(entry.src, entry.alt, 'eager');
      // Keep the current slide in place until its replacement can be painted.
      const previous = stage.querySelector('img');
      const settle = failed => {
        if (picture !== nextPicture || disposed || !dialog.open || nextPicture.isConnected) return;
        previous?.remove();
        if (!failed) {
          if (packageMode && info.querySelector('.nw-package-spec-note')) {
            // Keep the full frame for product ranges. Only centred shots with clear margins can bleed.
            nextPicture.toggleAttribute('data-centred', centred);
            const ratio = nextPicture.naturalWidth / nextPicture.naturalHeight;
            stage.style.setProperty('--nw-photo-ratio', centred ? Math.min(ratio, 1.55) : ratio);
          }
          stage.prepend(nextPicture);
        }
        loading.hidden = true;
        error.hidden = !failed;
        stage.setAttribute('aria-busy', 'false');
      };
      nextPicture.addEventListener('load', () => settle(false), { once: true });
      nextPicture.addEventListener('error', () => settle(true), { once: true });
      picture = nextPicture;
      error.hidden = true; loading.hidden = Boolean(previous);
      stage.setAttribute('aria-busy', 'true');
      stage.scrollTop = 0; stage.scrollLeft = 0;
      caption.textContent = entry.alt || '이미지 확대';
      open.href = entry.src;
      controls.hidden = entries.length < 2;
      if (packageMode) counter.textContent = (current + 1) + ' / ' + entries.length;
      if (picture.complete && picture.naturalWidth > 0) settle(false);
    }
    function step(delta) {
      if (entries.length < 2) return;
      if (scrollContent && dialog.classList.contains('nw-detail-viewer')) scrollContent.scrollTop = 0;
      show(current + delta);
      startRolling();
    }
    const previous = button(packageMode ? '‹' : '이전 이미지', 'nw-work-viewer-prev', () => step(-1));
    const next = button(packageMode ? '›' : '다음 이미지', 'nw-work-viewer-next', () => step(1));
    previous.setAttribute('aria-label','이전 이미지'); next.setAttribute('aria-label','다음 이미지');
    const controls = el('div', 'nw-work-viewer-controls');
    const counter = el('span','nw-package-slide-counter');
    counter.setAttribute('aria-live','off');
    function setPaused(value) {
      rollingPaused = value;
      toggleRolling.textContent = rollingPaused ? '재생' : '정지';
      toggleRolling.setAttribute('aria-label',rollingPaused ? '자동 롤링 시작' : '자동 롤링 정지');
    }
    function respectMotion(){if(viewerMotion.matches){setPaused(true);stopRolling()}}
    viewerMotion?.addEventListener?.('change',respectMotion);
    const toggleRolling = button('정지','nw-package-slide-toggle',() => {
      setPaused(!rollingPaused);
      startRolling();
    });
    if (packageMode) controls.append(previous,counter,next,toggleRolling);
    else controls.append(previous,next);
    const info = el('section','nw-package-info');
    let scrollContent = null;
    if (packageMode) {
      const content = el('div','nw-package-content');
      scrollContent = content;
      content.tabIndex = 0;
      content.setAttribute('role','region');
      content.setAttribute('aria-label','프로젝트 상세 정보');
      close.classList.add('nw-package-close');
      close.textContent = '×';
      close.setAttribute('aria-label','팝업 닫기');
      const mediaColumn = el('div','nw-package-media-column');
      mediaColumn.append(stage, controls);
      content.append(mediaColumn, info);
      dialog.append(close, content);
      // The browser retains vertical scrolling and pinch zoom on long product images.
      let swipe = null;
      stage.addEventListener('pointerdown', event => {
        swipe = event.isPrimary && event.pointerType === 'touch' && entries.length > 1
          ? { id: event.pointerId, x: event.clientX, y: event.clientY } : null;
      });
      stage.addEventListener('pointercancel', () => { swipe = null; });
      stage.addEventListener('pointerup', event => {
        const start = swipe;
        swipe = null;
        if (!start || event.pointerId !== start.id) return;
        const dx = event.clientX - start.x;
        if (Math.abs(dx) > 36 && Math.abs(dx) > 1.5 * Math.abs(event.clientY - start.y)) step(dx < 0 ? 1 : -1);
      });
    } else dialog.append(toolbar, stage, controls);
    function renderPackageInfo(details) {
      info.replaceChildren();
      if (!details) { info.hidden = true; return; }
      info.hidden = false;
      info.append(el('p','nw-package-brand',details.brand),el('h2','nw-package-product',details.product));
      const facts = el('dl','nw-package-facts');
      (details.facts || [['패키지 구조',details.form],['패키지 소재',details.material],['인쇄 도수',details.print],['후가공',details.finish]]).forEach(([label,value]) => {
        if (!value) return;
        const row = el('div','nw-package-fact');
        row.append(el('dt','',label),el('dd','',value || '확인 중'));
        facts.append(row);
      });
      const specs = el('div','nw-package-specs');
      specs.append(facts);
      if (!details.facts) specs.append(el('p','nw-package-spec-note','소재·인쇄 도수·후가공은 대표 패키지 기준 권장 사양입니다.'));
      const story = el('section','nw-package-story');
      story.append(el('h3','',details.storyTitle || (details.facts ? '상세페이지 구성 의도' : '디자인 설명')));
      for (const line of list(details.description)) editorialParts(String(line)).forEach(part => story.append(copyParagraph(part)));
      const detailsGrid = el('div','nw-package-detail-grid');
      detailsGrid.append(specs,story); info.append(detailsGrid);
    }
    dialog.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (entries.length > 1 && event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
      if (entries.length > 1 && event.key === 'ArrowRight') { event.preventDefault(); step(1); }
      if (event.key === 'Tab') {
        const focusable = [...dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]')].filter(node => !node.closest('[hidden]'));
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      if (packageMode) {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom) return;
      }
      dialog.close();
    });
    dialog.addEventListener('cancel', event => { event.preventDefault(); if (dialog.open) dialog.close(); });
    const releaseScroll = () => {
      if (!document.querySelector('.nw-work-viewer[open]')) document.documentElement.classList.remove('nw-image-viewer-open');
    };
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      stopRolling(); releaseScroll();
      picture = null;
      stage.querySelector('img')?.remove();
      if (!disposed && opener?.isConnected) opener.focus({ preventScroll: true });
      opener = null;
    });
    document.body.append(dialog);
    return {
      openSet(anchor, items, details, workId,likeItem,inquiry) {
        if (disposed || !items.length || typeof dialog.showModal !== 'function') return false;
        try { if (!dialog.open) dialog.showModal(); } catch (_) { return false; }
        entries.splice(0, entries.length, ...items);
        if (packageMode) {
          dialog.classList.toggle('nw-detail-viewer', Boolean(details?.facts));
          stage.style.removeProperty('--nw-photo-ratio');
          centred = /^(hollys|gong-cha|package-hollys-vanilla-tumbler|package-cold-brew-20261217|package-drink-20261217)$/.test(workId);
          renderPackageInfo(details);
          if(workId){info.hidden=false;packageTools(info,details,inquiry,likeItem);activateStats(info,workId,likeItem);}
          info.tabIndex = info.querySelector('.nw-package-spec-note') ? 0 : -1;
          info.scrollTop = 0;
          scrollContent.scrollTop = 0;
        }
        setPaused(Boolean(details?.facts || viewerMotion?.matches));
        opener = anchor; show(0); startRolling();
        document.documentElement.classList.add('nw-image-viewer-open');
        (packageMode ? scrollContent : close).focus({ preventScroll:true });
        return true;
      },
      add(anchor, src, alt) {
        const index = entries.push({ src, alt }) - 1;
        anchor.addEventListener('click', event => {
          if (disposed || anchor.dataset.imageUnavailable || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
          try { if (!dialog.open) dialog.showModal(); } catch (_) { return; }
          event.preventDefault(); opener = anchor; show(index);
          document.documentElement.classList.add('nw-image-viewer-open');
          close.focus({ preventScroll: true });
        });
      },
      destroy() {
        const hadFocus = dialog.contains(document.activeElement);
        disposed = true; opener = null; stopRolling();
        viewerMotion?.removeEventListener?.('change',respectMotion);
        if (dialog.open) dialog.close();
        dialog.remove(); releaseScroll();
        return hadFocus;
      }
    };
  }
  // 2026-12-27: these original CDN assets returned HTTP 403 in the deployed audit.
  // Keep their archive/bundle source records intact; remove this exclusion only after
  // the exact original files are restored and verified. Do not substitute other artwork.
  const unavailableBrandMedia = new Set([
    'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/86004438133b.jpeg', // MODICUS
    'https://cdn.imweb.me/upload/S2023030963558ef55ba8e/3162378ea7993.png'  // MYV
  ]);
  function appendImages(parent, values, title, seen, layout = '') {
    const images = el('div', 'nw-work-media' + (layout ? ' ' + layout : ''));
    list(values).forEach(value => {
      const src = safeUrl(typeof value === 'string' ? value : value?.src || value?.url);
      if (!src || seen.has(src) || unavailableBrandMedia.has(src)) return;
      seen.add(src);
      const figure = el('figure', 'nw-work-figure');
      figure.setAttribute('aria-busy', 'true');
      const anchor = externalLink('', src, 'nw-work-image-open');
      const alt = text(value?.alt) || title + ' 프로젝트 이미지';
      anchor.style.cursor = 'default';
      const picture = image(src, alt);
      picture.addEventListener('load', () => { figure.classList.add('is-loaded'); figure.setAttribute('aria-busy', 'false'); }, { once: true });
      picture.addEventListener('error', () => {
        figure.classList.add('has-image-error');
        figure.setAttribute('aria-busy', 'false');
        anchor.replaceChildren(el('span', '', '이미지를 불러오지 못했습니다.'));
      }, { once: true });
      anchor.append(picture); figure.append(anchor); images.append(figure);
    });
    if (images.childElementCount) parent.append(images);
  }
  function setMeta(attribute, name, value) {
    let node = document.head.querySelector('meta[' + attribute + '="' + name + '"]');
    if (!node) { node = el('meta'); node.setAttribute(attribute, name); document.head.append(node); }
    node.setAttribute('content', value || '');
  }
  function setDetailCanonical(url) {
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.append(canonical);
    }
    canonical.href = url;
  }
  function setDetailSchema(data, canonical, description) {
    let schema = document.getElementById('nw-case-schema');
    if (!schema) {
      schema = document.createElement('script');
      schema.id = 'nw-case-schema';
      schema.type = 'application/ld+json';
      document.head.append(schema);
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': canonical + '#webpage',
      url: canonical,
      name: data.title,
      description,
      inLanguage: 'ko',
      isPartOf: {'@id': 'https://9works.kr/#website'},
      publisher: {'@id': 'https://9works.kr/#organization'}
    });
  }
  function resetDetailMeta() {
    document.getElementById('nw-case-schema')?.remove();
    document.title = '포트폴리오 상세 | NINEWORKS';
    const description = '나인웍스의 프로젝트와 디자인 결과물을 살펴보세요.';
    const canonical = location.origin + DETAIL_PATH;
    const preview = location.origin + '/assets/kakao-preview.png';
    setMeta('name', 'robots', 'noindex,follow');
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', document.title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', preview);
    setMeta('name', 'twitter:title', document.title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', preview);
    setDetailCanonical(canonical);
  }
  function projectFacts(p, data) {
    const facts = el('dl', 'nw-work-facts');
    const rows = [[isConceptWork(p) ? '대상' : '클라이언트', isConceptWork(p) ? text(data.client).split('/')[0].trim() : data.client], ['수행 분야', categoryText(p)], ['수행 범위', data.scope], ['진행 연도', String(data.year || '')]];
    if (isConceptWork(p)) rows.splice(1, 0, ['프로젝트 유형', '독립 콘셉트 연구 (비의뢰)']);
    if (data.role && norm(data.role) !== norm(data.scope)) rows.push(['담당 업무', data.role]);
    rows.forEach(([label, value]) => {
      if (!text(value) || (label === '수행 범위' && repeatedCategory(p, value))) return;
      const row = el('div', 'nw-work-fact');
      if (label === '수행 범위' || label === '담당 업무') row.classList.add('is-wide');
      row.append(el('dt', '', label), el('dd', '', value)); facts.append(row);
    });
    return facts;
  }
  function developContent(develop) {
    if (!develop || typeof develop !== 'object') return null;
    const section = el('section', 'nw-work-implementation');
    section.id = 'project-implementation';
    section.append(el('h2', '', '구현 내용'));
    const summary = el('div', 'nw-work-implementation-summary');
    list(develop.stats).forEach(item => {
      const article = el('article', 'nw-work-spec');
      article.append(el('h3', '', item.value || item.label)); appendCopy(article, item.copy); summary.append(article);
    });
    if (summary.childElementCount) section.append(summary);
    const groups = [
      ['planning', '기획과 사용자 경험'], ['architecture', '서비스 구조'],
      ['dataFlow', '업무와 데이터 흐름'], ['sitemap', '메뉴와 기능 구성'],
      ['stack', '사용 기술']
    ];
    groups.forEach(([key, label]) => {
      const entries = list(develop[key]);
      if (!entries.length) return;
      const details = el('details', 'nw-work-implementation-group');
      details.append(el('summary', '', label));
      const body = el('div', 'nw-work-implementation-body');
      appendCopy(body, develop[key + 'Copy'], 'nw-work-implementation-intro');
      const rows = el('div', 'nw-work-implementation-rows');
      entries.forEach(item => {
        const row = el('article', 'nw-work-implementation-row');
        row.append(el('h3', '', item.title || item.label)); appendCopy(row, item.copy || item.value);
        if (list(item.items).length) { const items = el('ul'); item.items.forEach(value => items.append(el('li', '', value))); row.append(items); }
        rows.append(row);
      });
      body.append(rows); details.append(body); section.append(details);
    });
    return section.childElementCount > 1 ? section : null;
  }
  function brandCase({p,data,story,projectSections,overview,implementation,top,live,summary,lead,sidebarOverview,sidebarExecution,saveBottom}) {
    const article=el('article','bc');
    if(p.id==='west-bromwich-albion')article.classList.add('bc-wba');
    const woo=p.id==='wooje-stay';
    const hero=story.querySelector('.nw-work-hero');
    if(hero) article.append(hero);
    const meta=el('header','bc-meta');
    meta.append(el('h1','',data.title));
    const facts=el('dl','bc-facts');
    for(const [key,value] of [[isConceptWork(p)?'Subject':'Client',isConceptWork(p)?(text(data.client).split('/')[0].trim()||data.title):(text(data.client)||data.title)],...(isConceptWork(p)?[['Type','Independent Concept Study (비의뢰 프로젝트)']]:[]),['Scope',woo?'Brand Identity, Signage, Applications':text(data.scope)||'Brand Identity'],['Location',woo?'Suanbo, Chungju':text(data.location)],['Year',text(String(data.year||''))]]){
      if(value) facts.append(el('dt','',key),el('dd','',value));
    }
    if(live) facts.append(el('dt','','Website'),externalLink('Visit Website',live));
    meta.append(facts);article.append(meta);
    function copy(label,heading,body){
      const block=el('section','bc-copy');
      block.append(el('h2','',label));
      const words=el('div','bc-text');
      if(heading) words.append(el('h3','',heading));
      if(body) appendCopy(words,body);
      block.append(words);article.append(block);return words;
    }
    const gallery=figures=>{
      if(!figures.length)return;
      const grid=el('div','bc-gallery');
      grid.append(...figures);article.append(grid);
    };
    if(p.id==='ouga-x-monggo' && window.nwOugaMonggoCase){
      window.nwOugaMonggoCase({article,hero,meta,copy,projectSections});
    } else if(p.id==='myungwon-museum' && window.nwInkMemoriesCase){
      window.nwInkMemoriesCase({article,hero,meta,copy,projectSections});
    } else if(p.id==='haveaseat' && window.nwSeatCase){
      window.nwSeatCase({article,hero,meta,copy});
    } else if(p.id==='alsole' && window.nwAlsoleCase){
      window.nwAlsoleCase({article,hero,meta,copy,projectSections});
    } else if(p.id==='viva' && window.nwVivaCase){
      window.nwVivaCase({article,hero,meta,copy,projectSections});
    } else if(p.id==='world-cross' && window.nwWorldCrossCase){
      window.nwWorldCrossCase({article,hero,meta,copy,gallery,projectSections});
    } else
    if(p.id==='blackpool-fc' && window.nwBlackpoolCase){window.nwBlackpoolCase({article,hero,meta,top,saveBottom})} else if(p.id==='reading-fc' && window.nwReadingCase){window.nwReadingCase({article,hero,meta,top,saveBottom})} else if(p.id==='west-bromwich-albion' && window.nwWbaCase){window.nwWbaCase({article,hero,meta,top,saveBottom})} else if(p.id==='tythonic-industries' && window.nwTythonicCase){window.nwTythonicCase({article,hero,meta,top,saveBottom})} else if(p.id==='coventry-city-fc' && window.nwCoventryCase){window.nwCoventryCase({article,hero,meta,top,saveBottom})} else if(p.id==='muscovy-duvet' && window.nwMuscovyCase){window.nwMuscovyCase(article,copy,hero,[...story.querySelectorAll('figure img'),...projectSections.querySelectorAll('figure img')].map(im=>im.getAttribute('src')).filter(Boolean))} else if(p.id==='milk-please' && window.nwMilkPleaseCase){window.nwMilkPleaseCase(article,copy,hero,[...story.querySelectorAll('figure img'),...projectSections.querySelectorAll('figure img')].map(im=>im.getAttribute('src')).filter(Boolean))} else if(p.id==='pausenality' && window.nwPausenalityCase){window.nwPausenalityCase(article,copy,hero,[...story.querySelectorAll('figure img'),...projectSections.querySelectorAll('figure img')].map(im=>im.getAttribute('src')).filter(Boolean))} else if(p.id==='leanbody-lab' && window.nwLeanbodyLabCase){window.nwLeanbodyLabCase(article,copy,hero,[...story.querySelectorAll('figure img'),...projectSections.querySelectorAll('figure img')].map(im=>im.getAttribute('src')).filter(Boolean))} else if(p.id==='make-pasta' && window.nwMakePastaCase){window.nwMakePastaCase(article,copy,hero,[...story.querySelectorAll('figure img'),...projectSections.querySelectorAll('figure img')].map(im=>im.getAttribute('src')).filter(Boolean))} else if(p.id==='pizza-mama' && window.nwPizzaMamaCase){window.nwPizzaMamaCase(article,copy,hero,[...story.querySelectorAll('figure img'),...projectSections.querySelectorAll('figure img')].map(im=>im.getAttribute('src')).filter(Boolean))} else if(p.id==='yoriko' && window.nwYorikoCase){window.nwYorikoCase(article,copy,hero,[...story.querySelectorAll('figure img'),...projectSections.querySelectorAll('figure img')].map(im=>im.getAttribute('src')).filter(Boolean))} else if(p.id==='1616-brunch-coffee' && window.nw1616Case){window.nw1616Case(article,copy,hero)} else if(p.id==='hi-protein' && window.nwHiProteinCase){window.nwHiProteinCase(article,copy,hero)} else if(p.id==='roasting-visor' && window.nwRoastingVisorCase){window.nwRoastingVisorCase(article,copy,hero,[...story.querySelectorAll('figure img'),...projectSections.querySelectorAll('figure img')].map(im=>im.getAttribute('src')).filter(Boolean))} else if(p.id==='dreamhanger' && window.nwDreamHangerCase){window.nwDreamHangerCase(article,copy,hero)} else if(p.id==='acliv' && window.nwAclivCase){window.nwAclivCase(article,copy,hero)} else if(['terracle','dev-coffee','mohb','aromachemi'].includes(p.id)&&window.nwBrandExpandedCase){window.nwBrandExpandedCase(p.id,article,copy)} else if(p.id==='geongangmi' && window.nwGgm){window.nwGgm(article,copy);window.nwBrandExpandedGgm?.(article,copy)} else if(p.id==='toylub' && window.nwToylub){window.nwToylub(article,copy)} else if(p.id==='jewood' && window.nwJewood){window.nwJewood(article,copy)} else if(p.id==='eat' && window.nwEat){window.nwEat(article,copy)} else if(p.id==='hurbi' && window.nwHurbi){window.nwHurbi(article,copy)} else if(p.id==='we-bring' && window.nwWeBring){window.nwWeBring(article,copy)} else if(p.id==='chajang' && window.nwChajang){window.nwChajang(article,copy)} else if(p.id==='seolgadang' && window.nwSeol){window.nwSeol(article,copy)} else if(p.id==='breeze-coffee' && window.nwBreeze){window.nwBreeze(article,copy,projectSections)} else if(p.id==='botanical' && window.nwBotanicalContent){window.nwBotanicalContent(article,copy)} else if(p.id==='greedy-scent' && window.nwGreedyContent){window.nwGreedyContent(article,copy)} else if(p.id==='quest-school' && window.nwQuestContent){window.nwQuestContent(article,copy)} else if(p.id==='mayer' && window.nwMayerContent){window.nwMayerContent(article,copy)} else if(p.id==='taepyung-branding' && window.nwPaperContent){
      article.classList.add('bc-selit','bc-paper');
      window.nwPaperContent(article,copy,Array.from(projectSections.querySelectorAll('figure')));
    } else if(p.id==='privion' && window.nwPrivionContent){
      article.classList.add('bc-selit','bc-privion');
      window.nwPrivionContent(article,copy,Array.from(projectSections.querySelectorAll('figure')));
    } else if(p.id==='blondy' && window.nwBlondyContent){
      article.classList.add('bc-selit','bc-blondy');
      window.nwBlondyContent(article,copy,Array.from(projectSections.querySelectorAll('figure')));
    } else if(p.id==='selit' && window.nwSelitContent){
      article.classList.add('bc-selit');
      window.nwSelitContent(article,Array.from(projectSections.querySelectorAll('figure')));
    } else if(p.id==='fulim' && window.nwFulimContent){
      article.classList.add('bc-fulim');
      window.nwFulimContent(article,Array.from(projectSections.querySelectorAll('figure')));
    } else if(p.id==='1plan' && window.nwOneplanContent){
      article.classList.add('bc-oneplan');
      window.nwOneplanContent(article,Array.from(projectSections.querySelectorAll('figure')));
    } else if(p.id==='chapter' && window.nwChapterContent){
      article.classList.add('bc-chapter');
      window.nwChapterContent(article,Array.from(projectSections.querySelectorAll('figure')));
    } else if(p.id==='relim-branding' && window.nwRelimContent){
      article.classList.add('bc-relim');
      window.nwRelimContent(article,Array.from(projectSections.querySelectorAll('figure')));
    } else if(p.id==='aesost-branding' && window.nwAesostContent){
      article.classList.add('bc-aesost');
      window.nwAesostContent(article,Array.from(projectSections.querySelectorAll('figure')));
    } else if(woo && window.nwWoojeContent){
      article.classList.add('bc-wooje-new');
      window.nwWoojeContent(article,Array.from(projectSections.querySelectorAll('figure')));
    } else {
      const words=copy('Overview','',summary||lead||sidebarOverview||text(data.subtitle));
      if(!summary && sidebarExecution && sidebarExecution!==sidebarOverview)appendCopy(words,sidebarExecution);
      if(overview.querySelector('ul'))words.append(overview.querySelector('ul'));
      let index=0;
      for(const chapter of Array.from(projectSections.children)){
        const source=chapter.querySelector('.nw-work-chapter-copy');
        const label=source?.querySelector('.nw-work-chapter-label')?.textContent;
        const title=chapter.querySelector('h2')?.textContent||'';
        if(source||title){
          const key=/컬러|색채/.test(title)?'Color System':/서체|타이포/.test(title)?'Typography':/로고|심벌/.test(title)?'Visual Identity':/적용|응용|패키지/.test(title)?'Brand Applications':index?'Design System':'Brand Concept';
          const section=copy(label&&/^[a-zA-Z]/.test(label)?label:key,title,'');
          if(source) for(const node of Array.from(source.children))if(!node.matches('h2,.nw-work-chapter-label'))section.append(node);
        }
        gallery(Array.from(chapter.querySelectorAll('figure')));index++;
      }
    }
    if(p.id==='cfinder' && window.nwCfinderCase)window.nwCfinderCase({article,hero,data,copy});
    if(p.id==='pentagon' && window.nwPentagonCase)window.nwPentagonCase({article,hero,data,copy});
    if(p.id==='ouga' && window.nwOugaCase)window.nwOugaCase({article,hero,data,copy});
    if(p.id==='somsomlike' && window.nwSomsomCase)window.nwSomsomCase({article,hero,data,copy});
    if(p.id==='pajama-jam' && window.nwPajamaCase)window.nwPajamaCase({article,hero,data,copy});
    if(implementation)article.append(implementation);
    if(saveBottom)article.append(saveBottom);
    // Concept language switchers own their paragraph nodes; leave their bindings intact.
    if(!article.classList.contains('bc-reading') && !window.NW_CONCEPT_PROJECT_IDS?.includes(p.id)){
      article.querySelectorAll('.bc-copy .bc-text > p').forEach(paragraph=>{
        if(paragraph.childElementCount)return;
        const parts=editorialParts(paragraph.textContent);
        if(parts.length>1)paragraph.replaceWith(...parts.map(part=>copyParagraph(part,paragraph.className)));
      });
    }
    window.nwBrandVectorQA?.apply(article,p.id,data.title);
    if(!isConceptWork(p)&&!window.NW_CONCEPT_PROJECT_IDS?.includes(p.id))window.nwBrandLiveQuality?.apply(article,p.id,data.title);
    top.className='bc-end';article.append(top);
    const profiles={
 "haveaseat": [
  "Furniture · Hospitality",
  "Space · People · Perspective",
  "4B443E AB8F76 C8C2B9 DFDDD7",
  "해버싯은 카페와 레스토랑에 어울리는 가구를 제안합니다. 의자의 등받이와 좌판을 닮은 h에 작은 점을 더해 앉아 있는 사람을 표현했습니다. 워드마크와 네 가지 색을 포스터와 배송 패키지에 적용했습니다."
 ],
 "ouga-x-monggo":["F&B · Pop-up","Collaboration · Taste · Packaging","FDDC01 271513 DE1E19 FFFFFF","오우가와 몽고간장이 만난 F&B 협업 팝업의 아이덴티티를 구축했습니다. 커피와 베이커리라는 일상의 경험에 전통 식문화의 소재를 연결하고, 두 브랜드의 만남이 제품과 공간에서 자연스럽게 드러나도록 구성했습니다."],
 "myungwon-museum":["Culture · Exhibition","Rubbing · Memory · Exhibition Graphics","242424 777777 D9D9D9 FFFFFF","INK MEMORIES는 명원박물관의 탁본 전시 ‘먹으로 남긴 기억’을 위한 전시 브랜딩 프로젝트입니다. 먹의 농담과 종이에 남겨진 흔적을 중심으로 포스터, 전시 안내물과 공간 그래픽을 일관된 시각 언어로 구성했습니다."],
 alsole:["Hospitality · Glamping","Resort · Sunshine · Brand Experience","EC722A FFFFFF","알솔레는 용인에서 글램핑, 야외 수영장, 카페와 다이닝을 함께 즐기는 복합 휴양 브랜드입니다. 지중해의 햇살과 여유를 모티브로, 자연 속에서 머무는 시간 전체에 하나의 브랜드 인상을 담았습니다."],
 viva:["Recruitment Platform","Bilingual Identity · App Icon · Campaign","CCFF00 F5F5F5 000000","ViVA는 일자리를 찾는 외국인과 일할 사람을 찾는 사업자를 연결합니다. 영문과 한글로 이름을 읽는 방식은 달라도 같은 서비스를 알아볼 수 있도록 두 로고에 공통된 형태와 색을 담았습니다."],
 "world-cross":["Manufacturing","Logo Refinement · CI Guidelines · Editorial","1D2B6C 0F1D31 1C2F55","월드크로스가 오랫동안 사용해 온 로고의 세부 형태를 다듬고 CI 가이드라인을 구축했습니다. 국·영문 사명과 로고의 간격, 최소 크기, 배경별 색상 기준을 정해 명함부터 전시 사인까지 일관되게 사용할 수 있도록 했습니다."],
 "muscovy-duvet":["Bedding · Lifestyle","Cozy · Character · Brand Identity","E9CB34 08070A 717071","머스코비 듀벳의 침구 브랜드 아이덴티티와 제품 비주얼입니다.\n밝은 옐로우와 오리 캐릭터를 중심으로 포근하고 친근한 인상을 구성했습니다.\n제품 패키지와 매장 시각물까지 일관된 브랜드 경험을 연결했습니다."],
 "milk-please":["Bakery · F&B","Playful · Character · Packaging","F8CC35 E1191B 0E0B08 FAFAFA","미국식 베이크숍 밀크플리즈의 브랜드 아이덴티티와 패키지 디자인입니다.\n두 캐릭터와 굵은 레드 레터링을 중심으로 즐거운 인상을 구성했습니다.\n옐로우와 레드의 대비로 브랜드와 제품의 인상을 연결했습니다."],
 "pausenality":["Home Fragrance","Pause · Space · Identity","696B53 FFFFFF 191A17","공간을 사용하는 사람의 취향과 선택을 중심으로 공간 향 브랜드의 아이덴티티를 구성했습니다.\n올리브 컬러와 정제된 영문 워드마크, 원형 심볼을 중심으로 제품과 패키지에 일관된 시각 언어를 적용했습니다."],
 "leanbody-lab":["Wellness","Balance · Circulation · Packaging","C7838E FFFFFF","린바디랩의 브랜드 아이덴티티와 패키지 디자인입니다.\n유연한 곡선과 작은 원, 섬세한 로즈 컬러로 균형과 순환의 이미지를 구성했습니다.\n원본 레터링과 심볼을 중심으로 제품 패키지에 일관된 인상을 적용했습니다."],
 "make-pasta":["F&B · Delivery","Retro Label · Pasta · Packaging","1F4B32 761711 FFFFFF","좋아서 하는 파스타의 브랜드 아이덴티티와 포장 패키지 디자인입니다.\n딥그린 라벨 프레임과 버건디 레터링, 포크와 스푼 심볼을 중심으로 구성했습니다.\n배달과 포장을 통해 일관된 브랜드 경험이 이어지도록 정리했습니다."],
 "pizza-mama":["Casual Dining · F&B","Friendly · Casual · Store Identity","C22D37 FFFFFF","1인 피자와 파스타를 중심으로 한 캐주얼 피자 하우스의 브랜드 디자인입니다.\n밝고 친근한 표정의 심볼과 두 줄의 워드마크로 기억하기 쉬운 인상을 만들었습니다.\n레드와 화이트를 매장 그래픽, 안내와 홍보물에 일관되게 적용했습니다."],
 yoriko:["Greek Yogurt · F&B","Creamy · Playful · Everyday","3184C6 FFFCF1 E7353D","그릭 요거트 브랜드 YORIKO의 아이덴티티와 패키지 디자인입니다.\n요거트의 부드러운 질감과 스푼을 결합한 캐릭터로 친근한 인상을 만들었습니다.\n블루와 크림화이트, 레드 포인트를 제품 용기와 쇼핑백, 공간 그래픽에 일관되게 적용했습니다."],
 "1616-brunch-coffee":["Brunch Cafe","Retro · Hospitality · Character","F5EED1 5D161C FFFFFF","울산의 공간 주소에서 출발한 브런치 카페의 브랜드입니다.\n클래식한 숫자 레터링과 음식을 내어주는 캐릭터로 미국식 다이너의 분위기를 담았습니다.\n크림과 버건디를 로고, 패키지, 공간 그래픽에 일관되게 적용했습니다."],
 "hi-protein":["Protein Snack","Friendly · Playful · Everyday","FFC0DA CF2C2E B5D747","하이프로틴은 단백질 스낵을 친근한 인상으로 소개하는 브랜드입니다.\n짧은 hi 로고와 핑크·레드 컬러를 중심으로 시각 체계를 구축했습니다.\n제품 패키지, 쇼핑백과 공간 비주얼까지 같은 브랜드의 인상을 이어갑니다."],
 "roasting-visor":["Coffee Roastery","Origin · Identity · Roast","7A6047 62462D B49570 F7F0E1 FFFFFF","커피 로스터리의 개성과 원두마다 다른 인상을 담은 브랜드입니다.\n지문을 닮은 원두 심볼과 필기체 워드마크를 중심으로 시각 체계를 구성했습니다.\n브라운을 공통 요소로 활용해 원두 패키지와 테이크아웃 컵을 연결했습니다."],
 "dreamhanger":["Pet Lifestyle","Warmth · Together · Lifestyle","A57757 F1E6DD E0CDB0 2E2E2E CA681A 97291C","드림행거는 반려동물과 보호자가 함께하는 일상의 분위기를 담은 라이프스타일 브랜드입니다.\n섬세하게 이어지는 워드마크와 따뜻한 브라운으로 브랜드의 인상을 정리했습니다.\n패키지와 라벨, 태그와 쇼핑백까지 일관된 시각 체계를 구축했습니다."],
 "acliv":["Clean Technology","Clean Tech · Protection · Connection","4E227C BB9BC8 CBC5DE FFFFFF","아클리브는 디스플레이와 공용 접촉면을 위한 보호필름 브랜드입니다.\n곡선과 원형으로 구성된 심볼과 보라색의 시각 언어로 청결과 기술의 인상을 전달합니다.\n제품부터 공간 안내물까지 일관된 브랜드 경험을 구축했습니다."],
 "terracle":["Circular Economy","Light · Diffusion · Connection","8FD0D4 729A9F FFFFFF 0D0D0D","테라클은 폐플라스틱 자원 순환 분야의 기업입니다.\n빛의 확산과 결합에서 출발한 심볼을 중심으로 기술의 흐름을 시각화했습니다.\n로고와 컬러, 타이포그래피, 디지털 응용 기준을 일관된 시스템으로 구축했습니다."],
 "dev-coffee":["Coffee","Experiment · Code · Geometry","232323 717171 FFFFFF","데브커피는 개발자의 탐구와 반복 실험에서 출발한 커피 브랜드입니다.\n점과 사선, 원형을 조합한 심볼과 워드마크로 브랜드의 태도를 표현했습니다.\n흑백의 시각 언어를 패키지와 디지털 디자인까지 일관되게 확장했습니다."],
 "mohb":["Coffee & Bakery","Coffee · Roast · Bake","E2A53A 2E2E2E E5D9BF","모브는 커피와 베이커리를 중심으로 전개하는 브랜드입니다.\n커피라는 감각적 경험을 골드 옐로우와 정제된 워드마크로 표현합니다."],
 "aromachemi":["Fragrance","Scent · Movement · Monogram","4F3733 111111 334133 C7B6A5","아로마케미는 좋은 향과 분위기가 움직임을 따라 퍼지는 감각을 표현한 브랜드입니다.\n워드마크와 모노그램을 중심으로 제품, 인쇄물, 클래스 콘텐츠의 시각 체계를 구축했습니다.\n브라운과 그린, 자연의 질감으로 향의 인상을 전달합니다."],
 "geongangmi":["Spa & Aesthetic","회복 · 순환 · 라인 · 유지","667F89 F3EFE8 3F4B60 C7B6A2","건강미는 바디 케어와 스파를 전문으로 하는 에스테틱 브랜드입니다.\n체중 변화에 집중하던 소개 문구를 회복과 일상적인 관리 중심으로 다듬었습니다.\n사진의 빛과 색, 문장의 길이와 배치를 정해 새 콘텐츠에도 같은 인상이 이어지도록 했습니다."],
 "toylub":["Family Skincare","Bubble · Block · Care","90B4DB A6C6E5 FFFFFF","토일럽은 온 가족이 함께 쓰는 스킨케어 브랜드입니다.\n장난감 블록처럼 그린 글자에 작은 거품을 띄웠습니다.\n여섯 글자를 흩어 상자와 스티커의 패턴으로 만들었습니다."],
 "jewood":["Skincare","Forest · Jewel · Ritual","534E4B B39A83 F3EFE9","쥬드는 숲의 질감을 담은 스킨케어 브랜드입니다.\n이름 속 두 개의 O를 겹쳐 심볼을 만들었습니다.\n회갈색과 흙빛을 튜브와 상자, 매장 간판에 연결했습니다."],
 "eat":["Pet Food","Nutrition · Care · Balance","BD796B 565776 FFF6EB FFFFFF","퍼센트잇은 반려견 맞춤 자연식 브랜드입니다.\n한 끼에 담긴 영양과 기호를 %로 표현했습니다.\n앉아 있는 강아지가 제품마다 얼굴을 내밉니다."],
 "hurbi": [
  "Real Estate",
  "Location · Search · Connection",
  "5244F6 7D72F9 998EFC BCB4FE DDD9FE F8F8FA",
  "허비는 부동산 중개 플랫폼입니다. 집을 찾는 사람과 공인중개사를 잇습니다. 위치 핀에 두 고리를 담았습니다."
 ],
 "we-bring": [
  "Mobility",
  "Access · Guidance · Mobility",
  "FEA924 323232 FFFFFF",
  "위브링은 국내 거주 외국인을 위한 차량 서비스입니다. 구독부터 구매까지 돕습니다. 앱과 인도 장소를 주황색으로 연결했습니다."
 ],
 "chajang": [
  "Parking Services",
  "Sharing · Parking · Navigation",
  "8E42C8 3C4E58",
  "차장은 빈 주차면을 공유하는 서비스입니다. 가까운 주차 공간을 찾는 운전자를 돕습니다. 이름에 괄호를 더해 ‘(주)차장’을 만들었습니다."
 ],
 "seolgadang": [
  "Café",
  "Snow · Stillness · Coffee",
  "4E6577 FFFFFF E5DFD5 253747",
  "설가당은 커피와 디저트를 즐기는 카페입니다. 눈 내린 거리의 색을 간판에 담았습니다. 촘촘한 세로선 사이로 이름이 드러납니다."
 ],
 "breeze-coffee": [
  "Coffee Salon",
  "Alley · Flight · Day & Night",
  "4A1122 F2E1C7 372F29",
  "열정도 구옥에 자리한 커피 살롱입니다. 커피콩을 실은 열기구가 컵 위를 떠다닙니다. 두 가지 색으로 골목의 낮과 밤을 그렸습니다."
 ],
 "botanical": [
  "Skincare",
  "Botany · Texture · Clarity",
  "66662D B8B994 E4E1CB 0C0C0C FFFFFF",
  "식물성 원료를 쓰는 스킨케어 브랜드입니다. 잎의 색과 젤의 투명함에 주목했습니다. 용기와 상자에 같은 워드마크를 썼습니다."
 ],
 "greedy-scent": [
  "Fragrance",
  "Scent · Blending · Record",
  "000000 FFFFFF",
  "내 취향대로 향을 만드는 브랜드입니다. 향료 36가지 중 여섯 가지를 고릅니다. 시향 기록이 나만의 라벨로 이어집니다."
 ],
 "quest-school": [
  "Career Education",
  "Curiosity · Dialogue · Character",
  "ED7700 FBC600 403F42",
  "학생들을 위한 교내 진로 상담 서비스입니다. 세 캐릭터가 먼저 말을 건넵니다. 좋아하는 일을 묻는 질문으로 시작합니다."
 ],
 "mayer": [
  "Home Care",
  "Routine · Warmth · Layers",
  "904216 DA8A4A C3ADA3 393330",
  "세제와 생활 섬유를 다루는 브랜드입니다. 갓 세탁한 침구의 온기를 떠올렸습니다. 매일 쌓이는 감정을 색의 층으로 담았습니다."
 ],
 "taepyung-branding": [
  "Paper Manufacturing",
  "Paper · Heritage · Production",
  "22793A 75C189 000000 FFFFFF",
  "1977년 화장지 생산을 시작한 기업입니다. 제품 상자와 공장 간판을 함께 살폈습니다. 녹색과 흰 글자로 이름을 또렷이 남겼습니다."
 ],
 "privion": [
  "Radar & Sensing",
  "Precision · Signal · Detection",
  "6A6A6A 858585 979797 FFFFFF 0D0D0D",
  "레이더와 센싱 기술을 다루는 브랜드입니다. 장비에서는 이름이 먼저 읽힙니다. 멀리서는 네 조각의 심볼이 눈에 띕니다."
 ],
 "blondy": [
  "Household Paper",
  "Family · Softness · Daily Care",
  "FDCF00 F5CF96 C39B62 231815",
  "가족이 매일 쓰는 위생용품 브랜드입니다. 식탁에 꺼내 둔 티슈에서 출발했습니다. 노랑과 갈색을 포장에 함께 썼습니다."
 ],
 "selit": [
  "Digital Services",
  "Flow · Contrast · Motion",
  "7A5BCE D2FF3D F5F5F5 09090A",
  "손글씨의 흐름을 살린 디지털 브랜드입니다. 이어지는 획에 라임색 점을 찍었습니다. 작은 아이콘에도 이 점이 남습니다."
 ],
 "fulim": [
  "Skincare",
  "Forest · Relief · Ritual",
  "A7A255 888A53 F3EAD5 A66C44",
  "숲과 휴식에서 출발한 스킨케어 브랜드입니다. 이름에 긴장이 풀리는 순간을 담았습니다. 비누와 포장에 숲의 색을 입혔습니다."
 ],
 "cfinder": [
  "Career Assessment",
  "Discovery · Vision · Growth",
  "214FF2 FFFFFF",
  "중·고등학생을 위한 통합 진로검사입니다. 관심사를 발견하는 순간을 눈에 담았습니다. 첫 글자 C 속의 두 눈이 깜빡입니다."
 ],
 "pentagon": [
  "Professional Services",
  "Expertise · Integration · Structure",
  "FE8424 FFB500 FFFFFF",
  "다섯 분야의 전문가를 잇는 서비스입니다. 한 의뢰에 여러 전문가가 함께 답합니다. 다섯 조각이 하나의 오각형을 이룹니다."
 ],
 "ouga": [
  "Bakery Café",
  "Hanok · Nature · Baking",
  "295520 FFFFFF",
  "한옥에서 빵과 커피를 즐기는 카페입니다. 한글 이름 위에 처마선을 얹었습니다. 지붕 너머로 작은 달이 떠오릅니다."
 ],
 "somsomlike": [
  "Picnic Goods",
  "Lightness · Picnic · Together",
  "6F9FE9 142948 FFFFFF",
  "돗자리와 보냉백을 만드는 브랜드입니다. 함께 누워 바라보는 하늘을 떠올렸습니다. 이름 아래에 작은 미소를 그렸습니다."
 ],
 "pajama-jam": [
  "Music Platform",
  "Rhythm · Play · Collaboration",
  "B063FF 180147 E4CBFF FDC808",
  "함께 곡을 만드는 음악 플랫폼입니다. 서로 다른 소리가 한 곡에 모입니다. 글자마다 다른 박자로 그 과정을 보여줍니다."
 ],
 "wooje-stay": [
  "Hospitality",
  "Hot Spring · Night · Rest",
  "47433F 594037 B89980 FFFFFF",
  "충주 수안보에 자리한 온천 호텔입니다. 온천에서 하루를 마치는 밤을 그렸습니다. 겹겹의 선과 갈색으로 온기를 담았습니다."
 ],
 "aesost-branding": [
  "Education",
  "Learning · Perspective · Expansion",
  "6F58FE FFFFFF 252525",
  "배움과 관점의 확장을 다룬 프로젝트입니다. 다른 방향으로 뻗은 선을 곡선으로 이었습니다. 보라색 심볼을 포스터와 가방에 담았습니다."
 ],
 "relim-branding": [
  "Leisure & Hospitality",
  "Forest · Shelter · Renewal",
  "343E2C FFFFFF 87947B 152419",
  "숲에서 수영과 바비큐를 즐기는 공간입니다. 나무 사이로 드는 빛을 세로선으로 그렸습니다. 짙은 녹색이 곳곳의 사인을 잇습니다."
 ],
 "chapter": [
  "Café & Bakery",
  "Pages · Pause · Memory",
  "BB6A30 7F382E EAE5DA 927F66 1B241F",
  "하루를 책의 한 장에 비유한 카페입니다. 이름의 H를 두 대괄호로 펼쳤습니다. 그 사이에 오늘의 장면을 담습니다."
 ],
 "1plan": [
  "Health & Wellness",
  "Planning · Care · Smile",
  "3B4558 FFFFFF",
  "건강관리 제품과 상담을 잇는 브랜드입니다. 한 사람의 계획을 숫자 1로 표현했습니다. 이름 아래에는 미소를 더했습니다."
 ]
};
    // Concept index uses the standard three-column archive; concept cases use the branding rail.
    if(isConceptWork(p) && article.contains(meta)){
      const shell=el('div','brand-split concept-case-split'),rail=el('aside','brand-info concept-case-info');
      rail.setAttribute('aria-label','Project information / 프로젝트 정보');
      const css=el('style');
      css.textContent=`
#main .concept-case-split{display:block;min-width:0;width:100%}
#main .concept-case-split>.concept-case-info{display:none}
#main .concept-case-split>.bc{min-width:0;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;--space:clamp(32px,4vw,60px)}
#main.bc-main:has(.concept-case-split){width:min(calc(100% - 88px),1440px)!important;max-width:1440px!important;margin-inline:auto!important;padding-inline:0!important}
#main:has(.concept-case-split) .nw-work-related{width:100%;max-width:none}
#main .concept-case-split .concept-language{display:flex;gap:0;justify-content:flex-start;margin:0 0 24px}
#main .concept-case-split .concept-language button{min-height:40px;padding:8px 16px;border:1px solid #d2d2d2;background:#fff;color:#171717;font:500 14px/1.4 Pretendard,sans-serif;cursor:pointer;border-radius:0}
#main .concept-case-split .concept-language button+button{border-left:0}
#main .concept-case-split .concept-language button[aria-pressed=true]{background:#171717;color:#fff;border-color:#171717}
#main .concept-case-split .concept-language button:focus-visible{outline:2px solid #171717;outline-offset:2px}
@media(min-width:960px){
#main .concept-case-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:4%;align-items:start;padding-top:32px}
#main .concept-case-split>.concept-case-info{display:block;position:sticky;top:calc(var(--nw-header-height,72px) + 32px);max-height:calc(100dvh - var(--nw-header-height,72px) - 56px);overflow:auto;scrollbar-width:thin;color:#181818;font:400 15px/1.8 Pretendard,sans-serif;letter-spacing:-.03em;word-break:keep-all;overflow-wrap:anywhere}
#main .concept-case-info .bc-meta{display:block;width:100%;max-width:none;margin:0;padding:0;border:0;opacity:1;transform:none}
#main .concept-case-info h1{margin:0 0 24px;font-size:24px;line-height:1.25;font-weight:600;letter-spacing:-.03em}
#main .concept-case-info .bc-facts{display:grid;grid-template-columns:minmax(72px,34%) minmax(0,1fr);gap:8px 8px;font-size:14px;line-height:1.6;margin:0}
#main .concept-case-info dt{font-weight:600}
#main .concept-case-info dd{margin:0}
#main .concept-case-info .reading-notice{margin:24px 0 0;padding-top:20px;border-top:1px solid #ddd;font-size:13px;line-height:1.65}
#main .concept-case-split>.bc>.bc-copy{grid-template-columns:22% minmax(0,1fr);gap:4%}
#main .concept-case-split .bc-copy :is(h2,h3){font-size:clamp(16px,1.25vw,18px)}
#main .concept-case-split .bc-text p{font-size:clamp(15px,1.12vw,16px)}
}
@media(max-width:959px){#main.bc-main:has(.concept-case-split){width:calc(100% - 48px)!important}#main .concept-case-split .concept-language{margin:16px 0 24px}}
@media(max-width:760px){#main.bc-main:has(.concept-case-split){width:calc(100% - 40px)!important}#main .concept-case-split>.bc>.bc-copy{grid-template-columns:minmax(0,1fr);gap:14px}#main .concept-case-split .bc-meta{grid-template-columns:minmax(0,1fr);gap:16px}}
`;
      const bar=article.querySelector('.reading-language,.wba-language,.cov-language,.ty-language');
      const returnLink=top.querySelector('a[href="/concept.html"]');
      if(returnLink) returnLink.hash='work-'+p.id;
      const anchor=document.createComment('concept project details');
      meta.before(anchor);
      if(bar)bar.classList.add('concept-language');
      shell.append(css,rail,article);
      const mq=matchMedia('(min-width:960px)');
      const sync=()=>{if(mq.matches){rail.append(meta);if(bar)rail.prepend(bar)}else{anchor.after(meta);if(bar)anchor.after(bar)}};
      sync();mq.addEventListener('change',sync);
      return shell;
    }
    if(Object.hasOwn(profiles,p.id)&&article.contains(meta)){
      const shell=el('div','brand-split'), rail=el('aside','brand-info');
      const css=el('style');
      css.textContent=`
.brand-split{display:contents}
.brand-info{display:none}
@media(min-width:960px){
#main.bc-main:has(.brand-split){width:min(calc(100% - 88px),1440px)!important;max-width:1440px!important;margin-inline:auto!important;padding-inline:0!important}
#main .brand-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:4%;align-items:start;padding-top:32px}
#main .brand-split>.bc{min-width:0;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;--space:clamp(36px,4vw,60px)}
#main .brand-split>.bc>:is(.nw-work-hero,:first-child,.sl-hero){margin-top:0!important}
#main .brand-split>.bc>.bc-copy{grid-template-columns:22% minmax(0,1fr);gap:4%}
#main .brand-split .bc-copy :is(h2,h3){font-size:clamp(16px,1.25vw,18px)}
#main .brand-split .bc-text p{font-size:clamp(15px,1.12vw,16px)}
#main .brand-info{display:block;position:sticky;top:calc(var(--nw-header-height,72px) + 32px);max-height:calc(100dvh - var(--nw-header-height,72px) - 56px);overflow:auto;color:#181818;font:400 15px/1.8 Pretendard,sans-serif;letter-spacing:-.03em;word-break:keep-all;overflow-wrap:anywhere}
#main .brand-info .bc-meta{display:block;margin:0;padding:0;border:0;width:100%}
#main .brand-info h1{margin:0 0 24px;font-size:24px;line-height:1.25;letter-spacing:-.03em}
#main .brand-info dl{display:grid;grid-template-columns:60px 1fr;font-size:14px;row-gap:5px;line-height:1.6;margin:0}
#main .brand-info dt{font-weight:600}
#main .brand-info dd{margin:0}
#main .brand-info p{margin:26px 0 0;border-top:1px solid #ddd;padding-top:22px;white-space:pre-line}
}`;
      const anchor=document.createComment('project details');
      meta.before(anchor);
      const [industry,keywords,colors,description]=profiles[p.id];
      const scope=[...facts.querySelectorAll('dt')].find(n=>n.textContent==='Scope');
      if(scope && industry)scope.before(el('dt','','Industry'),el('dd','',industry));
      const info=el('section','project-brief'),chips=el('div','brief-chips'),status=el('span','brief-status');
      status.setAttribute('role','status');
      const label=el('h2','','Color System');
      label.append(status);
      let reset;
      for(const code of colors.split(' ')){
        const chip=el('button',''),hex='#'+code;
        chip.type='button';chip.title=hex+' 복사';chip.setAttribute('aria-label',hex+' 복사');
        chip.style.backgroundColor=hex;
        chip.onclick=async()=>{
          clearTimeout(reset);
          try{await navigator.clipboard.writeText(hex);status.textContent=hex+' 복사됨'}
          catch{status.textContent=hex}
          reset=setTimeout(()=>status.textContent='',2300);
        };
        chips.append(chip);
      }
      const briefCopy=el('div','brief-copy');
      // The rail uses normal semantic paragraphs on both desktop and mobile.
      // Existing single newlines were sentence separators, not layout instructions.
      editorialParts(description).forEach(part=>briefCopy.append(copyParagraph(part)));
      info.append(el('h2','','Project Overview'),briefCopy,el('h2','','Keywords'),el('div','brief-tags',keywords),label,chips,link('프로젝트 문의하기','/contact.html','brief-link'));
      css.textContent+=`
#main .brand-split .project-brief{border-top:1px solid #ddd;padding:20px 0 6px;margin:22px 0 0;display:block;width:100%;font:400 15px/1.72 Pretendard,sans-serif;color:#181818;letter-spacing:-.03em;word-break:keep-all;overflow-wrap:anywhere}
#main .project-brief h2{font:600 14px/1.5 Pretendard,sans-serif;letter-spacing:-.02em;margin:20px 0 6px}
#main .project-brief h2:first-child{margin-top:0}
#main .brief-copy{white-space:normal;text-wrap:pretty}
#main .brief-tags{font-size:14px}
#main .brief-chips{display:flex;gap:5px}
#main .brief-chips button{border:0;box-shadow:inset 0 0 0 1px #0001;flex:1;min-width:0;cursor:pointer;border-radius:0;height:32px;transition:transform .2s}
#main .brief-chips button:is(:hover,:focus-visible){transform:translateY(-2px);outline:1px solid #555;outline-offset:1px}
#main .brief-status{float:right;font-size:12px;font-weight:400}
#main .brief-link{display:inline-block;margin-top:22px;font-size:14px;text-decoration:underline;text-underline-offset:5px}
@media(max-width:959px){#main .brand-split .project-brief{margin:0 0 32px}#main .brief-chips button{height:42px}#main .brand-split .bc-meta{padding-bottom:24px}}
`;
      shell.append(css,rail,article);
      const mq=matchMedia('(min-width:960px)');
      const cover=Array.from(article.children).find(x=>x!==meta&&!x.matches('style,script,template,[hidden]'));
      const original=cover?.style.getPropertyValue('margin-top')||'';
      const priority=cover?.style.getPropertyPriority('margin-top')||'';
      const sync=()=>{
        if(mq.matches)rail.append(meta,info);else anchor.after(meta,info);
        cover?.style.setProperty('margin-top',mq.matches?'0px':original,mq.matches?'important':priority);
      };
      sync();mq.addEventListener('change',sync);
      return shell;
    }
    return article;
  }
  async function renderDetail(items, revision) {
    const key = hub.canonicalId(new URLSearchParams(location.search).get('work') || '');
    const p = items.find(item => item.id === key);
    root.classList.toggle('nw-social-detail', Boolean(/^(?:s2h|aimingj)-social-/.test(p?.id||'')));
    if (!p) {
      let restoreFocus = root.contains(document.activeElement);

      resetDetailMeta();
      root.replaceChildren(el('h1', '', '프로젝트를 찾을 수 없습니다.'), el('p', '', '주소를 확인하거나 전체 작업에서 다시 선택해 주세요.'), link('서브 포트폴리오 보기', INDEX_PATH));
      if (restoreFocus) { const heading = root.querySelector('h1'); heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
      root.setAttribute('aria-busy', 'false'); return true;
    }
    const presentation = window.nwLoadCaseResources?.(p.id);
    let bundle = null;
    if (p.kind === 'project' || p.cmsData) {
      try { bundle = await hub.getProjectBundle(p.id); } catch (_) { bundle = hub.getProject(p.id); }
    }
    await presentation;
    // A visibility or content refresh can finish while the case images load.
    // Re-read the current public collection before committing an older case.
    if (revision !== hubRevision || hub.state.remoteStatus === 'unavailable') return false;
    const restoreFocus = root.contains(document.activeElement);
    const work = bundle?.caseData || {}, data = { ...p, ...work }, seen = new Set();
    const general = !isBrandCase(p) && !isConceptWork(p);
    const narrative = (parent,value,cls='') => appendCopy(parent,value,cls,general);
    // Sidebar summaries supplement the original case copy; CMS edits keep priority.
    ['title', 'subtitle'].forEach(key => {
      if ((p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, key)) || text(p[key])) data[key] = p[key];
    });
    const hasCMSField = key => p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, key);
    const lead = hasCMSField('lead') ? text(p.cmsData.lead) : text(work.lead) || text(bundle?.summaryData?.[0]);
    const summary = hasCMSField('summary') ? text(p.cmsData.summary) : completeSummary(work.summary) || completeSummary(bundle?.summaryData?.[1]);
    if(p.id==='world-cross' && !hasCMSField('scope'))data.scope='Logo Refinement, CI Guidelines, Editorial Design';
    const sidebarOverview = hasCMSField('sidebarOverview') ? text(p.cmsData.sidebarOverview) : text(p.sidebarOverview);
    const sidebarExecution = hasCMSField('sidebarExecution') ? text(p.cmsData.sidebarExecution) : text(p.sidebarExecution);
    if (isBrandCase(p) && !isConceptWork(p)) {
      const names = {'aesost-branding':'AESOST','relim-branding':'RE:LIM','taepyung-branding':'TAEPYUNG PAPER','quest-school':'QUEST SCHOOL',chapter:'CHAPTER',pentagon:'PENTAGON',somsomlike:'SOMSOMLIKE'};
      const clean = data.title.replace(/\s+(?:브랜드\s*아이덴티티|기업\s*브랜딩|브랜딩|brand identity|corporate branding|branding)\s*$/i,'').trim();
      data.title = names[p.id] || clean || data.title;
    }
    document.title = data.title + ' | NINEWORKS';
    const description = (sidebarOverview || lead || text(p.subtitle) || categoryText(p)).replace(/\s+/g, ' ');
    const canonical = location.origin + DETAIL_PATH + '?work=' + encodeURIComponent(p.id);
    const previewImage = imageUrl(data) || location.origin + '/assets/kakao-preview.png';
    setMeta('name', 'robots', 'index,follow');
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', document.title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', previewImage);
    setMeta('property', 'og:type', 'article');
    setMeta('name', 'twitter:title', document.title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', previewImage);
    setDetailCanonical(canonical);
    setDetailSchema(data, canonical, description);
    const top = el('nav', 'nw-work-back', null); top.setAttribute('aria-label', '포트폴리오 이동');
    const brandBack = isBrandCase(p) && !contextParams().get('from');
    top.append(link(brandBack ? '브랜딩' : backLabel(), brandBack ? '/selected-works.html#work-' + encodeURIComponent(p.id) : backHref(p)), link('프로젝트 문의', contactHref(p)));
    const intro = el('header', 'nw-work-intro');
    intro.append(el('h1', '', data.title));
    const saveBottom = null;
    if (!repeatedCategory(p, data.subtitle)) appendCopy(intro, data.subtitle, 'nw-work-subtitle');
    if (text(data.notice)) appendCopy(intro, data.notice, 'nw-work-notice');
    intro.append(projectFacts(p, data));
    const live = safeUrl(data.liveUrl);
    if (live) intro.append(externalLink('사이트 살펴보기', live));
    const story = el('div', 'nw-work-story');
    const overview = el('section', 'nw-work-overview'); overview.id = 'project-overview';
    if (lead || summary || list(p.features).length) {
      overview.append(el('h2', '', '프로젝트 개요'));
      appendCopy(overview, lead, 'nw-work-lead');
      if (summary && norm(summary) !== norm(lead)) narrative(overview, summary, 'nw-work-summary');
      if (list(p.features).length) {
        const features = el('ul', 'nw-work-features'); p.features.forEach(value => features.append(el('li', '', value))); overview.append(features);
      }
    }
    const hero = p.id==='world-cross' ? safeUrl(p.cmsData?.thumbnail || work.thumbnail || p.thumbnail) : ['muscovy-duvet','milk-please','pausenality','leanbody-lab','make-pasta','pizza-mama','yoriko'].includes(p.id)?presentationCovers[p.id]:p.id==='1616-brunch-coffee'?presentationCovers[p.id]:p.id==='hi-protein'?presentationCovers[p.id]:p.id==='roasting-visor'?presentationCovers[p.id]:p.id==='west-bromwich-albion'?presentationCovers[p.id]:p.id==='tythonic-industries'?presentationCovers[p.id]:p.id==='geongangmi'?'/assets/images/geongangmi/card.svg':p.id==='toylub'?'/assets/images/toylub/card.svg':p.id==='jewood'?'/assets/images/jewood/card.svg':p.id==='eat'?'/assets/images/eat/percent-coral.svg':p.id==='hurbi'?'/assets/images/hurbi/cover.svg':p.id==='we-bring'?'/assets/images/we-bring/signature.svg':p.id==='chajang'?'/assets/images/chajang/card.svg':p.id==='seolgadang'?'/assets/images/seolgadang/seol-card.svg':['greedy-scent','quest-school','botanical'].includes(p.id)?presentationCovers[p.id]:p.id==='mayer'?presentationCovers.mayer:p.id==='taepyung-branding'?'/assets/images/taepyung/identity.svg':p.id==='privion'?'/assets/images/privion/cover.svg':p.id==='blondy'?'/assets/images/blondy/cover.svg': p.id === 'fulim' ? '/assets/images/fulim/cover.svg' : p.id === '1plan' ? '/assets/images/1plan/cover.svg' : p.id === 'chapter' ? '/assets/images/chapter/cover.svg' : p.id === 'relim-branding' ? '/assets/images/relim/cover.svg' : p.id === 'aesost-branding' ? '/assets/images/aesost/cover.svg' : p.id === 'wooje-stay' ? '/assets/images/wooje-stay/hero.svg' : p.cmsData ? imageUrl(data) : safeUrl((['somsomlike','pajama-jam'].includes(p.id) ? work.thumbnail : presentationCovers[p.id]) || work.thumbnail || p.thumbnail || p.image || bundle?.imageGroup?.thumbnail);
    if (hero && p.kind === 'project' && (!p.systemCard || p.cmsData)) {
      const heroBlock = el('div', 'nw-work-hero');
      appendImages(heroBlock, [hero], data.title, seen);
      heroBlock.querySelector('img')?.setAttribute('loading', 'eager');
      story.append(heroBlock);
    }
    if (overview.childElementCount) story.append(overview);
    const sections = p.id==='geongangmi'&&window.nwGgm?[]:p.id==='toylub'&&window.nwToylub?[]:p.id==='jewood'&&window.nwJewood?[]:p.id==='eat'&&window.nwEat?[]:p.id==='hurbi'&&window.nwHurbi?[]:p.id==='we-bring'&&window.nwWeBring?[]:p.id==='chajang'&&window.nwChajang?[]:p.id==='seolgadang'&&window.nwSeol?[]:(p.id==='greedy-scent'&&window.nwGreedyContent||p.id==='quest-school'&&window.nwQuestContent||p.id==='botanical'&&window.nwBotanicalContent)?[]:p.id==='mayer' && window.nwMayerContent ? [] : p.id==='taepyung-branding' && window.nwPaperImages ? [{images:window.nwPaperImages}] : p.id==='privion' && window.nwPrivionImages ? [{images:window.nwPrivionImages}] : p.id === 'selit' && window.nwSelitImages ? [{images:window.nwSelitImages}, ...(hasCMSField('sections') ? list(p.cmsData.sections) : list(work.sections))] : p.id === 'fulim' && window.nwFulimImages ? [{images:window.nwFulimImages}] : p.id === 'chapter' && window.nwChapterImages ? [{images:window.nwChapterImages}, ...(hasCMSField('sections') ? list(p.cmsData.sections) : list(work.sections))] : p.id === 'relim-branding' ? [{images:[{"src":"/assets/images/relim/paper-logo.webp","alt":"종이 질감 위 RE:LIM 로고"},{"src":"/assets/images/relim/pool-cafe.webp","alt":"수영장과 카페가 연결되는 RE:LIM 공간"},{"src":"/assets/images/relim/stationery.webp","alt":"RE:LIM 인쇄물과 테이크아웃 컵"},{"src":"/assets/images/relim/amenities.webp","alt":"공간 어메니티와 브랜드 오브제"},{"src":"/assets/images/relim/exterior-sign.webp","alt":"RE:LIM 외부 사인"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/e59fe4fd3e517.jpg","alt":"RE:LIM 기존 브랜드 디자인 자료 1"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/258b9e7237d16.jpg","alt":"RE:LIM 기존 브랜드 디자인 자료 2"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/64d751de4ea6b.png","alt":"RE:LIM 기존 브랜드 디자인 자료 3"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/900639136e6f5.png","alt":"RE:LIM 기존 브랜드 디자인 자료 4"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/f672aaf7d8dbc.png","alt":"RE:LIM 기존 브랜드 디자인 자료 5"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/0f694e43ce4ce.png","alt":"RE:LIM 기존 브랜드 디자인 자료 6"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/aebfb78b1895c.png","alt":"RE:LIM 기존 브랜드 디자인 자료 7"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/0b524c1ec4a58.png","alt":"RE:LIM 기존 브랜드 디자인 자료 8"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/00f0cae0134c6.png","alt":"RE:LIM 기존 브랜드 디자인 자료 9"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/9fdccf722bb72.png","alt":"RE:LIM 기존 브랜드 디자인 자료 10"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/260ba050c32f7.png","alt":"RE:LIM 기존 브랜드 디자인 자료 11"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/a48121a5332e5.png","alt":"RE:LIM 기존 브랜드 디자인 자료 12"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/6d346fa490f42.png","alt":"RE:LIM 기존 브랜드 디자인 자료 13"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/0de6f8a2c2fb3.png","alt":"RE:LIM 기존 브랜드 디자인 자료 14"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/2447d89f4ef80.png","alt":"RE:LIM 기존 브랜드 디자인 자료 15"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/69d15eaa67edb.png","alt":"RE:LIM 기존 브랜드 디자인 자료 16"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/9e8dfca6140c8.png","alt":"RE:LIM 기존 브랜드 디자인 자료 17"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/6c71e7f445f89.png","alt":"RE:LIM 기존 브랜드 디자인 자료 18"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/5eb1da87518a6.png","alt":"RE:LIM 기존 브랜드 디자인 자료 19"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/33b9fb7d13292.png","alt":"RE:LIM 기존 브랜드 디자인 자료 20"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/376f5d9d3a722.png","alt":"RE:LIM 기존 브랜드 디자인 자료 21"},{"src":"https://cdn.imweb.me/upload/S2025061194bb8d274d3cd/bf606d3b69b1a.png","alt":"RE:LIM 기존 브랜드 디자인 자료 22"}]}] : p.id === 'aesost-branding' ? [{images:[{"src":"/assets/images/aesost/paper.webp","alt":"종이 위에 적용한 Aesost 로고"},{"src":"/assets/images/aesost/apparel.webp","alt":"퍼플 유니폼 심볼"},{"src":"/assets/images/aesost/website.webp","alt":"웹 화면 목업"},{"src":"/assets/images/aesost/interior.webp","alt":"실내 입체 사인"},{"src":"/assets/images/aesost/posters.webp","alt":"브랜드 포스터"},{"src":"/assets/images/aesost/exterior.webp","alt":"외부 공간 사인"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/4bbcadd1371fd.jpg","alt":"AESOST brand identity hero image"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/5d4231eea4ed9.png","alt":"AESOST identity application 01"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/f2d3a26ad479b.png","alt":"AESOST identity application 02"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/0d1d29643dbec.png","alt":"AESOST identity application 03"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/a5a87a662d8f9.png","alt":"AESOST identity application 04"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/462a0f10ddd04.png","alt":"AESOST visual language 01"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/13da1fc9a344d.png","alt":"AESOST visual language 02"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/120827597dd0d.png","alt":"AESOST visual language 03"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/f94607886ac79.png","alt":"AESOST visual language 04"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/e8ff3afefc106.png","alt":"AESOST visual language 05"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/48501dc5a8a5f.png","alt":"AESOST brand application 01"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/7d00252570650.png","alt":"AESOST brand application 02"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/2ac0cde37bead.png","alt":"AESOST brand application 03"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/bd3963cd1716b.png","alt":"AESOST brand application 04"},{"src":"https://cdn.imweb.me/upload/S20251008dcc1c9d70e3ac/a54a8276ea2cf.png","alt":"AESOST brand application 05"}]}] : p.id === 'wooje-stay' ? [{images:[{"src":"/assets/images/wooje-stay/lobby.webp","alt":"우제스테이 로비 금속 사인"},{"src":"/assets/images/wooje-stay/room-door.webp","alt":"객실 문고리 안내 태그"},{"src":"/assets/images/wooje-stay/uniform.webp","alt":"호텔 유니폼의 심볼 배지"},{"src":"/assets/images/wooje-stay/amenities.webp","alt":"객실 어메니티와 타월"},{"src":"/assets/images/wooje-stay/stationery.webp","alt":"우제스테이 인쇄물과 스테이셔너리"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/12f3c9f6011ab.png","alt":"우제스테이 기존 브랜드 디자인 자료 1"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/bbdb275b13045.png","alt":"우제스테이 기존 브랜드 디자인 자료 2"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/203a087a37949.png","alt":"우제스테이 기존 브랜드 디자인 자료 3"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/6347383c26e76.png","alt":"우제스테이 기존 브랜드 디자인 자료 4"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/b6b49c413a3cd.jpeg","alt":"우제스테이 기존 브랜드 디자인 자료 5"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/17c1a798c3527.jpeg","alt":"우제스테이 기존 브랜드 디자인 자료 6"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/9b77ed2d366c4.jpeg","alt":"우제스테이 기존 브랜드 디자인 자료 7"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/038dbff9e3330.jpeg","alt":"우제스테이 기존 브랜드 디자인 자료 8"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/ec23cbf9aa6e3.png","alt":"우제스테이 기존 브랜드 디자인 자료 9"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/b49854ec88f04.jpeg","alt":"우제스테이 기존 브랜드 디자인 자료 10"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/00349aa507d26.jpeg","alt":"우제스테이 기존 브랜드 디자인 자료 11"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/abb37f78b45f6.png","alt":"우제스테이 기존 브랜드 디자인 자료 12"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/27af68185bc38.jpeg","alt":"우제스테이 기존 브랜드 디자인 자료 13"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/b11f3f6bcfa24.jpeg","alt":"우제스테이 기존 브랜드 디자인 자료 14"},{"src":"https://cdn.imweb.me/upload/S2023030963558ef55ba8e/163d152ed9337.png","alt":"우제스테이 기존 브랜드 디자인 자료 15"}]}] : hasCMSField('sections') ? list(p.cmsData.sections) : list(work.sections);
    const legacyImageSections = p.id !== 'wooje-stay' && hasCMSField('sections') && p.cmsData.preserveLegacyContent === true ? list(work.sections) : [];
    const projectSections = el('div', 'nw-work-project-sections'); projectSections.id = 'project-content';
    sections.forEach(source => {
      if (!source || typeof source !== 'object') return;
      const block = el('section', 'nw-work-chapter');
      const copy = el('div', 'nw-work-chapter-copy');
      if (source.label && norm(source.label) !== norm(source.title)) copy.append(el('p', 'nw-work-chapter-label', source.label));
      if (source.title || source.label) copy.append(el('h2', '', source.title || source.label));
      appendCopy(copy, source.subtitle, 'nw-work-chapter-subtitle');
      if (list(source.blocks).length) {
        source.blocks.forEach(item => {
          if (!item || typeof item !== 'object') return;
          if (item.type === 'heading') {
            if (text(item.text)) copy.append(el('h3', 'nw-work-chapter-subheading', item.text));
          } else if (item.type === 'list') {
            const points = el('ul', 'nw-work-chapter-points');
            list(item.items).forEach(value => { if (text(value)) points.append(el('li', '', value)); });
            if (points.childElementCount) copy.append(points);
          } else {
            narrative(copy, item.text);
          }
        });
      } else {
        list(source.paragraphs).forEach(value => narrative(copy, value));
      }
      if (copy.childElementCount) block.append(copy);
      appendImages(block, source.images, data.title, seen);
      if (block.childElementCount) projectSections.append(block);
    });
    // Explicit editor sections own their copy; preserved legacy sections supply images only.
    legacyImageSections.forEach(source => {
      const block = el('section', 'nw-work-chapter');
      appendImages(block, source?.images, data.title, seen);
      if (block.childElementCount) projectSections.append(block);
    });
    // A case can describe a different scope from the old image archive (e.g. web / branding).
    // Use archived image groups only when a case has no authored images.
    const hasCaseImages = [...sections, ...legacyImageSections].some(source => list(source?.images).some(value => safeUrl(typeof value === 'string' ? value : value?.src || value?.url)));
    const preserveArchiveImages = hasCMSField('sections') && p.cmsData.preserveLegacyContent === true && bundle?.hasAuthoredCaseImages === false;
    if (p.id !== 'wooje-stay' && !work.suppressArchiveImages && (!hasCaseImages || preserveArchiveImages) && !p.systemCard && (!p.cmsData || p.cmsData.preserveLegacyContent === true)) list(bundle?.imageGroup?.sections).forEach(source => {
      const block = el('section', 'nw-work-chapter');
      appendImages(block, source.images, data.title, seen);
      if (block.childElementCount) { if (source.title) block.prepend(el('h2', 'nw-work-archive-heading', source.title)); projectSections.append(block); }
    });
    if (p.id !== 'wooje-stay' && (p.kind === 'archive' || (p.cmsData && list(data.images).length))) {
      const block = el('section', 'nw-work-chapter nw-work-archive');
      const mode = list(p.filters).includes('instagram') ? 'is-feed' : list(p.filters).includes('detailpage') ? 'is-long' : 'is-archive';
      block.append(el('h2', 'nw-work-results-heading', '디자인 결과물'));
      appendImages(block, list(data.images).length ? data.images : [data.image || data.thumbnail], data.title, seen, mode);
      if (block.querySelector('.nw-work-media')) projectSections.append(block);
    }
    if (projectSections.childElementCount) story.append(projectSections);
    const implementation = developContent(work.develop);
    if (implementation) story.append(implementation);
    const navigation = el('nav', 'nw-work-outline'); navigation.setAttribute('aria-label', '프로젝트 내용');
    const appendSidebarSummary = (label, copy, target) => {
      const section = el('section', 'nw-work-sidebar-section');
      const heading = el('h2');
      if (target) heading.append(link(label, target, ''));
      else heading.textContent = label;
      section.append(heading);
      narrative(section, copy, 'nw-work-sidebar-copy');
      navigation.append(section);
    };
    if (sidebarOverview || overview.childElementCount) appendSidebarSummary('프로젝트 개요', sidebarOverview, overview.childElementCount ? '#project-overview' : null);
    if (sidebarExecution || projectSections.childElementCount) appendSidebarSummary('디자인과 수행 내용', sidebarExecution, projectSections.childElementCount ? '#project-content' : null);
    if (implementation) navigation.append(link('구현 내용', '#project-implementation', ''));
    const related = el('section', 'nw-work-related'); related.id = 'related-works';
    const relatedHead = el('div', 'nw-work-related-heading');
    relatedHead.append(el('h2', '', '함께 살펴볼 작업'), link('전체 작업', isConceptWork(p) ? '/concept.html' : isBrandCase(p) ? '/selected-works.html' : INDEX_PATH)); related.append(relatedHead);
    const candidates = items.filter(item => item.id !== p.id && !isWebsiteWork(item) && isConceptWork(item) === isConceptWork(p));
    let matching;
    try { const discovery = await import('/assets/js/portfolio-discovery.js?v=20261226.journey7'); matching=discovery.relatedRank(p,candidates); }
    catch (_) { matching=candidates.map((item,index)=>({item,index,score:(norm(item.client||item.title)===norm(p.client||p.title)?10:0)+projectCategories(item).filter(key=>projectCategories(p).includes(key)).length*2+(item.kind===p.kind?1:0)})).filter(x=>x.score>1).sort((a,b)=>b.score-a.score||a.index-b.index).slice(0,3); }
    if (revision !== hubRevision || hub.state.remoteStatus === 'unavailable') return false;
    const grid = el('div', 'nw-grid nw-work-grid'); matching.forEach(({ item }, index) => grid.append(card(item, index)));
    if (grid.childElementCount) { related.append(grid); navigation.append(link('관련 작업', '#related-works', '')); } else related.hidden = true;
    [overview, projectSections, implementation, related].filter(Boolean).forEach(section => { section.tabIndex = -1; });
    const end = el('section', 'nw-work-next-step');
    end.append(el('h2', '', '함께 만들 프로젝트가 있으신가요?'), el('p', '', '필요한 디자인과 제작 범위를 함께 정리해 드립니다.'), link('프로젝트 문의', contactHref(p)), link(backLabel(true), backHref(p)));
    const layout = el('div', general ? 'nw-work-layout nw-general-case' : 'nw-work-layout');
    if (general && ['editorial', 'ir', 'event'].includes(p.primaryCategory)) {
      layout.classList.add('nw-publication-case');
    }
    const sidebar = el('aside', 'nw-work-sidebar');
    sidebar.setAttribute('aria-label', '프로젝트 정보');
    const sidebarInner = el('div', 'nw-work-sidebar-inner');
    sidebarInner.append(top, intro);
    if (navigation.childElementCount) sidebarInner.append(navigation);
    sidebar.append(sidebarInner);
    layout.append(sidebar, story);
    const brand = isBrandCase(p);
    root.closest('main')?.classList.toggle('bc-main',brand);
    if(brand){
      const page=brandCase({p,data,story,projectSections,overview,implementation,top,live,summary,lead,sidebarOverview,sidebarExecution,saveBottom});
      root.replaceChildren(page,related);
    } else root.replaceChildren(layout, ...(saveBottom ? [saveBottom] : []), related, end);
    activateStats(root.querySelector('.bc-meta, .nw-work-intro') || root.querySelector('h1')?.parentElement,p.id,{title:data.title,image:previewImage,url:DETAIL_PATH+'?work='+encodeURIComponent(p.id)});
    // Story builders match original files by href. Keep the layout wrappers inert once arranged.
    root.querySelectorAll('a.nw-work-image-open, .bc figure a:has(> img), .bc a.gs-paper').forEach(frame => {
      frame.style.cursor = 'default';
      const img = frame.querySelector('img');
      if (img) img.alt = img.alt.replace(/ 원본 확대 보기$/, '');
      for (const attr of ['href','target','rel','aria-label','tabindex','role','aria-haspopup']) frame.removeAttribute(attr);
    });
    root.setAttribute('aria-busy', 'false');
    if (restoreFocus) { const heading = root.querySelector('h1'); heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    return true;
  }
  function updateStatus() {
    let status = root.querySelector('[data-work-status]');
    if (!status) { status = el('div', 'nw-work-status'); status.dataset.workStatus = ''; status.setAttribute('role', 'status'); root.prepend(status); }
    status.replaceChildren();
    const syncing = hub.state.remoteStatus === 'loading';
    const cached = hub.state.remoteStatus === 'cached';
    const partial = hub.state.errors?.length > 0;
    status.hidden = !syncing && !cached && !partial;
    if (status.hidden) return;
    status.append(el('span', '', syncing ? '최근 확인한 작업을 표시하고 있습니다. 최신 목록을 확인 중입니다.' : cached ? '최근 확인한 작업을 표시하고 있습니다. 최신 목록에 연결하지 못했습니다.' : '일부 상세 자료를 불러오지 못했습니다. 다시 확인해 주세요.'));
    if (!syncing && (cached || partial)) status.append(button('다시 확인', 'nw-work-reset', async event => {
      const retry = event.currentTarget;
      retry.disabled = true;
      try {
        // Failed legacy script loads are memoized by the hub, so a page reload
        // is the available recovery path for missing case material.
        if (partial && !cached) { reloadFresh(); return; }
        await hub.retryPublic();
        await showCurrent();
      } catch (_) {
        status.replaceChildren(el('span', '', '연결을 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.'), retry);
      } finally { retry.disabled = false; }
    }));
  }
  async function showCurrent() {
    paintAgain = true;
    if (painting) return;
    painting = true;
    started = true;
    try {
      do {
        const restoreFocus = root.contains(document.activeElement);
        catalog = window.NW_PORTFOLIO_CATALOG;
        if (catalog) Object.assign(labels, catalog.labels);
        delete labels.branding;
        delete labels.all;
        delete labels.website;
        delete labels.system;
        delete labels.content;
        if (root.dataset.worksRoot === 'detail') await hub.publicReady;
        paintAgain = false;
        if (hub.state.remoteStatus === 'unavailable') {
          failure('공개된 작업 목록을 확인할 수 없습니다. 연결을 확인한 뒤 다시 불러와 주세요.');
          continue;
        }
        const revision = hubRevision, items = collection();
        if (root.dataset.worksRoot === 'detail') {
          if (!await renderDetail(items, revision)) { paintAgain = true; continue; }
        } else if (indexController) indexController.update(items);
        else {
          if (!root.querySelector('[data-work-filters]')) root.replaceChildren(...Array.from(initialView.childNodes).map(node => node.cloneNode(true)));
          indexController = renderIndex(items);
        }
        updateStatus();
        clearRecovery();
        if (restoreFocus && [document.body, document.documentElement].includes(document.activeElement)) {
          const destination = root.querySelector('h1, [data-work-search]');
          if (destination?.tagName === 'H1') destination.tabIndex = -1;
          destination?.focus({ preventScroll: true });
        }
      } while (paintAgain);
    } finally { painting = false; }
  }
  root.setAttribute('aria-busy', 'true');
  window.addEventListener('nw:portfolio-hub-updated', () => {
    hubRevision++;
    if (started) showCurrent().catch(() => failure('프로젝트 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'));
  });
  hub.ready.then(showCurrent).catch(() => { if (!recoverOnce()) failure('프로젝트 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'); });
})();
