# Тег

Тег для маркировки и выбора.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">Тег</span>
    <span class="lh-tag lh-tag--success">Успех</span>
    <span class="lh-tag lh-tag--warning">Предупреждение</span>
    <span class="lh-tag lh-tag--danger">Опасность</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">Скруглённый</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">С обводкой</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tag type="primary">Тег</lh-tag>
<lh-tag type="success">Успех</lh-tag>
<lh-tag type="warning">Предупреждение</lh-tag>
<lh-tag type="danger">Опасность</lh-tag>
```

## Закрываемый

```xml
<lh-tag closable type="primary" onClose="onClose">Закрываемый</lh-tag>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Тип (default / primary / success / warning / danger / info) | string | `default` |
| size | Размер | string | Глобальная конфигурация или `medium` |
| closable | Закрываемый | boolean | `false` |
| disabled | Отключён (не генерирует close) | boolean | `false` |
| round | Скруглённый | boolean | `false` |
| hit | Оформление с обводкой | boolean | `false` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Текст тега |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClose | Нажатие кнопки закрытия | — |
