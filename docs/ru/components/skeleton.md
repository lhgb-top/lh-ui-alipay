# Скелетон

Плейсхолдер содержимого: при `loading` равном true рендерится плейсхолдер аватара + текстовые строки (анимация shimmer), иначе рендерится реальное содержимое слота по умолчанию.

> Различия на платформе: элементы скелета не являются независимыми дочерними компонентами — строки
> рендерятся прямо в шаблоне контейнера модификаторами + инлайн-шириной (так меньше уровней
> вложенности пользовательских компонентов); именованный слот `#item` (построчная настройка) на
> платформе не поддерживается, фиксируется последовательность текстовых строк, последняя строка
> автоматически сокращается до 60%.

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-skeleton></lh-skeleton>
```

## Аватар и количество строк

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

`avatar` рендерит круглый плейсхолдер (элемент на чистом CSS), `rows` задаёт количество текстовых строк, последняя строка автоматически сокращается.

## Скелет ⇄ реальное содержимое

```xml
<lh-button size="small" onClick="onToggle">Переключить loading</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>Реальное содержимое, рендерится когда loading равно false.</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| loading | Показывать ли скелет (при false рендерится слот по умолчанию) | boolean | `true` |
| rows | Количество текстовых строк (последняя автоматически сокращается) | number | `3` |
| avatar | Показывать ли плейсхолдер аватара | boolean | `false` |
| animated | Включена ли анимация (shimmer) | boolean | `true` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Реальное содержимое, рендерится при `loading` равном false |

## Events

Компонент является чисто презентационным, выходных событий нет.
