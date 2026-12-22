# NINEWORKS 매거진 인증 설정
사이트 배포 후 Firebase Console 프로젝트 nineworks-f414f에서 Security > Authentication > Settings > Authorized domains 에 9works.kr을 확인합니다.
Templates > Template language 에서 한국어를 선택하고, Email address verification > 편집에서 발신자 이름: NINEWORKS, 제목: [NINEWORKS] 이메일 인증 안내 로 설정합니다. 기존 제목이 커스텀된 경우 언어 변경 전에 기본값으로 복원해야 할 수 있습니다.
Firebase 기본 발송 서비스에서는 이메일 인증 본문을 직접 편집할 수 없습니다. 아래는 향후 별도 발송 서버(Firebase Admin SDK의 인증 링크 생성 + 이메일 발송 서비스)를 연결할 때 사용할 문안이며, 콘솔 본문에 붙여넣는 용도가 아닙니다.
별도 발송 시스템용 문안:
안녕하세요. 나인웍스입니다.
가입하신 이메일 주소를 확인하기 위해 아래 링크를 눌러 이메일 인증을 완료해 주세요.
%LINK%
월간 매거진 수신에 동의하신 경우 이메일 인증 완료 후 구독 상태가 반영됩니다.
본인이 요청하지 않은 메일이라면 무시해 주세요.
감사합니다. NINEWORKS
https://9works.kr

Customize action URL: https://9works.kr/verify.html
주의: 이 URL은 모든 인증 이메일 템플릿에 적용됩니다. 기존 비밀번호 재설정 등은 검증 페이지가 기존 Firebase 기본 핸들러로 전달합니다. 이 기능을 운영 테스트 후 설정하세요. 인증 템플릿 이외의 제목/본문은 수정하지 마세요.
현재 Firestore Rules는 기존 magazineSubscriptions 스키마 및 email_verified 토큰 검증을 유지하므로 규칙 변경은 불필요합니다.
다른 기기에서 인증 시 해당 계정으로 로그인해야 구독 정보가 저장됩니다. 구독 철회 및 미동의 회원은 자동 구독되지 않습니다.
검수: 신규 계정 구독 동의/미동의, 기존 계정 신청, 이메일 링크 인증, 재사용/만료, 다른 기기 로그인, 철회 후 링크, 관리자 집계/CSV, 비밀번호 재설정 링크를 확인하세요.
