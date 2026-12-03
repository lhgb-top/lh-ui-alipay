# Cascader 계단식 선택기

계단식 선택기: 트리거 + 패널 열(탭하여 다음 단계 펼침) + 검색 결과로 구성되며, 패널 열 /
태그 / 회신 문구는 모두 logic 계층에서 미리 계산되어 setData에 제공됩니다.

> 플랫폼 등록: 팝업 레이어는 "레이어 외부 가로채기 레이어 + 트리거 기준 absolute 배치"의
> CSS 프리셋입니다(DOM 측정 없음); `cascading` 호버 펼침은 이 플랫폼에 hover 의미가
> 없어 하위 단계는 **탭 펼침**으로 통일합니다; 다중 열과 검색 결과는 scroll-view 세로
> 스크롤을 사용합니다. 키보드 탐색(방향키 / Enter / Escape)은 이 플랫폼에 키보드 이벤트가
> 없어 구현하지 않습니다. 플레이스홀더 글자색은 인라인 색상을 사용합니다(share의
> `::placeholder` 규칙이 ACSS 정제 단계에서 제거됨).

<div class="sim-frame">
  <div style="padding: 12px;">
    <div class="lh-cascader lh-cascader--visible" style="position: relative; display: inline-block; min-width: 220px;">
      <div class="lh-cascader__input">
        <span class="lh-cascader__input-inner">저장 / 항저우</span>
      </div>
      <span class="lh-iconfont lh-iconfont--arrow-down"></span>
      <div class="lh-cascader-panel" style="position: absolute; top: 100%; left: 0; display: flex; min-width: 420px;">
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>저장</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>장쑤</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>항저우</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>닝보</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item"><span>시후구</span></div>
          <div class="lh-cascader-panel__item"><span>빈장구</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-cascader
  options="{{cascaderOptions}}"
  value="{{value}}"
  onInput="onCascaderInput"
  onChange="onCascaderChange"
></lh-cascader>
```

```ts
Page({
  data: {
    value: ['zhejiang', 'hangzhou'],
    cascaderOptions: [
      {
        value: 'zhejiang',
        label: '저장',
        children: [
          { value: 'hangzhou', label: '항저우', children: [{ value: 'xihu', label: '시후구' }] },
          { value: 'ningbo', label: '닝보' },
        ],
      },
      { value: 'jiangsu', label: '장쑤' },
    ],
  },
  onCascaderInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onCascaderChange(event) {
    console.log('change', event.detail?.value, event.detail?.path)
  },
})
```

단일 선택에서 하위 단계가 있는 항목을 탭하면 먼저 다음 단계를 펼치고, 말단 단계를
선택해야 `input` / `change`가 발생하며 패널이 닫힙니다. `show-all-levels`가 false면
트리거는 말단만 회신 표시하고, `emit-path`가 false면 `input` / `change`의 value는
말단 값만 출력합니다. `change`의 콜백 매개변수 `path`는 선택된 노드 경로입니다.

## 임의 단계 선택

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

`check-strictly`에서는 임의 단계를 탭하면 곧바로 선택됩니다(더 이상 펼침부터 하지 않음).

## 다중 선택과 접기 태그

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

다중 선택은 태그로 표시하고(`collapse-tags`는 첫 태그 + `+N` 카운트로 접음),
`input`의 value는 말단 값 배열입니다.

## 검색 가능

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

패널에서 검색 상자를 엽니다(대소문자 구분 없음, 기본 상한 50건), 결과는
`separator`로 전체 경로를 이어 붙입니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 선택 값(단일 선택은 경로 배열, 다중 선택은 말단 값 배열; 각 플랫폼의 modelValue에 해당) | array | `[]` |
| options | 옵션 데이터(item-config 필드 별칭 지원) | array | `[]` |
| size | 크기(미전달 시 전역 설정, 그다음 medium으로 폴백) | string | 전역 설정 |
| disabled | 비활성화 여부 | boolean | `false` |
| clearable | 비우기 가능 여부 | boolean | `true` |
| placeholder | 플레이스홀더 문구(미전달 시 언어패 사용) | string | 언어패 `cascader.placeholder` |
| readonly | 읽기 전용 | boolean | `false` |
| show-all-levels | 회신 표시에 모든 단계 노출 여부 | boolean | `true` |
| check-strictly | 부모-자식 연동 해제(임의 단계 선택 가능) | boolean | `false` |
| emit-path | input / change의 완전 경로 출력 여부 | boolean | `true` |
| multiple | 다중 선택 | boolean | `false` |
| cascading | 호버 펼침(이 플랫폼에 hover 없음, 무시) | boolean | `true` |
| separator | 구분자(회신 / 태그 이어 붙이기) | string | `/` |
| collapse-tags | 접기 태그 | boolean | `false` |
| filterable | 검색 가능 | boolean | `false` |
| item-config | 필드 별칭 매핑(value / label / children / disabled / leaf) | object | `{}` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onInput | 값 동기화(v-model 의미, 제어 모드에서 value 회신 필요) | `{ value }` |
| onChange | 선택 / 비우기 | `{ value, path }`(비울 때 `path: null`) |
