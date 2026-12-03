# lh-ui-uniapp와의 관계

`@lh-ui/alipay`와 `@lh-ui/uniapp`는 모두 lh-ui 패밀리의 web 혈통에 속하며 Alipay
미니프로그램을 서비스하지만, **병행 관계이지 대체 관계가 아닙니다**:

| 항목 | lh-ui-uniapp | lh-ui-alipay |
| --- | --- | --- |
| 기술 스택 | uni-app(Vue 3 문법, H5 + Alipay 미니프로그램으로 컴파일) | Alipay 미니프로그램 네이티브(Component + AXML/ACSS/SJS) |
| 적합한 프로젝트 | H5와 미니프로그램이 코드를 공유 | 순수 Alipay 미니프로그램 네이티브 프로젝트 |
| 런타임 의존성 | vue3 런타임(uni-app 컴파일 체인) | **서드파티 프레임워크 제로**, `@lh-ui/share`만 |
| 컴포넌트 형태 | easycom SFC 소스(`.vue`) | 네이티브 컴포넌트 디렉터리(`.ts` + `.axml` + `.acss` + `.json`) |
| 배포 | npm 소스(easycom 경로) | npm 소스(`usingComponents` 선언) |
| 실제 검증 | uni-app 컴파일 + 개발자 도구 | Alipay 개발자 도구로 demo 프로젝트를 직접 열기 |

## 선택 가이드

- H5와 여러 미니프로그램이 코드를 공유해야 하는 프로젝트 → **uniapp**
- 순수 Alipay 미니프로그램 프로젝트, 프레임워크 오버헤드 없이 네이티브 생태계에 직접 연결 → **alipay**

## 공유 자산

두 에디션은 `@lh-ui/share`의 core 순수 함수, locales 텍스트, 유일한 SCSS 스타일 소스를
공유합니다. 스타일 정화 파이프라인(`build-styles`), `verify-acss` 화이트리스트 게이트,
iconfont 파이프라인은 **동일 소스이며 세 미니프로그램 에디션이 동기화**
(uniapp / wxapp / alipay)됩니다. 한 곳을 변경하면 세 리포지터리에 동기화해야 합니다.
