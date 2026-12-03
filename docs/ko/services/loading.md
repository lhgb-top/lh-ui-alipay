# Loading 로딩 마스크

명령형 서비스. 전체 화면 마스크와 회전 아이콘이며 message와 동일한 **마운트 포인트
컴포넌트 패턴**을 사용합니다.

<div class="sim-frame">
  <!-- .lh-loading는 absolute/fixed 마스크이며 시뮬레이터 내에서는 로컬 블록으로 격하됩니다 -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">불러오는 중</span>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 마운트 포인트 불러오기

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/alipay/dist/loading/lh-loading-host"
 }
}
```

## 서비스 호출

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: '불러오는 중' })
setTimeout(() => closeLhLoading(), 1500)

// 텍스트 없이
showLhLoading()
closeLhLoading()
```

## Options

| Prop | 설명 | Type | Default |
| --- | --- | --- | --- |
| text | 힌트 텍스트 | string | — |
| background | 마스크 배경색(CSS color) | string | 테마 마스크 색 |
| spinner | 회전 아이콘 표시 | boolean | `true` |

## 동작 메모

- 싱글톤 마스크: `showLhLoading`을 여러 번 호출해도 텍스트 / 배경이 업데이트될 뿐 쌓이지 않습니다
- 마스크는 `catchtouchmove`로 스크롤 관통을 차단합니다(lockScroll 의미론)
- host가 마운트되지 않아도 에러 없이 개발 중 `console.warn`만 출력합니다
