# Texto

Componente de texto con nivel tipográfico / color semántico / modificadores
booleanos / elipsis / copia (Ant Design Mini / Vant / TDesign lo ofrecen).

> Adaptación de plataforma: view no tiene capacidad de renderizar decoración de
> texto; el modificador underline se aplica, vía estilo inline desde la capa
> logic, al nodo de contenido `<text>`. copyable toma `copy-text` como origen
> del contenido a copiar (el miniprograma no puede detectar el texto del slot);
> la copia se realiza con `my.setClipboard` y, si tiene éxito, el texto cambia
> brevemente a «Copiado».

<div class="sim-frame">
  <div class="lh-text lh-text--h1">Texto de título de nivel h1</div>
  <div class="lh-text lh-text--h2">Texto de título de nivel h2</div>
  <div class="lh-text lh-text--p">Texto del cuerpo (nivel p).</div>
  <div class="lh-text lh-text--caption">Texto explicativo (nivel caption).</div>
  <div class="lh-text lh-text--secondary">Texto secundario</div>
  <div class="lh-text lh-text--success">Texto de éxito</div>
  <div class="lh-text lh-text--warning">Texto de advertencia</div>
  <div class="lh-text lh-text--danger">Texto de peligro</div>
  <div class="lh-text lh-text--strong">Texto en negrita</div>
  <div class="lh-text lh-text--underline">Texto subrayado</div>
  <div class="lh-text lh-text--mark">Texto marcado</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">Texto deshabilitado</div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-text level="h2" type="danger">Texto de título</lh-text>
<lh-text ellipsis="{{true}}">Texto de una sola línea con elipsis……</lh-text>
<lh-text copyable copy-text="contenido a copiar" onCopy="onCopy">Texto copiable</lh-text>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| level | Nivel tipográfico (h1~h6 / p / caption) | string | `p` |
| type | Color semántico (default / secondary / success / warning / danger) | string | `default` |
| strong | Negrita | boolean | `false` |
| italic | Cursiva | boolean | `false` |
| underline | Subrayado | boolean | `false` |
| mark | Resaltado | boolean | `false` |
| code | Forma de código | boolean | `false` |
| ellipsis | Elipsis: true para una línea, un numérico indica el número de líneas | boolean / number | `false` |
| copyable | Copiable (copy-text es el origen del contenido) | boolean | `false` |
| copy-label | Texto del botón de copia | string | `复制` |
| copy-text | Contenido a copiar (único origen fiable en la plataforma) | string | `''` |
| disabled | Deshabilitado (el botón de copia no se renderiza) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onCopy | Copia exitosa | `{ text }` |
