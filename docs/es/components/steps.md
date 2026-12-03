# Pasos

Barra de navegación que guía al usuario para completar una tarea siguiendo un proceso.
Los datos de los pasos van por la prop `items` (data-driven, en sustitución de los
subcomponentes en slot); las líneas de conexión las dibujan los pseudoelementos de los
estilos de share y el último elemento las oculta con la clase `--line-last`.

> El elemento al final de la línea en el ajuste horizontal con ajuste de línea se estima
> con alturas iguales (el dispositivo no tiene medición DOM); en vertical no hay ajuste
> de línea.
> Regla del icono: icon personalizado > marca de finish (✓) > aspa de error (✕) > número.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Completar información básica</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Subir documentación</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Esperando revisión manual</span></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: 'Primer paso', description: 'Completar información básica' },
      { title: 'Segundo paso', description: 'Subir documentación' },
      { title: 'Tercer paso', description: 'Esperando revisión manual' },
      { title: 'Cuarto paso', description: 'Activación completada' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| current | Índice del paso actual (desde 0) | number | `0` |
| direction | Dirección (horizontal / vertical) | string | `horizontal` |
| clickable | Si los pasos se pueden pulsar para navegar | boolean | `false` |
| status | Estado que sobrescribe todos los pasos (si no se pasa, se deriva de current) | string (wait / process / finish / error) | — |
| items | Datos de los pasos (title / description / icon) | array | `[]` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Pulsación en un paso navegable (ruta current) | `{ value }` |
| onChange | Pulsación en un paso navegable | `{ index }` |
