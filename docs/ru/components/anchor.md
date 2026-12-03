# Якорь

Навигационные ссылки внутри прокручиваемого контейнера: подсвечивают текущий раздел и поддерживают переход по нажатию (аналог TDesign Indexes / Anchors).

> Платформенная адаптация (зарегистрировано в комментарии заголовка, фактические измерения предстоит заполнить): смещения вычисляются через `my.createSelectorQuery()` (область видимости страницы) — пакетное измерение rect якорей по `#id` + rect контейнера → чистая функция `computeAnchorOffsets`; при неудаче измерения записывается Infinity (сравнение всегда ложно). `currentTop` берётся из prop `scroll-top` (записывается из onPageScroll страницы). Переход по нажатию на уровне страницы выполняется через `my.pageScrollTo({ selector: '#<id>', duration })`; внутри scroll-view невозможно записать scroll-top предка, поэтому генерируется только событие `select` (с целевым scrollTop), которое привязывает пользователь.

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">Раздел 1</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">Раздел 2</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">Раздел 3</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">← Текущая подсветка вычисляется по scroll-top и смещениям якорей</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'Раздел 1' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| items | Пункты-якоря (id / title / children?; children задают иерархию, при рендеринге уплощаются + отступ по уровню) | array | `[]` |
| direction | Направление (vertical / horizontal) | string | `vertical` |
| scroll-top | Запись позиции прокрутки (onPageScroll страницы) | number | `0` |
| active-id | Текущий подсвеченный якорь (управляемое; если не передано, вычисляется по смещениям) | string | `''` |
| container | Селектор контейнера (режим scroll-view) | string | `''` |
| duration | Длительность перехода (мс) | number | `300` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onSelect | Нажатие по якорю | `{ id, index, scrollTop }` (scrollTop — целевая позиция, в режиме scroll-view привязывается пользователем) |
