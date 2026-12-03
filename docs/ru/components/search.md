# Поиск

Поле поиска: оболочка с семантикой поиска для input (форма + кнопка поиска + отмена). Устойчивое к дребезгу срабатывание (многократный ввод в окне объединяется в одну запись `modelValue`), имена классов и видимость кнопки очистки полностью потребляют чистую логику `@lh-ui/share/lib/core/search/logic`; ввод — нативный input (`confirm-type="search"`, `onConfirm` отображается на событие `search`).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">Введите ключевое слово</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

> **Отличия платформы (зарегистрировано)**: кнопка поиска реализована нативным input `confirm-type="search"` + `onConfirm` (на трёх web-сторонах — клавиша Enter); кнопка очистки также не отображается в состоянии только для чтения / отключённом (вывод чистой функции одинаков). Пользовательская привязка событий идёт по верблюжьей нотации Alipay (`bindInput` / `bindSearch` и т. д.).

## Базовое использование

```xml
<lh-search
  model-value="{{value}}"
  placeholder="Введите ключевое слово"
  aria-label="Поиск товаров"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## Прямоугольная форма и кнопка отмены

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="Отмена" bindCancel="onCancel" />
```

Кнопка отмены отрисовывается, только если в `cancel-text` передана непустая строка (нажатие вызывает событие `cancel`).

## Отключение и только для чтения

```xml
<lh-search model-value="Фиксированное слово" disabled="{{true}}" />
<lh-search model-value="Только для чтения" readonly="{{true}}" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Поисковый запрос (управляемый) | `string` | `''` |
| placeholder | Текст плейсхолдера | `string` | `''` |
| shape | Форма | `"round" \| "square"` | `'round'` |
| clearable | Показывать кнопку очистки при наличии значения | `boolean` | `true` |
| disabled | Отключён | `boolean` | `false` |
| readonly | Только для чтения (фокусировка без ввода) | `boolean` | `false` |
| max-length | Максимальная длина ввода (0 = без усечения) | `number` | `0` |
| cancel-text | Текст кнопки отмены (не передан / пустая строка = не отрисовывается) | `string` | `''` |
| aria-label | Имя для доступа (при отсутствии берётся placeholder / значение) | `string` | `''` |

## Events

| Событие | Описание | detail |
| --- | --- | --- |
| input | Изменение поискового запроса (запись после объединения дребезга; путь v-model) | `{ value }` |
| search | Отправка поиска (нативный input confirm-type=search) | `{ value }` |
| cancel | Нажатие кнопки отмены | — |
| clear | Нажатие кнопки очистки (после очистки записывается пустая строка) | — |
| focus | Фокус | — |
| blur | Потеря фокуса (перед потерей фокуса сбрасывается ожидающее отправку значение дребезга) | — |

## Доступность

Корневой узел `aria-role="searchbox"`, при отсутствии `aria-label` используется запасной вариант `aria-label > placeholder > значение`; кнопка очистки имеет независимый `aria-label="Очистить"`.
