# Empty 빈 상태

빈 상태 자리 표시자: 아이콘 일러스트 + 설명 + 작업 영역.

> 플랫폼 내 차이: 기본 수묵 일러스트는 svg 형태이나 미니프로그램은 `<svg>`를
> 지원하지 않아 iconfont 아이콘 일러스트로 폴백합니다; 커스텀 일러스트는
> `image` prop으로 사용합니다. vue3 / uniapp의 기본 슬롯 일러스트는 미니프로그램에서
> 슬롯 내용 유무를 감지할 수 없어 지원하지 않습니다.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">텅 비어 있습니다</div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 기본 사용법

```xml
<lh-empty description="텅 비어 있습니다"></lh-empty>
```

## 커스텀 이미지와 작업 영역

```xml
<lh-empty image="https://…/empty.png" description="관련 결과를 찾지 못했습니다">
  <lh-button slot="actions" size="small" type="primary">홈으로 돌아가기</lh-button>
</lh-empty>
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| description | 빈 상태 설명 문구 | string | — |
| image | 커스텀 이미지 URL(기본 아이콘 일러스트 대체) | string | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| actions | 하단 작업 영역(버튼 그룹) |
