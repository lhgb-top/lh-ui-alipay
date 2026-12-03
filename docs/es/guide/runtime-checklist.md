# Lista de verificación de depuración en tiempo de ejecución (Alipay DevTools)

Este documento es la lista de verificación de **verificación real** de lh-ui-alipay. Que pasen las pruebas unitarias / typecheck / la verificación verify:acss ≠ que sea utilizable en el lado del Mini Program — cada elemento debe probarse página por página en Alipay DevTools y rellenar las conclusiones.

## Escala actual

- 61 componentes (23 iniciales + 38 rellenados, consumen directamente las funciones puras de share core) + 2 servicios imperativos
- 57 páginas demo (la página de inicio incluye todas las entradas); 55 páginas de docs
- Estado de las verificaciones (ejecutadas en esta sesión el 2026-11-06): `pnpm build` ✅ / `verify:acss` cero infracciones en 65 productos ✅ / `pnpm test` 625 pruebas todas en verde ✅ / `typecheck` ✅ / `lint` limpio ✅

## Preparación

1. `pnpm build` (produce dist/components/, dist/theme/, dist/icon/)
2. Abrir `miniapp/` en Alipay DevTools (el appid está en `mini.project.json`; mini_npm viene con el espejo de build)
3. La página de inicio debería listar las 57 entradas demo

## Registro de riesgos (ranuras de relleno)

| ID | Riesgo | Conclusión verificada |
| --- | --- | --- |
| R1 | Cadena de compilación npm (forma de mini.project.json, dist refleja mini_npm) | pendiente |
| R3 | Diferencias entre la lista blanca ACSS y la superficie de soporte WXSS | pendiente |
| R4 | Diferencias en la forma de los campos detail de los eventos | pendiente |

## Fundamentos y diseño (regresión de los 23 componentes existentes)

- [ ] button: renderizado completo de type/size/plain/round/circle/loading/disabled
- [ ] icon: glifos de iconfont correctos (app.acss ya importa dist/icon/iconfont.acss)
- [ ] input: elevación de float label, conteo de caracteres `3/20`, botón clear
- [ ] tag / checkbox / radio / switch: clases modificadoras y estados activados (la marca la dibuja un pseudo-elemento `::after` — revísalo con atención)
- [ ] dialog: visualización de la máscara, bloqueo de penetración de scroll con catchtouchmove, z-index mediante la configuración global
- [ ] divider / space / row+col grid (el posicionamiento Grid toma el nodo host como elemento hijo — revísalo con atención)
- [ ] layout / header / aside / main / footer: diseño flex
- [ ] avatar / badge / card / empty / image (conversión de índice de `my.previewImage`)
- [ ] servicios message / loading: suscripción del componente punto de montaje, recorte de colas, semántica de duration

## Retroalimentación y capas (B1)

- [ ] alert: cuatro colores semánticos, icono, closable, plain
- [ ] drawer: cuatro direcciones, mask-closable, tamaños
- [ ] dropdown: renderizado de items, argumentos de respuesta del evento command, cierre por toque fuera de la capa
- [ ] popover: posicionamiento predefinido placement (CSS puro), flecha, contenido del slot
- [ ] tooltip: dark/light, placement
- [ ] popconfirm: eventos confirm/cancel, botones que reusan lh-button (resolución compuesta de usingComponents)

## Navegación y pasos (B2)

- [ ] tabs: cambio de pestañas, desplazamiento
- [ ] steps: conectores de pasos (estimación de igual altura de offsetTops — revísalo con atención)
- [ ] pagination: rangos de páginas y puntos suspensivos, paso de páginas
- [ ] breadcrumb: elementos ocultos
- [ ] timeline: nodos de la línea de tiempo
- [ ] segmented: selector segmentado

## Mejoras de formulario (B3)

- [ ] input-number: incrementar/decrementar, paso, deshabilitado
- [ ] select: panel desplegable, reescritura del valor seleccionado
- [ ] slider: valor por arrastre touch
- [ ] rate: selección por estrellas
- [ ] form / form-item: validación y texto de error

## Visualización de datos (B4)

- [ ] progress: progreso lineal/circular
- [ ] skeleton: secuencia de anchos de las filas esqueleto
- [ ] statistic: valores con formato
- [ ] transfer: selección y traslado en el marco de.transferencia (shuttle)
- [ ] tree: renderizado de lista plana, expandir/colapsar
- [ ] table: renderizado de encabezado/filas, desplazamiento scroll-view
- [ ] cascader: columnas del panel en cascada

## Fecha y avanzados (B5)

- [ ] date-picker: cuadrícula del calendario (Date se ha convertido a plano — revisa el estado seleccionado)
- [ ] time-picker: columnas de hora
- [ ] calendar: vista mensual
- [ ] virtual-list: ventana de renderizado por desplazamiento scroll-view; modo `estimated-item-height` de altura dinámica (tras el parche de medición, la ventana y totalHeight convergen suavemente)
- [ ] notification: dirigido por visible, cierre automático por duration; modo de cola apilada `stack` (desplazamientos translateY de múltiples tarjetas; para la temporalización de la corrección de medidas ver R3)

## Elementos prioritarios de verificación (la cadena de compilación acaba de cambiar — revísalos primero)

- [ ] **Fondo de la página activa** de pagination: `.lh-pagination__page--active` y la variante `:hover` de share son reglas unidas por comas; la canalización de purificación ahora filtra por fragmentos (antes el estilo base se eliminaba por asociación) — abre el demo de pagination y comprueba si se renderiza el resaltado de la página actual
- [ ] **Rayas de cebra** de table: `:nth-child(even)` de share se reescribe como modificador `--even` durante la purificación y las rayas las aporta una clase precalculada del lado plataforma — pasa el atributo `stripe` a table y comprueba los fondos alternos
- [ ] **Renderizado de la cuadrícula del calendario** de calendar / date-picker: la capa logic ya convirtió los objetos Date a plano (year/month/day/campos de estado); revisa con atención los estados seleccionado y deshabilitado
- [ ] progress con `type="circle"`: dibujo real en canvas 2d (el color del arco no resuelve variables CSS — en modo oscuro debes pasar un color explícito; se omite silenciosamente cuando la base library carece de canvas node)
- [ ] aria de formularios: atributos aria en las raíces de checkbox/radio/switch/slider/rate (verifica el comportamiento del lector de pantalla en un dispositivo real); el repliegue del lector cuando un label vacío cae a un aria-label vacío
- [ ] Cambio en tiempo de ejecución del modo oscuro en el demo de config-provider (la rama `.dark` + la compatibilidad del selector compuesto `page.dark` en ACSS, R3)
- [ ] checkbox / radio / switch / dialog: las marcas y los cursores los dibuja el pseudo-elemento `::after` de share styles — renderiza los cuatro estados (por defecto/activado/deshabilitado/indeterminado) uno por uno y comprueba si el pseudo-elemento surte efecto

## Relleno por investigación de mercado (los 8 componentes de M-a5 — nueva superficie de verificación)

- [ ] collapse: acordeón/múltiple abierto, reescritura controlada onChange, animación de expansión (grid-template-rows 0fr/1fr)
- [ ] descriptions: modo border, span que cruza columnas, diseño de columnas con valor fijo
- [ ] spinner: tres tamaños, color personalizado (aspecto degradado del anillo border — juzga la impresión en la plataforma)
- [ ] affix: **comportamiento de CSS sticky a nivel de página y dentro de scroll-view** (R3 pendiente); modo preciso de offset-bottom con reescritura de scroll-top
- [ ] backtop: regreso a la cima con my.pageScrollTo a nivel de página; umbral de visibility-height para mostrar/ocultar
- [ ] anchor: medición por lotes de alcance de página con `my.createSelectorQuery()` (R3 pendiente); salto con selector de my.pageScrollTo; realce vinculado
- [ ] menu: expansión acordeón vertical, submenús flotantes horizontales/colapsados (posicionamiento aproximado mediante ubicaciones predefinidas de CSS)
- [ ] upload: añadir imágenes a la lista con my.chooseImage, exceed al llenar max-count, rechazo por accept/tamaño (reject), previsualización con my.previewImage, reescritura al eliminar

## Convenciones de relleno

- Registra "✅ pasado / ⚠️ anómalo (captura + registro de consola)" para cada elemento
- Registra los elementos anómalos en la tabla de riesgos R1–R4 de `docs/alipay/alipay组件库计划.md` y sincroniza AGENTS.md §5
- Tras confirmar una diferencia de plataforma, cambia la marca "pendiente de verificación en IDE" del comentario de encabezado correspondiente por la conclusión verificada y la fecha
