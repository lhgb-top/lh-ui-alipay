# Контейнер макета

Контейнер-скелет страницы: `lh-layout` + `lh-header` / `lh-aside` / `lh-main` / `lh-footer`.

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">Верхняя панель</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">Основная область</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">Нижняя панель</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование (верх / середина / низ)

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>Верхняя панель</lh-header>
  <lh-main>Основная область</lh-main>
  <lh-footer>Нижняя панель</lh-footer>
</lh-layout>
```

## Структура с боковой панелью

```xml
<lh-layout>
  <lh-aside width="80">Боковая панель</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>Верхняя панель</lh-header>
    <lh-main>Основная область</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| direction | Направление расположения (horizontal / vertical; при наличии Aside — horizontal + вложение) | string | `horizontal` |

## Aside Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| width | Ширина боковой панели (number трактуется как px) | number / string | `300` |
| extra-class | Кастомное имя класса (добавляется в class контейнера) | string | `''` |

## Header / Main / Footer Props

Три контейнерных компонента используют общий набор props; правила стилей лежат в очищенном продукте lh-layout и переиспользуются через `styleIsolation: 'shared'`.

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| extra-class | Кастомное имя класса (добавляется в class контейнера) | string | `''` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое контейнера (все пять компонентов — контейнеры на слотах) |
