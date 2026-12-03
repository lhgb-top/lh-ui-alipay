# Карточка

Карточка-контейнер для агрегации информации: поддержка заголовка, загрузочного скелета и состояния нажатия.

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">Заметки о горах и водах</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">Как подёнка меж небом и землёй, словно песчинка в бескрайнем море.</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-card title="Заметки о горах и водах">
  <text>Как подёнка меж небом и землёй, словно песчинка в бескрайнем море.</text>
</lh-card>
```

## Кликабельность и слот footer

```xml
<lh-card title="Кликабельная карточка" clickable onClick="onCardTap">
  <text>Нажатие по всей карточке генерирует событие click.</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">слот footer</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## Состояние загрузки

При `loading` область содержимого заменяется скелетом из трёх строк (анимация бегущего блика из источника стилей share):

```xml
<lh-card title="Загрузка" loading></lh-card>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок карточки (именной слот extra позволяет дополнить содержимое справа от строки заголовка) | string | — |
| shadow | Момент отображения тени (always / hover / never; в мини-программе нет hover, вариант hover рендерится как always) | string | `always` |
| clickable | Кликабельность всей карточки (при нажатии генерирует click) | boolean | `false` |
| loading | Состояние загрузки: содержимое заменяется скелетом | boolean | `false` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое карточки |
| extra | Содержимое справа от строки заголовка (используется вместе с title) |
| footer | Зона действий в нижней части карточки |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClick | Нажатие по всей карточке (срабатывает только при clickable) | — |
