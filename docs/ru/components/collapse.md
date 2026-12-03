# Сворачиваемая панель

Часто используемый на платформе компонент для сворачивания/разворачивания области содержимого (представлен в Ant Design Mini / Vant / TDesign).

> Адаптация на конце: пара компонентов share Collapse + CollapseItem (provide/inject)
> заменена на **одиночный компонент на данных items** (по прецеденту lh-tabs); поддерживаются
> оба режима — управляемый (`active-names` хранится снаружи, нажатие лишь порождает change) и
> неуправляемый. Анимация разворачивания переиспользует `grid-template-rows 0fr/1fr` из share
> (управляется классом `--active`, без JS-измерения высоты); содержимое Item поддерживает
> только `content` — простой текст.

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Элемент 1</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">Это сворачиваемое содержимое первого элемента.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Элемент 2 (свёрнут)</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: 'Элемент 1', content: 'Это сворачиваемое содержимое.' },
      { name: '2', title: 'Элемент 2', content: 'Нажмите, чтобы развернуть.' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| active-names | Развёрнутые элементы (массив или одно значение; с передачей становится управляемым, иначе состояние хранится в компоненте) | string / string[] | — |
| items | Элементы панели (name / title / content / disabled) | array | `[]` |
| accordion | Режим аккордеона (одновременно развёрнут только один элемент) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Изменение развёрнутого состояния | `{ activeKeys, name, expanded }` |
