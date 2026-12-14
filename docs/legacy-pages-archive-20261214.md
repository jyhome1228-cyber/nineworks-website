# 구형 페이지 정리·복원 기록 (2026-12-14)

본 문서는 나인웍스 사이트를 9개 업무 분야 중심으로 새로 정리하는 동안 제거한 **구형 공개 안내 페이지의 명칭과 주제**를 기록합니다.

## 이번에 정리한 공개 페이지

| 기존 주소 | 기록할 주제 |
|---|---|
| `/print.html` | 인쇄·출력 통합 서비스 안내 |
| `/print-editorial.html` | 편집물 인쇄·제작 안내 |
| `/printing-business-card.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-business-request.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-business.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-cafe.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-dashboard.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-package.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-popup.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-portfolio.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-poster.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-sample.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/printing-sets.html` | 기존 인쇄 전용 서비스/신청 화면 |
| `/support.html` | 정부지원사업 디자인·제작 지원 안내 |

각 원본 페이지의 **전체 HTML 원문은 Git 저장소의 삭제 전 커밋** `9257f533fadffd82c1dbc988bc546698d78ade08` 및 그 이전 이력으로 복구할 수 있습니다. 내용과 제작 자산은 다른 경로에서 일괄 삭제하지 않았습니다.

## 보존한 페이지와 이유

- `/printing-client.html`: 고객사용 기능일 가능성이 있어 확인 전 보존.
- `/print-partner.html`: 제조 파트너 등록에 사용될 수 있어 확인 전 보존.
- `/proposal/**`, `/client/**`: 제안·계약·견적 및 고객사 전용 자료이므로 삭제하지 않음.
- `/package-projects.html`, `/editorial-projects.html`: 현재 9개 업무 분야의 설명에 필요한 페이지이므로 유지.
- 포트폴리오 데이터, 프로젝트 상세, 운영 관리자와 저장 데이터는 모두 유지.

## 다음 리뉴얼에서 참고할 것

인쇄·출력 자체를 나인웍스 수행 역량에서 제거한다는 뜻이 아닙니다. 예전 인쇄 *전용 웹페이지 체계*만 정리하며, 새로 필요하면 패키지 디자인·편집/IR 디자인 등 현재 9개 업무 분야에 맞춰 재구성합니다. 정부지원사업 관련 제작 경험 역시 필요 시 새 기획과 정보 확인을 거쳐 다시 작성합니다.

## 운영 유의사항

- 예전 페이지 URL은 배포 후 404가 됩니다. 실제 검색 노출이 많은 주소는 추후 호스팅 가능한 리디렉션 정책을 별도 검토해야 합니다.
- 파일 삭제만으로 외부 검색엔진의 캐시가 즉시 사라지지는 않습니다.
- 검토용 브랜치에서 삭제한 것이므로 운영 `main` 배포 전에는 실제 사이트가 변하지 않습니다.


## 2차 정리: 과거 홍보·서비스 소개 페이지 (2026-12-14)

다음 22개 구형 공개 HTML은 현재 9개 업무 분야/Portfolio/News/Lab 구성을 우선하기 위해 검토용 브랜치에서 제거했습니다.

- `/solutions.html`
- `/oneplan-solution.html`
- `/ai-model.html`
- `/consulting-business.html`
- `/consulting-designer.html`
- `/signature-project.html`
- `/project.html`
- `/project-operation.html`
- `/branding.html`
- `/develop.html`
- `/design-team.html`
- `/design-academy.html`
- `/membership.html`
- `/global-references.html`
- `/local-branding.html`
- `/magazine.html`
- `/package-production.html`
- `/package-sample.html`
- `/package-design.html`
- `/with-us.html`
- `/designer.html`
- `/crm.html`

원본은 삭제 직전 커밋 `66c8145b4fb223b7a6dd30a963f93bf962c59445`에서 복원할 수 있습니다. 새 9개 분야 안내, 고객사 제안·계약·견적 및 포트폴리오 콘텐츠 데이터는 보존했습니다.

구형 리디렉션은 새 주소를 가리키도록 조정했습니다: `process.html` → 브랜딩 안내, `production.html` → 편집·IR 안내, `research.html` → Lab, `digital-build.html` → 웹사이트 안내, `services.html` → 9개 분야 프로젝트 안내. 검색엔진에서의 기존 URL 노출 해제는 배포 후 반영 시간이 필요합니다.
