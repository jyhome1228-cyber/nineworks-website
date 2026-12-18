/* Public portfolio UI. Source records remain unchanged. */
(() => {
  'use strict';
  const root = document.querySelector('[data-works-root]');
  if (!root) return;
  const initialView = root.cloneNode(true);
  const hub = window.NW_PORTFOLIO_HUB;
  let catalog = window.NW_PORTFOLIO_CATALOG;
  const INDEX_PATH = '/portfolio.html';
  const DETAIL_PATH = '/portfolio-detail.html';
  const projectGuides = {
    branding: { href: '/branding-projects.html', title: '브랜드 구축·리브랜딩' },
    website: { href: '/website-projects.html', title: '웹사이트·커머스' },
    system: { href: '/system-projects.html', title: '업무 시스템' },
    package: { href: '/package-projects.html', title: '패키지·제품 출시' },
    operation: { href: '/ongoing-projects.html', title: '브랜드·디지털 지속 운영' }
  };
  const PAGE_SIZE = 24;
  // Package portfolio renewal: one cover per project; append alternate visuals to photos.
  // Descriptive names are provisional where an exact brand name is not yet supplied.
  const packageCDN = '/assets/images/package/261218/';
  const packageProjects = [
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
        "갈색 파우치에 검은 라벨을 붙였습니다.",
        "상자에는 산의 능선을 겹쳐 그렸습니다.",
        "밝은 곡선이 짙은 바탕을 가로지릅니다.",
        "두 패키지에 같은 크기의 로고를 넣었습니다."
      ]
    }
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
        "꽃잎 모양을 모서리에 걸쳐 배치했습니다.",
        "크림색 바탕에 갈색 꽃잎이 돋보입니다.",
        "중앙에는 작은 로고와 제품명을 모았습니다.",
        "튜브 하단에도 꽃잎을 이어 그렸습니다."
      ]
    }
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
        "커피의 색을 산의 능선으로 표현했습니다.",
        "먼 산은 밝게, 가까운 산은 짙게 그렸습니다.",
        "그림 아래 흰 여백에 제품명을 넣었습니다.",
        "긴 상자에 맞춰 풍경을 세로로 담았습니다."
      ]
    }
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
        "하늘색 바탕에 흰 마스크를 크게 담았습니다.",
        "마스크의 주름과 귀걸이 형태를 보여 줍니다.",
        "제품명은 왼쪽 아래에 굵게 배치했습니다.",
        "뒷면에는 착용 순서를 그림으로 설명했습니다."
      ]
    }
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
        "넓은 전면을 따뜻한 골드 톤으로 채웠습니다.",
        "오른쪽에 세로 띠를 둘러 시선을 모았습니다.",
        "띠 안에 커피 잔과 원료 그림을 담았습니다.",
        "왼쪽 위에는 작은 흰 로고를 넣었습니다."
      ]
    }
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
        "짙은 갈색 상자에 금빛 문양을 넣었습니다.",
        "가는 선이 상자의 긴 면을 따라 이어집니다.",
        "제품명은 왼쪽에 가로로 배치했습니다.",
        "스틱에도 갈색과 금색 조합을 이어 썼습니다."
      ]
    }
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
        "덮개 안쪽을 차분한 장밋빛으로 채웠습니다.",
        "소형 상자 세 개를 나란히 담았습니다.",
        "밝은 앞면과 짙은 옆면을 구분했습니다.",
        "뚜껑을 열면 안쪽 로고가 먼저 보입니다."
      ]
    }
  },
  {
    "id": "package-261218-b07",
    "title": "mamame TEMPEH CHIPS",
    "photos": [
      "b07.webp"
    ],
    "keywords": [
      "mamame TEMPEHCHIPS"
    ],
    "details": {
      "brand": "mamame",
      "product": "TEMPEH CHIPS",
      "form": "스탠드 파우치",
      "material": "크라프트 복합지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅",
      "description": [
        "종이 질감을 살린 바탕에 갈색 글자를 썼습니다.",
        "칩 이름은 두 줄로 나눠 크게 넣었습니다.",
        "아래쪽에는 노란 칩을 겹쳐 그렸습니다.",
        "뒷면은 세로 구획으로 정보를 나눴습니다."
      ]
    }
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
        "흰 파우치 위쪽에 긴 노즐을 달았습니다.",
        "앞면의 선화로 사용 장면을 보여 줍니다.",
        "남색 띠로 설명과 제품명을 구분했습니다.",
        "뒷면의 주의 사항은 단락별로 나눴습니다."
      ]
    }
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
        "녹색 바탕에 둥근 시트를 겹쳐 담았습니다.",
        "밝은 테두리로 얇은 막을 표현했습니다.",
        "흰 영문 제품명은 위쪽에 정렬했습니다.",
        "시트 아래에는 작은 로고를 배치했습니다."
      ]
    }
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
        "흰 상자 중앙에 산 모양을 그렸습니다.",
        "산의 각진 윤곽이 소금 결정을 연상시킵니다.",
        "영문 이름은 그림 바로 아래에 놓았습니다.",
        "위아래 여백을 넓게 남겼습니다."
      ]
    }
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
        "원두 봉투의 종이 질감을 살렸습니다.",
        "아래쪽에 원두 정보를 표로 정리했습니다.",
        "컵에는 둥근 갈색 면을 크게 넣었습니다.",
        "흰 바탕 사이로 종이색이 이어집니다."
      ]
    }
  },
  {
    "id": "package-261218-b12",
    "title": "Romhealth",
    "photos": [
      "b12.webp"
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
        "갈색 병에 흰 라벨을 넓게 둘렀습니다.",
        "사슴의 뿔이 위로 뻗는 모습을 담았습니다.",
        "그림 아래에 영문 로고를 배치했습니다.",
        "하단의 녹색 띠에 세부 정보를 모았습니다."
      ]
    }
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
        "검은 라벨에 다섯 가지 색을 더했습니다.",
        "병마다 위아래 색 띠를 한 쌍으로 맞췄습니다.",
        "중앙의 영문 로고는 흰색으로 통일했습니다.",
        "나란히 놓으면 띠의 색으로 종류를 구분합니다."
      ]
    }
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
        "흰 꿀의 빛깔을 상자 바탕에 담았습니다.",
        "영문 이름을 두 줄로 넓게 펼쳤습니다.",
        "검은 뚜껑과 짙은 글자가 대비를 이룹니다.",
        "병에는 밝은 라벨을 좁게 둘렀습니다."
      ]
    }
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
        "미색 봉투에 세로 글씨를 넣었습니다.",
        "상단에 작은 붉은 인장을 배치했습니다.",
        "아래쪽에는 산의 윤곽을 겹쳐 그렸습니다.",
        "그림 위의 여백을 넓게 남겼습니다."
      ]
    }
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
        "흰 슬리브가 검은 용기 중앙을 감쌉니다.",
        "오른쪽에 찌개 사진을 크게 담았습니다.",
        "사진 아래에는 메뉴명을 굵게 넣었습니다.",
        "왼쪽에 조리 정보를 줄별로 정리했습니다."
      ]
    }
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
        "전면을 짙은 갈색과 주황색으로 나눴습니다.",
        "가운데 검은 접시에 연어를 담았습니다.",
        "긴 제품명을 상단에 한 줄로 배치했습니다.",
        "두 배경색에 맞춰 글자의 명도를 바꿨습니다."
      ]
    }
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
        "흰 봉투 가운데에 제품 두 개를 담았습니다.",
        "갈색과 노란색으로 종류를 구분했습니다.",
        "상단 지퍼와 하단 띠의 색을 맞췄습니다.",
        "가운데 이름은 둥근 글자로 크게 넣었습니다."
      ]
    }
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
        "녹색과 흰색으로 튜브의 양 끝을 나눴습니다.",
        "가운데 흰 면에는 작은 글자를 모았습니다.",
        "상자 측면은 짙은 녹색으로 감쌌습니다.",
        "세로로 긴 상자에 맞춰 이름을 돌려 넣었습니다."
      ]
    }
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
        "잘 익은 감을 닮은 주황색을 골랐습니다.",
        "뚜껑 가운데에 작은 이름을 넣었습니다.",
        "곶감 그림은 글자 아래에 배치했습니다.",
        "짙은 받침으로 뚜껑의 윤곽을 살렸습니다."
      ]
    }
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
        "연한 파란색으로 상자 테두리를 둘렀습니다.",
        "흰 바탕 중앙에 키즈텐 이름을 넣었습니다.",
        "아래쪽에는 캐릭터를 나란히 그렸습니다.",
        "옆면의 작은 그림이 앞면과 이어집니다."
      ]
    }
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
        "가로 상자 오른쪽에 둥근 막을 그렸습니다.",
        "원의 투명한 층으로 리포좀을 표현했습니다.",
        "왼쪽에는 긴 이름을 두 줄로 나눴습니다.",
        "스틱은 흰 바탕과 파란 선을 이어 썼습니다."
      ]
    }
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
        "상자 가장자리를 연두색으로 감쌌습니다.",
        "상단의 파란 로고와 제품명을 구분했습니다.",
        "하단에는 캐릭터와 풀밭을 함께 담았습니다.",
        "키즈텐 밀크와 같은 위치에 그림을 넣었습니다."
      ]
    }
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
        "흰 상자에 푸른 캡슐을 세로로 넣었습니다.",
        "캡슐 옆에는 원료 이름을 굵게 썼습니다.",
        "오른쪽 위에는 원형 문양을 배치했습니다.",
        "파란색 띠에 하단 정보를 모았습니다."
      ]
    }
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
        "노란 뚜껑과 라벨의 색을 맞췄습니다.",
        "앞면 가운데에 부채꼴 그림을 넣었습니다.",
        "그 아래에 제품명을 가로로 배치했습니다.",
        "뒷면의 긴 설명은 단락별로 나눴습니다."
      ]
    }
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
        "붉은 상자에 사과의 색을 담았습니다.",
        "위쪽에는 주황색 곡선을 넣었습니다.",
        "흰 영문 로고를 두 줄로 크게 썼습니다.",
        "아래에는 작은 사과 그림을 배치했습니다."
      ]
    }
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
        "미색 바탕에 옅은 풍경을 그렸습니다.",
        "왼쪽 아래에 기와지붕을 배치했습니다.",
        "오른쪽에는 세로로 제품명을 넣었습니다.",
        "두 요소 사이에 넓은 여백을 뒀습니다."
      ]
    }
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
        "파란 곡선으로 산의 높낮이를 그렸습니다.",
        "능선 안쪽에 작은 꽃을 흩어 놓았습니다.",
        "흰 여백에는 이름을 세로로 배치했습니다.",
        "옆면까지 꽃무늬가 이어집니다."
      ]
    }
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
        "손잡이를 호박빛 주황색으로 채웠습니다.",
        "아래에는 크기가 다른 호박을 그렸습니다.",
        "제품명은 왼쪽의 밝은 면에 놓았습니다.",
        "개별 포에도 같은 호박 그림을 넣었습니다."
      ]
    }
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
        "미색 상자 중앙에 빨간 사과를 그렸습니다.",
        "작은 잎사귀를 사과 위에 펼쳤습니다.",
        "그림 아래에는 한글 이름을 크게 넣었습니다.",
        "한 포에도 사과와 제품명을 함께 담았습니다."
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
        "상자와 개별 스틱에 부드러운 골드 톤을 적용했습니다.",
        "상자 전면에는 영문 제품명을 두 줄로 크게 넣었습니다.",
        "작은 커피 잔 그림으로 스틱 한 포의 음용 장면을 담았습니다.",
        "폭이 좁은 스틱에는 이름을 길게 펼쳐 읽기 쉽게 했습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "2도 (골드·브라운)",
      "finish": "단상자 무광 코팅"
    }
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
        "전면 창 옆에 음료 이미지를 배치했습니다.",
        "텀블러의 은색과 어울리도록 상자에 따뜻한 베이지를 썼습니다.",
        "왼쪽에는 커피 이름과 잔을 세로로 배치했습니다.",
        "선물 상자를 열기 전에 두 구성품을 함께 볼 수 있습니다."
      ],
      "material": "백판지 · 투명 PET 창",
      "print": "4도 (CMYK)",
      "finish": "창 접착 · 무광 코팅"
    }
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
        "짙은 회색 용기에 밝은 글자로 제품 정보를 중앙 정렬했습니다.",
        "넓은 어깨 아래에 영문 제품명을 두 줄로 넣었습니다.",
        "제품명과 작은 안내 문구 사이에는 충분한 간격을 뒀습니다.",
        "펌프와 몸체의 색을 맞춰 흰 글자에 시선이 머물게 했습니다."
      ],
      "material": "차콜색 PET 용기",
      "print": "1도 (백색)",
      "finish": "무광 표면 처리"
    }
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
        "상자와 스틱에 같은 색면 패턴을 적용했습니다.",
        "세로형 상자 위쪽에 파란 원을 크게 넣었습니다.",
        "붉은 곡선과 밝은 면 사이에 제품명을 배치했습니다.",
        "스틱을 따로 꺼내도 상자의 색 조합을 알아볼 수 있습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅"
    }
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
        "청색과 흰색을 사용하고 전면 중앙에 제품명을 크게 배치했습니다.",
        "지붕 모양 윗부분까지 흰색을 이어 깔끔하게 정리했습니다.",
        "푸른 그래픽은 용기 아래쪽으로 갈수록 촘촘해집니다.",
        "한 팩을 손에 들었을 때 중앙의 이름이 먼저 눈에 들어옵니다."
      ],
      "material": "음료팩용 복합 원지",
      "print": "4도 (CMYK)",
      "finish": "외면 보호 코팅"
    }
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
        "빵의 단면과 제품별 색상을 함께 보여 주어 속재료를 구분했습니다.",
        "상단의 공차 로고를 세 가지 맛 모두 같은 자리에 놓았습니다.",
        "앙빵 사진은 흰 바탕 중앙에 크게 담았습니다.",
        "아래쪽 색 띠가 맛을 고르는 두 번째 단서가 됩니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅"
    }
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
        "짙은 파란 라벨에 흰 글자와 붉은 로고를 얹었습니다.",
        "병의 갈색과 구분되도록 파란색을 넓게 둘렀습니다.",
        "로고 아래로 영문과 한글 제품명을 쌓았습니다.",
        "가운데 숫자 주변을 비워 작은 글자와 분리했습니다."
      ],
      "material": "백색 PP 라벨",
      "print": "2도 (네이비·레드)",
      "finish": "무광 라미네이팅"
    }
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
        "푸른 도형을 한쪽에 모아 여백을 넓게 남겼습니다.",
        "손잡이부터 전면까지 밝은 하늘색을 이어 썼습니다.",
        "짙은 남색 도형은 상자 모서리를 따라 배열했습니다.",
        "왼쪽에는 작은 흰색 로고만 두어 패턴과 균형을 맞췄습니다."
      ],
      "material": "합지용 인쇄지 · 골판지",
      "print": "2도 (블루·네이비)",
      "finish": "무광 라미네이팅"
    }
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
        "따뜻한 오렌지색 테두리 안에 제품명과 쿠키 이미지를 담았습니다.",
        "상단의 작은 로고 아래에 쿠키 이름을 두 줄로 나눴습니다.",
        "제품명보다 밝은 색으로 맛을 표기했습니다.",
        "상자 아래쪽에 쿠키를 나란히 놓아 모양과 두께를 보여 줍니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅"
    }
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
        "크기가 다른 두 상자에 보라색 곡선을 이어 그렸습니다.",
        "큰 상자에는 넓은 고리를, 작은 상자에는 짧은 곡선을 담았습니다.",
        "보라색의 농도를 달리해 선이 겹치는 부분을 강조했습니다.",
        "제품명은 밝게 띄워 가는 선과 구분했습니다."
      ],
      "material": "백판지",
      "print": "1도 (퍼플)",
      "finish": "무광 코팅 · 부분 UV"
    }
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
        "흰 용기 아래쪽에 산의 능선을 짙은 남색으로 그려 넣었습니다.",
        "산양유의 흰빛이 떠오르도록 용기 상단을 비웠습니다.",
        "제품명은 능선 위에 두어 그림과 겹치지 않게 했습니다.",
        "용기를 돌리면 산의 굴곡을 따라 시선이 이어집니다."
      ],
      "material": "백색 PP 라벨",
      "print": "2도 (남색·회색)",
      "finish": "무광 코팅"
    }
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
        "갈색 바탕에 가는 식물 선화와 제품명을 담았습니다.",
        "식물의 윤곽만 남겨 작은 잎의 형태를 살렸습니다.",
        "제품명 주변에는 그림이 닿지 않도록 여백을 두었습니다.",
        "뒷면의 긴 안내 문구는 항목별로 나눠 정렬했습니다."
      ],
      "material": "백판지",
      "print": "2도 (브라운·아이보리)",
      "finish": "무광 코팅"
    }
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
        "상자에는 민트색을 넓게, 용기에는 가는 두 줄로 사용했습니다.",
        "튜브는 긴 몸체를 따라 로고와 제품명을 위아래로 나눴습니다.",
        "낮은 토너 패드 용기에는 로고 양옆으로 선을 이어 주었습니다.",
        "크림과 토너 패드는 영문 품목명을 굵게 써 구분했습니다."
      ],
      "material": "백판지 · PE 튜브 · PP 용기",
      "print": "2도 (민트·검정)",
      "finish": "단상자 무광 코팅"
    }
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
        "앞면에는 산지 풍경을, 뒷면에는 원두 정보를 흑백으로 담았습니다.",
        "풍경의 수평선을 낮게 잡아 산지 이름이 먼저 보이게 했습니다.",
        "나무 실루엣은 짙게, 멀리 있는 지형은 옅게 그렸습니다.",
        "세로로 긴 파우치 뒷면은 항목마다 선을 그어 나눴습니다."
      ],
      "material": "복합 필름",
      "print": "2도 (검정·회색)",
      "finish": "무광 라미네이팅"
    }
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
        "녹색 라벨로 디카페인과 콜드브루를 구분했습니다.",
        "짙은 녹색 위에 DECAF를 밝은 글자로 띄웠습니다.",
        "영문 바로 아래에 한글 제품명을 넣어 읽는 순서를 잡았습니다.",
        "병 하단에는 용량과 세부 정보를 한데 모았습니다."
      ],
      "material": "백색 PP 라벨",
      "print": "2도 (딥그린·레드)",
      "finish": "무광 라미네이팅"
    }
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
        "검은 상자 오른편에 커피색 패턴을 세로로 배치했습니다.",
        "넓은 검은 면에는 붉은 할리스 로고를 작게 올렸습니다.",
        "오른쪽 띠에는 원두를 닮은 둥근 면을 반복했습니다.",
        "상자를 가로로 놓았을 때 양 끝의 요소가 균형을 이룹니다."
      ],
      "material": "합지용 인쇄지 · 골판지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅"
    }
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
        "흰 바탕에 섬세한 선화와 짙은 이니셜을 겹쳐 표현했습니다.",
        "중심의 B는 선화보다 굵게 그려 멀리서도 눈에 띕니다.",
        "가느다란 그림이 모서리를 넘어 옆면까지 이어집니다.",
        "제품 정보는 아래에 모아 이니셜과 간격을 뒀습니다."
      ],
      "material": "백판지",
      "print": "1도 (검정)",
      "finish": "무광 코팅"
    }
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
        "브라운과 오렌지로 제품을 구분하고 용기와 상자의 색을 맞췄습니다.",
        "크기가 다른 상자에도 Mayer 로고를 같은 비율로 배치했습니다.",
        "흰 용기에는 색을 라벨 안에만 담았습니다.",
        "나란히 놓으면 라벨 색으로 상자와 용기의 짝을 찾을 수 있습니다."
      ],
      "material": "백판지 · PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "라벨 무광 라미네이팅"
    }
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
        "긴 상자의 세로 방향을 따라 로고를 크게 배치했습니다.",
        "옅은 베이지색 글자가 상자의 긴 비례를 강조합니다.",
        "짙은 제품명은 하단에 가로로 넣었습니다.",
        "큰 로고와 작은 설명이 교차하는 자리에 시선이 모입니다."
      ],
      "material": "백판지",
      "print": "2도 (베이지·검정)",
      "finish": "무광 코팅"
    }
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
        "추상적인 색면이 컵 둘레를 따라 이어지도록 구성했습니다.",
        "분홍색과 주황색 사이에 흰 여백을 남겼습니다.",
        "검은 곡선은 컵 위쪽의 검은 뚜껑과 연결됩니다.",
        "컵을 돌릴 때마다 색면의 조합이 달라집니다."
      ],
      "material": "식품용 코팅 원지",
      "print": "4도 (CMYK)",
      "finish": "외면 수성 코팅"
    }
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
        "크림색과 갈색 곡선으로 모카의 부드러움을 표현했습니다.",
        "가로형 상자의 긴 면을 따라 갈색 패턴을 펼쳤습니다.",
        "제품명은 밝은 면에 짙은 글자로 넣었습니다.",
        "오른쪽의 작은 커피 잔이 패턴과 실제 음료를 연결합니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅"
    }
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
        "뚜껑 중앙에 로고를 두고 맛마다 바탕색을 달리했습니다.",
        "둥근 면의 가장자리를 따라 작은 그림을 흩어 놓았습니다.",
        "짙은 배경에는 흰 글자, 밝은 배경에는 진한 글자를 썼습니다.",
        "일곱 가지 컵을 위에서 보면 맛별 색상이 한눈에 들어옵니다."
      ],
      "material": "PP 컵 · 실링 필름",
      "print": "4도 (CMYK)",
      "finish": "열접착 실링"
    }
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
        "남색 손잡이와 흰색 상자에 작은 패턴을 조합했습니다.",
        "손잡이와 상자 옆면에 같은 남색을 이어 썼습니다.",
        "작은 그림 사이에 넓은 흰 공간을 남겼습니다.",
        "전면 아래쪽에는 제품명을 짙은 사각형 안에 담았습니다."
      ],
      "material": "인쇄지 · 골판지",
      "print": "1도 (네이비)",
      "finish": "무광 라미네이팅"
    }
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
        "라벨 양옆의 색과 패턴으로 젓갈의 종류를 구분했습니다.",
        "흰색 이름표의 폭은 세 가지 병에 똑같이 적용했습니다.",
        "뚜껑 아래에는 내용물이 보이도록 투명한 부분을 남겼습니다.",
        "같은 모양의 병에서도 각 제품의 색이 드러납니다."
      ],
      "material": "백색 PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "유광 라미네이팅"
    }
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
        "용기와 상자에 같은 새우 그림과 따뜻한 미색을 사용했습니다.",
        "뚜껑이 넓은 용기에 맞춰 그림을 가로로 펼쳤습니다.",
        "상자 앞면에서는 새우를 제품명 위에 올렸습니다.",
        "상자를 벗긴 뒤에도 같은 그림으로 오젓을 알아볼 수 있습니다."
      ],
      "material": "백판지 · PP 라벨",
      "print": "2도 (브라운·검정)",
      "finish": "단상자 무광 코팅"
    }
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
        "대추와 버섯을 한 장의 그림으로 연결해 주원료를 보여 줍니다.",
        "붉은 대추와 밝은 버섯의 색 차이를 살렸습니다.",
        "그림 아래로 긴 제품명을 두 줄에 나눠 담았습니다.",
        "옆면은 색과 장식을 줄여 앞면의 그림에 집중하게 했습니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅"
    }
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
        "넓은 상자 전면에 초록색 들판을 가로로 펼쳐 담았습니다.",
        "가까운 들판은 짙게, 먼 곳은 옅게 그려 깊이를 더했습니다.",
        "하늘에 해당하는 밝은 여백에 브랜드명을 넣었습니다.",
        "옆면도 짙은 초록으로 감싸 뚜껑과 이어지게 했습니다."
      ],
      "material": "합지용 인쇄지 · 골판지",
      "print": "4도 (CMYK)",
      "finish": "무광 라미네이팅"
    }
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
        "어린이 캐릭터를 상자와 개별 스틱에 반복했습니다.",
        "밝은 파란색 테두리로 제품명과 그림을 감쌌습니다.",
        "루테인과 비타민 A는 흰 바탕 위에 진한 색으로 표기했습니다.",
        "스틱은 좁은 폭에 맞춰 글자와 캐릭터를 세로로 배열했습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅"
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
        "주황색 띠와 캡슐 이미지로 흰 상자에 포인트를 주었습니다.",
        "제품명은 짙은 남색으로 써 주황색과 대비시켰습니다.",
        "캡슐의 둥근 모양을 살려 아래쪽에 배치했습니다.",
        "작은 표기 사항은 하단 띠 안에 모았습니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅"
    }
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
        "연두색 바탕 위에 식물 잎을 겹쳐 원료를 표현했습니다.",
        "둥근 잎의 크기와 농도를 달리해 겹친 부분을 살렸습니다.",
        "왼쪽의 밝은 면에는 제품명을 짙게 넣었습니다.",
        "두 상자를 나란히 놓으면 잎의 윤곽이 리듬을 만듭니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅"
    }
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
        "짙은 남색 위에 금빛 산세를 그려 상자 아래쪽을 장식했습니다.",
        "여러 겹의 능선은 가는 선의 간격으로 구분했습니다.",
        "상단에는 작은 문양을 놓고 가운데에 여백을 남겼습니다.",
        "세로로 쓴 이름이 문양에서 산 그림까지 시선을 잇습니다."
      ],
      "material": "백판지",
      "print": "1도 (네이비)",
      "finish": "금박 · 무광 코팅"
    }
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
        "붉은색과 검은색을 대비시키고 세로로 제품명을 배치했습니다.",
        "어두운 중앙 면에 밝은 글자가 또렷하게 드러납니다.",
        "붉은 선은 긴 상자의 모서리를 따라 이어집니다.",
        "개별 포에도 상자의 세로 구성을 그대로 옮겼습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "2도 (레드·검정)",
      "finish": "단상자 무광 코팅"
    }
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
        "주황색 상자 안에 세 병을 나란히 배치했습니다.",
        "뚜껑을 열면 짙은 받침이 밝은 상자와 대비됩니다.",
        "병마다 같은 높이에 흰 라벨을 둘렀습니다.",
        "라벨 위아래로 아카시아 꿀의 색이 그대로 드러납니다."
      ],
      "material": "싸개지 · 보드지 · 유리병",
      "print": "2도 (오렌지·검정)",
      "finish": "무광 코팅 · 합지"
    }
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
        "황금색 상자 위에 호랑이 그림을 넣고 개별 칸에 제품을 담았습니다.",
        "뚜껑에는 검은 호랑이 무늬와 영문 이름을 모았습니다.",
        "옆면은 밝게 남겨 뚜껑의 색을 강조했습니다.",
        "상자를 열면 둥근 과자에 새긴 무늬가 한눈에 보입니다."
      ],
      "material": "인쇄지 · 골판지",
      "print": "2도 (황토색·검정)",
      "finish": "무광 코팅 · 칸막이 조립"
    }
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
        "적갈색 상자 하단에 호박과 팥을 그려 넣었습니다.",
        "짙은 적갈색이 주황빛 호박과 대비됩니다.",
        "그림 위의 빈 공간에 차 이름을 밝게 넣었습니다.",
        "작은 팥과 큰 호박의 크기 차이로 두 재료를 구분했습니다."
      ],
      "material": "백판지",
      "print": "4도 (CMYK)",
      "finish": "무광 코팅"
    }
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
        "상자와 스틱에 보라색 바탕과 흰 글자를 적용했습니다.",
        "상자 앞면의 여백을 넓게 남겨 글자에 시선을 모았습니다.",
        "아래쪽에는 둥근 과일 이미지를 작게 담았습니다.",
        "긴 스틱에서는 제품명을 세로로 돌려 폭을 확보했습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "2도 (퍼플·딥퍼플)",
      "finish": "단상자 무광 코팅"
    }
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
        "연두색과 분홍색 바탕에 커다란 hi 글자를 공통으로 사용했습니다.",
        "상자 모서리까지 닿는 굵은 글자가 전면을 채웁니다.",
        "작은 제품 정보는 로고 옆에 세로로 정리했습니다.",
        "스틱에는 상자의 바탕색과 검은 글자를 그대로 이어 썼습니다."
      ],
      "material": "백판지 · 복합 필름",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅"
    }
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
        "남색 바탕에 제품명과 관절 그림을 밝게 표현했습니다.",
        "붉은색으로 관절 부위에 시선을 모았습니다.",
        "흰 병에는 상자와 같은 남색 라벨을 둘렀습니다.",
        "두 패키지 모두 제품명 옆의 숫자 2000을 또렷하게 살렸습니다."
      ],
      "material": "백판지 · PP 라벨",
      "print": "4도 (CMYK)",
      "finish": "단상자 무광 코팅"
    }
  }
];
  function packagePortfolio(records) {
    const base = new Map(records.map(p => [p.id,p]));
    const curated = packageProjects.map((project, index) => {
      const original = base.get(project.id);
      const photos = [...new Set(project.photos)].map(file => packageCDN + file);
      return { ...original, id: project.id, title: project.title, client: original?.client || '',
        keywords: [...new Set([...list(original?.keywords),...list(project.keywords)])],
        primaryCategory: original?.primaryCategory || 'package', filters: [...new Set([...list(original?.filters),'package'])],
        categories: [...new Set([...list(original?.categories),'package'])], kind: 'project',
        subtitle: '', scope: '패키지 디자인', thumbnail: photos[0], packageGallery: photos, packageDetails: project.details || null,
        packageOnly: !original, sortOrder: -100 + index };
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
  const presentationCovers = {
    'recelleclore': 'https://cdn.imweb.me/upload/S20260219b829e728b3f2e/a08094c7ef94e.png'
  };
  const labels = { all: '전체 작업', ...(catalog?.labels || {}) };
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
  const coverSource = p => list(p.packageGallery)[0] || (p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, 'thumbnail') ? p.cmsData.thumbnail : presentationCovers[p.id] || p.thumbnail || p.image || imageSource(list(p.images)[0]));
  const imageUrl = p => safeUrl(coverSource(p));
  const visibleFilters = p => [...new Set([p.primaryCategory, ...list(p.filters)])].filter(key => labels[key] && key !== 'all');
  const categoryText = p => visibleFilters(p).slice(0, 3).map(key => labels[key]).join(' · ');
  function contextParams() {
    const current = new URLSearchParams(location.search), result = new URLSearchParams();
    ['filter', 'q', 'page'].forEach(key => { if (current.get(key)) result.set(key, current.get(key)); });
    if (['home', 'selected', 'projects', 'about', 'lab'].includes(current.get('from'))) result.set('from', current.get('from'));
    if (result.get('from') === 'projects' && Object.prototype.hasOwnProperty.call(projectGuides, current.get('type'))) result.set('type', current.get('type'));
    return result;
  }
  function detailHref(p) {
    const params = contextParams();
    params.set('work', p.id);
    return DETAIL_PATH + '?' + params.toString();
  }
  function backHref(id) {
    const params = contextParams();
    if (params.get('from') === 'home') return '/';
    if (params.get('from') === 'about') return '/about.html';
    if (params.get('from') === 'lab') return '/lab.html';
    if (params.get('from') === 'selected') return '/selected-works.html' + (id ? '#work-' + encodeURIComponent(id) : '');
    if (params.get('from') === 'projects') return projectGuides[params.get('type')]?.href || '/projects.html';
    return INDEX_PATH + (params.toString() ? '?' + params.toString() : '') + (id ? '#work-' + encodeURIComponent(id) : '');
  }
  function backLabel(full = false) {
    const params = contextParams();
    const source = params.get('from');
    const guide = source === 'projects' && Object.prototype.hasOwnProperty.call(projectGuides, params.get('type')) ? projectGuides[params.get('type')] : null;
    if (guide) return guide.title + (full ? ' 안내로 돌아가기' : ' 안내');
    const names = {home: ['메인', '메인으로 돌아가기'], selected: ['메이저 포트폴리오', '메이저 포트폴리오로 돌아가기'], projects: ['프로젝트 안내', '프로젝트 안내로 돌아가기'], about: ['나인웍스 소개', '나인웍스 소개로 돌아가기'], lab: ['NINEWORKS LAB', 'NINEWORKS LAB으로 돌아가기']};
    return (names[source] || ['서브 포트폴리오', '서브 포트폴리오로 돌아가기'])[full ? 1 : 0];
  }
  function contactHref(project) {
    const params = new URLSearchParams();
    const context = contextParams();
    const categories = { branding: 'branding', localbranding: 'branding', package: 'package', detailpage: 'detailpage', content: 'visual', website: 'website', system: 'system' };
    const type = context.get('type') || categories[project.primaryCategory];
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
  let indexController = null, detailViewer = null, started = false, painting = false, paintAgain = false, hubRevision = 0;
  function disposeViewer() {
    if (!detailViewer) return false;
    const hadFocus = detailViewer.destroy();
    detailViewer = null;
    return hadFocus;
  }
  function failure(message) {
    let restoreFocus = root.contains(document.activeElement);
    restoreFocus = disposeViewer() || restoreFocus;
    indexController?.destroy();
    indexController = null;
    if (root.dataset.worksRoot === 'detail') resetDetailMeta();
    const box = el('div', 'nw-work-connection-error');
    box.setAttribute('role', 'alert');
    const retry = button('다시 불러오기', 'nw-work-more', async () => {
      retry.disabled = true; retry.textContent = '연결 확인 중';
      try {
        if (hub?.retryPublic && hub.state.source === 'snapshot') { await hub.retryPublic(); await showCurrent(); }
        else location.reload();
      } catch (_) { failure('작업 목록에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.'); }
      finally { retry.disabled = false; retry.textContent = '다시 불러오기'; }
    });
    box.append(el('h2', '', '작업 목록에 연결하지 못했습니다.'), el('p', '', message), retry);
    root.replaceChildren(box);
    root.setAttribute('aria-busy', 'false');
    if (restoreFocus) retry.focus({ preventScroll: true });
  }
  if (!hub) { failure('프로젝트 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'); return; }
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
  function orderItems(items) {
    return items.map((p, index) => ({ p, index })).sort((a, b) => {
      const ar = a.p.featured ? (featured.get(a.p.id) ?? 1000) : 2000;
      const br = b.p.featured ? (featured.get(b.p.id) ?? 1000) : 2000;
      return (a.p.sortOrder || 0) - (b.p.sortOrder || 0) || ar - br || (a.p.kind === b.p.kind ? 0 : a.p.kind === 'project' ? -1 : 1) || a.index - b.index;
    }).map(entry => entry.p);
  }
  function card(p, index, openPackage) {
    const article = el('article', 'nw-card nw-work-card');
    article.id = 'work-' + p.id;
    const packageMode = Boolean(openPackage && (p.packageGallery || visibleFilters(p).includes('package')));
    const anchor = link('', p.packageOnly ? imageUrl(p) : detailHref(p), 'nw-work-card-link');
    anchor.dataset.workId = p.id;
    if (packageMode) {
      article.classList.add('nw-package-card');
      anchor.setAttribute('aria-haspopup','dialog');
      anchor.setAttribute('aria-label', p.title + ' 이미지 확대 보기');
      anchor.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (openPackage(p, anchor)) event.preventDefault();
      });
    } else anchor.addEventListener('click', () => { anchor.href = detailHref(p); });
    const media = el('div', 'nw-image nw-work-thumbnail');
    const filters = visibleFilters(p), src = imageUrl(p);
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
      const picture = image(src, p.title, index < 3 ? 'eager' : 'lazy');
      picture.width = 800;
      picture.height = 600;
      picture.addEventListener('error', fallback, { once: true });
      media.append(picture);
    } else fallback();
    const meta = el('div', 'nw-card-meta nw-work-card-meta');
    meta.append(el('h3', '', p.title));
    if (p.subtitle && !packageMode) meta.append(el('p', 'nw-work-card-description', p.subtitle));
    if (packageMode) meta.append(el('p', 'nw-work-card-category', '패키지 디자인'));
    else if (categoryText(p)) meta.append(el('p', 'nw-work-card-category', categoryText(p)));
    anchor.append(media, meta);
    article.append(anchor);
    return article;
  }
  function renderIndex(items) {
    const tabs = root.querySelector('[data-work-filters]');
    const input = root.querySelector('[data-work-search]');
    const grid = root.querySelector('[data-work-grid]');
    const count = root.querySelector('[data-work-count]');
    const more = root.querySelector('[data-work-more]');
    const pagination = more?.closest('.nw-work-pagination');
    const reset = root.querySelector('[data-work-reset]');
    const clear = root.querySelector('[data-work-clear]');
    const explanation = el('p', 'nw-work-category-description');
    explanation.setAttribute('aria-live', 'polite');
    tabs.after(explanation);
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', '수행 분야');
    let category = 'all', page = 1, filtered = [], debounce, anchorFrame = 0, waitingModal = null, composing = false, disposed = false;
    let records = [], renewalRecords = [], searchIndex = new Map(), packageLightbox = null;
    function openPackage(p, anchor) {
      const urls = list(p.packageGallery).length ? p.packageGallery : [imageUrl(p)];
      const entries = urls.map((url,index) => ({src:safeUrl(url),alt:p.title + (urls.length > 1 ? ' · ' + (index+1) + ' / ' + urls.length : '')})).filter(entry => entry.src);
      if (!entries.length) return false;
      packageLightbox ||= viewer(true);
      return packageLightbox.openSet(anchor, entries, p.packageDetails);
    }
    function indexRecords(next) {
      records = orderItems(next.filter(p => !isWebsiteWork(p)));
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
      category = Object.prototype.hasOwnProperty.call(labels, requested) ? requested : 'all';
      input.value = params.get('q') || '';
      page = Math.max(1, Math.min(100, Number.parseInt(params.get('page'), 10) || 1));
    }
    function updateUrl(push = false) {
      const address = new URL(location.href);
      address.hash = '';
      category === 'all' ? address.searchParams.delete('filter') : address.searchParams.set('filter', category);
      input.value.trim() ? address.searchParams.set('q', input.value.trim()) : address.searchParams.delete('q');
      page > 1 ? address.searchParams.set('page', String(page)) : address.searchParams.delete('page');
      history[push ? 'pushState' : 'replaceState'](null, '', address.href);
    }
    function matchesCategory(p) {
      if (category === 'package') return list(p.packageGallery).length > 0;
      return category === 'all' || list(p.filters).includes(category);
    }
    function render(append = false, moveFocus = false) {
      if (disposed) return;
      const previousCount = grid.children.length;
      const focusedCard = document.activeElement?.closest?.('[data-work-id]');
      const focusedId = focusedCard && grid.contains(focusedCard) ? focusedCard.dataset.workId : '';
      const focusedIndex = focusedId ? [...grid.querySelectorAll('[data-work-id]')].indexOf(focusedCard) : -1;
      const query = input.value.trim(), wholeQuery = norm(query);
      const words = query.split(/\s+/).map(norm).filter(Boolean);
      const matchingQuery = (category === 'all' || category === 'package' ? renewalRecords : records).filter(p => {
        if (!words.length) return true;
        const haystack = norm([searchIndex.get(p.id), p.title, p.client, p.subtitle, p.scope, ...list(p.keywords)].filter(Boolean).join(' '));
        return haystack.includes(wholeQuery) || words.every(word => haystack.includes(word));
      });
      filtered = matchingQuery.filter(matchesCategory);
      const maxPage = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      page = Math.min(page, maxPage);
      const end = Math.min(page * PAGE_SIZE, filtered.length);
      tabs.querySelectorAll('button').forEach(tab => {
        const key = tab.dataset.filter;
        tab.setAttribute('aria-pressed', String(key === category));
        tab.setAttribute('aria-label', labels[key]);
      });
      explanation.textContent = catalog?.categories.find(item => item.id === category)?.description || '분야를 선택하거나 브랜드명으로 필요한 작업을 찾아보세요.';
      grid.dataset.category = category;
      count.textContent = query ? '“' + query + '” 검색 결과' : '';
      count.hidden = !query;
      count.parentElement.hidden = category === 'all' && !query;
      const fragment = document.createDocumentFragment();
      const start = append ? previousCount : 0;
      filtered.slice(start, end).forEach((p, index) => fragment.append(card(p, start + index, category === 'package' || p.packageGallery ? openPackage : null)));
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
      more.textContent = '프로젝트 더 보기';
      if (reset) reset.hidden = category === 'all' && !query;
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
      category = 'all'; input.value = ''; page = 1;
      updateUrl(); render(); input.focus({ preventScroll: true });
    }
    Object.entries(labels).forEach(([key, label]) => {
      const tab = button(label, 'nw-work-filter', () => {
        clearTimeout(debounce); category = key; page = 1; updateUrl(); render();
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
        const target = document.getElementById(id);
        target?.scrollIntoView({ block: 'center', behavior: 'instant' });
        target?.querySelector('a')?.focus({ preventScroll: true });
      });
    }
    readState(); render(); restoreAnchor();
    return {
      update(next) { indexRecords(next); if (!composing) render(); },
      destroy() { disposed = true; packageLightbox?.destroy(); clearTimeout(debounce); cancelAnimationFrame(anchorFrame); waitingModal?.removeEventListener('close', afterModalClose); window.removeEventListener('popstate', onPopState); }
    };
  }
  function appendCopy(parent, value, cls = '') {
    if (!text(value)) return;
    value.split(/\n\s*\n/).filter(text).forEach(paragraph => parent.append(el('p', cls, paragraph)));
  }
  function completeSummary(value) {
    const copy = text(value);
    if (!copy || /[.!?。][”’"']?$/.test(copy)) return copy;
    const endings = [...copy.matchAll(/[.!?。](?:[”’"'])?(?=\s|$)/g)];
    if (!endings.length) return copy.length < 100 ? copy : '';
    const last = endings[endings.length - 1];
    return copy.slice(0, last.index + last[0].length);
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
    let rollingTimer = 0, rollingPaused = false;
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
      nextPicture.hidden = true;
      const settle = failed => {
        if (picture !== nextPicture || disposed) return;
        loading.hidden = true;
        error.hidden = !failed;
        picture.hidden = failed;
        stage.setAttribute('aria-busy', 'false');
      };
      nextPicture.addEventListener('load', () => settle(false), { once: true });
      nextPicture.addEventListener('error', () => settle(true), { once: true });
      picture?.remove();
      picture = nextPicture;
      error.hidden = true; loading.hidden = false;
      stage.setAttribute('aria-busy', 'true');
      stage.prepend(picture);
      stage.scrollTop = 0; stage.scrollLeft = 0;
      caption.textContent = entry.alt || '이미지 확대';
      open.href = entry.src;
      controls.hidden = entries.length < 2;
      if (packageMode) counter.textContent = (current + 1) + ' / ' + entries.length;
      if (picture.complete && picture.naturalWidth > 0) settle(false);
    }
    const previous = button(packageMode ? '‹' : '이전 이미지', 'nw-work-viewer-prev', () => { show(current - 1); startRolling(); });
    const next = button(packageMode ? '›' : '다음 이미지', 'nw-work-viewer-next', () => { show(current + 1); startRolling(); });
    previous.setAttribute('aria-label','이전 이미지'); next.setAttribute('aria-label','다음 이미지');
    const controls = el('div', 'nw-work-viewer-controls');
    const counter = el('span','nw-package-slide-counter');
    counter.setAttribute('aria-live','off');
    const toggleRolling = button('정지','nw-package-slide-toggle',() => {
      rollingPaused = !rollingPaused;
      toggleRolling.textContent = rollingPaused ? '재생' : '정지';
      toggleRolling.setAttribute('aria-label',rollingPaused ? '자동 롤링 시작' : '자동 롤링 정지');
      startRolling();
    });
    if (packageMode) controls.append(previous,counter,next,toggleRolling);
    else controls.append(previous,next);
    const info = el('section','nw-package-info');
    if (packageMode) {
      const content = el('div','nw-package-content');
      const mediaColumn = el('div','nw-package-media-column');
      mediaColumn.append(stage, controls);
      content.append(mediaColumn, info);
      dialog.append(content);
    } else dialog.append(toolbar, stage, controls);
    function renderPackageInfo(details) {
      info.replaceChildren();
      if (!details) { info.hidden = true; return; }
      info.hidden = false;
      info.append(el('p','nw-package-brand',details.brand),el('h2','nw-package-product',details.product));
      const facts = el('dl','nw-package-facts');
      [['패키지 구조',details.form],['패키지 소재',details.material],['인쇄 도수',details.print],['후가공',details.finish]].forEach(([label,value]) => {
        if (!value) return;
        const row = el('div','nw-package-fact');
        row.append(el('dt','',label),el('dd','',value || '확인 중'));
        facts.append(row);
      });
      const specs = el('div','nw-package-specs');
      specs.append(facts,el('p','nw-package-spec-note','소재·인쇄 도수·후가공은 대표 패키지 기준 권장 사양입니다.'));
      const story = el('section','nw-package-story');
      story.append(el('h3','','디자인 설명'));
      for (const line of list(details.description)) story.append(el('p','',line));
      const detailsGrid = el('div','nw-package-detail-grid');
      detailsGrid.append(specs,story); info.append(detailsGrid);
    }
    dialog.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (entries.length > 1 && event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); startRolling(); }
      if (entries.length > 1 && event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); startRolling(); }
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
      stopRolling(); releaseScroll();
      if (!disposed && opener?.isConnected) opener.focus({ preventScroll: true });
      opener = null;
    });
    document.body.append(dialog);
    return {
      openSet(anchor, items, details) {
        if (disposed || !items.length || typeof dialog.showModal !== 'function') return false;
        try { if (!dialog.open) dialog.showModal(); } catch (_) { return false; }
        entries.splice(0, entries.length, ...items);
        if (packageMode) { renderPackageInfo(details); dialog.scrollTop = 0; }
        rollingPaused = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        toggleRolling.textContent = rollingPaused ? '재생' : '정지';
        toggleRolling.setAttribute('aria-label',rollingPaused ? '자동 롤링 시작' : '자동 롤링 정지');
        opener = anchor; show(0); startRolling();
        document.documentElement.classList.add('nw-image-viewer-open');
        (packageMode ? dialog : close).focus({ preventScroll:true });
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
        if (dialog.open) dialog.close();
        dialog.remove(); releaseScroll();
        return hadFocus;
      }
    };
  }
  function appendImages(parent, values, title, seen, lightbox, layout = '') {
    const images = el('div', 'nw-work-media' + (layout ? ' ' + layout : ''));
    list(values).forEach(value => {
      const src = safeUrl(typeof value === 'string' ? value : value?.src || value?.url);
      if (!src || seen.has(src)) return;
      seen.add(src);
      const figure = el('figure', 'nw-work-figure');
      figure.setAttribute('aria-busy', 'true');
      const anchor = externalLink('', src, 'nw-work-image-open');
      const alt = text(value?.alt) || title + ' 프로젝트 이미지';
      anchor.setAttribute('aria-label', title + ' 이미지 확대 보기');
      const picture = image(src, alt);
      picture.addEventListener('load', () => { figure.classList.add('is-loaded'); figure.setAttribute('aria-busy', 'false'); }, { once: true });
      picture.addEventListener('error', () => {
        figure.classList.add('has-image-error');
        figure.setAttribute('aria-busy', 'false');
        anchor.dataset.imageUnavailable = 'true';
        anchor.setAttribute('aria-label', title + ' 원본 이미지 보기 (새 창)');
        anchor.replaceChildren(el('span', '', '이미지를 불러오지 못했습니다.'), el('span', 'nw-work-image-retry', '원본 이미지 확인'));
      }, { once: true });
      anchor.append(picture); lightbox.add(anchor, src, alt); figure.append(anchor); images.append(figure);
    });
    if (images.childElementCount) parent.append(images);
  }
  function setMeta(attribute, name, value) {
    let node = document.head.querySelector('meta[' + attribute + '="' + name + '"]');
    if (!node) { node = el('meta'); node.setAttribute(attribute, name); document.head.append(node); }
    node.setAttribute('content', value || '');
  }
  function resetDetailMeta() {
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
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
  }
  function projectFacts(p, data) {
    const facts = el('dl', 'nw-work-facts');
    const rows = [['클라이언트', data.client], ['수행 분야', categoryText(p)], ['수행 범위', data.scope], ['진행 연도', String(data.year || '')]];
    if (data.role && norm(data.role) !== norm(data.scope)) rows.push(['담당 업무', data.role]);
    rows.forEach(([label, value]) => {
      if (!text(value)) return;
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
  async function renderDetail(items, revision) {
    const key = hub.canonicalId(new URLSearchParams(location.search).get('work') || '');
    const p = items.find(item => item.id === key);
    if (!p) {
      let restoreFocus = root.contains(document.activeElement);
      restoreFocus = disposeViewer() || restoreFocus;
      resetDetailMeta();
      root.replaceChildren(el('h1', '', '프로젝트를 찾을 수 없습니다.'), el('p', '', '주소를 확인하거나 전체 작업에서 다시 선택해 주세요.'), link('서브 포트폴리오 보기', INDEX_PATH));
      if (restoreFocus) { const heading = root.querySelector('h1'); heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
      root.setAttribute('aria-busy', 'false'); return true;
    }
    let bundle = null;
    if (p.kind === 'project' || p.cmsData) {
      try { bundle = await hub.getProjectBundle(p.id); } catch (_) { bundle = hub.getProject(p.id); }
    }
    // A visibility or content refresh can finish while the case images load.
    // Re-read the current public collection before committing an older case.
    if (revision !== hubRevision || hub.state.remoteStatus === 'unavailable') return false;
    const restoreFocus = disposeViewer();
    const work = bundle?.caseData || {}, data = { ...p, ...work }, seen = new Set(), lightbox = viewer();
    detailViewer = lightbox;
    // Sidebar summaries supplement the original case copy; CMS edits keep priority.
    ['title', 'subtitle'].forEach(key => {
      if ((p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, key)) || text(p[key])) data[key] = p[key];
    });
    const hasCMSField = key => p.cmsData && Object.prototype.hasOwnProperty.call(p.cmsData, key);
    const lead = hasCMSField('lead') ? text(p.cmsData.lead) : text(work.lead) || text(bundle?.summaryData?.[0]);
    const summary = hasCMSField('summary') ? text(p.cmsData.summary) : completeSummary(work.summary) || completeSummary(bundle?.summaryData?.[1]);
    const sidebarOverview = hasCMSField('sidebarOverview') ? text(p.cmsData.sidebarOverview) : text(p.sidebarOverview);
    const sidebarExecution = hasCMSField('sidebarExecution') ? text(p.cmsData.sidebarExecution) : text(p.sidebarExecution);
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
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical);
    const top = el('nav', 'nw-work-back', null); top.setAttribute('aria-label', '포트폴리오 이동');
    top.append(link(backLabel(), backHref(p.id)), link('프로젝트 문의', contactHref(p)));
    const intro = el('header', 'nw-work-intro');
    intro.append(el('p', 'nw-work-category', categoryText(p)), el('h1', '', data.title));
    appendCopy(intro, data.subtitle, 'nw-work-subtitle');
    if (text(data.notice)) appendCopy(intro, data.notice, 'nw-work-notice');
    intro.append(projectFacts(p, data));
    const live = safeUrl(data.liveUrl);
    if (live) intro.append(externalLink('사이트 살펴보기', live));
    const story = el('div', 'nw-work-story');
    const overview = el('section', 'nw-work-overview'); overview.id = 'project-overview';
    if (lead || summary || list(p.features).length) {
      overview.append(el('h2', '', '프로젝트 개요'));
      appendCopy(overview, lead, 'nw-work-lead');
      if (summary && norm(summary) !== norm(lead)) appendCopy(overview, summary, 'nw-work-summary');
      if (list(p.features).length) {
        const features = el('ul', 'nw-work-features'); p.features.forEach(value => features.append(el('li', '', value))); overview.append(features);
      }
    }
    const hero = p.cmsData ? imageUrl(data) : safeUrl(presentationCovers[p.id] || work.thumbnail || p.thumbnail || p.image || bundle?.imageGroup?.thumbnail);
    if (hero && p.kind === 'project' && (!p.systemCard || p.cmsData)) {
      const heroBlock = el('div', 'nw-work-hero');
      appendImages(heroBlock, [hero], data.title, seen, lightbox);
      heroBlock.querySelector('img')?.setAttribute('loading', 'eager');
      story.append(heroBlock);
    }
    if (overview.childElementCount) story.append(overview);
    const sections = hasCMSField('sections') ? list(p.cmsData.sections) : list(work.sections);
    const legacyImageSections = hasCMSField('sections') && p.cmsData.preserveLegacyContent === true ? list(work.sections) : [];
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
            appendCopy(copy, item.text);
          }
        });
      } else {
        list(source.paragraphs).forEach(value => appendCopy(copy, value));
      }
      if (copy.childElementCount) block.append(copy);
      appendImages(block, source.images, data.title, seen, lightbox);
      if (block.childElementCount) projectSections.append(block);
    });
    // Explicit editor sections own their copy; preserved legacy sections supply images only.
    legacyImageSections.forEach(source => {
      const block = el('section', 'nw-work-chapter');
      appendImages(block, source?.images, data.title, seen, lightbox);
      if (block.childElementCount) projectSections.append(block);
    });
    // A case can describe a different scope from the old image archive (e.g. web / branding).
    // Use archived image groups only when a case has no authored images.
    const hasCaseImages = [...sections, ...legacyImageSections].some(source => list(source?.images).some(value => safeUrl(typeof value === 'string' ? value : value?.src || value?.url)));
    const preserveArchiveImages = hasCMSField('sections') && p.cmsData.preserveLegacyContent === true && bundle?.hasAuthoredCaseImages === false;
    if ((!hasCaseImages || preserveArchiveImages) && !p.systemCard && (!p.cmsData || p.cmsData.preserveLegacyContent === true)) list(bundle?.imageGroup?.sections).forEach(source => {
      const block = el('section', 'nw-work-chapter');
      appendImages(block, source.images, data.title, seen, lightbox);
      if (block.childElementCount) { if (source.title) block.prepend(el('h2', 'nw-work-archive-heading', source.title)); projectSections.append(block); }
    });
    if (p.kind === 'archive' || (p.cmsData && list(data.images).length)) {
      const block = el('section', 'nw-work-chapter nw-work-archive');
      const mode = list(p.filters).includes('instagram') ? 'is-feed' : list(p.filters).includes('detailpage') ? 'is-long' : 'is-archive';
      block.append(el('h2', 'nw-work-results-heading', '디자인 결과물'));
      appendImages(block, list(data.images).length ? data.images : [data.image || data.thumbnail], data.title, seen, lightbox, mode);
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
      appendCopy(section, copy, 'nw-work-sidebar-copy');
      navigation.append(section);
    };
    if (sidebarOverview || overview.childElementCount) appendSidebarSummary('프로젝트 개요', sidebarOverview, overview.childElementCount ? '#project-overview' : null);
    if (sidebarExecution || projectSections.childElementCount) appendSidebarSummary('디자인과 수행 내용', sidebarExecution, projectSections.childElementCount ? '#project-content' : null);
    if (implementation) navigation.append(link('구현 내용', '#project-implementation', ''));
    const related = el('section', 'nw-work-related'); related.id = 'related-works';
    const relatedHead = el('div', 'nw-work-related-heading');
    relatedHead.append(el('h2', '', '함께 살펴볼 작업'), link('전체 작업', INDEX_PATH)); related.append(relatedHead);
    const matching = items.filter(item => item.id !== p.id && !isWebsiteWork(item)).map((item, index) => ({ item, index, score:
      (norm(item.client || item.title) === norm(p.client || p.title) ? 10 : 0) +
      list(item.filters).filter(filter => visibleFilters(p).includes(filter)).length * 2 + (item.kind === p.kind ? 1 : 0)
    })).filter(entry => entry.score > 1).sort((a, b) => b.score - a.score || a.index - b.index).slice(0, 3);
    const grid = el('div', 'nw-grid nw-work-grid'); matching.forEach(({ item }, index) => grid.append(card(item, index)));
    if (grid.childElementCount) { related.append(grid); navigation.append(link('관련 작업', '#related-works', '')); } else related.hidden = true;
    [overview, projectSections, implementation, related].filter(Boolean).forEach(section => { section.tabIndex = -1; });
    const end = el('section', 'nw-work-next-step');
    end.append(el('h2', '', '함께 만들 프로젝트가 있으신가요?'), el('p', '', '필요한 디자인과 제작 범위를 함께 정리해 드립니다.'), link('프로젝트 문의', contactHref(p)), link(backLabel(true), backHref(p.id)));
    const layout = el('div', 'nw-work-layout');
    const sidebar = el('aside', 'nw-work-sidebar');
    sidebar.setAttribute('aria-label', '프로젝트 정보');
    const sidebarInner = el('div', 'nw-work-sidebar-inner');
    sidebarInner.append(top, intro);
    if (navigation.childElementCount) sidebarInner.append(navigation);
    sidebar.append(sidebarInner);
    layout.append(sidebar, story);
    root.replaceChildren(layout, related, end); root.setAttribute('aria-busy', 'false');
    if (restoreFocus) { const heading = intro.querySelector('h1'); heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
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
        if (partial && !cached) { location.reload(); return; }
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
  hub.ready.then(showCurrent).catch(() => failure('프로젝트 자료를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.'));
})();
