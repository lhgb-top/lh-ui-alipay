# Diferencias con vue3 / uniapp

lh-ui-alipay comparte con la edición vue3 (lh-ui-plus) y la edición uniapp la misma fuente de verdad del contrato (`core/<name>/types.ts` de share) y la misma fuente de estilos SCSS. **Los nombres de la API, las clases BEM y los tokens están totalmente alineados**; las diferencias provienen íntegramente de la frontera entre el runtime nativo del Mini Program y el runtime de Vue. Al migrar componentes, contrasta punto por punto con esta página.

## Modelo de componentes

| Dimensión | vue3 / uniapp | alipay |
| --- | --- | --- |
| Soporte de renderizado | Componentes Vue / SFC de uni | Constructor nativo `Component` + AXML/ACSS/SJS |
| Registro de componentes | import global / local | Declaración explícita `usingComponents` en el json de la página (bajo demanda por naturaleza) |
| Sintaxis de plantilla | Plantillas Vue | AXML (`a:if` / `a:for`) |
| Cálculo complejo de clases | computed | Precompute en observers y guárdalo en data, o SJS en línea |

## Datos y eventos

- **No hay v-model**: los componentes de formulario siempre son controlados explícitamente — se pasa el atributo `value` y se escribe de vuelta con el evento `onChange`; el estado lo mantiene quien lo usa (véase el código complementario `Page({ data })` de cada ejemplo de componente).
- **Los nombres de eventos están alineados con vue3**: nombres de eventos `click` / `change` / `close`, etc. (emitidos internamente con `triggerEvent`; `detail` transporta los argumentos de respuesta); la forma de enlace en AXML es `on` + primera letra mayúscula (`onClick` / `onChange` / `onClose`).
- **No hay provide/inject**: la configuración global (size / zIndex / locale / theme) pasa por el singleton del módulo JS de [ConfigProvider](/components/config-provider) (`setLhConfig` / `getLhConfig`), establecido una vez al arranque en `app.ts`.

## Estilos

- **ACSS es un subconjunto de CSS**: la fuente de estilos de share se purifica en tiempo de compilación — `:root` → `page`, el modo oscuro `[data-theme='dark']` → `page.dark`, las reglas exclusivas de H5 (`:hover` / `:focus` / `::placeholder` / `@media prefers-*`) se eliminan, las propiedades lógicas (margin-inline-start, etc.) se sustituyen por sus equivalentes físicas, y `:not()` y los comodines se mapean o eliminan. La purificación la exige la verificación de CI `verify:acss`.
- **px directo**: de acuerdo con la decisión D-1 de uniapp, no se usa rpx (conviértelo tú mismo si lo necesitas).
- **Los colores son siempre `var(--lh-*, fallback)`**: los tokens de tema los inyecta `src/theme/index.acss` (haz `@import` desde tu app.acss); el modo oscuro se propaga por `page.dark` o por la clase `.dark` envuelta por ConfigProvider.
- **Los iconos son una fuente iconfont** (base64 embebida), no svg — el Mini Program no admite `<svg>`.

## Diferencias de comportamiento

- **Momento de aplicación de la configuración global**: los componentes leen el size global como respaldo al calcular las clases; las instancias ya montadas solo se recalculan cuando cambian sus propios atributos. El patrón habitual de llamar a `setLhConfig` una vez al arrancar en `app.ts` no se ve afectado; si cambias la configuración global en tiempo de ejecución y quieres que las instancias existentes se actualicen de inmediato, desencadena una actualización de atributos o reconstruye el nodo.
- **Componentes superpuestos** (Dialog, etc.) bloquean la penetración de scroll con `catchTouchMove`; no hay problemas en cadena de `position: fixed` en el padre, pero interacciones de escritorio como cerrar con ESC no se aplican.
- **Capacidades abiertas de Alipay**: Button traspasa `open-type` (getAuthorize / share, etc.) y la respuesta se reenvía uniformemente como evento `opentypeevent` vía `onGetAuthorize` / `onError` (la forma del detail depende de la plataforma) — este atributo no existe en la edición vue3.

## Diferencias de plataforma con la edición wxapp (este repositorio se tradujo de wxapp; se registra aquí)

Los props / eventos / nombres de clase de los componentes de este repositorio son idénticos a los de wxapp; las diferencias están solo en el runtime de Alipay:

| Dimensión | wxapp (WeChat) | alipay (Alipay) |
| --- | --- | --- |
| Directivas de plantilla | `wx:if` / `wx:for` | `a:if` / `a:for` |
| Enlace de eventos | `bindtap` / `onClick` | `onTap` / `onClick` (`catchtap` → `catchTap`) |
| Virtualización del host | el json de la familia layout declara `virtualHost: true` | Alipay no tiene este mecanismo; el host es un nodo real; flex no se ve afectado y las filas de CSS Grid toman el nodo host como elemento hijo (según observación en el IDE) |
| Vista previa de imágenes | `wx.previewImage({ urls, current?: url })` | `my.previewImage({ urls, current?: índice })`; lh-image ya lo convierte |
| Capacidades abiertas de Button | capacidades de WeChat como `open-type="getUserInfo"` | `open-type="getAuthorize"` de Alipay + el flujo de autorización `onGetAuthorize` |
| API global | `wx.*` | `my.*` |

> Entre las entradas anteriores, las de posicionamiento Grid y la cadena de compilación `mini_npm` están **pendientes de verificación real en Alipay DevTools** (planes R1 / R3); las conclusiones verificadas se rellenarán en esta página y en `AGENTS.md` §5.
