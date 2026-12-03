# Значок

Мини-программы не поддерживают `<svg>`, иконки используют **iconfont-шрифт**
(base64 встроен в страницу, самодостаточен — без зависимостей от файлов шрифтов).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> Перед использованием подключите в `app.acss` файл
> `@lh-ui/alipay/dist/icon/iconfont.acss` (см. документацию по установке).

## Размеры

Если `size` — число, оно рендерится в px (`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## Цвета

Цвет задаётся inline-стилем (в ACSS нет семантики наследования currentColor,
передать цвет классом нельзя):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| name | Имя иконки (перечень `LH_ICON_SVGS_CONST` из share) | string | — |
| size | Размер (число — px) | number / string | Унаследованный размер шрифта |
| color | Цвет (значение CSS color) | string | Унаследованный цвет |

## Примечания

Источник иконок — `@lh-ui/share`, файл `src/core/icon/svgs.ts`; он компилируется
в base64 ttf командой `build:iconfont` этого репозитория. Для добавления иконок
изменяйте share и повторяйте сборку.
