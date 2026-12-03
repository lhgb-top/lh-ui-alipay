---
layout: home

hero:
  name: lh-ui-alipay
  text: Alipay 미니프로그램 네이티브 컴포넌트 라이브러리
  tagline: Component 생성자 + AXML/ACSS/SJS, 서드파티 프레임워크 의존 없음, API는 vue3 / react / uniapp 버전과 일치
  actions:
    - theme: brand
      text: 빠른 시작
      link: /guide/quickstart
    - theme: alt
      text: 설치
      link: /guide/installation

features:
  - title: 순수 네이티브, 프레임워크 제로
    details: 미니프로그램의 네이티브 Component 생성자와 템플릿 구문에 기반하며 uni-app / Vue / Taro 등 어떠한 서드파티 런타임 프레임워크도 도입하지 않습니다.
  - title: 패밀리 공유 계층
    details: 유일한 런타임 의존성은 @lh-ui/share입니다. core 순수 함수와 BEM 스타일의 유일한 소스로 토큰과 디자인 언어를 재사용하며 API는 모든 에디션에서 일치합니다.
  - title: 소스 배포
    details: npm 소스로 배포되어 개발자 도구의 "npm 빌드"만 하면 바로 사용 가능합니다. TS 소스는 js로 컴파일되어 배포되고 미니프로그램 런타임이 직접 소비합니다.
  - title: ACSS 게이트
    details: 빌드 시점 SCSS 정화 파이프라인과 verify:acss 화이트리스트 게이트(uniapp와 동일 소스, 3개 에디션 동기화)로 금지 형태의 누출을 제로로 만듭니다.
---
