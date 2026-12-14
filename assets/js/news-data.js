/* News source. Run node scripts/generate-news-pages.cjs after editing.
   Dates identify these announcements, not product launch dates. */
window.NW_NEWS = [
  {
    id: 'site-opening',
    category: 'studio',
    categoryLabel: '나인웍스 소식',
    date: '2026-12-14',
    title: '프로젝트와 포트폴리오를 더 쉽게 살펴보세요.',
    summary: '회사 소개와 프로젝트 안내를 개별페이지로 정리하고, 주요 사례와 분야별 작업을 연결했습니다. 포트폴리오 업데이트도 순차적으로 진행합니다.',
    sections: [
      {
        title: '필요한 업무부터 확인할 수 있도록',
        paragraphs: [
          '나인웍스가 어떤 일을 하는지, 어떤 방식으로 프로젝트를 진행하는지, 실제로 어떤 결과물을 만들었는지 차례로 확인할 수 있도록 홈페이지의 정보 구조를 정리했습니다.',
          '회사 소개에서는 나인웍스의 업무와 협업 방식을 살펴볼 수 있습니다. 프로젝트 안내는 브랜드 구축·리브랜딩, 웹사이트·커머스, 업무 시스템, 패키지·제품 출시, 지속 운영의 다섯 가지 유형으로 나눴습니다. 각 상세페이지에서 수행 범위와 진행 방식, 납품 범위와 관련 사례를 확인할 수 있습니다.'
        ],
        links: [
          { label: '나인웍스 소개', href: '/about.html' },
          { label: '프로젝트 안내', href: '/projects.html' }
        ]
      },
      {
        title: '프로젝트의 맥락과 결과물을 함께',
        paragraphs: [
          'Major Portfolio에서 주요 프로젝트를, Sub Portfolio에서 분야별 개별 작업을 살펴볼 수 있도록 구성했습니다. 관심 있는 분야를 선택하거나 프로젝트명과 브랜드명으로 검색해 관련 작업을 찾을 수 있습니다.',
          '상세페이지에서는 프로젝트 개요, 수행 내용과 디자인 결과물을 순서대로 제공합니다. 같은 브랜드에서도 브랜딩, 웹사이트와 운영 시스템은 수행 내용을 구분해 소개합니다. 이미지를 확대해 살펴보거나 관련 작업을 이어서 확인할 수 있습니다.'
        ],
        links: [
          { label: '메이저 포트폴리오', href: '/selected-works.html' },
          { label: '서브 포트폴리오', href: '/portfolio.html' }
        ]
      },
      {
        title: '포트폴리오 업데이트 안내',
        paragraphs: [
          '포트폴리오 업데이트 기간은 2026년 12월 1일부터 12월 30일까지입니다. 기존 작업의 분류와 설명, 대표 이미지와 상세 자료를 순차적으로 정리하고 있습니다.',
          '업데이트 중에도 공개된 작업과 프로젝트 안내를 살펴보실 수 있습니다. 찾으시는 작업이나 필요한 자료가 있다면 프로젝트 문의로 알려주세요.'
        ]
      },
      {
        title: '새로운 협업의 시작',
        paragraphs: [
          '안내 페이지나 관심 있는 사례에서 프로젝트 문의로 이동하면 해당 분야와 참고 작업을 함께 전달할 수 있습니다. 아직 구체적인 제작 항목이 정해지지 않았다면 사업의 목표와 현재 상황부터 알려주세요. 필요한 업무와 진행 순서를 함께 정리하겠습니다.'
        ],
        links: [{ label: '프로젝트 문의', href: '/contact.html' }]
      }
    ]
  },
  {
    id: 'lab-development',
    category: 'lab',
    categoryLabel: '연구개발',
    date: '2026-12-14',
    title: 'BRAMER와 NINEMARKETER, 디자인 제작 과정을 연구합니다.',
    summary: '브랜드 가이드라인 제작을 지원하는 BRAMER와 커머스 디자인 제작 환경을 연구하는 NINEMARKETER를 소개합니다.',
    sections: [
      {
        title: 'BRAMER, 브랜드의 시각 규칙을 정리하는 시스템',
        paragraphs: [
          'BRAMER는 로고를 기반으로 브랜드의 시각적 규칙을 정리하고 일관된 가이드라인 제작을 지원하는 나인웍스의 자체 개발 시스템입니다.',
          '브랜드 아이덴티티의 구성요소와 사용 규칙을 제작 과정에 연결하는 것이 연구의 출발점입니다. 디자인 결과물을 실제로 활용하는 과정에서 필요한 기준을 보다 체계적으로 정리하는 방법을 탐구합니다.'
        ],
        links: [{ label: 'BRAMER 살펴보기', href: 'https://bramer.cloud/', external: true }]
      },
      {
        title: 'NINEMARKETER, 커머스 디자인 제작 워크스페이스',
        paragraphs: [
          'NINEMARKETER는 상품 자료 분석과 마케팅 기획을 연결하고, 상세페이지·썸네일·캠페인 콘텐츠를 편집 가능한 디자인으로 구현하기 위한 내부 실무용 시스템을 연구개발하는 프로젝트입니다.',
          '상품의 정보를 어떤 순서로 보여줄지, 필요한 콘텐츠를 어떻게 구성할지, 제작한 결과를 어떻게 편집하고 다시 활용할지 함께 살펴봅니다. 커머스 디자인의 기획과 제작이 이어지는 작업 환경을 연구합니다.'
        ]
      },
      {
        title: '디자인 방법과 기술을 함께 연구합니다.',
        paragraphs: [
          'NINEWORKS LAB은 디자인 시스템, 브라우저 기반 제작 기술과 기업의 업무 시스템을 연구합니다. 실제 제작과 운영에서 마주하는 문제를 분석하고 디자인 방법론과 프로그램 개발을 연결합니다.'
        ],
        links: [
          { label: 'NINEWORKS LAB', href: '/lab.html' },
          { label: '연구 및 기업 협업 문의', href: '/contact.html' }
        ]
      }
    ]
  }
];
