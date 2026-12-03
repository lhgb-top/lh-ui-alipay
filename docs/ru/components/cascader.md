# Каскадный выбор

Каскадный селектор: триггер + колонки панели (нажатие раскрывает следующий уровень) + результаты поиска; колонки панели, теги и отображаемый текст полностью предрассчитываются логическим слоем и передаются в setData.

> Регистрация на конце: всплывающий слой — это CSS-пресет «перехватывающий слой вне
> потока + панель с absolute-позиционированием относительно триггера» (без измерения
> DOM); для `cascading` (раскрытие при наведении) на конце нет hover-семантики, дочерние
> уровни единообразно **раскрываются нажатием**; многоколоночность и результаты поиска
> используют вертикальную прокрутку scroll-view. Клавиатурная навигация (стрелки /
> Enter / Escape) на конце недоступна (нет событий клавиатуры) и не реализована. Цвет
> текста плейсхолдера задаётся инлайновым цветом (правило `::placeholder` из share
> отбрасывается при санитизации ACSS).

<div class="sim-frame">
  <div style="padding: 12px;">
    <div class="lh-cascader lh-cascader--visible" style="position: relative; display: inline-block; min-width: 220px;">
      <div class="lh-cascader__input">
        <span class="lh-cascader__input-inner">Чжэцзян / Ханчжоу</span>
      </div>
      <span class="lh-iconfont lh-iconfont--arrow-down"></span>
      <div class="lh-cascader-panel" style="position: absolute; top: 100%; left: 0; display: flex; min-width: 420px;">
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>Чжэцзян</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>Цзянсу</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>Ханчжоу</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>Нинбо</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item"><span>Район Сиху</span></div>
          <div class="lh-cascader-panel__item"><span>Район Биньцзян</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-cascader
  options="{{cascaderOptions}}"
  value="{{value}}"
  onInput="onCascaderInput"
  onChange="onCascaderChange"
></lh-cascader>
```

```ts
Page({
  data: {
    value: ['zhejiang', 'hangzhou'],
    cascaderOptions: [
      {
        value: 'zhejiang',
        label: 'Чжэцзян',
        children: [
          { value: 'hangzhou', label: 'Ханчжоу', children: [{ value: 'xihu', label: 'Район Сиху' }] },
          { value: 'ningbo', label: 'Нинбо' },
        ],
      },
      { value: 'jiangsu', label: 'Цзянсу' },
    ],
  },
  onCascaderInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onCascaderChange(event) {
    console.log('change', event.detail?.value, event.detail?.path)
  },
})
```

При одиночном выборе нажатие на элемент с дочерними уровнями сначала раскрывает следующий уровень, а `input` / `change` срабатывают и закрывают панель только при выборе конечного уровня. Если `show-all-levels` равно false, триггер отображает только конечный уровень; если `emit-path` равно false, значение `input` / `change` содержит только значение конечного уровня. Параметр `path` события `change` — путь к выбранному узлу.

## Выбор любого уровня

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

С `check-strictly` нажатие на любом уровне сразу выбирает элемент (предварительное раскрытие больше не выполняется).

## Множественный выбор и свёрнутые теги

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

Множественный выбор отображается тегами (`collapse-tags` сворачивает их в первый + счётчик `+N`), значение `input` — массив значений конечных уровней.

## С поиском

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

В панели открывается поле поиска (без учёта регистра, лимит по умолчанию 50 записей), результаты склеиваются в полный путь через `separator`.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Выбранное значение (для одиночного выбора — массив пути, для множественного — массив значений конечных уровней; = modelValue на других концах) | array | `[]` |
| options | Данные вариантов (поддерживаются псевдонимы полей из item-config) | array | `[]` |
| size | Размер (без передачи берётся из глобальной конфигурации, далее откат к medium) | string | Глобальная конфигурация |
| disabled | Отключено | boolean | `false` |
| clearable | Можно очистить | boolean | `true` |
| placeholder | Текст плейсхолдера (без передачи берётся из языкового пакета) | string | Языковой пакет `cascader.placeholder` |
| readonly | Только для чтения | boolean | `false` |
| show-all-levels | Отображать все уровни в строке триггера | boolean | `true` |
| check-strictly | Родитель и потомок не связаны (можно выбрать любой уровень) | boolean | `false` |
| emit-path | output полный путь в input / change | boolean | `true` |
| multiple | Множественный выбор | boolean | `false` |
| cascading | Раскрытие при наведении (на конце нет hover, игнорируется) | boolean | `true` |
| separator | Разделитель (для отображения и склеивания тегов) | string | `/` |
| collapse-tags | Свёрнутые теги | boolean | `false` |
| filterable | С поиском | boolean | `false` |
| item-config | Карта псевдонимов полей (value / label / children / disabled / leaf) | object | `{}` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Синхронизация значения (семантика v-model; в управляемом режиме необходимо записывать value обратно) | `{ value }` |
| onChange | Выбор / очистка | `{ value, path }` (при очистке `path: null`) |
