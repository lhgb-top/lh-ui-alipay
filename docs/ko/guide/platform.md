# 플랫폼 기능 및 검증

Alipay 미니프로그램 네이티브 런타임의 능력 경계, 컴포넌트 라이브러리의 적응 전략,
그리고 "단위 테스트 통과 ≠ 미니프로그램에서 사용 가능"을 보완하는 실제 검증 흐름입니다.

## 플랫폼 기능 매트릭스 (P0 컴포넌트별 결론)

| 컴포넌트 | 네이티브 구현 방식 | 저하 / 주의 |
| --- | --- | --- |
| button | 내장 `<button>` 태그 + 커스텀 스타일 | open-type Alipay 오픈 기능(getAuthorize 등)을 유지, 콜백은 `onGetAuthorize` / `onError`를 통해 일괄적으로 `opentypeevent`로 전달 |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 폰트 | `<svg>` 미지원. iconfont 파이프라인은 uniapp와 동일 소스 |
| input | 내장 `<input>` / `<textarea>` 태그 | v-model은 `onInput` + 제어되는 `value`에 대응. 플랫폼 속성 그대로 전달 |
| tag | 스타일 전용 `<view>` | 플랫폼 차이 없음 |
| checkbox / radio | 자체 그린 view(스타일 제어 가능, vue3와 시각적으로 일치) | group 의미는 컴포넌트 내 `triggerEvent`로 시뮬레이션 |
| switch | 자체 그린 view | 내장 `<switch>`는 스타일 통일이 어려워 사용하지 않음 |
| dialog | 페이지 수준 마스크 + 커스텀 애니메이션, `catchTouchMove`로 스크롤 관통 차단 | ESC 닫기는 작동하지 않음(키보드 없음) |
| config-provider | JS 모듈 싱글턴 + 이벤트 송출 | provide/inject 없음 |
| message / loading | 마운트 포인트 컴포넌트 + 모듈 수준 store 푸시 | 페이지마다 host를 하나 배치. 미배치 시 개발 중 경고 |

이후 배치 컴포넌트의 플랫폼 적응 결론은 이 표에 순차적으로 반영됩니다(오버레이 배치,
picker, scroll-view 재사용 등).

## ACSS 화이트리스트

미니프로그램은 지원하지 않는 스타일을 조용히 버립니다(에러 없이 그냥 무효화).
컴포넌트 라이브러리는 두 가지 방어선을 둡니다:

1. **빌드 시점 정화**: `build:styles`가 share 스타일 소스를 기계적으로 적법한 ACSS로
   변환합니다([플랫폼 차이](/guide/differences)의 스타일 목록 참조).
2. **산물 게이트**: `verify:acss`가 모든 생성 산물(theme / iconfont / 컴포넌트 /
   서비스 host)을 스캔하여 와일드카드, 속성 선택자, `:not()`, `:nth-*`, 태그 단독 사용,
   `:hover`, `@media prefers-*`가 발견되면 빌드를 실패시킵니다. `prepublishOnly`
   하드 게이트입니다.

## 실제 검증(대체 불가)

단위 테스트 / typecheck / 게이트 통과는 JS 로직 계층과 산물의 적법성만 다룹니다.
**시각과 인터랙션은 반드시 실제 기기 흐름을 거쳐야 합니다**:

1. Alipay 개발자 도구로 `miniapp/` 디렉터리 열기
2. 도구 메뉴 "npm 빌드"(이 리포지터리의 demo 미러는 `mini_npm/`이 미리 구성되어 있으며
   빌드 후 일관된 형태로 덮어씌워집니다)
3. 컴파일하여 홈페이지를 미리 보고 각 컴포넌트의 demo 페이지를 점검
4. 중점: 라이트/다크 테마 전환(config-provider가 `.dark` 전이를 감쌈), 오버레이 마스크
   (dialog 스크롤 관통), 명령형 서비스(message / loading 마운트 포인트)

## 최소 Base Library 및 프로젝트 설정

- 컴포넌트 라이브러리는 기본 컴포넌트 API(`Component` / CSS 변수)만 사용하며
  상위 Base Library 의존이 없습니다. demo 프로젝트는 Alipay 개발자 도구로
  `miniapp/` 디렉터리를 직접 열어 컴파일합니다.
- 사용 측 프로젝트는 **npm 빌드**와 **CSS 변수**를 지원해야 합니다
  (Base Library 2.x는 모두 충족합니다).
