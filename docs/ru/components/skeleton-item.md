# SkeletonItem (элемент скелета)

Отдельный скелетный плейсхолдер-блок (варианты text / rect / circle) для самостоятельной сборки скелетных сценариев по мере необходимости;
для готового набора (строки + аватар) используйте lh-skeleton.

> Адаптация на платформе: стили переиспользуются из share styles/skeleton (acss генерируется
> build-styles по алиасу skeleton, из того же источника, что и lh-skeleton).

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 180px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--rect" style="width: 96px; height: 60px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--circle" style="width: 48px; height: 48px;"></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-skeleton-item variant="rect" style="width: 96px; height: 60px;"></lh-skeleton-item>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| variant | Форма плейсхолдера (text / rect / circle) | string | `text` |
| animated | Включена ли анимация (shimmer) | boolean | `true` |
