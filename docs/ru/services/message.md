# Message сообщение

Императивный сервис. Mini Program не умеет динамически монтировать узлы, поэтому используется **паттерн компонента-точки монтирования** (как и решение D-3 в uniapp): разместите на странице один `<lh-message-host />`; вызовы сервиса кладут сообщения в очередь на отрисовку.

<div class="sim-frame">
  <!-- Класс-контейнер имеет position: fixed, а в симуляторе деградирует до обычного потока -->
  <div class="lh-message" style="position: static; transform: none; align-items: flex-start;">
    <div class="lh-message__item lh-message__item--success" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--check" style="color: #5B8C5A;"></span>
      <span class="lh-message__content">Сохранено успешно</span>
    </div>
    <div class="lh-message__item lh-message__item--warning" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--warning" style="color: #C4A35A;"></span>
      <span class="lh-message__content">Проверьте ввод</span>
    </div>
    <div class="lh-message__item lh-message__item--danger" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--error" style="color: #B23A3A;"></span>
      <span class="lh-message__content">Операция не удалась</span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Импорт точки монтирования

```xml
<!-- Достаточно одной в axml страницы -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/alipay/dist/message/lh-message-host"
 }
}
```

## Вызовы сервиса

```ts
import { openLhMessage } from '@lh-ui/alipay'

// Полные опции
const close = openLhMessage({ type: 'success', content: 'Сохранено', duration: 3000 })

// Сокращённые методы
openLhMessage.success('Сохранено')
openLhMessage.warning('Внимание')
openLhMessage.error('Операция не удалась')
openLhMessage.info('Текст сообщения')
openLhMessage.danger('Опасная операция')
openLhMessage.loading('Загрузка')  // по умолчанию не закрывается автоматически
```

## Постоянные сообщения (ручное закрытие)

```ts
openLhMessage({ type: 'info', content: 'Нажмите x, чтобы закрыть', showClose: true, duration: 0 })
```

## Options

| Prop | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Семантический тип (success / warning / error / info / danger / loading) | string | `info` |
| content | Текст сообщения | string | — |
| duration | Задержка автозакрытия в мс; `0` — без автозакрытия | number | `3000` (`0` для loading) |
| showClose | Показывать кнопку закрытия | boolean | `false` |
| offset | Отступ сверху в px | number | `20` |
| onClose | Колбэк закрытия | () => void | — |

## Примечания к поведению

- Очередь ограничена 5 элементами (`LH_MESSAGE_MAX_DEFAULT` из share); при превышении сохраняются самые свежие, а у обрезанных срабатывает их `onClose`
- Если host не смонтирован, сервис не выбрасывает ошибку — лишь пишет `console.warn` в режиме разработки (напоминая разместить host)
- Таймер автозакрытия принадлежит компоненту-host'у (утилизируется вместе с компонентом при уничтожении страницы)
