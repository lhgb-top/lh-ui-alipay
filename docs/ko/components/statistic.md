# Statistic 통계 수치

제목 + 수치의 접두사 / 값 / 접미사 구조. 정밀도와 천 단위 구분 기호는
logic 계층에서 미리 문자열로 계산됩니다(템플릿으로는 불가능합니다).

> 단말 차이: 값 변화를 알리는 `aria-live="polite"`는 미니 프로그램 view에서의
> 지원 여부가 검증되지 않아 작성하지 않습니다. 아주 큰 숫자는 문자열 매개변수로
> 전달합니다(`value`가 string일 때 Number를 거치지 않아 정밀도가 손실되지
> 않습니다).

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">이번 달 매출액</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">계좌 잔액</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">원</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-statistic title="이번 달 매출액" value="{{92860}}"></lh-statistic>
```

## 정밀도와 천 단위 구분

```xml
<lh-statistic title="객단가" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="그룹화 안 함" value="{{1234567}}" separator=""></lh-statistic>
```

`precision`은 share의 `safePrecision`을 통해 [0, 100]으로 정제되며,
`separator`를 빈 문자열로 하면 그룹화하지 않습니다.

## 접두사 / 접미사

```xml
<lh-statistic title="계좌 잔액" value="{{8888}}" prefix="¥" suffix="원"></lh-statistic>
```

## 아주 큰 숫자

```xml
<lh-statistic title="항성 수 추정" value="100000000000000000000"></lh-statistic>
```

문자열 value는 share의 문자열 포매팅 경로를 따라가며 정밀도가 손실되지
않습니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 제목(수치 위의 한 줄) | string | `''` |
| value | 통계 수치(number 또는 숫자만으로 이루어진 문자열, 문자열이 아주 큰 숫자를 담당) | string / number | `0` |
| precision | 소수 자릿수([0, 100]으로 정제) | number | `0` |
| separator | 천 단위 구분 기호(빈 문자열이면 그룹화하지 않음) | string | `,` |
| prefix | 접두사(예: 통화 기호 ¥) | string | `''` |
| suffix | 접미사(예: 단위 원) | string | `''` |

## Events

컴포넌트는 순수 표시형으로, 출력 이벤트가 없습니다.
