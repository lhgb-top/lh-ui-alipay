# Relación con lh-ui-uniapp

`@lh-ui/alipay` y `@lh-ui/uniapp` pertenecen ambos a la estirpe web de la familia lh-ui y ambos sirven al Mini Program de Alipay, pero su posición es **paralela, no de sustitución**:

| Dimensión | lh-ui-uniapp | lh-ui-alipay |
| --- | --- | --- |
| Stack técnico | uni-app (sintaxis Vue 3, compila a H5 + Mini Program de Alipay) | Mini Program de Alipay nativo (Component + AXML/ACSS/SJS) |
| Proyectos aptos | Un único código multiplataforma (H5 + Mini Program) | Proyectos puramente nativos de Mini Program de Alipay |
| Dependencias en tiempo de ejecución | runtime de vue3 (cadena de compilación de uni-app) | **Cero frameworks de terceros**, solo `@lh-ui/share` |
| Forma del componente | código fuente SFC easycom (`.vue`) | Directorios de componentes nativos (`.ts` + `.axml` + `.acss` + `.json`) |
| Distribución | código fuente npm (rutas easycom) | código fuente npm (declaraciones `usingComponents`) |
| Verificación real | compilación uni-app + DevTools | Abrir el proyecto demo directamente en DevTools |

## Cómo elegir

- El proyecto necesita compartir código entre H5 y el Mini Program → **uniapp**
- Un proyecto puramente nativo de Mini Program de Alipay, buscando cero sobrecarga de framework y conexión directa con el ecosistema nativo → **alipay**

## Activos compartidos

Ambas ediciones comparten las funciones puras del core de `@lh-ui/share`, los textos de locales y la única fuente de estilos SCSS; la canalización de purificación de estilos (`build-styles`), la verificación de lista blanca `verify-acss` y la canalización de iconfont son **de la misma fuente y se sincronizan en las tres ediciones de Mini Program** (uniapp / wxapp / alipay); un cambio en un repositorio debe sincronizarse en los tres.
