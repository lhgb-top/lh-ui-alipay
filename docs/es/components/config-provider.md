# ConfigProvider (configuración)

El miniprograma no tiene provide/inject; la configuración global va por
**módulo JS singleton + emisión de eventos** (del mismo origen que la forma
de LhLocale en share, emisor puro de eventos).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">Envoltorio mode="dark": la clase .dark conmuta los tokens oscuros a lo largo de la cascada</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">Botón principal</button>
    <button class="lh-button lh-button--default lh-button--medium">Botón por defecto</button>
  </div>
  <div class="lh-tag lh-tag--primary">Etiqueta en modo oscuro</div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (el interruptor de tema de la esquina superior derecha permite comparar con el modo claro)</p>

## Configuración JS (recomendada)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // tamaño global de respaldo
      zIndex: 2000,        // base de la jerarquía de capas emergentes
      locale: 'zh-CN',     // idioma
      theme: 'cerblue',    // nombre del preset del tema
    })
  },
})
```

La lectura o la suscripción a cambios se puede hacer desde cualquier punto:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('configuración cambiada', next)
})
```

## Envoltorio de vista (modo oscuro)

Los tokens oscuros entran en vigor en cascada mediante la clase `.dark`. Basta
con envolver con una capa del componente para conmutar todo el subárbol entre
claro y oscuro:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| Método / Prop | Descripción |
| --- | --- |
| `setLhConfig(patch)` | Combina la actualización de la configuración y notifica a quienes escuchan |
| `getLhConfig()` | Lee la configuración actual (vista de solo lectura) |
| `onLhConfigChange(fn)` | Se suscribe a los cambios; devuelve una función para cancelar la suscripción |

## ConfigProvider Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| mode | Modo del tema (light / dark) | string | `light` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | El subárbol envuelto |
