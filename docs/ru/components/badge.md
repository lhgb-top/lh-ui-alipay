# Бейдж

Бейдж в верхнем правом углу содержимого: число, точка или текст.

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Сообщения</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Максимум</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Точка</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-badge value="12"><lh-button size="small">Сообщения</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">Максимум</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">Точка</lh-button></lh-badge>
<lh-badge content="Нов"><lh-button size="small">Текст</lh-button></lh-badge>
```

## Семантические цвета и скрытие

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

При числовом значении 0 бейдж по умолчанию скрыт, `show-zero` разрешает показ; `hidden` скрывает безусловно.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Семантический цвет (default / primary / success / warning / danger / info) | string | `danger` |
| value | Значение бейджа (число больше max показывается как `max+`; строка — как есть) | string / number | `''` |
| size | Размер (small / large; пустая строка — стандартный) | string | — |
| max | Числовой порог значения | number | `99` |
| is-dot | Форма точки | boolean | `false` |
| hidden | Скрыть бейдж | boolean | `false` |
| show-zero | Показывать ли при числовом значении 0 | boolean | `false` |
| content | Пользовательский текст (приоритет над value) | string | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Помечаемое содержимое |
