# Tabs 탭

콘텐츠 영역에서 서로 연관되어 있지만 다른 범주에 속하는 데이터 집합을 구분합니다.
탭 데이터는 `items` prop으로 전달합니다(데이터 구동, 슬롯 하위 컴포넌트를 대체),
패널 콘텐츠는 기본 슬롯이 담당하고 활성 name에 따라 조건부 렌더링됩니다.

> 제어 시멘틱: 탭 전환은 `input` / `tab-change` 이벤트만 발생시키며, 외부에서
> `model-value`를 다시 기록합니다. 키보드 내비게이션(방향키 / Home / End / Delete)은
> 엔드에 키보드 이벤트가 없어 구현하지 않습니다.

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">사용자 관리</div>
      <div class="lh-tabs__tab">구성 관리</div>
      <div class="lh-tabs__tab">역할 관리</div>
    </div>
    <div class="lh-tabs__content">패널 콘텐츠는 activeName에 따라 조건부 렌더링됩니다</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">사용자 관리 패널</view>
  <view a:if="{{activeName === 'config'}}">구성 관리 패널</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: '사용자 관리' },
      { name: 'config', label: '구성 관리' },
      { name: 'role', label: '역할 관리', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 현재 활성 탭의 name(제어 v-model) | string | — |
| items | 탭 데이터(name / label / disabled) | array | `[]` |
| type | 외형(line 라인 / card 카드) | string | `line` |
| closable | 탭 닫기 가능 여부 | boolean | `false` |
| addable | 추가 버튼 표시 여부 | boolean | `false` |
| tab-position | 탭 위치(top / bottom) | string | `top` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 패널 콘텐츠(사용 측이 활성 name에 따라 직접 조건부 렌더링) |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 활성 탭 변화(v-model 경로) | `{ value }` |
| onTabChange | 활성 탭 변화 | `{ name }` |
| onTabRemove | 탭 닫기 | `{ name }`(닫은 탭이 활성 탭일 때 input / tab-change 연동 발생) |
| onTabAdd | 추가 버튼 탭 | — |
