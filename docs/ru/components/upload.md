# Загрузка файлов

Выбор и загрузка изображений (аналоги: Ant Design Mini ImageUpload / Vant Upload).

> Адаптация на устройстве (зарегистрировано в комментарии-шапке): файловая модель `LhAlipayUploadFile { uid, name, size, path, status, percent, url?, error? }` (`path` — локальный временный путь из `my.chooseImage`, заменяющий браузерный File.raw); выбор изображений идёт через `my.chooseImage` (`count` / `size-type` / `source-type` пробрасываются, count ограничивается остатком квоты max-count, при превышении генерируется `exceed`); `accept` не отображается на нативные параметры (в этом API их нет) — только внутренняя проверка `isFileRejected`, MIME выводится из расширения (`guessFileMime`); три проверки подряд accept → размер → дедупликация по path, детали отказа выбрасываются с событием `reject`. **Загрузка — это заглушка**: при выборе файл сразу попадает в список в состоянии `ready` + генерируется событие `change` со списком файлов; реальную загрузку реализует использующая сторона (состояние можно записать обратно через `selectComponent().patchFile(uid, patch)`). Предпросмотр идёт через `my.previewImage`; загрузка перетаскиванием и обрезка изображений не поддерживаются (`dragOver` всегда false, но классовый контракт сохранён).
>
> Браузерные функции File API из share (`createUploadFile(file: File)` / `exceedsMaxSize(file: File)`) переиспользуются через структурную мостиковку (аргументы `{ size }` / `{name, type}`), логика проверки остаётся в истинном источнике share, ноль копий.

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-upload
  file-list="{{fileList}}"
  max-count="{{3}}"
  accept="image/*"
  trigger-text="Выбрать изображение"
  onChange="onChange"
  onExceed="onExceed"
  onReject="onReject"
></lh-upload>
```

```ts
Page({
  data: { fileList: [] },
  onChange(e) { this.setData({ fileList: e.detail.fileList }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| file-list | Управляемый список файлов (передача делает его управляемым; без передачи компонент хранит состояние сам) | array | — |
| accept | Принимаемые типы (например `image/*`; для внутренней проверки, в API не пробрасывается) | string / string[] | — |
| max-size | Верхний предел размера одного файла (байты; по умолчанию константа share 5 МБ; нефинитное число считается отсутствием ограничения) | number | Константа share |
| max-count | Максимальное количество (0 — без ограничения) | number | `0` |
| disabled | Отключён | boolean | `false` |
| deletable | Показывать кнопку удаления | boolean | `true` |
| count | Количество изображений на каждый вызов my.chooseImage | number | `5` |
| size-type | Тип размера изображений при выборе (пробрасывается) | array | `['original', 'compressed']` |
| source-type | Источник изображений при выборе (пробрасывается) | array | `['camera', 'album']` |
| preview | Предпросмотр файла по нажатию (my.previewImage) | boolean | `true` |
| hint | Подсказка | string | `''` |
| trigger-text | Текст триггера (по умолчанию из языкового пакета «Выбрать файл») | string | `''` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Дополнительное содержимое триггера (рядом с trigger-text) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Изменение списка файлов | `{ fileList }` |
| onExceed | Превышено максимальное количество | `{ limit, count, fileList }` |
| onReject | Файл отклонён (тип / размер / дубликат) | `{ type, size, duplicate }` |
| onRemove | Удаление файла | `{ file, fileList }` |
| onPreview | Предпросмотр | `{ file, urls, current }` |
| onError | Ошибка вызова chooseImage | `{ error }` |
