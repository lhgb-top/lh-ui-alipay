# SubMenu (подменю)

Подменю навигации (заголовок + стрелка + вертикальная инлайн-панель), используется совместно с контейнером lh-menu на данных или собирается свободно.

> Адаптация на платформе: контекст wxapp (mode / collapse / openeds) транслируется контейнером
> через relations в двух формах — вертикальная инлайн / горизонтальная сворачивающаяся
> вылетная (root-portal + popper); контейнер на стороне Alipay — единый компонент,
> управляемый данными items (без поверхности регистрации relations), поэтому этот компонент
> поставляет только **вертикальную инлайн-форму** (декларативные пропсы expanded / active,
> нажатие на заголовок генерирует toggle для обратной записи потребителем); горизонтальная /
> сворачивающаяся вылетная панель берётся на себя панелью popper контейнера lh-menu,
> управляемой данными. Вложенные sub-menu не поддерживаются (как и в wxapp, пока отложено).

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">Управление товарами <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">Список товаров</div>
          <div class="lh-menu-item">Добавить товар</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">Управление заказами (отключено) <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-sub-menu index="goods" title="Управление товарами" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">Список товаров</lh-menu-item>
</lh-sub-menu>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index | Уникальный идентификатор (параметр toggle) | string | `''` |
| title | Заголовок | string | `''` |
| disabled | Отключён | boolean | `false` |
| active | Активное состояние (выдаётся потребителем при активации дочернего item) | boolean | `false` |
| expanded | Развёрнутое состояние (контролируемое; при нажатии на заголовок генерируется toggle для обратной записи потребителем) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onToggle | Нажатие на заголовок | `{ index, opened }` |
