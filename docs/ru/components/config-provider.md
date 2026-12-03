# ConfigProvider (настройка)

В мини-программах нет provide/inject, глобальная настройка идёт через **синглтон JS-модуля + генератор событий** (того же источника, что и форма LhLocale из share — чистый генератор событий).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">Обёртка mode="dark": класс .dark переключает токены тёмной темы по каскаду</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">Основная кнопка</button>
    <button class="lh-button lh-button--default lh-button--medium">Кнопка по умолчанию</button>
  </div>
  <div class="lh-tag lh-tag--primary">Тег в тёмной теме</div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (переключатель темы в правом верхнем углу позволяет сравнить со светлой темой)</p>

## Настройка через JS (рекомендуется)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // глобальный размер по умолчанию
      zIndex: 2000,        // базовый уровень всплывающих слоёв
      locale: 'zh-CN',     // язык
      theme: 'cerblue',    // имя пресета темы
    })
  },
})
```

Чтение или подписка на изменения в любом месте:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('конфигурация изменена', next)
})
```

## Визуальная обёртка (тёмная тема)

Токены тёмной темы применяются через класс `.dark` по каскаду. Достаточно обернуть в
компонент-обёртку, чтобы переключить светлую/тёмную тему для всего поддерева:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| Метод / свойство | Описание |
| --- | --- |
| `setLhConfig(patch)` | Слияние обновлений конфигурации с уведомлением слушателей |
| `getLhConfig()` | Чтение текущей конфигурации (только для чтения) |
| `onLhConfigChange(fn)` | Подписка на изменения; возвращает функцию отписки |

## ConfigProvider Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| mode | Режим темы (light / dark) | string | `light` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Обёрнутое поддерево |
