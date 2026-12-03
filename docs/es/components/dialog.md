# Diálogo

Capa emergente a nivel de página con máscara. La penetración del
desplazamiento se intercepta con `catchtouchmove` (el miniprograma no tiene
soluciones DOM).

> El miniprograma no tiene tecla ESC; `close-on-press-escape` se conserva
> declarado (alineación de la API) pero no tiene efecto en la plataforma.

<div class="sim-frame">
  <!-- la clase mask es fixed; en el simulador degrada a posicionamiento absoluto local -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">Aviso</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">¿Seguro que quieres eliminar este registro?</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">Cancelar</button>
        <button class="lh-button lh-button--primary lh-button--small">Confirmar</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-button type="primary" onClick="open">Abrir</lh-button>

<lh-dialog visible="{{visible}}" title="Aviso" onClose="onClose">
  <view>Área de contenido</view>
  <view slot="footer">
    <lh-button onClick="onClose">Cancelar</lh-button>
    <lh-button type="primary" onClick="onConfirm">Confirmar</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra | boolean | `false` |
| title | Título | string | — |
| width | Anchura (los numéricos se complementan con px) | number / string | — |
| top | Desplazamiento respecto a la parte superior | string | — |
| lock-scroll | Bloquea el desplazamiento (catchtouchmove de la máscara) | boolean | `true` |
| close-on-click-modal | Cierra al pulsar la máscara | boolean | `true` |
| close-on-press-escape | Cierra con ESC (ignorado en la plataforma) | boolean | `true` |
| position | Posición (top / center / bottom) | string | `center` |
| z-index | Jerarquía (si no se establece, toma la configuración global `getLhConfig().zIndex`) | number | Configuración global |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Área de contenido |
| footer | Área de acciones (fila de botones) |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClose | Cierre | `{ reason }` (modalClick / close) |
