# Message 메시지

명령형 서비스. 미니프로그램은 노드를 동적으로 마운트할 수 없으므로 **마운트 포인트
컴포넌트 패턴**을 사용합니다(uniapp의 D-3 결정과 동일). 페이지에
`<lh-message-host />`를 하나 배치하면 서비스 호출이 메시지를 큐에 넣어 렌더링합니다.

<div class="sim-frame">
  <!-- 컨테이너 클래스는 fixed 위치이며 시뮬레이터 내에서는 일반 흐름으로 격하됩니다 -->
  <div class="lh-message" style="position: static; transform: none; align-items: flex-start;">
    <div class="lh-message__item lh-message__item--success" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--check" style="color: #5B8C5A;"></span>
      <span class="lh-message__content">저장되었습니다</span>
    </div>
    <div class="lh-message__item lh-message__item--warning" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--warning" style="color: #C4A35A;"></span>
      <span class="lh-message__content">입력을 확인해 주세요</span>
    </div>
    <div class="lh-message__item lh-message__item--danger" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--error" style="color: #B23A3A;"></span>
      <span class="lh-message__content">작업이 실패했습니다</span>
    </div>
  </div>
</div>
<p class="sim-note">실기기 렌더링이 아님 · 실제 효과는 개발자 도구 미리보기를 기준으로 합니다</p>

## 마운트 포인트 불러오기

```xml
<!-- 페이지 axml에 하나만 배치 -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/alipay/dist/message/lh-message-host"
 }
}
```

## 서비스 호출

```ts
import { openLhMessage } from '@lh-ui/alipay'

// 전체 옵션
const close = openLhMessage({ type: 'success', content: '저장되었습니다', duration: 3000 })

// 편의 메서드
openLhMessage.success('저장되었습니다')
openLhMessage.warning('주의하세요')
openLhMessage.error('작업이 실패했습니다')
openLhMessage.info('안내 내용')
openLhMessage.danger('위험한 작업')
openLhMessage.loading('불러오는 중')  // 기본적으로 자동으로 닫히지 않음
```

## 상주 메시지(수동 닫기)

```ts
openLhMessage({ type: 'info', content: 'x를 눌러 닫기', showClose: true, duration: 0 })
```

## Options

| Prop | 설명 | Type | Default |
| --- | --- | --- | --- |
| type | 의미 타입(success / warning / error / info / danger / loading) | string | `info` |
| content | 텍스트 | string | — |
| duration | 자동 닫힘 밀리초, `0`이면 자동 닫힘 없음 | number | `3000`(loading은 `0`) |
| showClose | 닫기 버튼 표시 | boolean | `false` |
| offset | 상단으로부터의 오프셋 px | number | `20` |
| onClose | 닫힘 콜백 | () => void | — |

## 동작 메모

- 큐 상한은 5개(share의 `LH_MESSAGE_MAX_DEFAULT`). 초과 시 최신을 유지하고
  잘려 나간 항목의 `onClose`가 발생합니다
- host가 마운트되지 않아도 에러 없이 개발 중 `console.warn`만 출력합니다
  (host 배치를 일깨워 줌)
- 자동 닫힘 타이머는 host 컴포넌트가 관리합니다(페이지 파괴 시 컴포넌트와 함께 회수)
