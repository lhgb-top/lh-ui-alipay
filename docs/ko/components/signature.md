# Signature 서명

서명 캔버스: `<canvas type="2d">`가 share core/signature의 순수 그리기를
담당합니다(touch → `toSignaturePoint` 정규화 → `drawSmoothSegment` 증분
평활화, 펜을 들 때 `drawStroke` 마무리, undo는 스냅샷 + `redrawSnapshot`
전량 다시 그리기). 커스텀 펜 색상 / 선 너비 / 배경색 / 보조선 / 지우개를
지원하며, 빈 상태 플레이스홀더와 aria 의미가 완비되어 있습니다.

> **플랫폼 차이(등록)**: 미니프로그램 템플릿은 DOM 캔버스를 지원하지
> 않아(share의 web 단말 대상 pointer 이벤트 체인을 사용할 수 없음),
> 이 단말은 canvas 2d로 동일한 순수 함수를 소비합니다; canvas 컨텍스트
> 획득 경로는 이 저장소 lh-chart / lh-circle-progress / lh-qrcode와
> 정렬됩니다(`SelectorQuery.fields({ node: true })` + DPR 물리 픽셀
> 정렬). **착점 비동기 측정**: `onTouchStart`가 `.fields({ rect: true })`로
> 캔버스 page 좌표를 측정하며, 측정 완료 전의 move 프레임은 움직이지 않고
> 대기합니다(페이지 스크롤 후 캐시가 무효화되어 착점을 다시 측정).
> **canvas 색상 제한**: `strokeStyle`은 `var(--lh-*)`를 해석하지 않기에,
> `pen-color`를 명시적으로 전달하지 않으면 라이트 토큰과 동일한 원본의
> fallback 상수를 사용합니다(다크 모드에서 캔버스 펜 색상은 `.dark`에
> 따라 전환되지 않으므로 다크 펜 필요 시 `pen-color`를 명시적으로 전달).
> **내보내기 차이**: web 단말의 `toDataURL`은 dataURL을 동기적으로 반환하지만,
> 미니프로그램 단말의 `Canvas.toDataURL`은 단말 기능으로 구현됩니다
> (반환값 형태는 개발자 도구 실측 기준 R3), 컴포넌트 측은 "문자열 직접
> 전달 / Promise then" 듀얼 경로로 호환하며 통일되게 `export` 이벤트로
> url을 되돌려 전달합니다. **지우개 강등**: `eraser`는 컴포넌트 측
> `globalCompositeOperation = 'destination-out'` 지우기로 구현됩니다;
> share 스냅샷은 points만 휴대하고 획 모드를 포함하지 않아, undo 다시
> 그리기 시 **현재 eraser** 기준으로 합성 모드를 통일하며, 과거 지우개
> 획은 일반 잉크 색상으로 다시 그려집니다(정확한 지우기 의미가 필요하면
> `clear()` 후 다시 서명).

## 기본 사용법

```xml
<lh-signature
  id="signature"
  onStart="onStart"
  onSigning="onSigning"
  onEnd="onEnd"
></lh-signature>
```

펜을 내리면 `start`가 발생하고(`detail: { x, y }`는 캔버스 좌표),
이동 중에는 `signing`이(동일 detail), 펜을 들면 `end`가 발생합니다.

## 메서드

`selectComponent`로 컴포넌트 메서드를 호출합니다:

```ts
Page({
  onUndo() {
    this.selectComponent('#signature').undo() // 마지막 획 취소
  },
  onClear() {
    this.selectComponent('#signature').clear() // 캔버스 비우기
  },
  onExport() {
    // type 기본 'image/png'; quality은 0-1 압축 품질(jpeg에만 유효)
    this.selectComponent('#signature').toDataURL('image/png', 0.92)
  },
})
```

`toDataURL`의 결과는 `export` 이벤트로 되돌려 전달됩니다(단말 차이
등록은 위의 안내 참조):

```xml
<lh-signature id="signature" onExport="onExported"></lh-signature>
```

```ts
onExported(e) {
  // e.detail = { url: 'data:image/png;base64,…', type: 'image/png' }
  console.log(e.detail.url)
}
```

`isEmpty()`는 현재 획이 없는지 조회합니다(스냅샷 기준 + `isCanvasBlank`
픽셀 수준 fallback).

## 보조선과 배경색

```xml
<lh-signature guideline="{{true}}"></lh-signature>
<lh-signature background-color="#F7F3EC" pen-color="#B23A3A" line-width="{{5}}"></lh-signature>
```

보조선은 캔버스 아래쪽 2/3 지점에 있는 수평 점선이며; 배경색은 캔버스
전체를 채웁니다(동시에 빈 상태 판정의 바탕색).

## 비활성화와 지우개

```xml
<lh-signature disabled="{{true}}"></lh-signature>
<lh-signature eraser="{{true}}"></lh-signature>
```

비활성화 상태는 루트 class에 `--disabled`가 추가됩니다
(`pointer-events: none` + 회색 표시), 펜을 내려도 어떤 이벤트도 발생하지
않습니다; 지우개 상태는 `--eraser`가 추가되고 지우기 합성 모드로
그려집니다.

## 접근성

루트 노드는 `aria-role="img"` + `aria-label`이며; 빈 / 비빈 두 상태의
의미는 logic 층이 제공합니다("서명 캔버스, 서명해 주세요" / "서명 캔버스,
서명됨"), 빈 상태 플레이스홀더 문구는 언어 팩 경로를 따릅니다
(`signature.placeholder`, fallback "서명해 주세요", share에 키가 보충되면
자동으로 적용).

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| pen-color | 펜 색상(미전달 시 canvas fallback 상수 사용) | `string` | `''` |
| line-width | 선 너비 px | `number` | `3` |
| background-color | 배경색(미전달 시 캔버스 투명) | `string` | `''` |
| disabled | 그리기 비활성화 | `boolean` | `false` |
| guideline | 보조 기준선 | `boolean` | `false` |
| height | 캔버스 높이 px | `number` | `200` |
| eraser | 지우개 모드(경로 지우기) | `boolean` | `false` |

## 이벤트

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| start | 펜 내리기 | `{ x: number, y: number }` |
| signing | 이동 중(고빈도) | `{ x: number, y: number }` |
| end | 펜 들기(한 획이 스냅샷에 추가) | `{}` |
| export | `toDataURL` 결과 되돌려 전달(단말 차이) | `{ url: string, type: string }` |

## 메서드

| 메서드 | 설명 | 매개변수 |
| --- | --- | --- |
| toDataURL | 캔버스를 dataURL로 내보내기, 결과는 `export` 이벤트로 되돌려 전달 | `(type?: string, quality?: number)` |
| clear | 캔버스 비우기(스냅샷 초기화 + 바탕 다시 그리기) | 없음 |
| undo | 마지막 획 취소(스냅샷 팝 + 전량 다시 그리기) | 없음 |
| isEmpty | 획 없음 여부(`boolean` 반환) | 없음 |

## Slots

슬롯이 없습니다(캔버스가 전체 뷰).
