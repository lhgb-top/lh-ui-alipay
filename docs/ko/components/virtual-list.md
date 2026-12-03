# VirtualList 가상 목록

대용량 데이터의 고정 높이 가상 목록: 화면에 보이는 구간 + 과스캔 행수만큼의
항목만 렌더링합니다. scrollTop은 scroll-view의 onScroll 이벤트 detail에서
취해 share 공유 코어 computeRange에 전달합니다(엔드에는 DOM scroll
리스너가 없음).

> 고정 높이 모드(기본): `item-height`이 유일한 항목 높이 출처입니다.
> 동적 높이 모드(`estimated-item-height > 0`으로 활성화): 첫 화면은 추정
> 높이로 렌더링하고, 항목 높이는 SelectorQuery로 비동기 측정하여 다시
> 채웁니다(share buildVirtualItems / patchMeasuredSize / findVirtualRange).
> items는 데이터 구동 배열입니다(label 필드가 문구를 렌더링): 엔드에는 vue의
> 스코프드 슬롯 / #default 렌더 함수가 없습니다; 항목 콘텐츠 커스텀은
> `item-tap`를 수신해 이어받거나 lh-virtual-list 클래스명으로 스타일을
> 덮어쓸 수 있습니다(addGlobalClass 활성화).
> 배치 방안: scroll-view 고정 높이 컨테이너 안에 phantom 자리 표시자를
> 두어(총 높이를 채워 스크롤바 생성) window는 translateY로 평행 이동하고,
> 항목은 절대 배치합니다(top = 상대 오프셋).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">목록 항목 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">목록 항목 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">목록 항목 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">목록 항목 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `목록 항목 ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## 동적 높이

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

항목 높이가 일정하지 않을 때 `estimated-item-height`(>0)를 전달하면 동적 높이
모드로 진입합니다: 첫 화면은 추정 높이로 렌더링한 뒤 SelectorQuery가 실제 항목
높이를 측정하여 다시 채웁니다; `item-height`는 같은 모드에서 미측정 항목의
폴백을 담당합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| items | 데이터 항목(label이 문구를 렌더링, key 미전달 시 index로 폴백) | array | `[]` |
| item-height | 항목당 높이 px(고정 높이 모드의 유일한 항목 높이 출처; 동적 모드에서는 폴백) | number | `40` |
| estimated-item-height | 추정 항목 높이 px(>0이면 동적 높이 모드 활성화, 첫 화면 추정 렌더링 후 측정하여 재기록) | number | `0` |
| height | 뷰포트 높이(숫자 px 또는 'NNpx' 문자열) | string / number | `300` |
| overscan | 과스캔 행수 | number | `2` |
| key-field | key 필드명 | string | `key` |
| label-field | label 필드명 | string | `label` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onScroll | 스크롤 | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | 목록 항목 탭 | `{ index, item }` |
