# Дерево-выбор

Древовидный селектор: триггер + встроенная панель lh-tree (аналоги есть в TDesign / Ant Design Mini).

> Адаптация на устройстве: в share core нет модуля tree-select, компонент изоморфен таковым на wxapp / uniapp (вся чистая логика дерева потребляется внутри lh-tree из чистых функций core/tree, ноль копий в этом компоненте; встроенный lh-tree подключается по относительному пути в json usingComponents). Панель позиционируется инлайновым fixed-стилем внутри дерева компонентов (без root-portal) + измерение SelectorQuery + чистая математика popper из share (ширина следует за триггером); панель управляется директивой a:if: при каждом открытии дерево монтируется заново, а текущее значение служит начальным для default-*-keys (дерево на устройстве неуправляемое, перемонтирование при открытии — это и есть способ восстановления отображения). При одиночном выборе нажатие на узел сразу выбирает его и закрывает панель; при множественном выборе отметки идут через checkbox (каскад потомок-родитель). Событие update:model-value из wxapp на устройстве заменено событием change.

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">Восточный Китай / Чжэцзян</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="Выберите регион"
  onChange="onChange"
></lh-tree-select>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| data | Данные дерева (key / label / children / disabled) | array | `[]` |
| model-value | Текущее значение (одиночный выбор — string / множественный — string[]) | string / string[] | `null` |
| multiple | Множественный выбор (показывает checkbox, каскад потомок-родитель) | boolean | `false` |
| disabled | Отключён | boolean | `false` |
| placeholder | Плейсхолдер | string | `''` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Изменение выбора | `{ value }` |
