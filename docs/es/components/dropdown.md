# Menú desplegable

Menú basado en datos (prop `items`): la pulsación del disparador lo despliega de
forma controlada y la pulsación de un elemento del menú emite el evento
`command`.

> Adaptación del extremo: la posición del menú es una clase preestablecida
> placement (CSS puro), sin medición del DOM; la capa de interceptación fuera
> del menú es un elemento estructural (posición fixed inline), y share no tiene
> una clase BEM correspondiente. La activación por hover y los retardos
> showAfter/hideAfter son semántica del ratón y se ignoran en este extremo.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Pulsa para desplegar el menú</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">Archivo nuevo</div>
      <div class="lh-dropdown__item">Importar archivo</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">Guardar</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>Pulsa para desplegar el menú</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: 'Archivo nuevo', command: 'new' },
      { label: 'Importar archivo', command: 'import' },
      { label: 'Guardar', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra (controlado) | boolean | `false` |
| items | Elementos del menú (label / command / disabled / divided) | array | `[]` |
| placement | Posición de despliegue (top / bottom / left / right y -start/-end) | string | `bottom-start` |
| trigger | Forma de activación (en este extremo solo es válido click) | string | `click` |
| disabled | Disparador deshabilitado | boolean | `false` |
| hide-on-click | Se cierra tras pulsar un elemento del menú | boolean | `true` |
| max-height | Altura máxima del menú | number / string | — |
| popper-class | Clase personalizada de la capa emergente | string | — |
| z-index | Nivel de apilamiento (si no se define, se aplica la configuración global) | number | Configuración global |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Disparador |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onVisibleChange | Cambio de visibilidad | `{ visible }` |
| onCommand | Pulsación de un elemento del menú | `{ command, item, index }` |
| onClose | Cierre | — |
