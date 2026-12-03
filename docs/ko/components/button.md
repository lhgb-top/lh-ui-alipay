# Button 버튼

자주 사용하는 작업 버튼, `<button>` 원시 태그를 보존해 폼 제출과 Alipay 개방형
역량을 유지합니다.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">주요 버튼</button>
    <button class="lh-button lh-button--success lh-button--medium">성공</button>
    <button class="lh-button lh-button--warning lh-button--medium">경고</button>
    <button class="lh-button lh-button--danger lh-button--medium">위험</button>
    <button class="lh-button lh-button--default lh-button--medium">기본 버튼</button>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-button type="primary">주요 버튼</lh-button>
<lh-button type="success">성공</lh-button>
<lh-button type="warning">경고</lh-button>
<lh-button type="danger">위험</lh-button>
```

## 비활성화와 로딩 중

```xml
<lh-button disabled>비활성화</lh-button>
<lh-button loading>로딩 중</lh-button>
```

## 블록 / 둥근 모서리 / 원형 / 아웃라인

```xml
<lh-button block>블록 버튼</lh-button>
<lh-button round>둥근 모서리</lh-button>
<lh-button circle>원형</lh-button>
<lh-button plain>아웃라인</lh-button>
```

## Alipay 개방형 역량

`open-type`은 내장 `<button>`에 그대로 전달됩니다(getAuthorize / share 등
Alipay 개방형 역량, WeChat 플랫폼의 getUserInfo / getPhoneNumber와 호환되지
않습니다), 권한 부여 콜백은 `onOpentypeevent`를 통해 원시 detail을 받습니다:

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">권한 부여 받기</lh-button>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 유형(default / primary / success / warning / danger / info) | string | `default` |
| size | 크기(mini / small / medium / large / x-large) | string | 전역 설정 또는 `medium` |
| plain | 아웃라인 버튼 | boolean | `false` |
| block | 블록 레이아웃 | boolean | `false` |
| round | 둥근 모서리 | boolean | `false` |
| circle | 원형 | boolean | `false` |
| loading | 로딩 중 | boolean | `false` |
| disabled | 비활성화 | boolean | `false` |
| open-type | Alipay 개방형 역량(내장 button으로 전달) | string | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 버튼 문구 |

## Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| onClick | 탭(비활성화 / 로딩 중에는 발생하지 않음) | — |
| onOpentypeevent | Alipay 개방형 역량 콜백 | 원시 이벤트 detail |
