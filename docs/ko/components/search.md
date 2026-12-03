# Search 검색

검색 상자: input의 검색 의미를 감싸는 요소(모양 + 검색 키 + 취소).
디바운스 트리거(창 내 여러 번 입력이 한 번의 `modelValue` 되돌려 쓰기로
병합), class 이름과 지우기 표시/숨김은 모두
`@lh-ui/share/lib/core/search/logic` 순수 로직을 소비합니다; 입력은
네이티브 input입니다(`confirm-type="search"`, `onConfirm`이 `search`
이벤트로 매핑).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">검색어를 입력해 주세요</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 Alipay 개발자 도구 미리보기를 기준으로 합니다</p>

> **플랫폼 차이(등록)**: 검색 키는 네이티브 input의 `confirm-type="search"` +
> `onConfirm`으로 처리됩니다(web 3단말은 Enter 키); 읽기 전용 / 비활성화
> 상태에서도 지우기 버튼은 표시되지 않습니다(순수 함수 파생 일치).
> 커스텀 이벤트 바인딩은 Alipay 카멜 케이스 규칙을 따릅니다(`bindInput` /
> `bindSearch` 등).

## 기본 사용법

```xml
<lh-search
  model-value="{{value}}"
  placeholder="검색어를 입력해 주세요"
  aria-label="상품 검색"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## 각진 모양과 취소 버튼

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="취소" bindCancel="onCancel" />
```

`cancel-text`에 빈 문자열이 아닌 값을 전달해야 취소 버튼이 렌더링됩니다
(탭 시 `cancel` 이벤트 발생).

## 비활성화와 읽기 전용

```xml
<lh-search model-value="고정 검색어" disabled="{{true}}" />
<lh-search model-value="읽기 전용 검색어" readonly="{{true}}" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model-value | 검색어(제어) | `string` | `''` |
| placeholder | 플레이스홀더 문구 | `string` | `''` |
| shape | 모양 | `"round" \| "square"` | `'round'` |
| clearable | 값이 있을 때 지우기 버튼 표시 | `boolean` | `true` |
| disabled | 비활성화 | `boolean` | `false` |
| readonly | 읽기 전용(포커스 가능, 입력 불가) | `boolean` | `false` |
| max-length | 최대 입력 길이(0 = 자르지 않음) | `number` | `0` |
| cancel-text | 취소 버튼 문구(미전달 / 빈 문자열 = 렌더링 안 함) | `string` | `''` |
| aria-label | 접근성 이름(미전달 시 placeholder / 값 fallback) | `string` | `''` |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| input | 검색어 변화(디바운스 병합 후 되돌려 쓰기; v-model 경로) | `{ value }` |
| search | 검색 제출(네이티브 input confirm-type=search) | `{ value }` |
| cancel | 취소 버튼 탭 | — |
| clear | 지우기 버튼 탭(지우기 후 빈 문자열 되돌려 쓰기) | — |
| focus | 포커스 | — |
| blur | 포커스 상실(상실 전 대기 중인 디바운스 값 flush) | — |

## 접근성

루트 노드는 `aria-role="searchbox"`이며, `aria-label` 미전달 시
`aria-label > placeholder > 값` 순서로 fallback합니다; 지우기 버튼에는
독립적인 `aria-label="지우기"`가 있습니다.
