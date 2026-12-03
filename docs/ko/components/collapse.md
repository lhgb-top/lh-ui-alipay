# Collapse 접기 패널

콘텐츠 영역을 접거나 펼치는 플랫폼 공용 컴포넌트(Ant Design Mini / Vant /
TDesign 모두 제공).

> 플랫폼 적응: share의 Collapse + CollapseItem 이중 컴포넌트(provide/inject)를
> **items 데이터 구동** 단일 컴포넌트로 변경합니다(lh-tabs 선행 사례와 동일);
> 제어(`active-names`를 외부가 보유하고 탭 시 change만 발생) / 비제어 이중
> 모드. 펼침 애니메이션은 share의 `grid-template-rows 0fr/1fr`을 재사용합니다
> (`--active` 클래스 구동, JS 높이 측정 없음); Item 콘텐츠는 `content` 일반
> 텍스트만 지원합니다.

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">첫 항목</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">이것은 첫 항목의 접기 콘텐츠입니다.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">둘째 항목(접힌 상태)</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: '첫 항목', content: '이것은 접기 콘텐츠입니다.' },
      { name: '2', title: '둘째 항목', content: '탭하여 펼칩니다.' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| active-names | 펼침 항목(배열 또는 단일 값; 전달 시 제어, 그렇지 않으면 컴포넌트가 자체 보유) | string / string[] | — |
| items | 패널 항목(name / title / content / disabled) | array | `[]` |
| accordion | 아코디언 모드(동시에 한 항목만 펼침) | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 펼침 상태 변화 | `{ activeKeys, name, expanded }` |
