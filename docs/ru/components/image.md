# Изображение

Контейнер изображения: режим кадрирования, ленивая загрузка, заглушка при ошибке
и нативный просмотр.

> Различие между платформами: просмотр идёт через нативный API `my.previewImage`
> (самописный Viewer с масштабированием на стороне plus зависит от
> teleport + document, недоступен в мини-программе и не поставляется);
> кадрирование — через `<image mode>`.

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image lh-image--error" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">Заглушка alt</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="Пейзаж"
  fit="cover"
></lh-image>
```

```css
/* demo-img: размер компонента задаёт использующая сторона */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## Просмотр по нажатию и ленивая загрузка

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="Пейзаж"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="Пейзаж" lazy></lh-image>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| src | Адрес изображения | string | — |
| alt | Альтернативный текст (имя для доступности + текст заглушки при ошибке загрузки) | string | — |
| fit | Режим кадрирования (contain / cover / fill / none / scale-down) | string | `cover` |
| preview | Доступность просмотра по нажатию (my.previewImage) | boolean | `false` |
| preview-src-list | Список изображений для просмотра (если не передано — вырождается в [src]) | string[] | `[]` |
| lazy | Ленивая загрузка (нативный lazy-load тега `<image>`) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onError | Ошибка загрузки изображения (компонент уже переключился на заглушку alt) | — |
| onClick | Нажатие по изображению | — |
