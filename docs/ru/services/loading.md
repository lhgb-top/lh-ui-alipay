# Loading маска загрузки

Императивный сервис: полноэкранная маска с вращающимся значком. Использует тот же **паттерн компонента-точки монтирования**, что и message.

<div class="sim-frame">
  <!-- .lh-loading — это absolute/fixed маска, а в симуляторе деградирует до локального блока -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">Загрузка</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Импорт точки монтирования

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

## Вызовы сервиса

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: 'Загрузка' })
setTimeout(() => closeLhLoading(), 1500)

// Без текста
showLhLoading()
closeLhLoading()
```

## Options

| Prop | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| text | Текст подсказки | string | — |
| background | Цвет фона маски (CSS color) | string | Цвет маски темы |
| spinner | Показывать вращающийся значок | boolean | `true` |

## Примечания к поведению

- Синглтон-маска: повторные вызовы `showLhLoading` лишь обновляют текст / фон и не наслаиваются
- Маска блокирует прокалывание скролла через `catchtouchmove` (семантика lockScroll)
- Если host не смонтирован, сервис не выбрасывает ошибку — лишь пишет `console.warn` в режиме разработки
