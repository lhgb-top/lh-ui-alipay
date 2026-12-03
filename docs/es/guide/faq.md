# Preguntas frecuentes

## ¿Cómo importar bajo demanda?

La declaración explícita `usingComponents` en el json de la página es bajo demanda por naturaleza — los componentes no declarados no entran en el paquete:

```json
{
  "usingComponents": {
    "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
  }
}
```

## Sobrescritura de estilos y personalización del tema

- El json del componente fija `addGlobalClass: true` + `styleIsolation: 'shared'`: el acss de la página puede sobrescribir directamente los nombres de clase internos del componente (clases BEM como `lh-button--primary`).
- Los colores / radios / tamaños de fuente pasan todos por tokens `var(--lh-*, fallback)`: cambia los tokens para cambiar de piel — no sobrescribas las propiedades concretas.
- Modo oscuro: `page.dark` se aplica automáticamente; para el oscuro local, envuelve con el `mode="dark"` del [ConfigProvider](/components/config-provider) (la clase `.dark` se propaga por el DOM).

## px y rpx

La biblioteca de componentes siempre usa px directo (misma política que la edición uniapp). Cuando necesites escalar con la pantalla, convierte en tu lado, o asume tú mismo la responsabilidad de aplicar un `transform: scale` global al nodo raíz de la página.

## ¿Los componentes no cambiaron tras setLhConfig?

La configuración global es una lectura de respaldo cuando los componentes **calculan sus clases**; las instancias ya montadas no se recalculan automáticamente. Se recomienda configurar una vez al arranque en `app.ts`; si necesitas cambiar en tiempo de ejecución, desencadena una actualización del atributo del componente (o reconstruye el nodo). Consulta [Diferencias de plataforma · Diferencias de comportamiento](/guide/differences).

## ¿Qué es el directorio vendor/?

Cuando no hay layout de familia (no se encuentra `../lh-ui/share` como hermano), `scripts/local-share-sync.mjs` sincroniza la salida del paquete npm `@lh-ui/share` al `vendor/` ignorado por git para que la compilación la lea. Al igual que `dist/`, es un artefacto local: no lo confirmes ni lo edites a mano.

## ¿Se pueden editar a mano los artefactos de compilación?

No. `lh-<name>.acss`, `src/theme/index.acss`, `src/icon/icon-map.ts` y `docs/.vitepress/theme/lh-styles.css` se generan con scripts: tras cambiar la fuente de estilos del repositorio share, vuelve a ejecutar `pnpm build:styles`; para cambiar los estilos del simulador del sitio de docs, ejecuta `pnpm build:docs-styles`.

## ¿Cómo elegir entre plataformas?

Para multiplataforma (H5 + Mini Program con un mismo código) elige la edición uniapp; para proyectos puramente nativos de Mini Program de Alipay y sobrecarga cero de framework, elige este repositorio. Ambos comparten el contrato y la fuente de estilos de share, las APIs son idénticas y el coste de migración está en la frontera del runtime (véase [Diferencias de plataforma](/guide/differences)).
