# vue3 / uniapp와의 차이

lh-ui-alipay는 vue3 버전(lh-ui-plus) 및 uniapp 버전과 동일한 계약 진원(share의
`core/<name>/types.ts`)과 동일한 SCSS 스타일 소스를 공유합니다. **API 명명, BEM 클래스명,
토큰이 완전히 일치**합니다. 차이는 모두 미니프로그램 네이티브 런타임과 Vue 런타임의
경계에서 비롯됩니다. 컴포넌트를 마이그레이션할 때 이 페이지를 점검표로 삼아 대조하세요.

## 컴포넌트 모델

| 항목 | vue3 / uniapp | alipay |
| --- | --- | --- |
| 렌더링 주체 | Vue 컴포넌트 / uni SFC | 네이티브 `Component` 생성자 + AXML/ACSS/SJS |
| 컴포넌트 등록 | 전역 / 지역 import | 페이지 json의 `usingComponents` 명시적 선언(본래 온디맨드) |
| 템플릿 구문 | Vue 템플릿 | AXML(`a:if` / `a:for`) |
| 복잡한 class 계산 | computed | observers에서 계산해 data에 저장하거나 SJS 인라인 |

## 데이터와 이벤트

- **v-model 없음**: 폼 컴포넌트는 항상 명시적으로 제어됩니다——`value` 속성을 전달하고
  `onChange` 이벤트로 되돌려 쓰며, 상태는 사용 측이 유지합니다(각 컴포넌트 예시의
  `Page({ data })` 관련 코드 참조).
- **이벤트 명명은 vue3와 일치**: 이벤트 이름 `click` / `change` / `close` 등
  (컴포넌트 내부에서 `triggerEvent`로 발생하며 `detail`이 콜백 매개변수를 전달).
  AXML 바인딩 작성 방식은 `on` + 첫 글자 대문자(`onClick` / `onChange` / `onClose`).
- **provide/inject 없음**: 전역 설정(size / zIndex / locale / theme)은
  [ConfigProvider](/components/config-provider)의 JS 모듈 싱글턴(`setLhConfig` /
  `getLhConfig`)을 거쳐 `app.ts` 시작 시 한 번 설정합니다.

## 스타일

- **ACSS는 CSS의 하위 집합**: share 스타일 소스는 빌드 시 정화됩니다——`:root`→`page`,
  다크 `[data-theme='dark']`→`page.dark`, H5 전용 규칙(`:hover` / `:focus` /
  `::placeholder` / `@media prefers-*`)은 삭제, 논리 속성(margin-inline-start 등)은
  등가의 물리 속성으로 치환, `:not()`과 와일드카드는 매핑되거나 제거됩니다.
  정화는 CI 게이트 `verify:acss`로 강제됩니다.
- **px 그대로 출력**: uniapp의 D-1 결정과 동일하게 rpx를 사용하지 않습니다
  (rpx가 필요하면 직접 환산하세요).
- **색상은 항상 `var(--lh-*, fallback)`**: 테마 토큰은 `src/theme/index.acss`
  (사용 측 app.acss에서 `@import`)로 주입되며, 다크는 `page.dark` 또는
  ConfigProvider로 감싼 `.dark` 클래스를 따라 전파됩니다.
- **아이콘은 iconfont 폰트**(base64 내장)이며 svg가 아닙니다——미니프로그램은
  `<svg>`를 지원하지 않습니다.

## 동작 차이점

- **전역 설정의 반영 시점**: 컴포넌트는 class를 계산할 때 전역 size 폴백을 읽습니다.
  이미 마운트된 인스턴스는 자신의 속성이 변할 때만 다시 계산합니다. `app.ts` 시작 시
  `setLhConfig`를 한 번 호출하는 사용 패턴에는 영향이 없습니다. 실행 중 전역 설정을
  동적으로 바꾸고 기존 인스턴스에 즉시 반영하고 싶다면 속성 업데이트를 한 번
  트리거하거나 노드를 재구성하세요.
- **오버레이 계열 컴포넌트**(Dialog 등)의 스크롤 관통은 `catchTouchMove`로 차단합니다.
  `position: fixed` 부모 체인 문제는 없지만 ESC 닫기 등의 데스크톱 인터랙션은
  작동하지 않습니다.
- **Alipay 오픈 기능**: Button은 `open-type`(getAuthorize / share 등)을 그대로 전달하며,
  콜백은 `onGetAuthorize` / `onError`를 통해 일괄적으로 `opentypeevent` 이벤트로
  전달됩니다(detail의 형태는 플랫폼에 따름)——vue3 버전에는 이 속성이 없습니다.

## wxapp 버전과의 플랫폼 차이(이 리포지터리는 wxapp에서 번역되었으며 여기에 등록)

이 리포지터리의 컴포넌트 props / 이벤트 / 클래스명은 wxapp과 완전히 일치합니다.
차이는 Alipay 런타임에만 있습니다:

| 항목 | wxapp(WeChat) | alipay(Alipay) |
| --- | --- | --- |
| 템플릿 지시어 | `wx:if` / `wx:for` | `a:if` / `a:for` |
| 이벤트 바인딩 | `bindtap` / `onClick` | `onTap` / `onClick`(`catchtap`→`catchTap`) |
| 호스트 가상화 | layout 계열 json이 `virtualHost: true` 선언 | Alipay에는 이 메커니즘이 없고 호스트는 실제 노드. flex는 영향을 받지 않으며 CSS Grid 행은 호스트 노드를 자식 항목으로 함(IDE 실측 기준) |
| 이미지 미리보기 | `wx.previewImage({ urls, current?: url })` | `my.previewImage({ urls, current?: 인덱스 })`, lh-image가 이미 변환 |
| Button 오픈 기능 | `open-type="getUserInfo"` 등 WeChat 기능 | Alipay `open-type="getAuthorize"` + `onGetAuthorize` 인증 흐름 |
| 전역 API | `wx.*` | `my.*` |

> 위 항목 중 Grid 위치 지정과 `mini_npm` 빌드 체인 항목은 **Alipay 개발자 도구에서의
> 실측 대기** 항목(계획 R1 / R3)이며, 실측 결론은 이 문서와 `AGENTS.md` §5에
> 반영됩니다.
