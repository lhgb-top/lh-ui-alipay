# BreadcrumbItem (элемент хлебных крошек)

Самостоятельный пункт навигации-хлебных крошек (ссылка / текст + разделитель + свёрнутое многоточие), используется совместно с контейнером lh-breadcrumb на основе данных или собирается самостоятельно.

> Платформенная адаптация: позиционные параметры wxapp (index / isLast / isHidden / ellipsisBefore / separator) спускаются контейнером через parent relations; контейнер на Alipay представляет собой одиночный компонент, управляемый данными items (без точек регистрации relations), поэтому в данном компоненте они преобразованы в **самостоятельные декларативные props**. Переход по ссылке отдаётся через click пользователю, при непустом `to` компонент дополнительно выполняет my.navigateTo; нажатие по многоточию генерирует expand, а развёрнутое состояние контейнера записывает пользователь.

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">Главная</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">Центр заказов</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">Детали логистики</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-breadcrumb-item label="Центр заказов" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="Текущая страница" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| label | Текст пункта (откатный текст для слота по умолчанию) | string | `''` |
| to | Адрес перехода (рендерится ссылкой, если не последний пункт и не пусто) | string | `''` |
| separator | Разделитель | string | `/` |
| index | Порядковый номер пункта (используется в параметрах ответа click) | number | `-1` |
| is-last | Последний пункт (текущая страница, рендерится как текст) | boolean | `true` |
| is-hidden | Скрытие при свёртывании (пропуск рендеринга через a:if) | boolean | `false` |
| ellipsis-before | Многоточие свёртывания рендерится перед этим пунктом | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClick | Нажатие по ссылке | `{ to, index }` |
| onExpand | Нажатие по кнопке с многоточием | `{}` |
