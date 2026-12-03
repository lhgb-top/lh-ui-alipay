# Список

Автоматическая загрузка при достижении низа (постраничный поток): носитель — `scroll-view` (`scroll-y` + `lower-threshold` + `onScrollToLower`), конечный автомат и порог достижения низа используют `@lh-ui/share/lib/core/list/logic`; индикатор loading встраивает `lh-spinner`, тексты finished / error берутся из языкового пакета share.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Пейзаж, запись 1</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Цветы и птицы, запись 2</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Персонажи, запись 3</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">Больше нет</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в Alipay DevTools</p>

> **Платформенные отличия (зарегистрировано)**: носителем прокрутки является собственный `scroll-view` компонента (проп `height` задаёт высоту контейнера); сценарии прокрутки на уровне страницы организуются страницей использующей стороны (компонент работает в управляемом режиме). `empty-text` / слот empty на этой платформе не работают, так как подсчёт содержимого недоступен (рантайм мини-программы не может получить список дочерних узлов слота по умолчанию); для пустого состояния используйте `finished` + собственный рендер `lh-empty`.

## Базовое использование

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['Пейзаж, запись 1', 'Цветы и птицы, запись 2'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // Данные получены: добавляем записи и ставим loading=false; при конце данных finished=true; при ошибке error=true
      this.setData({ items: this.data.items.concat(['Персонажи, запись 3']), loading: false })
    }, 800)
  },
})
```

## Повтор при ошибке

В состоянии `error` внизу рендерится «Ошибка загрузки, нажмите, чтобы повторить»; после клика компонент записывает обратно `update:error` и снова генерирует `load` (использующая сторона тянет данные).

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| loading | Идёт загрузка (внизу рендерится слот loading, повторное срабатывание достижения низа в это время не происходит) | `boolean` | `false` |
| finished | Всё загружено (внизу рендерится «Больше нет», слушатель достижения низа останавливается) | `boolean` | `false` |
| error | Ошибка загрузки (внизу рендерится вход повторной попытки, клик повторно генерирует load) | `boolean` | `false` |
| offset | Упреждающая величина достижения низа в px (маппится на lower-threshold scroll-view) | `number` | `100` |
| immediate-check | Проверка сразу после монтирования (если низ первого экрана в зоне видимости, load срабатывает сразу) | `boolean` | `true` |
| height | Высота контейнера прокрутки в px (0 = не задаётся, ограничение определяется контейнером использующей стороны) | `number` | `0` |
| empty-text | Текст пустого состояния (на этой платформе не работает, сохранён только как контрактное место) | `string` | — |
| aria-label | Имя для доступности | `string` | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| load | Достижение низа (или срабатывание немедленной проверки при монтировании): использующая сторона обновляет loading/finished/error после загрузки данных | — |
| update:error | Обратная запись при клике повтора в состоянии ошибки (`{ value: false }`) | `{ value }` |

## Slots

| Слот | Описание |
| --- | --- |
| default (по умолчанию) | Содержимое элементов списка |
| loading | Индикатор загрузки (по умолчанию `lh-spinner`) |
| finished | Подсказка о достижении низа (по умолчанию «Больше нет» из языкового пакета) |
| error | Подсказка об ошибке (по умолчанию «Ошибка загрузки, нажмите, чтобы повторить», клик повторно генерирует load) |

## Доступность

Корневой узел `aria-role="feed"`; если `aria-label` не передан, резервное объявление генерируется функцией `getListAria` из share core по состоянию (загрузка / конец списка / повтор при ошибке).
