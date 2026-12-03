# Loading superposición

Un servicio imperativo: máscara a pantalla completa con un icono giratorio. Usa el mismo **patrón de componente punto de montaje** que message.

<div class="sim-frame">
  <!-- .lh-loading es una máscara absolute/fixed; dentro del simulador se degrada a un bloque local -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">Cargando</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Importar el punto de montaje

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/alipay/dist/loading/lh-loading-host"
 }
}
```

## Llamadas del servicio

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: 'Cargando' })
setTimeout(() => closeLhLoading(), 1500)

// Sin texto
showLhLoading()
closeLhLoading()
```

## Options

| Prop | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| text | Texto de la pista | string | — |
| background | Color de fondo de la máscara (CSS color) | string | Color de máscara del tema |
| spinner | Muestra el icono giratorio | boolean | `true` |

## Notas de comportamiento

- Máscara singleton: múltiples `showLhLoading` solo actualizan el texto / el fondo; no se apilan
- La máscara bloquea la penetración de scroll con `catchtouchmove` (semántica lockScroll)
- Si no hay ningún host montado, el servicio no lanza errores; solo registra un `console.warn` en desarrollo
