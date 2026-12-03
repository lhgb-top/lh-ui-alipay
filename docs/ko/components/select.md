# Select 셀렉트

드롭다운 선택기입니다. 옵션 데이터는 `options` prop을 사용하며,
표시/숨김은 제어됩니다(`visible` prop, lh-dropdown과 동일): 트리거를
탭하면 `visible-change`가 발생하고 외부에서 표시 여부를 결정합니다.

> 단말에는 hover / 키보드 의미가 없습니다: 방향키 하이라이트 경로는
> 구현되지 않고, 옵션 탭이 곧바로 선택됩니다. filterable의 필터 문자열은
> 컴포넌트 내부 상태입니다(선택 후 비워짐). DOM 측량과 popper 런타임이
> 없습니다: 패널 위치는 scss 사전 정의입니다(조상 상대 위치 + 드롭다운
> 절대 위치), 레이어 외부 가로채기 층은 구조적 요소입니다. 다중 선택 /
> 원격 검색은 단말에서 지원하지 않습니다.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">상하이</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">베이징</div>
        <div class="lh-select__option lh-select__option--selected">상하이</div>
        <div class="lh-select__option lh-select__option--disabled">광저우</div>
        <div class="lh-select__option">선전</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="도시를 선택해 주세요"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: '베이징', value: 'beijing' },
      { label: '상하이', value: 'shanghai' },
      { label: '광저우', value: 'guangzhou', disabled: true },
      { label: '선전', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 현재 값(options[].value 중 하나; null / 미일치는 미선택으로 간주) | string / number / boolean | `null` |
| options | 옵션 데이터(label / value / disabled) | array | `[]` |
| placeholder | 플레이스홀더 문구(미전달 시 언어 팩 "선택해 주세요" 사용) | string | — |
| disabled | 비활성화 여부 | boolean | `false` |
| clearable | 비울 수 있는지 여부 | boolean | `false` |
| filterable | 필터 가능 여부(트리거 내 입력이 label 기준으로 필터) | boolean | `false` |
| size | 크기(small / medium / large) | string | 전역 설정 / `medium` |
| visible | 드롭다운 패널 펼침 여부(제어) | boolean | `false` |
| popper-class | 팝업 레이어 커스텀 class 이름 | string | — |
| z-index | 층위(미설정 시 전역 설정 사용) | number | 전역 설정 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onChange | 옵션 선택 | `{ value, option, index }` |
| onClear | 비우기 버튼 탭 | — |
| onVisibleChange | 표시/숨김 변화 | `{ visible }` |
| onClose | 패널 닫기(옵션 탭 / 오버레이 탭) | — |
