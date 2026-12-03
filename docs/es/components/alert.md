# Alerta

Muestra información de aviso importante dentro de la página. Los iconos
semánticos se renderizan como glifos de iconfont (los Mini Programs no admiten
svg).

> `visible` es un prop controlado: al pulsar el botón de cierre solo se emite
> el evento `close`; la decisión de ocultarlo corresponde a la capa exterior
> (misma semántica controlada que dialog).

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">Título del aviso informativo</div>
      <div class="lh-alert__description">Este es el texto de descripción</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">Estilo plano</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">Cerrable</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-alert type="success" title="Aviso de éxito" description="Texto de descripción" show-icon></lh-alert>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra (controlado) | boolean | `true` |
| type | Tipo semántico (info / success / warning / danger) | string | `info` |
| title | Título | string | — |
| description | Texto secundario (también admite el slot por defecto) | string | — |
| closable | Si se puede cerrar | boolean | `false` |
| show-icon | Si se muestra el icono semántico | boolean | `false` |
| plain | Si se usa el estilo plano de color claro | boolean | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Texto secundario (alternativa a la prop description) |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClose | Pulsación del botón de cierre | — |
