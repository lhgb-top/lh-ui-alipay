# Transfer 트랜스퍼

두 패널 간 체크 이동: 왼쪽 패널(소스)과 오른쪽 패널(대상), 양측 모두 검색 상자와
전체 선택을 갖추고 있으며 가운데 버튼으로 체크한 항목을 옮깁니다.

> 플랫폼 등록: 두 열 목록은 scroll-view 세로 스크롤로 처리합니다; 체크박스는
> 네이티브 `<checkbox>`를 사용합니다(행 전체 onTap가 체크를 트리거);
> 중간 상태는 네이티브 checkbox에 indeterminate가 없어 부분 선택은 카운트 문구로만
> 표현됩니다. 키보드 내비게이션은 엔드에 키보드 이벤트가 없어 구현하지 않습니다.
> 패널 제목 / 빈 상태 문구는 기본적으로 언어 패을 따르며, `left-title` /
> `right-title`로 덮어쓸 수 있습니다.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> 목록 1</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="검색 내용을 입력해 주세요" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> 사과</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> 포도</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> 목록 2</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> 바나나</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> 망고</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: '사과' },
      { key: 2, label: '바나나' },
      { key: 3, label: '포도', disabled: true },
      { key: 4, label: '망고' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

`value`에 배열을 전달하면 제어 모드가 됩니다(각 엔드의 modelValue와 동일),
`input` 이벤트를 외부에서 다시 기록해야 합니다; `value`를 전달하지 않으면
컴포넌트 내부 상태를 따릅니다. 체크는 임시 상태일 뿐, 가운데 버튼을 눌러야
이동하며 `input` / `change`가 발생합니다(`direction`은 `left-to-right` /
`right-to-left`).

## 패널 제목 커스텀과 비활성화

```xml
<lh-transfer data="{{transferData}}" left-title="미선택 과일" right-title="선택한 과일"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 소스 영역(좌측) 키 집합; 배열 전달 시 제어, 그렇지 않으면 내부 상태 | array | — |
| data | 전체 데이터(key 기준으로 좌우에 배치; item은 disabled 가능) | array | `[]` |
| left-title | 왼쪽 패널 제목(미전달 시 언어 팩 사용) | string | 언어 팩 `transfer.sourceTitle` |
| right-title | 오른쪽 패널 제목(미전달 시 언어 팩 사용) | string | 언어 팩 `transfer.targetTitle` |
| disabled | 비활성화 여부 | boolean | `false` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 값 동기화(v-model 시멘틱, 제어 모드는 value를 다시 기록 필요) | `{ value }` |
| onChange | 이동 후 발생 | `{ value, direction }` |
