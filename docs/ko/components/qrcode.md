# Qrcode QR 코드

QR 코드: `<canvas type="2d">` 캔버스가 share core의 `encodeQrcode` →
`drawQrcodeToCanvas` 순수 그리기를 담당합니다(인코딩 / 오류 정정 / 마스크 최적
선택의 진짜 원본은 web 단말과 동일), 캔버스 너비/높이 = `size` px이며 단일
모듈 픽셀 변 길이 = `size / (한 변의 모듈 수 + 양측 여백 구역)`입니다.
순수 표시 컴포넌트로 이벤트가 없습니다.

> **플랫폼 차이(등록)**: 미니프로그램 템플릿은 SVG를 지원하지 않아(share의
> `__svg` 형태는 web 단말 대상), 이 단말은 canvas 2d로 동일한 인코딩 행렬을
> 소비합니다; canvas 컨텍스트 획득 경로는 이 저장소 lh-chart /
> lh-circle-progress와 정렬됩니다(`SelectorQuery.fields({ node: true })`).
> canvas 2d의 `fillStyle`은 `var(--lh-*)`를 해석하지 않기에 `color` /
> `bg-color`를 명시적으로 전달하지 않으면 라이트 토큰과 동일한 원본의 fallback
> 상수를 사용합니다(다크 모드에서 캔버스 코드 색상은 `.dark`에 따라 전환되지
> 않으므로 다크 코드 필요 시 `color`를 명시적으로 전달). `mask`(마스크)는
> share 내부 최적 선택 파라미터로 props에 노출되지 않고 단말에서 고정적으로
> 자동 최적 선택입니다.

## 기본 사용법

`value`는 인코딩 텍스트입니다(UTF-8, 한자 지원):

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" />
```

## 크기

`size`는 캔버스 변 길이(px)입니다:

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" size="{{200}}" />
```

## 오류 정정 레벨

`level`은 `L` / `M` / `Q` / `H`입니다(기본 `M`); 레벨이 높을수록 오류 정정
능력이 강해지며, 동일 텍스트에 필요한 버전이 커질 수 있습니다:

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" level="H" />
```

## 버전과 여백 구역 지정

`version`은 1-40입니다(0 = 수용 가능한 최소 버전 자동 선택); `margin`은
여백 구역 모듈 수입니다(기본 4):

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" version="{{5}}" />
<lh-qrcode value="https://lh-ui.dev/alipay" margin="{{8}}" />
```

## 커스텀 전경 / 배경색

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" color="#B23A3A" />
<lh-qrcode value="https://lh-ui.dev/alipay" color="#2B4C7C" bg-color="#F3EDE2" />
```

## 용량 초과 강등

텍스트가 v40-`level` 용량을 초과할 때(예: 2000+ 바이트) `encodeQrcode`가
오류를 던지며, 컴포넌트 측 try/catch 가드가 빈 상태로 강등합니다:
`console.warn` 경고 + 캔버스 비우기, 페이지 렌더링을 차단하지 않습니다.

## 접근성

루트 노드는 `aria-role="img"` + `aria-label`이며, `label`이 커스텀 접근성
이름을 제공하고 미전달 시 잘린 `value`(앞 32자 + 말줄임)로 fallback 의미를
채웁니다:

```xml
<lh-qrcode value="{{payUrl}}" label="결제 QR 코드" />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 인코딩 텍스트(UTF-8; 빈 문자열 = 빈 상태로 캔버스 비우기) | `string` | `''` |
| level | 오류 정정 레벨 | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | 버전 1-40(0 = 자동) | `number` | `0` |
| margin | 여백 구역 모듈 수 | `number` | `4` |
| color | 전경색(모듈 색상) | `string` | `''` |
| bg-color | 배경색 | `string` | `''` |
| size | 캔버스 변 길이 px | `number` | `120` |
| label | 접근성 이름 | `string` | `''` |

## 이벤트 없음

이 컴포넌트는 순수 표시 컴포넌트로 이벤트를 발생시키지 않습니다.
