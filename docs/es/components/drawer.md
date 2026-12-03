# Cajón

Cajón lateral / de borde completo con máscara. La penetración del desplazamiento
se intercepta con `catchtouchmove`.

> El atrapado de foco (focus-trap) es semántica del DOM y carece de sentido en
> este extremo: el contrato `shouldDrawerTrapFocus` se conserva pero se ignora.
> Cuando no se define `size`, se aplica el ancho / alto predeterminado de share
> según direction.

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">Título del cajón</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">Área de contenido del cajón derecho</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-button onClick="open">Abrir cajón</lh-button>

<lh-drawer visible="{{visible}}" title="Título del cajón" direction="right" onClose="onClose">
  <view>Área de contenido</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra (controlado) | boolean | `false` |
| title | Título | string | — |
| direction | Dirección (right / left / top / bottom) | string | `right` |
| size | Tamaño del panel (width/height; a los valores numéricos se les añade px; si no se define, se aplica el valor de respaldo 30% de share según direction) | number / string | `30%` |
| mask-closable | Se cierra al pulsar la máscara | boolean | `false` |
| show-close | Muestra el botón de cierre en la esquina superior derecha | boolean | `true` |
| lock-scroll | Bloquea el desplazamiento (catchtouchmove) | boolean | `true` |
| close-on-esc | Cierra con ESC (se ignora en este extremo) | boolean | `true` |
| z-index | Nivel de apilamiento (si no se define, se aplica la configuración global) | number | Configuración global |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Área de contenido |
| footer | Área de acciones inferior |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClose | Cierre | `{ reason }` (maskClick / close) |
