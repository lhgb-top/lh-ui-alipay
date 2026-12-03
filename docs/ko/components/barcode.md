# Barcode 바코드

1차원 바코드: `<canvas type="2d">` 캔버스가 share core의
`encodeBarcode` → `drawBarcodeToCanvas` 순수 그리기를 담합니다(CODE128 A/B/C 하위
집합 자동 최적 선택, EAN-13 체크 디지트 진원은 web 플랫폼과 동일 소스), 캔버스 너비는
루트 컨테이너의 실측 너비를 사용하고(바 모듈 변 길이 = 너비 / 모듈 총수), 판독
가능한 숫자는 별도의 `<text>` 노드입니다. 순수 표시 컴포넌트로 이벤트가 없습니다.

> **플랫폼 차이(등록)**: share의 `__svg` 형태는 web 플랫폼 전용이며, 본 플랫폼은
> canvas 2d로 동일한 모듈 비트 배열을 소비합니다; canvas 컨텍스트 획득 경로는
> 본 저장소의 lh-qrcode와 정렬합니다(`SelectorQuery.fields({ node: true })` +
> dpr + `ctx.scale`). canvas 2d의 `fillStyle`은 `var(--lh-*)`를 해석하지
> 않습니다: `color` / `bg-color`를 명시적으로 전달하지 않으면 라이트 토큰과
> 동일한 원본의 폴백 상수를 사용합니다(다크 모드에서 canvas 코드 색상은
> `.dark`에 따라 전환되지 않으므로, 다크 모드 코드가 필요하면 `color`를
> 명시적으로 전달하세요). 루트 컨테이너 측정 실패(query 없음 / 너비 0) 시
> 고정 폭 형태로 폴백합니다(`modules × 2px / 모듈`).

## 기본 사용법

`value`는 인코딩 텍스트입니다(CODE128은 ASCII만 지원):

```xml
<lh-barcode value="lh-ui-alipay" />
```

## EAN-13

`type="EAN13"`: `value`는 12자리 또는 13자리 숫자이며, 12자리는 체크 디지트를
자동으로 보충하고, 13자리는 체크 실패 시 빈 상태로 강등합니다(`console.warn`
경고 + 캔버스 비움):

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## 바 높이와 정적 영역

`height`는 바 높이 px(기본값 64)이며; `margin`은 좌우 정적 영역(quiet zone)의
모듈 수입니다(기본값 10):

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## 판독 가능한 숫자

`show-text`의 기본값은 `false`; 켜면 캔버스 아래에 고정 폭 글꼴 숫자를
렌더링합니다(EAN-13은 체크 디지트 포함 13자리, CODE128은 원문):

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## 커스텀 전경 / 배경색

```xml
<lh-barcode value="lh-ui" color="#B23A3A" />
<lh-barcode value="lh-ui" color="#2B4C7C" bg-color="#F3EDE2" />
```

## 잘못된 입력 강등

CODE128에 ASCII 초과 문자(한자 등)가 포함되거나 EAN-13 체크가 통과하지 않으면,
`encodeBarcode`가 오류를 던지고(share 계약), 컴포넌트 계층 가드가 빈 상태로
강등합니다: `console.warn` 경고 + 캔버스 비움, 페이지 렌더링을 차단하지 않습니다.

## 접근성

루트 노드 `aria-role="img"` + `aria-label`; 코드값이 32자를 초과하면 잘라내기 +
말줄임표, 빈 값은 locales의 '바코드' 폴백 의미를 사용합니다.

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 인코딩 콘텐츠(EAN-13은 12/13자리 숫자) | `string` | `''` |
| type | 인코딩 방식 | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | 바 높이 px | `number` | `64` |
| margin | 좌우 정적 영역 모듈 수 | `number` | `10` |
| color | 전경색(바) | `string` | `''` |
| bg-color | 배경색 | `string` | `''` |
| show-text | 하단 판독 가능한 숫자 | `boolean` | `false` |

## 이벤트 없음

이 컴포넌트는 순수 표시 컴포넌트로 이벤트를 발생시키지 않습니다.
