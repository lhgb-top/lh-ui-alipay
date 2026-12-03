# Carga de archivos

Selección y carga de imágenes (misma categoría que ImageUpload de Ant Design
Mini / Upload de Vant).

> Adaptación de plataforma (registrada en el comentario de cabecera): el modelo
> de archivo es `LhAlipayUploadFile { uid, name, size, path, status, percent, url?, error? }`
> (`path` es la ruta temporal local de `my.chooseImage`, en sustitución del
> File.raw del navegador); la selección de imágenes se realiza con
> `my.chooseImage` (se transmiten `count` / `size-type` / `source-type`, y count
> se ajusta a la cuota restante de max-count; al llegar al límite se emite
> `exceed`); `accept` no se mapea a un parámetro nativo (esta API no tiene
> accept), solo es una validación interna `isFileRejected` y el MIME se deduce
> de la extensión (`guessFileMime`); se realizan tres validaciones
> accept → tamaño → path con desduplicación de concurrentes, y el detalle de los
> rechazos se emite con el evento `reject`. **La carga es un marcador**: tras la
> selección, el archivo entra en la lista como `ready` + el evento `change`
> transporta la lista de archivos; la carga real la implementa el consumidor
> (que puede reescribir el estado con
> `selectComponent().patchFile(uid, patch)`). La vista previa se realiza con
> `my.previewImage`; la carga por arrastre y el recorte de imágenes no son
> compatibles (`dragOver` siempre es false, pero el contrato de clases se conserva).
>
> Las funciones del API File del navegador de share (`createUploadFile(file:
> File)` / `exceedsMaxSize(file: File)`) se reutilizan mediante un puente
> estructural (parámetros de entrada `{ size }` / `{name, type}`); la decisión
> sigue siendo la fuente share, sin ninguna copia.

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-upload
  file-list="{{fileList}}"
  max-count="{{3}}"
  accept="image/*"
  trigger-text="Seleccionar imagen"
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

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| file-list | Lista de archivos controlada (al pasarla es controlada; sin ella el componente mantiene su propio estado) | array | — |
| accept | Tipos aceptados (p. ej. `image/*`; para la validación interna, no se transmite al API) | string / string[] | — |
| max-size | Límite de tamaño por archivo (bytes; por defecto la constante share de 5MB; un valor no finito se considera sin límite) | number | Constante share |
| max-count | Cantidad máxima (0 es sin límite) | number | `0` |
| disabled | Deshabilitado | boolean | `false` |
| deletable | Muestra el botón de eliminación | boolean | `true` |
| count | Número de imágenes por cada llamada a my.chooseImage | number | `5` |
| size-type | Tipo de tamaño de imagen (se transmite) | array | `['original', 'compressed']` |
| source-type | Origen de las imágenes (se transmite) | array | `['camera', 'album']` |
| preview | Vista previa del archivo al pulsarlo (my.previewImage) | boolean | `true` |
| hint | Texto de pista | string | `''` |
| trigger-text | Texto del disparador (si no se pasa, toma del paquete de idioma «Seleccionar archivo») | string | `''` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido adicional del disparador (junto a trigger-text) |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Cambio de la lista de archivos | `{ fileList }` |
| onExceed | Se supera la cantidad máxima | `{ limit, count, fileList }` |
| onReject | Archivo rechazado (tipo / tamaño / duplicado) | `{ type, size, duplicate }` |
| onRemove | Eliminación de archivo | `{ file, fileList }` |
| onPreview | Vista previa | `{ file, urls, current }` |
| onError | Fallo de la llamada a chooseImage | `{ error }` |
