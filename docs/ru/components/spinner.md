# Spinner (вращающийся индикатор)

Лёгкий вращающийся индикатор загрузки (инлайн-форма loading-сервиса; Vant / TDesign также предоставляют самостоятельный компонент).

> Адаптация на платформе: SVG-кольцо с обводкой из share уступает кольцу из view + border
> (три стороны currentColor + прозрачная левая ≈ 72% дуги), анимация вращения переиспользует
> класс share `lh-spinner__circle` (ключевые кадры `lh-spinner-rotate`); в стилях share нет
> модификаторов размера, диаметр задаётся инлайн-стилем через `LH_SPINNER_SIZE_PX`
> (mini=12 / small=14 / medium=20 / large=26 / x-large=40).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| size | Размер (mini / small / medium / large / x-large; неизвестные значения сводятся к medium) | string | `medium` |
| color | Цвет (по умолчанию наследуется через currentColor) | string | — |

## Events

Компонент является чисто презентационным, выходных событий нет.
