# IndexBar 인덱스 바

주소록식 인덱스 바: 오른쪽 문자 인덱스 + 그룹 앵커 배치. scroll-spy 활성
연산(`resolveActiveIndex`)과 터치 연산(`hitIndexBar`)은 모두
`@lh-ui/share/lib/core/index-bar/logic` 순수 로직을 소비합니다. 이 단말의
스크롤 컨테이너는 컴포넌트가 직접 렌더링하는 scroll-view(`scroll-into-view`
앵커 배치 + `onScroll` 구동 scroll-spy; 앵커 측정은 createSelectorQuery
컴포넌트 스코프로 수행).

> **플랫폼 차이(등록)**: 이 단말의 이벤트는 카멜 케이스(onScroll /
> onSelect / onTap), 앵커 배치는 scroll-into-view로 통일, 앵커 측정은
> createSelectorQuery(컴포넌트 스코프)로 수행; web 3개 단말은 DOM
> scrollTo; wxapp은 해당 문서를 참조하세요.

## 기본 사용법

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" onSelect="onSelect">
  <lh-index-bar-group a:for="{{['A', 'B', 'C']}}" a:key="*this" index="{{item}}">
    <lh-index-bar-item a:for="{{groups[item]}}" a:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## 사용자 지정 강조 색상

```xml
<lh-index-bar index-list="{{['가', '나', '다']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="가"><lh-index-bar-item>가1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="나"><lh-index-bar-item>나1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="다"><lh-index-bar-item>다1</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| index-list | 인덱스 항목 배열(미전달 시 기본 A-Z 26개; 빈 배열이면 측면 바 미렌더링) | `string[] \| null` | A-Z |
| sticky | 앵커 그룹 헤더 상단 고정(등록: 이 단말은 CSS 방식 유지) | `boolean` | `true` |
| sticky-offset-top | 상단 고정 오프셋 px(내비게이션 바 자리 확보용) | `number` | `0` |
| highlight-color | 활성 인덱스 강조 색상(미전달 시 indexBar.highlightColor 토큰 사용) | `string` | — |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| select | 측면 바 인덱스 항목 탭 / 터치 | `{ index: string }` |

## Slots

| 슬롯 | 설명 | 전달 값 |
| --- | --- | --- |
| default | 그룹 콘텐츠(lh-index-bar-group / lh-index-bar-item 쌍) | — |
| item | 사용자 지정 인덱스 항목 렌더링 | `index` |

## LhIndexBarGroup Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| index | 그룹 인덱스 키(indexList 항목과 정렬 필요, 필수) | `string` | — |

## LhIndexBarItem Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| disabled | 비활성화(대비 감소) | `boolean` | `false` |

## 접근성

루트 노드 `aria-role="navigation"` + `aria-label="인덱스 바"`.
