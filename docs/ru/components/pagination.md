# Постраничная навигация

Когда данных слишком много, постраничная навигация разбивает их на страницы. Диапазон номеров страниц (включая многоточие) и кламп полностью обрабатываются чистыми функциями share core; переключение количества записей реализовано на нативном `<picker mode="selector">` Alipay.

> Управляемый / неуправляемый режимы: если внешний слой передаёт `current`, значение синхронизируется управляемо; если не передаётся — отрисовкой управляет внутреннее значение.
> Ввод номера страницы работает по схеме «черновик + однократная отправка при потере фокуса / подтверждении»; пустая строка или некорректное число не вызывают переход.
> Листание вперёд / назад и кнопки номеров — это самодельные кликабельные view, граничные отключения выражаются через перехват нажатий.

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">Всего 120 записей</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## Полный функционал

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // page-size рекомендуется записывать обратно внешним управляемым слоем
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| total | Общее количество данных | number | `0` |
| page-size | Количество записей на странице | number | `10` |
| current | Текущая страница (с 1; если не передаётся — неуправляемый) | number | — |
| page-sizes | Варианты количества записей на странице | array | `[10, 20, 30, 40]` |
| show-total | Показывать ли общее количество записей | boolean | `false` |
| show-size-changer | Показывать ли переключатель количества записей (picker) | boolean | `false` |
| show-jumper | Показывать ли ввод перехода на страницу | boolean | `false` |
| simple | Компактный режим | boolean | `false` |
| disabled | Отключён | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Изменение текущей страницы (канал v-model) | `{ value }` |
| onChange | Изменение текущей страницы | `{ current }` |
| onSizeChange | Изменение количества записей на странице | `{ size }` |
