# Form 폼

데이터 수집, 검증, 제출 기능을 갖춘 폼 컨테이너(lh-form)와 폼 항목(lh-form-item)입니다.
미니프로그램에는 provide/inject가 없습니다: form의 model / rules / 라벨 설정은
relations를 통해 각 form-item에 능동적으로 전달되며, item 자체의 동명 props가
우선합니다.

> 검증: `validate()`(selectComponent로 호출)가 각 항목을 await한 뒤 "필드 → 오류 문구"
> 객체로 집계하고 `validate` 이벤트를 발생시키며, 빈 객체를 반환하면 모두 통과입니다
> (plus의 reject 의미를 채택하지 않습니다).
> 재설정: `resetFields()`는 외부 model을 직접 바꾸지 않습니다(제어 데이터는
> 사용자 소유) — 각 하위 노드의 resetField를 차례로 발생시키며, form-item이
> `reset` 이벤트로 initialValue를 휴대하고 사용자가 이에 따라 model을 되돌려 씁니다.

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>사용자 이름</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="사용자 이름을 입력하세요" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>나이</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="나이를 입력하세요" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">동의</div>
      <div class="lh-form-item__content">폼 컨트롤은 기본 슬롯에 담깁니다</div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-form id="lh-form" model="{{model}}" rules="{{rules}}" label-width="{{80}}">
  <lh-form-item label="사용자 이름" prop="name">
    <lh-input value="{{model.name}}" placeholder="사용자 이름을 입력하세요" onInput="onNameInput"></lh-input>
  </lh-form-item>

  <lh-form-item label="나이" prop="age">
    <lh-input-number value="{{model.age}}" onInput="onAgeInput"></lh-input-number>
  </lh-form-item>

  <lh-form-item label=" ">
    <lh-button type="primary" onClick="onValidate">검증</lh-button>
    <lh-button onClick="onReset">재설정</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', age: null, agree: false },
    rules: {
      name: [
        { required: true, message: '사용자 이름을 입력하세요' },
        { min: 2, max: 8, message: '길이는 2~8자여야 합니다' },
      ],
      age: [{ required: true, message: '나이를 입력하세요' }],
    },
  },
  onNameInput(e) { this.setData({ 'model.name': e.detail.value }) },
  onAgeInput(e) { this.setData({ 'model.age': e.detail.value }) },
  onValidate() {
    const form = this.selectComponent('#lh-form')
    form.validate().then((errors) => {
      // errors가 빈 객체이면 모두 통과
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model은 제어 데이터로 외부에서 되돌려 씁니다
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| model | 데이터 모델(필드 값은 prop 경로로 읽음) | object | `{}` |
| rules | 검증 규칙: { 필드명: LhFormRule[] } | object | — |
| inline | 인라인 레이아웃 여부 | boolean | `false` |
| label-position | 라벨 위치(left / right / top / bottom) | string | `right` |
| label-width | 라벨 너비(숫자는 px) | string / number | — |
| show-message | 검증 오류 문구 표시 여부 | boolean | `true` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | lh-form-item 목록 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onValidate | 검증 완료 | `{ errors }`(필드 → 오류 문구, 빈 객체이면 모두 통과) |
| onReset | 재설정 완료 | — |

## 인스턴스 메서드(selectComponent로 획득)

| 메서드 | 설명 | 반환 |
| --- | --- | --- |
| validate() | 모든 필드 검증(비동기, 단락 없음) | `Promise<Record<string, string>>` |
| validateField(prop) | 단일 필드 검증 | `Promise<Record<string, string>>` |
| resetFields() | 모든 필드 재설정(각 하위 노드의 resetField를 차례로 발생) | — |

## Form.Item 폼 항목

`lh-form-item`은 폼 항목 컨테이너입니다: 라벨(필수 빨간 별) + 내용(기본 슬롯이
컨트롤을 담당) + 오류 문구. 부모 form이 없으면 폴백 설정을 따르며, item 자체의
rules / labelWidth / labelPosition props가 form 계층 전달보다 우선합니다.

```xml
<lh-form-item label="사용자 이름" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| prop | 필드명(a.b 경로 지원, model 경로에서 값 가져오기) | string | — |
| label | 라벨 문구 | string | — |
| rules | 필드 수준 규칙(미전달 시 form 수준 rules[prop]로 폴백) | array | `[]` |
| required | 필수 여부(빨간 별 추가; 검증 합성에도 참여) | boolean | `false` |
| label-width | 라벨 너비(미전달 시 form 수준으로 폴백) | string / number | — |
| label-position | 라벨 위치(미전달 시 form 수준으로 폴백) | string | — |
| show-message | 검증 오류 문구 표시 여부(form 수준도 동시 적용) | boolean | `true` |
| value | 독립 값(전달 시 form model의 prop 경로 값보다 우선) | any | — |

### Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 폼 컨트롤 |

### Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onValidate | 필드 검증 완료 | `{ prop, error, valid }` |
| onReset | 필드 재설정 | `{ prop, initialValue }` |

### LhFormRule 규칙 구조

| 필드 | 설명 |
| --- | --- |
| required | 필수 여부 |
| message | 오류 문구 |
| trigger | 발생 시점 표시(blur / change……, core는 해석하지 않고 UI 계층이 이벤트로 필터링) |
| type | 내장 타입 검증(string / number / boolean / array / email / url; 빈 값은 건너뜀) |
| pattern | 정규식 검증(문자열 값에만 적용) |
| min / max | 숫자 하한 / 상한; 문자열 / 배열은 길이 |
| len | 정확한 길이(string / array) |
| validator | 커스텀 검증기: 오류 문구를 반환하며 비동기(Promise) 지원 |
