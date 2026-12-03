# Notificación

Notificación global de recordatorios. Este componente es una **notificación
única** impulsada por visible (el extremo no implementa un servicio de punto
de montaje); la apilación se consigue renderizando varios lh-notification en
la capa exterior.

> Visibilidad controlada: el botón de cierre y el cierre automático al
> vencer el plazo (`duration`) solo emiten el evento `close`; si realmente se
> oculta lo decide la capa exterior (el mismo enfoque controlado que alert /
> dialog). Con `duration=0` no hay cierre automático. El contenedor de
> posición está fijado en las cuatro esquinas (share isTopPosition /
> isRightPosition determinan el lado al que se pega). Rol de accesibilidad:
> warning / danger → alert; info / success → status (la compatibilidad de la
> lectura en voz alta de Alipay debe verificarse en un dispositivo real).

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">Aviso del sistema</div>
        <div class="lh-notification__content">Este es un mensaje de aviso normal</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-button type="primary" data-type="info" onClick="open">Notificación normal</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: 'Aviso del sistema',
    message: 'Este es un mensaje de aviso normal',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra (controlado) | boolean | `false` |
| type | Tipo semántico (info / success / warning / danger) | string | `info` |
| title | Título | string | — |
| message | Texto del contenido | string | — |
| duration | Milisegundos para el cierre automático (0 = sin cierre automático) | number | `4500` |
| position | Posición de aparición (top-left / top-right / bottom-left / bottom-right) | string | `top-right` |
| show-close | Si se muestra el botón de cierre | boolean | `true` |
| stack | Cola de apilamiento (un arreglo no vacío activa el modo multi-tarjeta: se renderizan varias tarjetas en el mismo contenedor y el desplazamiento pasa por la cadena de medición; el detail de los eventos close / click lleva index) | array | `[]` |
| z-index | Nivel (si no se establece, pasa por la configuración global) | number | Configuración global |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClose | Cierre (pulsación del botón de cierre / vencimiento del cierre automático) | `{ reason }` (closeClick / timeout) |
| onClick | Pulsación de la tarjeta | — |
