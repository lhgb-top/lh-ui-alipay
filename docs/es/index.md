---
layout: home

hero:
  name: lh-ui-alipay
  text: Biblioteca nativa de componentes para Mini Program de Alipay
  tagline: Constructor Component + AXML/ACSS/SJS, sin dependencia de frameworks de terceros, APIs alineadas con las ediciones vue3 / react / uniapp
  actions:
    - theme: brand
      text: Inicio rápido
      link: /guide/quickstart
    - theme: alt
      text: Instalación
      link: /guide/installation

features:
  - title: Puramente nativo, sin framework
    details: Construido sobre el constructor Component nativo del Mini Program y su sintaxis de plantillas, sin introducir uni-app / Vue / Taro ni ningún framework de runtime de terceros.
  - title: Capa compartida de la familia
    details: 'La única dependencia de runtime es @lh-ui/share: funciones puras del core y única fuente de estilos BEM, reutilizando tokens y lenguaje de diseño, con APIs alineadas entre ediciones.'
  - title: Distribución de código fuente
    details: Se distribuye como código fuente npm, lista tras "Build npm" en DevTools; el código TS se compila a js para su publicación y el runtime del Mini Program lo consume directamente.
  - title: Verificación ACSS
    details: Canalización de purificación SCSS en tiempo de compilación + la verificación de lista blanca verify:acss (de la misma fuente que uniapp, sincronizada entre tres ediciones); cero escapes de formas prohibidas.
---
