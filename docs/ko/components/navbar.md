# Navbar 내비게이션 바

앱급 내비게이션 의미 막대: 제목 가운데 + 좌우 작업 영역(문자 / 아이콘
어느 하나라도 있으면 렌더링), 높이 44px(네이티브 혈통 navbar 토큰과
정렬), `fixed`로 상단 고정(z-index 1000, floating-panel과 오버레이
스택보다 낮음) + 자리 표시 블록으로 침하를 방지합니다. 내비게이션 존재
판정, 클래스명과 접근성 라벨은 share core 순수 함수를 사용합니다.

> **플랫폼 차이(등록)**: `placeholder`는 '기본 fixed 따름' 3상태
> 의미이나, 미니프로그램 Boolean property에는 undefined 형태가 없어
> 임의 유형으로 선언합니다(`type: null`): 미전달 = `fixed` 따름;
> 명시적 `false`일 때만 자리 표시를 끕니다. 아이콘은 iconfont 의미
> 클래스(`lh-iconfont lh-iconfont--{{name}}`)를 사용, 순 아이콘
> 왼쪽 버튼의 스크린 리더 이름은 share locales의 '뒤로' 기본값을
> 사용합니다. 이벤트 `left-click` / `right-click`은 AXML에서
> `onLeftClick` / `onRightClick`으로 바인딩(하이픈 이벤트명 →
> 카멜 바인딩).

## 기본 사용법

```xml
<lh-navbar title="주문 상세" left-text="뒤로" left-icon="left" onLeftClick="onBack"></lh-navbar>
```

## 상단 고정 + 자리 표시

`fixed` 고정 시 기본으로 44px 자리 표시 블록을 렌더링합니다
(`placeholder` 미전달 시 `fixed`를 따름); 레이아웃에 이미 자리
표시가 있으면 명시적으로 끌 수 있습니다:

```xml
<lh-navbar title="홈" fixed="{{true}}"></lh-navbar>
<lh-navbar title="홈" fixed="{{true}}" placeholder="{{false}}"></lh-navbar>
```

## 오른쪽 작업 영역

문자와 아이콘을 함께 표시할 수 있습니다:

```xml
<lh-navbar title="설정" right-text="더보기" right-icon="more" onRightClick="onMore"></lh-navbar>
```

## 테두리 없음

`bordered`는 기본 `true`(하단 구분선), `false`를 전달해 제거:

```xml
<lh-navbar title="테두리 없는 내비게이션" bordered="{{false}}"></lh-navbar>
```

## 접근성

루트 노드 `aria-role="nav"` + `aria-label`(`title` 우선, 그 외 share
기본 식별자); 순 아이콘 왼쪽 버튼에는 별도의 `aria-label`(`left-text`
우선, 그 외 locales '뒤로').

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 가운데 제목 | `string` | `''` |
| left-text | 왼쪽 버튼 문자(left-icon과 함께 표시 가능) | `string` | `''` |
| left-icon | 왼쪽 아이콘 이름 | `string` | `''` |
| right-text | 오른쪽 버튼 문자(right-icon과 함께 표시 가능) | `string` | `''` |
| right-icon | 오른쪽 아이콘 이름 | `string` | `''` |
| bordered | 하단 구분선 | `boolean` | `true` |
| fixed | 상단 고정 | `boolean` | `false` |
| placeholder | fixed 시 자리 표시로 침하 방지(미전달 = fixed 따름) | `boolean` | `undefined` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| left-click | 왼쪽 영역 탭(왼쪽 영역 미렌더링 시 미발생) | — |
| right-click | 오른쪽 영역 탭(오른쪽 영역 미렌더링 시 미발생) | — |
