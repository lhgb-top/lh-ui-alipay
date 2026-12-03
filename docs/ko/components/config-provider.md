# ConfigProvider 설정

미니프로그램에는 provide/inject가 없어 전역 설정은 **JS 모듈 싱글턴 + 이벤트
방출**을 따릅니다(share의 LhLocale 순수 이벤트 방출기 형태와 같은 소스).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" 래핑: .dark 클래스가 캐스케이드를 따라 다크 토큰을 전환합니다</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">주요 버튼</button>
    <button class="lh-button lh-button--default lh-button--medium">기본 버튼</button>
  </div>
  <div class="lh-tag lh-tag--primary">다크 모드의 태그</div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다(우측 상단 테마 스위치로 라이트 비교 가능)</p>

## JS 구성(권장)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // 전역 크기 폴백
      zIndex: 2000,        // 부유 레이어 층위 기준
      locale: 'zh-CN',     // 언어
      theme: 'cerblue',    // 테마 프리셋 이름
    })
  },
})
```

어디서든 읽거나 변화를 구독합니다:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('구성 변화', next)
})
```

## 보기 래핑(다크 모드)

다크 토큰은 `.dark` 클래스로 캐스케이드에서 발효합니다. 래핑 컴포넌트 한 겹을
덮으면 전체 하위 트리의 명/암을 전환합니다:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| 메서드 / 속성 | 설명 |
| --- | --- |
| `setLhConfig(patch)` | 병합 갱신 후 감시자에게 통지 |
| `getLhConfig()` | 현재 설정 읽기(읽기 전용 보기) |
| `onLhConfigChange(fn)` | 변화 구독, 구독 해제 함수 반환 |

## ConfigProvider Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| mode | 테마 모드(light / dark) | string | `light` |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 래핑된 하위 트리 |
