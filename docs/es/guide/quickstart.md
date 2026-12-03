# Inicio rápido

## Una página mínima

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "Inicio",
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.axml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" onClick="onTap">Haz clic</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    my.showToast({ content: 'clicked' })
  },
})
```

## Servicios imperativos (message / loading)

Los Mini Programs no pueden montar nodos dinámicamente, por lo que los servicios imperativos usan un **patrón de componente punto de montaje**: basta colocar los componentes host en el axml de la página (omitirlos no provoca errores, solo dispara un `console.warn` en desarrollo):

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/alipay'
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

Page({
  onSave() {
    openLhMessage.success('Guardado')
  },
  onSubmit() {
    showLhLoading({ text: 'Enviando' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## Alineación de nombres de props y eventos

Los nombres de props y eventos de cada componente están alineados uno a uno con las ediciones vue3 / react / uniapp (la fuente de verdad del contrato es `src/core/<component>/types.ts` de `@lh-ui/share`); la migración entre plataformas solo requiere cambiar la sintaxis de la plantilla. Convenciones:

- Los atributos siempre son **kebab-case** (`label-position`, `show-word-limit`), conforme a las convenciones de plantillas del Mini Program
- Los eventos siempre son **on&lt;Name&gt;** (`onClick`, `onChange`, `onClose`; el componente los emite vía `triggerEvent`, y AXML de Alipay los vincula como `on` + primera letra mayúscula)
- Los atributos booleanos siguen el estilo del Mini Program (`disabled`, `plain`; escribirlos implica true)
