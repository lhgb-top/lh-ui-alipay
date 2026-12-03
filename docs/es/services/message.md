# Message notificación

Un servicio imperativo. El Mini Program no puede montar nodos dinámicamente, por lo que usa el **patrón de componente punto de montaje** (la misma decisión D-3 de uniapp): coloca un `<lh-message-host />` en la página; las llamadas del servicio empujan los mensajes a una cola para renderizarlos.

<div class="sim-frame">
  <!-- La clase contenedora es fixed; dentro del simulador se degrada a flujo normal -->
  <div class="lh-message" style="position: static; transform: none; align-items: flex-start;">
    <div class="lh-message__item lh-message__item--success" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--check" style="color: #5B8C5A;"></span>
      <span class="lh-message__content">Guardado correctamente</span>
    </div>
    <div class="lh-message__item lh-message__item--warning" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--warning" style="color: #C4A35A;"></span>
      <span class="lh-message__content">Comprueba la entrada</span>
    </div>
    <div class="lh-message__item lh-message__item--danger" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--error" style="color: #B23A3A;"></span>
      <span class="lh-message__content">La operación falló</span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Importar el punto de montaje

```xml
<!-- Uno en el axml de la página es suficiente -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/alipay/dist/message/lh-message-host"
 }
}
```

## Llamadas del servicio

```ts
import { openLhMessage } from '@lh-ui/alipay'

// Opciones completas
const close = openLhMessage({ type: 'success', content: 'Guardado', duration: 3000 })

// Métodos abreviados
openLhMessage.success('Guardado')
openLhMessage.warning('Atención')
openLhMessage.error('La operación falló')
openLhMessage.info('Contenido del mensaje')
openLhMessage.danger('Operación peligrosa')
openLhMessage.loading('Cargando')  // no se cierra automáticamente por defecto
```

## Mensajes persistentes (cierre manual)

```ts
openLhMessage({ type: 'info', content: 'Pulsa x para cerrar', showClose: true, duration: 0 })
```

## Options

| Prop | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| type | Tipo semántico (success / warning / error / info / danger / loading) | string | `info` |
| content | Texto del mensaje | string | — |
| duration | Milisegundos para el auto-cierre; `0` desactiva el auto-cierre | number | `3000` (`0` para loading) |
| showClose | Muestra el botón de cierre | boolean | `false` |
| offset | Desplazamiento respecto a la parte superior en px | number | `20` |
| onClose | Callback de cierre | () => void | — |

## Notas de comportamiento

- Límite de cola de 5 elementos (`LH_MESSAGE_MAX_DEFAULT` de share); al superarlo se conservan los más recientes y los recortados disparan su `onClose`
- Si no hay ningún host montado, el servicio no lanza errores; solo registra un `console.warn` en desarrollo (para recordarte que coloques el host)
- El temporizador de auto-cierre lo gestiona el componente host (se recicla junto con el componente al destruirse la página)
