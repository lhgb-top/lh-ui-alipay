# Interruptor

Forma de vista dibujada a medida (los estilos del `<switch>` integrado son difíciles de
unificar entre plataformas, por lo que se dibuja a medida para guardar coherencia visual
con cada plataforma).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## Con texto / estados

```xml
<lh-switch active-text="Activado" inactive-text="Desactivado"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| checked | Estado seleccionado (controlado) | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |
| loading | En carga (bloquea la pulsación, muestra un icono giratorio) | boolean | `false` |
| size | Tamaño (mini / small / medium / large / x-large) | string | Configuración global o `medium` |
| active-text | Texto del estado activado | string | — |
| inactive-text | Texto del estado desactivado | string | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Alternancia | `{ checked }` |
