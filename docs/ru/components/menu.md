# Меню навигации

Вертикальное / горизонтальное навигационное меню (аналог TDesign Menu).

> Адаптация на платформе (зарегистрировано в заголовочном комментарии): управляемые данными `items` (label / key / disabled / children, вместо слотных дочерних компонентов); hover нет — вертикальный инлайн-режим представляет собой **аккордеонное разворачивание** (управляется истинным источником `toggleMenuOpen` из share, unique-opened — разворачивание по одному), горизонтальный / свёрнутый режимы переиспользуют плавающий слой (`.lh-sub-menu__popper` + слой перехвата вне инлайн fixed-слоя, позиция — приближённая CSS-заготовка); всё дерево разворачивается в строчные представления (в AXML нет рекурсивных шаблонов), отступ компенсируется строчным инлайн `padding-left`; клавиатурная навигация не реализована (в мини-программе нет событий клавиатуры). `moveMenuFocus` из share (оболочка DOM tabIndex, уже @deprecated) не используется.

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">Рабочее место ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">Обзор</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">Аналитика</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">Настройки системы</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">Выйти</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: 'Рабочее место', children: [{ key: '1-1', label: 'Обзор' }] },
      { key: '2', label: 'Настройки системы' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| items | Элементы меню (key / label / disabled / children) | array | `[]` |
| mode | Режим (vertical / horizontal) | string | `vertical` |
| collapse | Свёрнуто (только vertical, узкая полоса + плавающее подменю) | boolean | `false` |
| active | Текущий активный key (управляемый) | string / number | — |
| open-keys | Развёрнутые keys подменю (управляемые; если не переданы — хранятся внутри) | array | — |
| unique-opened | Взаимоисключающее разворачивание подменю | boolean | `false` |
| z-index | Уровень плавающего слоя (если не задан — глобальная конфигурация) | number | Глобальная конфигурация |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onSelect | Нажатие элемента меню | `{ key, item, path }` |
| onOpenChange | Разворачивание / сворачивание подменю | `{ openKeys, key, opened }` |
