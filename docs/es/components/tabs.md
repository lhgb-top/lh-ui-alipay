# Pestañas

Separa conjuntos de datos relacionados entre sí en el contenido pero que
pertenecen a categorías distintas. Los datos de las pestañas van por la prop
`items` (basada en datos, en sustitución de subcomponentes por slot) y el
contenido del panel lo acoge el slot por defecto, con renderizado condicional
según el name activo.

> Semántica controlada: al cambiar de pestaña solo se emiten los eventos
> `input` / `tab-change`; la capa exterior reescribe `model-value`. La
> navegación por teclado (flechas / Inicio / Fin / Supr) no está implementada,
> ya que la plataforma no dispone de eventos de teclado.

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">Gestión de usuarios</div>
      <div class="lh-tabs__tab">Gestión de configuración</div>
      <div class="lh-tabs__tab">Gestión de roles</div>
    </div>
    <div class="lh-tabs__content">El contenido del panel se renderiza condicionalmente según activeName</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">Panel de gestión de usuarios</view>
  <view a:if="{{activeName === 'config'}}">Panel de gestión de configuración</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: 'Gestión de usuarios' },
      { name: 'config', label: 'Gestión de configuración' },
      { name: 'role', label: 'Gestión de roles', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | name de la pestaña activa actualmente (v-model controlado) | string | — |
| items | Datos de las pestañas (name / label / disabled) | array | `[]` |
| type | Apariencia (line línea / card tarjeta) | string | `line` |
| closable | Si la pestaña se puede cerrar | boolean | `false` |
| addable | Si se muestra el botón de añadido | boolean | `false` |
| tab-position | Posición de las pestañas (top / bottom) | string | `top` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del panel (el consumidor renderiza condicionalmente según el name activo) |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Cambio de pestaña activa (canal v-model) | `{ value }` |
| onTabChange | Cambio de pestaña activa | `{ name }` |
| onTabRemove | Cierre de pestaña | `{ name }` (si la cerrada es la pestaña activa, emite input / tab-change de forma encadenada) |
| onTabAdd | Pulsación del botón de añadido | — |
