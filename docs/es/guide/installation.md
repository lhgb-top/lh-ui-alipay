# Instalación

## Requisitos previos

- Alipay DevTools (se recomienda la versión Stable)
- Base Library del Mini Program ≥ 3.5.0

## Instalación mediante npm

Instala en la raíz del proyecto del Mini Program (el directorio que contiene `project.config.json`):

```bash
npm i @lh-ui/alipay @lh-ui/share
```

Luego, en el menú de Alipay DevTools: **Herramientas → Build npm** para generar `mini_npm/`.

## Importar el tema y los iconos

Importa los tokens y el iconfont en `app.acss`. **Nota sobre la mecánica de la plataforma**: el `@import` de ACSS no resuelve nombres de paquetes npm (la asignación nombre de paquete → `mini_npm` solo se aplica al js/json de `usingComponents`), por lo que el acss debe usar rutas relativas. Como `app.acss` y `mini_npm` están ambos en el miniappRoot, se escriben de forma uniforme como `./mini_npm/...`:

```css
@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
@import './mini_npm/@lh-ui/alipay/dist/icon/iconfont.acss';
```

> El runtime de `@lh-ui/share` del que dependen los componentes se resuelve en formato cjs durante la misma pasada de Build npm; no es necesario importarlo manualmente.

## Importación de componentes bajo demanda

Declara `usingComponents` en el `.json` de la página o del componente (es bajo demanda por naturaleza; las páginas no usadas no aumentan el paquete):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

## Configuración global (opcional)

Establece el tamaño / tema / idioma global en `app.ts` (alineado con el ConfigProvider de cada plataforma):

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
